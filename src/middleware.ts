import { NextResponse, type NextRequest } from "next/server";
import { resolveSubdomainPortfolioRewrite } from "@/lib/subdomain-router";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/login" || pathname === "/signup") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  const host = request.headers.get("host") ?? "";
  const rewritePath = resolveSubdomainPortfolioRewrite(host, pathname);

  if (rewritePath) {
    const url = request.nextUrl.clone();
    url.pathname = rewritePath;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
