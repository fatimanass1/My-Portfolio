/**
 * True on Vercel PREVIEW (and development) deployments, false in production and everywhere that is not Vercel
 * (VERCEL_ENV is only set by Vercel). Server-side only: previews must not be indexed and must not report analytics.
 */
export const isPreviewDeployment = process.env.VERCEL_ENV !== undefined && process.env.VERCEL_ENV !== "production";
