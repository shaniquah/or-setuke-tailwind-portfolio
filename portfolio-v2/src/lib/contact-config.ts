import { z } from "zod";

const contactEnvironmentSchema = z.object({
  RESEND_API_KEY: z.string().trim().min(1),
  CONTACT_FROM_EMAIL: z.email(),
  CONTACT_TO_EMAIL: z.email(),
  UPSTASH_REDIS_REST_URL: z
    .url()
    .refine((value) => new URL(value).protocol === "https:"),
  UPSTASH_REDIS_REST_TOKEN: z.string().trim().min(1),
});

export type ContactConfig = {
  resendApiKey: string;
  fromEmail: string;
  toEmail: string;
  redisUrl: string;
  redisToken: string;
};

export function getContactConfig(): ContactConfig | null {
  const result = contactEnvironmentSchema.safeParse(process.env);

  if (!result.success) {
    return null;
  }

  return {
    resendApiKey: result.data.RESEND_API_KEY,
    fromEmail: result.data.CONTACT_FROM_EMAIL,
    toEmail: result.data.CONTACT_TO_EMAIL,
    redisUrl: result.data.UPSTASH_REDIS_REST_URL,
    redisToken: result.data.UPSTASH_REDIS_REST_TOKEN,
  };
}
