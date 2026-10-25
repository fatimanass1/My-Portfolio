import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/**
 * Redirects "/" (and any path without a locale) to /en or /ar
 * based on the visitor's saved choice or browser language.
 */
export default createMiddleware(routing);

export const config = {
  // Skip API routes, Next internals and any file with an extension (images, pdf, …).
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
