"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger, getSmoother } from "@/lib/motion";

/**
 * 부드러운 스크롤 안에서는 CSS sticky가 동작하지 않으므로
 * ScrollTrigger pin으로 오른쪽 목차를 따라오게 합니다.
 */
export function PinnedAside({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const el = ref.current;
    const article = el?.closest("[data-doc]")?.querySelector("article");
    if (!el || !article || !getSmoother()) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 96px",
      endTrigger: article,
      end: () => `bottom ${96 + el.offsetHeight}px`,
      pin: true,
      pinSpacing: false,
      invalidateOnRefresh: true,
    });
    return () => st.kill();
  });
  return (
    <div ref={ref} className="sticky top-24 max-h-[calc(100dvh-120px)] overflow-y-auto">
      {children}
    </div>
  );
}
