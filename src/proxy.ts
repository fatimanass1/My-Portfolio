import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/**
 * Serves English at "/" and Arabic at "/ar" ("/en" redirects to "/").
 * English is the default — the browser language is ignored, see i18n/routing.ts.
 */
export default createMiddleware(routing);

export const config = {
  // Skip API routes, Next internals and any file with an extension (images, pdf, …).
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
