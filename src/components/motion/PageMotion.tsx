"use client";

import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, SplitText, EASE } from "@/lib/motion";

/** 하나씩 드러낼 요소: 문서 본문의 블록, 파트, 목록 행, 표시해 둔 요소 */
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

/** 다른 대상을 품은 상자는 빼고 가장 안쪽 요소만 움직입니다. */
function innermost(list: HTMLElement[]) {
  const set = new Set(list);
  return list.filter((el) => {
    for (const other of set) if (other !== el && el.contains(other)) return false;
    return true;
  });
}

export function PageMotion() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const main = document.getElementById("main");
        if (!main) return;
        const splits: SplitText[] = [];

        /* 1) 문서 머리: 작은 제목 → 큰 제목(줄 단위로 올라옴) → 요약 → 정보 */
        const header = main.querySelector<HTMLElement>("[data-doc] article > header");
        if (header) {
          const h1 = header.querySelector("h1");
          const tl = gsap.timeline({ defaults: { ease: EASE } });
          const rest = Array.from(header.children).filter((c) => c !== h1);
          if (h1) {
            const split = SplitText.create(h1, { type: "lines", mask: "lines", linesClass: "split-line" });
            splits.push(split);
            tl.from(split.lines, { yPercent: 105, duration: 0.9, stagger: 0.08 }, 0);
          }
          tl.from(rest, { autoAlpha: 0, y: 14, duration: 0.7, stagger: 0.08 }, 0.15);
        }

        /* 2) 홈 히어로: 글자 단위로 올라오는 제목 */
        main.querySelectorAll<HTMLElement>("[data-split='chars']").forEach((el) => {
          const split = SplitText.create(el, { type: "lines,chars", mask: "lines" });
          splits.push(split);
          gsap.from(split.chars, { yPercent: 110, duration: 1, ease: "power4.out", stagger: 0.022, delay: 0.1 });
        });
        main.querySelectorAll<HTMLElement>("[data-split='words']").forEach((el) => {
          const split = SplitText.create(el, { type: "words", mask: "words" });
          splits.push(split);
          gsap.from(split.words, { yPercent: 110, duration: 0.8, ease: EASE, stagger: 0.06, delay: 0.55 });
        });
        main.querySelectorAll<HTMLElement>("[data-intro]").forEach((el) => {
          gsap.from(el, { autoAlpha: 0, y: 18, duration: 0.8, ease: EASE, delay: 0.7 + Number(el.dataset.intro || 0) * 0.08 });
        });

        /* 3) 숫자 세기: "36편", "180개" 같은 값의 숫자 부분 */
        main.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
          const target = Number(el.dataset.count);
          const obj = { v: 0 };
          gsap.to(obj, {
            v: target,
            duration: 1.4,
            ease: "power2.out",
            delay: 0.6,
            onUpdate: () => (el.textContent = Math.round(obj.v).toLocaleString("ko-KR")),
          });
        });

        /* 4) 스크롤하면 아래에서 차례로 드러나기 */
        const targets = innermost(gsap.utils.toArray<HTMLElement>(REVEAL, main)).filter(
          (el) => !header?.contains(el) && !el.closest("[data-split],[data-intro]"),
        );
        gsap.set(targets, { autoAlpha: 0, y: 26 });
        ScrollTrigger.batch(targets, {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.8, ease: EASE, stagger: 0.07, overwrite: true }),
        });

        /* 5) 굵은 선이 왼쪽에서 그어지는 섹션 머리 */
        main.querySelectorAll<HTMLElement>("[data-rule]").forEach((el) => {
          gsap.from(el, {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 1.1,
            ease: "power3.inOut",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });

        gsap.set(main, { autoAlpha: 1 });
        ScrollTrigger.refresh();
        return () => splits.forEach((s) => s.revert());
      });
      // 움직임 줄이기 사용자도 본문은 바로 보이게 합니다.
      mm.add("(prefers-reduced-motion: reduce)", () => {
        const main = document.getElementById("main");
        if (main) gsap.set(main, { autoAlpha: 1 });
      });
      return () => mm.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
