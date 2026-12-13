import { useEffect, useState } from "react";
import { bannerDesk } from "~/lib/banner-desk";
import { cn } from "~/lib/utils";

/**
 * 배너데스크 광고 자리. 게시 중인 광고가 있으면 이미지, 없으면 "광고 문의" 칸이 그려진다.
 * embed.js가 이 요소를 직접 고치므로 하이드레이션 충돌을 피하려고 마운트 뒤에만 그린다.
 */
export function BannerSlot({ id, className }: { id: string; className?: string }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    // SPA 이동으로 새로 생긴 자리는 embed.js에 다시 그려 달라고 알린다(스크립트가 아직이면 로드 시 그림).
    if (mounted) window.BannerDesk?.refresh();
  }, [mounted, id]);

  if (!bannerDesk || !mounted) return null;
  return (
    <aside aria-label="광고" className={cn("flex w-full justify-center no-print", className)}>
      <div data-banner-slot={id} />
    </aside>
  );
}
