"use client";

import { useChecklist, useHydrated } from "@/lib/storage";
import { Icon } from "@/components/ui/Icon";
import { Rich } from "@/components/ui/Rich";

/** 실제로 체크할 수 있는 체크리스트. 상태는 브라우저 localStorage에 저장됩니다. */
export function Checklist({
  id,
  title,
  items,
  track,
}: {
  id: string;
  title?: string;
  track?: boolean;
  items: { id: string; text: string; hint?: string }[];
}) {
  const [checked, setChecked] = useChecklist(id);
  const hydrated = useHydrated();
  const valid = hydrated ? checked.filter((c) => items.some((i) => i.id === c)) : [];
  const done = valid.length;
  const percent = Math.round((done / items.length) * 100);

  const toggle = (itemId: string) =>
    setChecked((prev) => (prev.includes(itemId) ? prev.filter((c) => c !== itemId) : [...prev, itemId]));

  return (
    <section className="my-8 overflow-hidden rounded-md border border-line bg-canvas" aria-label={title ?? "체크리스트"}>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-line bg-subtle/60 px-5 py-3.5">
        <p className="text-sm font-semibold">{title ?? "체크리스트"}</p>
        {track && (
          <span className="rounded-full border border-line bg-canvas px-2 py-0.5 font-mono text-[10px] tracking-wider text-muted">
            전체 진행률에 반영
          </span>
        )}
        <div className="ml-auto flex items-center gap-3">
          <span
            className="h-1 w-24 overflow-hidden rounded-full bg-line"
            role="progressbar"
            aria-label={`${title ?? "체크리스트"} 진행률`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
          >
            <span className="block h-full bg-accent transition-[width]" style={{ width: `${percent}%` }} />
          </span>
          <span className="font-mono text-xs tabular text-muted" aria-live="polite">
            {done}/{items.length}
          </span>
        </div>
      </div>
      <ul className="divide-y divide-line">
        {items.map((item) => {
          const isChecked = valid.includes(item.id);
          const inputId = `chk-${id}-${item.id}`;
          return (
            <li key={item.id}>
              <label
                htmlFor={inputId}
                className="flex cursor-pointer items-start gap-3.5 px-5 py-3.5 transition-colors hover:bg-subtle/60"
              >
                <input
                  id={inputId}
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggle(item.id)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`mt-0.5 grid size-[18px] shrink-0 place-items-center rounded-[4px] border transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent ${
                    isChecked ? "border-ink bg-ink text-on-ink" : "border-line-strong bg-canvas"
                  }`}
                >
                  {isChecked && <Icon name="check" size={13} strokeWidth={2.5} />}
                </span>
                <span className="min-w-0">
                  <span className={`block text-[14.5px] leading-relaxed ${isChecked ? "text-muted line-through decoration-line-strong" : "text-ink"}`}>
                    <Rich text={item.text} />
                  </span>
                  {item.hint && (
                    <span className="mt-0.5 block text-[12.5px] leading-relaxed text-muted">
                      <Rich text={item.hint} />
                    </span>
                  )}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
      <div className="no-print flex items-center justify-between gap-3 border-t border-line px-5 py-2.5 text-[12px] text-faint">
        <span>체크 상태는 이 브라우저에만 저장되며 다른 기기와 동기화되지 않습니다.</span>
        {done > 0 && (
          <button
            type="button"
            onClick={() => setChecked([])}
            className="shrink-0 underline underline-offset-2 hover:text-ink"
          >
            초기화
          </button>
        )}
      </div>
    </section>
  );
}
