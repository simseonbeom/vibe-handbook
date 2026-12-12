"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger, getSmoother } from "@/lib/motion";
import { useMotionChosen } from "@/lib/prefs";

/**
 * 부드러운 스크롤 안에서는 CSS sticky가 동작하지 않으므로
 * ScrollTrigger pin으로 오른쪽 목차를 따라오게 합니다.
 */
export function PinnedAside({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const motion = useMotionChosen();
  useGSAP(
    () => {
      let st: ScrollTrigger | undefined;
      // 부드러운 스크롤은 바깥(부모) 컴포넌트가 만들므로, 그다음 프레임에 확인합니다.
      const raf = requestAnimationFrame(() => {
        const el = ref.current;
        const article = el?.closest("[data-doc]")?.querySelector("article");
        if (!el || !article || !getSmoother()) return;
        st = ScrollTrigger.create({
          trigger: el,
          start: "top 96px",
          endTrigger: article,
          end: () => `bottom ${96 + el.offsetHeight}px`,
          pin: true,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });
      });
      return () => {
        cancelAnimationFrame(raf);
        st?.kill();
      };
    },
    { dependencies: [motion], revertOnUpdate: true },
  );
  return (
    <div ref={ref} className="sticky top-24 max-h-[calc(100dvh-120px)] overflow-y-auto">
      {children}
    </div>
  );
}
