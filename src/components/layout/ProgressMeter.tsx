"use client";

import Link from "next/link";
import { useChecklistCounts, useHydrated } from "@/lib/storage";
import type { TrackedChecklist } from "@/content";

/**
 * 전체 프로젝트 진행률
 * 주차별 완료 체크리스트 + 최종 제출 체크리스트의 체크 수를 합산합니다.
 */
export function ProgressMeter({
  checklists,
  variant = "sidebar",
}: {
  checklists: TrackedChecklist[];
  variant?: "sidebar" | "full";
}) {
  const hydrated = useHydrated();
  const counts = useChecklistCounts(checklists.map((c) => c.id));
  const rows = checklists.map((list, i) => {
    const valid = new Set(list.itemIds);
    const done = counts[i].checked.filter((id) => valid.has(id)).length;
    return { ...list, done, total: list.itemIds.length };
  });
  const done = rows.reduce((sum, r) => sum + r.done, 0);
  const total = rows.reduce((sum, r) => sum + r.total, 0);
  const percent = total ? Math.round((done / total) * 100) : 0;
  const shown = hydrated ? percent : 0;

  if (variant === "sidebar") {
    return (
      <div className="rounded-md border border-line bg-canvas p-3">
        <div className="flex items-baseline justify-between">
          <p className="font-mono text-[10.5px] tracking-[0.14em] text-faint">PROGRESS</p>
          <p className="font-mono text-xs font-medium tabular">{shown}%</p>
        </div>
        <div
          role="progressbar"
          aria-label="전체 강의 진행률"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={shown}
          className="mt-2 h-1 overflow-hidden rounded-full bg-subtle"
        >
          <div className="h-full bg-accent transition-[width] duration-500" style={{ width: `${shown}%` }} />
        </div>
        <p className="mt-2 text-[11.5px] text-muted">
          할 수 있게 된 것 {hydrated ? done : 0}/{total}개
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-md border border-line bg-canvas">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line p-5">
        <div>
          <p className="font-mono text-[11px] tracking-[0.14em] text-faint">COURSE PROGRESS</p>
          <p className="mt-1 text-sm text-muted">영상마다 할 수 있게 된 것을 체크한 만큼 올라갑니다.</p>
        </div>
        <p className="font-mono text-4xl font-semibold tracking-tight tabular">{shown}%</p>
      </div>
      <ul className="divide-y divide-line">
        {rows.map((row) => {
          const p = row.total ? Math.round((row.done / row.total) * 100) : 0;
          return (
            <li key={row.id}>
              <Link href={row.href} className="flex items-center gap-4 px-5 py-3 text-sm hover:bg-subtle">
                <span className="w-44 shrink-0 truncate font-medium">{row.title}</span>
                <span className="h-1 flex-1 overflow-hidden rounded-full bg-subtle" aria-hidden="true">
                  <span className="block h-full bg-ink" style={{ width: `${hydrated ? p : 0}%` }} />
                </span>
                <span className="w-14 text-right font-mono text-xs text-muted tabular">
                  {hydrated ? row.done : 0}/{row.total}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
