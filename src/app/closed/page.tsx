import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "서비스 종료 안내",
  robots: { index: false },
};

/**
 * 서비스 종료 안내.
 *
 * 2026-12-04 에 서비스를 접었다. middleware.ts 가 남겨 둔 몇 화면을 빼고
 * 모든 주소를 이 화면으로 보낸다. 토스 미니앱과 안드로이드 앱도 이 사이트를
 * 띄우므로, 스토어에서 내려가기 전까지는 앱 사용자도 이 안내를 보게 된다.
 */
export default function ServiceClosedPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col justify-center px-6 py-20">
      <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
        ChoiceFlow 서비스를 종료했어요
      </h1>
      <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
        2026년 12월 4일부로 추천 서비스 제공을 마쳤습니다. 그동안 이용해 주셔서
        진심으로 감사합니다.
      </p>

      <section className="mt-8 rounded-2xl border border-border bg-white p-5 text-[14px] leading-relaxed text-foreground">
        <h2 className="font-semibold">개인정보는 이렇게 처리해요</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>회원 정보와 추천·이용 기록은 2026년 12월 9일까지 모두 파기합니다.</li>
          <li>
            그 전에 직접 지우고 싶으시면{" "}
            <Link href="/account/delete" className="font-semibold text-primary underline underline-offset-4">
              계정 및 데이터 삭제
            </Link>
            에서 바로 삭제할 수 있어요.
          </li>
        </ul>
      </section>

      <p className="mt-8 text-[13px] text-muted-foreground">
        문의:{" "}
        <a href="mailto:support@ymstudio.co.kr" className="underline underline-offset-4">
          support@ymstudio.co.kr
        </a>
        {" · "}
        <Link href="/privacy" className="underline underline-offset-4">
          개인정보처리방침
        </Link>
        {" · "}
        <Link href="/terms" className="underline underline-offset-4">
          이용약관
        </Link>
      </p>
    </div>
  );
}
