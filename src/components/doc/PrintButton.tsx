"use client";

import { Icon } from "@/components/ui/Icon";

/** 지금 페이지를 인쇄하거나 PDF로 저장합니다(브라우저 인쇄 창). */
export function PrintButton({ label = "인쇄 · PDF로 저장" }: { label?: string }) {
  return (
    <button
      type="button"
      data-magnetic
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-2 rounded-md border border-ink bg-ink px-4 py-2.5 text-[13.5px] font-semibold text-on-ink transition-colors hover:bg-ink-2"
    >
      <Icon name="print" size={15} />
      {label}
    </button>
  );
}
