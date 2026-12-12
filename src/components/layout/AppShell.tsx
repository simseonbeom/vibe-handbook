"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/motion";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { PageMotion } from "@/components/motion/PageMotion";
import { Micro } from "@/components/motion/Micro";

const KEY = "vhb:sidebar-collapsed";
const W = 304;
const Ctx = createContext<{ collapsed: boolean; toggle: () => void }>({ collapsed: false, toggle: () => {} });
export const useSidebar = () => useContext(Ctx);

/**
 * 화면 골격
 * - 왼쪽 메뉴와 상단 바는 고정(부드러운 스크롤 바깥)
 * - 본문만 ScrollSmoother 안에서 움직입니다
 * - PC에서 왼쪽 메뉴 전체를 접었다 펼 수 있습니다
 */
export function AppShell({
  sidebar,
  topbar,
  children,
}: {
  sidebar: React.ReactNode;
  topbar: React.ReactNode;
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const first = useRef(true);
  const side = useRef<HTMLDivElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      setCollapsed(localStorage.getItem(KEY) === "1");
    } catch {}
  }, []);

  const toggle = () =>
    setCollapsed((c) => {
      try {
        localStorage.setItem(KEY, c ? "0" : "1");
      } catch {}
      return !c;
    });

  // 메뉴가 옆으로 밀려 들어가고, 본문 여백이 함께 줄어듭니다.
  useGSAP(
    () => {
      const instant = first.current || prefersReducedMotion();
      first.current = false;
      const offset = collapsed ? 0 : W;
      const d = instant ? 0 : 0.55;
      gsap.to(side.current, { x: collapsed ? -W : 0, duration: d, ease: "power3.inOut" });
      gsap.to(document.documentElement, {
        "--side": `${offset}px`,
        duration: d,
        ease: "power3.inOut",
        onComplete: () => ScrollTrigger.refresh(),
      });
    },
    { dependencies: [collapsed] },
  );

  return (
    <Ctx.Provider value={{ collapsed, toggle }}>
      <div ref={side} className="fixed inset-y-0 left-0 z-40 hidden w-[304px] lg:block" inert={collapsed || undefined}>
        {sidebar}
      </div>
      <div ref={top} className="fixed inset-x-0 top-0 z-30 lg:left-[var(--side)]">
        {topbar}
      </div>
      <SmoothScroll>
        <div ref={body} className="pt-14 lg:pl-[var(--side)]">
          {children}
        </div>
      </SmoothScroll>
      <PageMotion />
      <Micro />
    </Ctx.Provider>
  );
}
