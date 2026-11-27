import { NextResponse, type NextRequest } from "next/server";
export function proxy(request: NextRequest) {
  const lang = request.nextUrl.searchParams.get("lang");
  if (lang !== "es" && lang !== "en") return NextResponse.next();
  request.cookies.set("terra_lang", lang);
  const response = NextResponse.next({ request: { headers: request.headers } });
  response.cookies.set("terra_lang", lang, {
    path: "/",
    sameSite: "lax",
    maxAge: 31536000,
  });
  return response;
}
export const config = {
  matcher: ["/((?!_next|media|icon.svg|sitemap.xml|robots.txt).*)"],
};
