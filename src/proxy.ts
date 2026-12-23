import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const intl = createMiddleware(routing);

/**
 * Serves English at "/" and Arabic at "/ar" ("/en" redirects to "/").
 * English is the default — the browser language is ignored, see i18n/routing.ts.
 */
export default function proxy(request: NextRequest) {
  // Case studies used to be shared as "/?case=loom"; they have their own pages now. (Not in next.config redirects:
  // those keep the old query in the new URL.)
  const slug = request.nextUrl.searchParams.get("case");
  const home = request.nextUrl.pathname.match(/^\/(ar)?$/);
  if (home && slug && /^[a-z0-9-]+$/.test(slug)) {
    return NextResponse.redirect(new URL(`${home[1] ? "/ar" : ""}/work/${slug}`, request.url), 308);
  }
  return intl(request);
}

export const config = {
  // Skip API routes, Next internals and any file with an extension (images, pdf, …).
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
