import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  sendEmail: vi.fn(),
  rateLimited: vi.fn(),
}));

vi.mock("resend", () => ({
  Resend: class {
    emails = { send: mocks.sendEmail };
  },
}));

vi.mock("../src/lib/contact-rate-limit", () => ({
  isContactRateLimited: mocks.rateLimited,
}));

import { POST } from "../src/app/api/contact/route";
import {
  contactResponseSchema,
  type ContactResponse,
} from "../src/lib/contact-contract";

const validPayload = {
  name: "Test Sender",
  email: "sender@example.com",
  inquiryType: "opportunity",
  subject: "Engineering opportunity",
  message: "Please contact me about your work.",
  website: "",
};

function makeRequest(
  payload: unknown,
  headers: Record<string, string> = {},
): Request {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-real-ip": "203.0.113.10",
      ...headers,
    },
    body: JSON.stringify(payload),
  });
}

async function getResponse(response: Response): Promise<ContactResponse> {
  return contactResponseSchema.parse(await response.json());
}

describe("POST /api/contact", () => {
  beforeEach(() => {
    vi.stubEnv("RESEND_API_KEY", "re_test_key");
    vi.stubEnv("CONTACT_FROM_EMAIL", "portfolio@example.com");
    vi.stubEnv("CONTACT_TO_EMAIL", "owner@example.com");
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://redis.example.com");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "test-token");
    mocks.sendEmail.mockResolvedValue({ data: { id: "email-id" }, error: null });
    mocks.rateLimited.mockResolvedValue(false);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.clearAllMocks();
  });

  it("validates the request and delivers email through the mocked provider", async () => {
    const response = await POST(makeRequest(validPayload));
    const result = await getResponse(response);

    expect(response.status).toBe(200);
    expect(result).toMatchObject({ ok: true });
    expect(mocks.sendEmail).toHaveBeenCalledWith(
      expect.objectContaining({
        from: "portfolio@example.com",
        to: ["owner@example.com"],
        replyTo: validPayload.email,
        subject: `Portfolio inquiry: ${validPayload.subject}`,
        text: expect.stringContaining(validPayload.subject),
      }),
    );
    expect(mocks.sendEmail).toHaveBeenCalledWith(
      expect.objectContaining({
        text: expect.stringContaining(validPayload.message),
      }),
    );
    expect(mocks.rateLimited).toHaveBeenCalledWith(
      expect.stringMatching(/^[a-f0-9]{64}$/),
      expect.objectContaining({ resendApiKey: "re_test_key" }),
    );
  });

  it("rejects malformed fields without sending email", async () => {
    const response = await POST(
      makeRequest({ ...validPayload, email: "recruiter@test" }),
    );

    expect(response.status).toBe(400);
    expect(await getResponse(response)).toMatchObject({
      ok: false,
      fieldErrors: { email: expect.any(String) },
    });
    expect(mocks.sendEmail).not.toHaveBeenCalled();
  });

  it("requires a single-line subject without sending email", async () => {
    const response = await POST(
      makeRequest({ ...validPayload, subject: "First line\nBcc: other@example.com" }),
    );

    expect(response.status).toBe(400);
    expect(await getResponse(response)).toMatchObject({
      ok: false,
      fieldErrors: { subject: expect.any(String) },
    });
    expect(mocks.sendEmail).not.toHaveBeenCalled();
  });

  it("enforces the request-size limit before parsing the body", async () => {
    const response = await POST(
      makeRequest(validPayload, { "content-length": "20000" }),
    );

    expect(response.status).toBe(413);
    expect(mocks.sendEmail).not.toHaveBeenCalled();
  });

  it("enforces the request-size limit when content length is not provided", async () => {
    const response = await POST(
      makeRequest({ ...validPayload, message: "x".repeat(17_000) }),
    );

    expect(response.status).toBe(413);
    expect(mocks.sendEmail).not.toHaveBeenCalled();
  });

  it("rejects non-JSON form submissions", async () => {
    const response = await POST(
      new Request("http://localhost/api/contact", {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded" },
        body: "email=sender%40example.com",
      }),
    );

    expect(response.status).toBe(415);
    expect(mocks.sendEmail).not.toHaveBeenCalled();
  });

  it("accepts a filled honeypot without sending email", async () => {
    const response = await POST(
      makeRequest({ ...validPayload, website: "spam.example" }),
    );

    expect(response.status).toBe(200);
    expect(await getResponse(response)).toMatchObject({ ok: true });
    expect(mocks.rateLimited).not.toHaveBeenCalled();
    expect(mocks.sendEmail).not.toHaveBeenCalled();
  });

  it("rejects submissions when the IP-based rate limit is reached", async () => {
    mocks.rateLimited.mockResolvedValue(true);
    const response = await POST(makeRequest(validPayload));

    expect(response.status).toBe(429);
    expect(mocks.sendEmail).not.toHaveBeenCalled();
  });

  it("returns a visitor-friendly availability error when delivery is unconfigured", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    const response = await POST(makeRequest(validPayload));

    expect(response.status).toBe(503);
    expect(await getResponse(response)).toMatchObject({
      ok: false,
      error: "The form is temporarily unavailable. Please email directly.",
    });
    expect(mocks.rateLimited).not.toHaveBeenCalled();
    expect(mocks.sendEmail).not.toHaveBeenCalled();
  });

  it("returns a delivery error when the provider rejects the message", async () => {
    mocks.sendEmail.mockResolvedValueOnce({
      data: null,
      error: new Error("provider failure"),
    });
    const response = await POST(makeRequest(validPayload));

    expect(response.status).toBe(502);
    expect(await getResponse(response)).toMatchObject({
      ok: false,
      error: expect.stringContaining("could not be sent"),
    });
  });
});
