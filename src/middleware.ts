import { NextResponse, type NextRequest } from "next/server";

/*
  서비스 종료(2026-12-04).

  남겨 두는 것은 종료 안내, 정책 문서, 그리고 회원이 직접 데이터를 지울 수
  있게 하는 로그인·계정 삭제뿐이다. 나머지 화면은 종료 안내로 보내고, API 는
  410 으로 끊어 AI·쿠팡 호출 비용이 더 나가지 않게 한다.
  다시 열려면 SERVICE_ENDED 를 false 로 바꾸면 된다.

  이 프로젝트는 src/app 을 쓰므로 Next.js 는 이 파일만 읽는다.
  저장소 맨 위의 middleware.ts 는 그동안 한 번도 실행되지 않았다.
*/
const SERVICE_ENDED = true;
const OPEN_PAGES = ["/closed", "/privacy", "/terms", "/refund", "/account/delete", "/login", "/auth/"];
const OPEN_FILES = ["/robots.txt", "/manifest.webmanifest"];
const OPEN_APIS = ["/api/auth/"];

function isOpen(pathname: string, prefixes: string[]) {
  return prefixes.some((prefix) =>
    prefix.endsWith("/")
      ? pathname.startsWith(prefix)
      : pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

export function middleware(request: NextRequest) {
  if (!SERVICE_ENDED) return NextResponse.next();
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/api/")) {
    if (isOpen(pathname, OPEN_APIS)) return NextResponse.next();
    return NextResponse.json({ ok: false, code: "SERVICE_ENDED" }, { status: 410 });
  }
  if (isOpen(pathname, OPEN_PAGES) || OPEN_FILES.includes(pathname)) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = "/closed";
  url.search = "";
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
