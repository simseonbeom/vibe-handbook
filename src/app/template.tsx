"use client";

import { useRef } from "react";
import { useMotionChosen } from "@/lib/prefs";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, SplitText, getSmoother } from "@/lib/motion";

/**
 * 페이지 전환 애니메이션
 * template은 페이지가 바뀔 때마다 새로 그려지므로, 새 내용이 화면에 그려지기 직전에
 * 같은 순간에 애니메이션을 준비할 수 있습니다(이전 내용이 번쩍 보이거나 늦게 숨는 일 없음).
 */
const REVEAL = [
  "[data-reveal]",
  "[data-doc] article > :not(header):not(nav)",
  "[data-doc] article > ol > li",
  "[data-doc] article dl > div",
  "[data-doc] article section > :not(h2)",
  "[data-doc] article section > div > *",
  "[data-doc] article section > h2",
  "[data-doc] nav[aria-label='이전 / 다음 문서'] > *",
].join(",");

const EASE = "power3.out";

/** 마스크 상자가 g · y · p 같은 글자 아랫부분을 자르지 않도록 위아래 여유를 줍니다(자리는 그대로). */
function roomy(self: SplitText) {
  gsap.set(self.masks, { paddingTop: "0.08em", marginTop: "-0.08em", paddingBottom: "0.22em", marginBottom: "-0.22em" });
}

function innermost(list: HTMLElement[]) {
  return list.filter((el) => !list.some((other) => other !== el && el.contains(other)));
}

export default function Template({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  // 같은 종류의 페이지끼리(영상 → 영상) 옮길 때도 새로 그리도록 주소를 key로 씁니다.
  const pathname = usePathname();
  const motion = useMotionChosen();
  const lastPath = useRef<string | null>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const main = document.getElementById("main");

      // 새 페이지는 그리기 전에 맨 위로 바로 옮깁니다(부드러운 스크롤이 위로 미끄러지는 것 방지).
      const smoother = getSmoother();
      const moved = lastPath.current !== pathname;
      lastPath.current = pathname;
      if (moved && !location.hash) {
        if (smoother) smoother.scrollTop(0);
        else window.scrollTo(0, 0);
      }

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!motion) return;
        const start = performance.now();
        const header = el.querySelector<HTMLElement>("[data-doc] article > header");
        const h1 = header?.querySelector("h1");

        // 1) 페이지 전체가 살짝 떠오르며 나타납니다.
        gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.45, ease: "power1.out" });

        // 2) 큰 제목은 줄 단위로 올라옵니다. 글꼴이 늦게 와도 줄을 다시 나눕니다.
        if (h1) {
          SplitText.create(h1, {
            type: "lines",
            mask: "lines",
            linesClass: "split-line",
            autoSplit: true,
            onSplit: (self) =>
              (roomy(self),
              gsap.from(self.lines, { yPercent: 125, duration: 0.8, ease: EASE, stagger: 0.07, delay: 0.05 })),
          });
        }
        if (header) {
          const rest = Array.from(header.children).filter((c) => c !== h1);
          gsap.from(rest, { autoAlpha: 0, y: 12, duration: 0.7, ease: EASE, stagger: 0.06, delay: 0.18 });
        }

        // 3) 홈 히어로
        el.querySelectorAll<HTMLElement>("[data-split='chars']").forEach((t) =>
          SplitText.create(t, {
            type: "lines,chars",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) =>
              (roomy(self),
              gsap.from(self.chars, { yPercent: 130, duration: 0.85, ease: "power4.out", stagger: 0.018, delay: 0.1 })),
          }),
        );
        el.querySelectorAll<HTMLElement>("[data-split='words']").forEach((t) =>
          SplitText.create(t, {
            type: "words",
            mask: "words",
            autoSplit: true,
            onSplit: (self) =>
              (roomy(self),
              gsap.from(self.words, { yPercent: 130, duration: 0.8, ease: EASE, stagger: 0.05, delay: 0.45 })),
          }),
        );
        el.querySelectorAll<HTMLElement>("[data-intro]").forEach((t) =>
          gsap.from(t, { autoAlpha: 0, y: 14, duration: 0.75, ease: EASE, delay: 0.55 + Number(t.dataset.intro || 0) * 0.07 }),
        );
        el.querySelectorAll<HTMLElement>("[data-count]").forEach((t) => {
          const obj = { v: 0 };
          gsap.to(obj, {
            v: Number(t.dataset.count),
            duration: 1.4,
            ease: "power2.out",
            delay: 0.6,
            onUpdate: () => (t.textContent = Math.round(obj.v).toLocaleString("ko-KR")),
          });
        });

        // 4) 스크롤 등장: 첫 화면에 이미 보이는 것은 제목 다음 순서로 이어서 나옵니다.
        const targets = innermost(gsap.utils.toArray<HTMLElement>(REVEAL, el)).filter(
          (t) => !header?.contains(t) && !t.closest("[data-split],[data-intro]"),
        );
        gsap.set(targets, { autoAlpha: 0, y: 16 });
        ScrollTrigger.batch(targets, {
          start: "top 94%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              ease: EASE,
              stagger: 0.06,
              delay: performance.now() - start < 400 ? 0.3 : 0,
              overwrite: true,
            }),
        });

        el.querySelectorAll<HTMLElement>("[data-rule]").forEach((t) =>
          gsap.from(t, {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 1.2,
            ease: "power3.inOut",
            scrollTrigger: { trigger: t, start: "top 92%", once: true },
          }),
        );
      });

      if (main) gsap.set(main, { autoAlpha: 1 });
      ScrollTrigger.refresh();
      return () => mm.revert();
    },
    { scope: root, dependencies: [pathname, motion], revertOnUpdate: true },
  );

  return (
    <div key={pathname} ref={root} className="motion-page">
      {children}
    </div>
  );
}
