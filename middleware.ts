import createMiddleware from "next-intl/middleware";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { routing } from "./lib/routing";

const intlMiddleware = createMiddleware(routing);

const ASHSIM_ORIGIN = "https://ashsim.asheriv.com";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/**
 * Do not serve AshSIM from www. A 308, meta refresh, and Clear-Site-Data
 * reload all lose the URL hash (register → accept-invite JWT lives in
 * location.hash). Bounce with JS only so the hash is appended on the real
 * host. No-JS browsers get a manual link (query only; hash is never sent
 * to the server).
 */
function redirectAshsim(req: NextRequest, pathname: string) {
  const targetPath =
    pathname === "/ashsim" || pathname === "/sim" ? "/ashsim/" : pathname.replace(/^\/sim/, "/ashsim");
  const dest = `${ASHSIM_ORIGIN}${targetPath}${req.nextUrl.search}`;
  const safeDest = escapeHtml(dest);
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>AshSIM</title>
  <script>
    (function () {
      var path = location.pathname.replace(/^\\/sim(?=\\/|$)/, "/ashsim");
      if (path === "/ashsim" || path === "/sim") path = "/ashsim/";
      var dest = ${JSON.stringify(ASHSIM_ORIGIN)} + path + location.search + location.hash;
      var a = document.getElementById("continue");
      if (a) a.setAttribute("href", dest);
      location.replace(dest);
    })();
  </script>
</head>
<body style="font-family:system-ui,sans-serif;padding:24px;color:#111827">
  <p>Opening AshSIM…</p>
  <p><a id="continue" href="${safeDest}">Continue to AshSIM</a></p>
</body>
</html>`;
  return new NextResponse(html, {
    status: 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      "x-ashsim-redirect": "hash-bounce",
    },
  });
}

export default function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname === "/ashsim" || pathname.startsWith("/ashsim/")) {
    return redirectAshsim(req, pathname);
  }
  if (pathname === "/sim" || pathname.startsWith("/sim/")) {
    return redirectAshsim(req, pathname);
  }

  // FAZ 8 apex aliases (no locale prefix)
  if (pathname === "/demo-request") {
    const url = req.nextUrl.clone();
    url.pathname = "/en/demo-request";
    return NextResponse.redirect(url);
  }
  if (pathname === "/demo-talebi") {
    const url = req.nextUrl.clone();
    url.pathname = "/tr/demo-request";
    return NextResponse.redirect(url);
  }
  if (pathname === "/privacy") {
    const url = req.nextUrl.clone();
    url.pathname = "/en/privacy";
    return NextResponse.redirect(url);
  }
  if (pathname === "/unsubscribe") {
    const url = req.nextUrl.clone();
    url.pathname = "/en/unsubscribe";
    return NextResponse.redirect(url);
  }
  if (pathname === "/mrv-check") {
    const url = req.nextUrl.clone();
    url.pathname = "/en/mrv-check";
    return NextResponse.redirect(url);
  }

  return intlMiddleware(req);
}

export const config = {
  matcher: [
    "/",
    "/(tr|en)/:path*",
    "/ashsim",
    "/ashsim/:path*",
    "/sim",
    "/sim/:path*",
    "/demo-request",
    "/demo-talebi",
    "/privacy",
    "/unsubscribe",
    "/mrv-check",
  ],
};
