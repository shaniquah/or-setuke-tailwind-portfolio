import { z } from "zod";

export const contactInquiryTypeSchema = z.enum([
  "opportunity",
  "collaboration",
  "technical",
  "speaking",
  "other",
]);

export const contactRequestSchema = z
  .object({
    name: z.string().trim().min(1).max(100),
    email: z
      .email()
      .max(254)
      .refine(
        (value) => value.slice(value.lastIndexOf("@")).includes("."),
        "Enter an email address with a domain suffix.",
      ),
    inquiryType: contactInquiryTypeSchema,
    subject: z
      .string()
      .trim()
      .min(1)
      .max(150)
      .refine((value) => !/[\r\n]/.test(value), "Enter a one-line subject."),
    message: z.string().trim().min(1).max(5_000),
    website: z.string().max(200).optional().default(""),
  })
  .strict();

export const contactResponseSchema = z.discriminatedUnion("ok", [
  z.object({
    ok: z.literal(true),
    message: z.string(),
  }),
  z.object({
    ok: z.literal(false),
    error: z.string(),
    fieldErrors: z
      .partialRecord(
        z.enum(["name", "email", "inquiryType", "subject", "message"]),
        z.string(),
      )
      .optional(),
  }),
]);

export type ContactRequest = z.infer<typeof contactRequestSchema>;
export type ContactField =
  | "name"
  | "email"
  | "inquiryType"
  | "subject"
  | "message";
export type ContactResponse = z.infer<typeof contactResponseSchema>;
