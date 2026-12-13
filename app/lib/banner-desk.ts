/**
 * 배너데스크(banner-management/banner-desk) 연동 설정.
 * VITE_BANNER_DESK_URL이 없으면 방문자 집계·배너·광고 문의 링크가 모두 꺼진다.
 */
const rawUrl = (import.meta.env.VITE_BANNER_DESK_URL as string | undefined)?.trim();

export const bannerDesk = rawUrl
  ? {
      origin: rawUrl.replace(/\/+$/, ""),
      site: (import.meta.env.VITE_BANNER_DESK_SITE as string | undefined)?.trim() || "beacon-port",
    }
  : null;

/** 배너데스크 관리자 화면에서 만들 자리 ID와 일치해야 한다. */
export const BANNER_SLOTS = {
  homeBottom: "beacon-home-bottom",
  resumeBottom: "beacon-resume-bottom",
} as const;

export type SiteStats = { today: number; todayViews: number; total: number; totalViews: number };

declare global {
  interface Window {
    BannerDesk?: { refresh: () => void };
  }
}
