import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

import type { ContactConfig } from "./contact-config";

let limiter: Ratelimit | undefined;
let limiterConfig: Pick<ContactConfig, "redisUrl" | "redisToken"> | undefined;

export async function isContactRateLimited(
  key: string,
  config: ContactConfig,
): Promise<boolean> {
  if (
    !limiter ||
    limiterConfig?.redisUrl !== config.redisUrl ||
    limiterConfig.redisToken !== config.redisToken
  ) {
    limiter = new Ratelimit({
      redis: new Redis({
        url: config.redisUrl,
        token: config.redisToken,
      }),
      limiter: Ratelimit.slidingWindow(5, "1 h"),
      prefix: "portfolio-v2:contact",
    });
    limiterConfig = {
      redisUrl: config.redisUrl,
      redisToken: config.redisToken,
    };
  }

  const result = await limiter.limit(key);
  return !result.success;
}
