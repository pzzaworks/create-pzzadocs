import { NextResponse, type NextRequest } from "next/server";

// Kept in sync with `baseUrl` in docs.config.ts. The config is not imported here
// because it is consumed by the server-only content source.
const BASE_URL = "/docs";
const MARKDOWN_ROUTE = "/llms.mdx";

/**
 * Serves the default `llm.markdownPath` URLs from the Markdown route handler:
 * `/docs.mdx` maps to `/llms.mdx` and `/docs/<slug>.mdx` to `/llms.mdx/<slug>`.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.endsWith(".mdx")) {
    const page = pathname.slice(0, -".mdx".length);
    if (page === BASE_URL || page.startsWith(`${BASE_URL}/`)) {
      const url = request.nextUrl.clone();
      url.pathname = `${MARKDOWN_ROUTE}${page.slice(BASE_URL.length)}`;
      return NextResponse.rewrite(url);
    }
  }
  return NextResponse.next();
}

export const config = {
  // Only `.mdx` URLs reach the proxy; every other request skips it.
  matcher: ["/((?!_next/|api/|llms\\.mdx/).*\\.mdx)"],
};
