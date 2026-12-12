"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollSmoother, ScrollTrigger, scrollToTarget, getSmoother } from "@/lib/motion";

/**
 * GSAP ScrollSmoother로 페이지 전체를 부드럽게 스크롤합니다.
 * 움직임 줄이기 설정을 켠 사용자에게는 기본 스크롤을 그대로 둡니다.
 * 고정 요소(왼쪽 메뉴 · 상단 바 · 대화상자)는 이 컴포넌트 바깥에 있어야 합니다.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const smoother = ScrollSmoother.create({
        wrapper: wrapper.current!,
        content: content.current!,
        smooth: 1.05,
        effects: true,
        smoothTouch: false,
      });
      if (location.hash) {
        const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (el) requestAnimationFrame(() => scrollToTarget(el, false));
      }
      return () => smoother.kill();
    });
    return () => mm.revert();
  });

  // 페이지를 옮기면 맨 위에서 시작하고, 길이가 바뀐 만큼 다시 계산합니다.
  useEffect(() => {
    const smoother = getSmoother();
    if (!location.hash) smoother?.scrollTop(0);
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  // 같은 페이지 안의 #링크는 부드러운 스크롤로 이동합니다.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      const a = (e.target as HTMLElement).closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname || !url.hash) return;
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!el) return;
      e.preventDefault();
      scrollToTarget(el);
      history.replaceState(null, "", url.hash);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <div ref={wrapper} id="smooth-wrapper">
      <div ref={content} id="smooth-content">
        {children}
      </div>
    </div>
  );
}
