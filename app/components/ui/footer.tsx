import { Link } from "react-router";
import { ExternalLink } from "lucide-react";
import { bannerDesk } from "~/lib/banner-desk";

export function Footer() {
  return (
    <footer className="flex h-(--footer-height) w-full items-center border-t border-gray-700 bg-gray-900 no-print">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center gap-x-4 text-center text-xs text-gray-400 md:flex-row md:flex-wrap">
          <nav aria-label="정책 안내" className="flex items-center gap-3">
            <Link to="/privacy" className="font-medium text-white underline underline-offset-2 hover:text-sky-300">개인정보처리방침</Link>
            <Link to="/terms" className="text-gray-200 underline underline-offset-2 hover:text-sky-300">서비스 이용약관</Link>
            {bannerDesk && (
              <a href={bannerDesk.origin} target="_blank" rel="noopener" className="text-gray-200 underline underline-offset-2 hover:text-sky-300">
                광고 문의<span className="sr-only">(새 탭에서 열림)</span>
              </a>
            )}
          </nav>
          <p>
            건의 사항 및 문의:{" "}
            <a
              href="mailto:takeknowledge@naver.com"
              className="text-white hover:text-gray-300 underline transition-colors"
            >
              takeknowledge@naver.com
            </a>
          </p>
          <p>
            Copyright© TakeKnowledge<span className="hidden md:inline"> All rights reserved.</span>
            <span aria-hidden="true" className="mx-1.5 text-gray-600">·</span>
            <a
              href="https://takeknowledge-dev.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              title="TakeKnowledge 개발자 홈페이지 (새 탭)"
              className="inline-flex items-center gap-1 text-white underline underline-offset-2 transition-colors hover:text-sky-300"
            >
              개발자 홈페이지
              <ExternalLink aria-hidden="true" className="size-3" />
              <span className="sr-only">(새 탭에서 열림)</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
