import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const GONE_PATHS = new Set(["/annonce/nextech"]);

function normalizePath(pathname: string) {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

export function proxy(request: NextRequest) {
  const path = normalizePath(request.nextUrl.pathname);
  if (!GONE_PATHS.has(path)) {
    return NextResponse.next();
  }

  const goneUrl = request.nextUrl.clone();
  goneUrl.pathname = "/contenu-retire";
  const response = NextResponse.rewrite(goneUrl, { status: 410 });
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Cache-Control", "public, max-age=0, must-revalidate");
  return response;
}

export const config = {
  matcher: ["/annonce/nextech", "/annonce/nextech/"],
};
