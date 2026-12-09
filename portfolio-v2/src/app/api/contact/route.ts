import { createHash } from "node:crypto";
import { Resend } from "resend";

import {
  contactRequestSchema,
  type ContactField,
  type ContactResponse,
} from "../../../lib/contact-contract";
import { getContactConfig } from "../../../lib/contact-config";
import { isContactRateLimited } from "../../../lib/contact-rate-limit";

export const runtime = "nodejs";

const MAX_REQUEST_BYTES = 16 * 1024;

type BodyResult =
  | { ok: true; value: unknown }
  | { ok: false; status: 400 | 413 | 415; message: string };

function jsonResponse(
  body: ContactResponse,
  status: number,
): Response {
  return Response.json(body, { status });
}

async function readJsonBody(request: Request): Promise<BodyResult> {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return {
      ok: false,
      status: 415,
      message: "Submit the form using JSON.",
    };
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BYTES) {
    return {
      ok: false,
      status: 413,
      message: "The submitted message is too large.",
    };
  }

  if (!request.body) {
    return {
      ok: false,
      status: 400,
      message: "The request body is missing.",
    };
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    totalBytes += value.byteLength;
    if (totalBytes > MAX_REQUEST_BYTES) {
      await reader.cancel();
      return {
        ok: false,
        status: 413,
        message: "The submitted message is too large.",
      };
    }
    chunks.push(value);
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    return {
      ok: true,
      value: JSON.parse(new TextDecoder().decode(bytes)) as unknown,
    };
  } catch {
    return {
      ok: false,
      status: 400,
      message: "The request body must contain valid JSON.",
    };
  }
}

export async function POST(request: Request): Promise<Response> {
  const body = await readJsonBody(request);
  if (!body.ok) {
    return jsonResponse({ ok: false, error: body.message }, body.status);
  }

  const parsed = contactRequestSchema.safeParse(body.value);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<ContactField, string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (
        field === "name" ||
        field === "email" ||
        field === "inquiryType" ||
        field === "subject" ||
        field === "message"
      ) {
        fieldErrors[field] ??= issue.message;
      }
    }

    return jsonResponse(
      {
        ok: false,
        error: "Please correct the marked fields and try again.",
        ...(Object.keys(fieldErrors).length > 0 ? { fieldErrors } : {}),
      },
      400,
    );
  }

  if (parsed.data.website.trim()) {
    return jsonResponse(
      { ok: true, message: "Thanks for getting in touch." },
      200,
    );
  }

  const config = getContactConfig();
  if (!config) {
    return jsonResponse(
      {
        ok: false,
        error: "The form is temporarily unavailable. Please email directly.",
      },
      503,
    );
  }

  const clientIp = request.headers.get("x-real-ip")?.trim() || "unknown";
  const rateLimitKey = createHash("sha256").update(clientIp).digest("hex");

  try {
    if (await isContactRateLimited(rateLimitKey, config)) {
      return jsonResponse(
        {
          ok: false,
          error: "Too many messages were submitted. Please try again later.",
        },
        429,
      );
    }
  } catch {
    return jsonResponse(
      {
        ok: false,
        error: "The contact service is temporarily unavailable.",
      },
      503,
    );
  }

  const resend = new Resend(config.resendApiKey);
  try {
    const { error } = await resend.emails.send({
      from: config.fromEmail,
      to: [config.toEmail],
      replyTo: parsed.data.email,
      subject: `Portfolio inquiry: ${parsed.data.subject}`,
      text: [
        `Name: ${parsed.data.name}`,
        `Email: ${parsed.data.email}`,
        `Inquiry type: ${parsed.data.inquiryType}`,
        `Subject: ${parsed.data.subject}`,
        "",
        parsed.data.message,
      ].join("\n"),
    });

    if (error) {
      return jsonResponse(
        {
          ok: false,
          error: "Your message could not be sent. Please email directly.",
        },
        502,
      );
    }
  } catch {
    return jsonResponse(
      {
        ok: false,
        error: "Your message could not be sent. Please email directly.",
      },
      502,
    );
  }

  return jsonResponse(
    { ok: true, message: "Thanks for your message. I'll be in touch." },
    200,
  );
}
