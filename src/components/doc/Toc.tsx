"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/content";
import { scrollToTarget } from "@/lib/motion";

/**
 * 문서 내 목차 + 현재 섹션 표시
 * Cache Components 환경에서는 이전 페이지가 숨겨진 채로 DOM에 남을 수 있으므로
 * 항상 현재 문서 컨테이너(data-doc) 안에서만 제목을 찾습니다.
 */
export function Toc({ items, scope }: { items: TocItem[]; scope: string }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const root = document.querySelector(`[data-doc="${scope}"]`);
    if (!root) return;
    const headings = items
      .map((item) => root.querySelector<HTMLElement>(`[id="${item.id}"]`))
      .filter((el): el is HTMLElement => !!el);

    const onScroll = () => {
      let current = headings[0]?.id;
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= 120) current = heading.id;
      }
      // 문서 끝에 도달하면 마지막 항목을 활성화합니다.
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = headings[headings.length - 1]?.id ?? current;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items, scope]);

  if (items.length === 0) return null;

  return (
    <nav aria-label="이 페이지의 목차" className="text-[13px]">
      <p className="mb-3 font-mono text-[10.5px] tracking-[0.14em] text-faint">ON THIS PAGE</p>
      <ul className="space-y-0.5 border-l border-line">
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={(event) => {
                  const root = document.querySelector(`[data-doc="${scope}"]`);
                  const target = root?.querySelector<HTMLElement>(`[id="${item.id}"]`);
                  if (!target) return;
                  event.preventDefault();
                  scrollToTarget(target);
                  target.focus({ preventScroll: true });
                  history.replaceState(null, "", `#${item.id}`);
                  setActive(item.id);
                }}
                className={`-ml-px block border-l py-1.5 leading-snug transition-colors ${
                  item.level === 3 ? "pl-7" : "pl-4"
                } ${isActive ? "border-accent font-medium text-ink" : "border-transparent text-muted hover:text-ink"}`}
              >
                {item.text}
              </a>
            </li>
          );
        })}
      </ul>
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          scrollToTarget(0);
        }}
        className="mt-5 inline-block pl-4 text-xs text-faint hover:text-ink"
      >
        ↑ 맨 위로
      </a>
    </nav>
  );
}
