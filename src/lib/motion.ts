"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);
  // 끝날 때 3D → 2D로 바뀌며 글자가 다시 그려지는(떨려 보이는) 것을 막습니다.
  gsap.config({ force3D: true });
}

export { gsap, ScrollTrigger, ScrollSmoother, SplitText };

export const EASE = "power3.out";
/** 상단 고정 바(56px) + 여유 */
export const HEADER_OFFSET = 88;

/** 운영체제의 '동작 줄이기'를 켰거나, 핸드북에서 애니메이션을 끈 경우 */
export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return document.documentElement.dataset.motion === "off" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function getSmoother() {
  return typeof window !== "undefined" ? ScrollSmoother.get() : undefined;
}

/** 부드러운 스크롤이 켜져 있으면 그것으로, 아니면 기본 스크롤로 이동합니다. */
export function scrollToTarget(target: HTMLElement | number, smooth = true) {
  const smoother = getSmoother();
  if (smoother) {
    if (typeof target === "number") smoother.scrollTo(target, smooth);
    else smoother.scrollTo(target, smooth, `top ${HEADER_OFFSET}px`);
    return;
  }
  if (typeof target === "number") window.scrollTo({ top: target });
  else target.scrollIntoView({ block: "start" });
}
