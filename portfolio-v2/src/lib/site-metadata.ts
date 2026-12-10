export const siteUrl = "https://or-setuke.vercel.app";
// Only the explicitly identified production deployment is indexable.
export const isPublicProduction = process.env.VERCEL_ENV === "production" && process.env.VERCEL_PROJECT_PRODUCTION_URL === "or-setuke.vercel.app";
