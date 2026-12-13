import { useEffect, useState } from "react";
import { Users } from "lucide-react";
import { bannerDesk, type SiteStats } from "~/lib/banner-desk";
import { cn } from "~/lib/utils";

const fmt = (n: number) => n.toLocaleString("ko-KR");

/** 배너데스크가 집계한 오늘/누적 방문자 수. 불러오지 못하면 아무것도 그리지 않는다. */
export function VisitorStats({ className }: { className?: string }) {
  const [stats, setStats] = useState<SiteStats | null>(null);

  useEffect(() => {
    if (!bannerDesk) return;
    const controller = new AbortController();
    fetch(`${bannerDesk.origin}/api/stats/${bannerDesk.site}`, { signal: controller.signal, credentials: "omit" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: SiteStats | null) => {
        if (data && typeof data.today === "number" && typeof data.total === "number") setStats(data);
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  if (!stats) return null;
  return (
    <p
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-gray-700 bg-gray-800/80 px-3 py-1 text-xs text-gray-300",
        className
      )}
      aria-label={`오늘 방문자 ${fmt(stats.today)}명, 누적 방문자 ${fmt(stats.total)}명`}
    >
      <Users aria-hidden="true" className="size-3.5 text-sky-300" />
      <span>
        오늘 <strong className="font-semibold text-white">{fmt(stats.today)}</strong>
      </span>
      <span aria-hidden="true" className="text-gray-600">·</span>
      <span>
        누적 <strong className="font-semibold text-white">{fmt(stats.total)}</strong>
      </span>
    </p>
  );
}
