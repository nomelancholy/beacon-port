import type { Route } from "./+types/home";
import { data as routeData, Link } from "react-router";
import { Button } from "../components/ui/button";
import { TypingAnimation } from "../components/ui/typing-animation";
import { FeatureExamples } from "../components/feature-examples";
import { createSupabaseServerClient } from "~/supabase/server";
import { SocialLoginButtons } from "../features/auth/components/social-login-buttons";
import { VisitorStats } from "../components/visitor-stats";
import { BannerSlot } from "../components/banner-slot";
import { BANNER_SLOTS } from "~/lib/banner-desk";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Beacon Port - 온라인에서 쓰고 링크로 보내는 이력서" },
    {
      name: "description",
      content: "이력서를 온라인에서 쓰고 고친 뒤 링크로 보내거나 PDF 파일로 저장하세요. 무료로 시작할 수 있습니다.",
    },
  ];
}

export const loader = async ({ request }: Route.LoaderArgs) => {
  const headers = new Headers();
  const supabase = createSupabaseServerClient(request, headers);
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return routeData({ isAuthenticated: !!user }, { headers });
};

export default function Home({ loaderData }: Route.ComponentProps) {
  const { isAuthenticated } = loaderData;
  return (
    <div className="flex min-h-page w-full flex-col bg-gray-900 text-white">
      <header className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-x-4 px-5 pt-3 sm:px-8">
        {/* 글자가 입력되는 동안 옆 요소가 밀리지 않도록 폭을 고정 */}
        <div className="w-40" role="img" aria-label="Beacon Port">
          <TypingAnimation
            aria-hidden="true"
            className="text-xl leading-10 font-bold whitespace-nowrap"
            startOnView={false}
          >
            BEACON PORT
          </TypingAnimation>
        </div>
        {/* 오늘/누적 방문자: 모바일에서는 로고 아래 줄 */}
        <VisitorStats className="order-last sm:order-none" />
        {/* TODO: 둘러보기 기능 추가 */}
        <nav aria-label="주 메뉴" className="ml-auto">
          <Link
            to={isAuthenticated ? "/my-resume" : "/login"}
            className="inline-flex h-11 items-center rounded-md text-sm font-medium hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300"
          >
            {isAuthenticated ? "나의 이력서" : "로그인/회원가입"}
          </Link>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center gap-10 px-5 pt-5 pb-10 sm:px-8 lg:py-6">
        <div className="grid items-center gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
          <div>
            <h1 className="text-[2rem] leading-tight font-bold sm:text-5xl sm:leading-tight">
              온라인에서 쓰고,
              <br />
              링크로 보내는 이력서
            </h1>
            <p className="mt-3 text-base leading-relaxed text-gray-300 sm:text-lg">
              이력서 작성부터 수정, 전달까지 Beacon Port에서 무료로 해결하세요.
            </p>
          </div>

          {isAuthenticated ? (
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Button asChild className="h-12 bg-white px-6 text-gray-900 hover:bg-gray-200">
                <Link to="/add-resume">새 이력서 쓰기</Link>
              </Button>
              <Button asChild variant="outline" className="h-12 border-gray-600 bg-gray-800 px-6 text-white hover:bg-gray-700 hover:text-white">
                <Link to="/my-resume">나의 이력서 보기</Link>
              </Button>
            </div>
          ) : (
            <div>
              <SocialLoginButtons mode="login" action="/login" label="시작하기" />
              <p className="mt-3 text-center text-sm text-gray-300">
                새 이력서는 비공개로 저장됩니다.{" "}
                <Link to="/login" className="inline-block py-1 text-white underline underline-offset-4 hover:text-sky-300">
                  이메일로 로그인
                </Link>
              </p>
            </div>
          )}
        </div>

        <FeatureExamples />
      </main>

      <BannerSlot id={BANNER_SLOTS.homeBottom} className="px-4 pb-4" />
    </div>
  );
}
