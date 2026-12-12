"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import { usePathname } from "next/navigation";
import { NAV, FLAT_NAV } from "@/content/nav";
import { Icon } from "@/components/ui/Icon";

const OPEN_KEY = "vhb:nav-open";

/** 현재 경로와 가장 길게 일치하는 메뉴를 활성 상태로 표시합니다. */
export function useActiveHref() {
  const pathname = usePathname();
  if (pathname === "/") return "/";
  let best = "";
  for (const item of FLAT_NAV) {
    if (item.href === "/") continue;
    if ((pathname === item.href || pathname.startsWith(item.href + "/")) && item.href.length > best.length) {
      best = item.href;
    }
  }
  return best;
}

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const active = useActiveHref();
  const activeSection = useMemo(() => FLAT_NAV.find((i) => i.href === active)?.section.key, [active]);
  const [open, setOpen] = useState<Set<string>>(() => new Set(["start", ...(activeSection ? [activeSection] : [])]));

  // 저장해 둔 펼침 상태를 불러옵니다.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(OPEN_KEY) ?? "null");
      if (Array.isArray(saved)) setOpen(new Set([...saved, ...(activeSection ? [activeSection] : [])]));
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 다른 섹션의 영상으로 이동하면 그 섹션을 펼칩니다.
  useEffect(() => {
    if (activeSection) setOpen((prev) => (prev.has(activeSection) ? prev : new Set([...prev, activeSection])));
  }, [activeSection]);

  useEffect(() => {
    try {
      localStorage.setItem(OPEN_KEY, JSON.stringify([...open]));
    } catch {}
  }, [open]);

  const toggle = (key: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  const allOpen = open.size >= NAV.length;

  return (
    <nav aria-label="핸드북 메뉴">
      <div className="mb-3 flex items-center justify-between px-2">
        <span className="font-mono text-[10.5px] tracking-[0.14em] text-faint">CONTENTS</span>
        <button
          type="button"
          onClick={() => setOpen(allOpen ? new Set(activeSection ? [activeSection] : []) : new Set(NAV.map((s) => s.key)))}
          className="rounded px-1.5 py-0.5 text-[11.5px] text-muted hover:bg-subtle hover:text-ink"
        >
          {allOpen ? "모두 접기" : "모두 펴기"}
        </button>
      </div>
      <ul className="border-t border-line">
        {NAV.map((section) => {
          const isOpen = open.has(section.key);
          const hasActive = section.key === activeSection;
          const id = `nav-${section.key}`;
          return (
            <li key={section.key} className="border-b border-line">
              <button
                type="button"
                onClick={() => toggle(section.key)}
                aria-expanded={isOpen}
                aria-controls={id}
                className="group flex w-full items-start gap-3 px-2 py-3.5 text-left hover:bg-subtle/60"
              >
                <span
                  className={`grid size-8 shrink-0 place-items-center rounded-[4px] font-mono text-[12px] font-semibold ${
                    hasActive ? "bg-ink text-on-ink" : "border border-line bg-canvas text-ink-2"
                  }`}
                  aria-hidden="true"
                >
                  {section.num}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[10px] tracking-[0.14em] text-faint">{section.eyebrow}</span>
                  <span className="mt-0.5 block break-keep text-[14px] font-semibold leading-snug tracking-tight text-ink">
                    {section.title}
                  </span>
                </span>
                <span className="mt-1 flex shrink-0 items-center gap-1.5 text-faint">
                  <span className="font-mono text-[10.5px]">{section.items.length}</span>
                  <Icon
                    name="chevronDown"
                    size={15}
                    className={`transition-transform duration-300 group-hover:text-ink ${isOpen ? "" : "-rotate-90"}`}
                  />
                </span>
              </button>
              <Collapse open={isOpen} id={id}>
              <ul className="mb-3 ml-[27px] border-l border-line">
                {section.items.map((item) => {
                  const isActive = item.href === active;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onNavigate}
                        aria-current={isActive ? "page" : undefined}
                        className={`-ml-px block break-keep border-l-2 py-[7px] pl-4 pr-2 text-[13.5px] leading-[1.5] transition-colors ${
                          isActive
                            ? "border-ink bg-subtle font-semibold text-ink"
                            : "border-transparent text-ink-2 hover:border-line-strong hover:text-ink"
                        }`}
                      >
                        {item.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              </Collapse>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** 섹션 목록을 높이 애니메이션으로 접고 폅니다. */
function Collapse({ open, id, children }: { open: boolean; id: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const instant = first.current || prefersReducedMotion();
    first.current = false;
    if (instant) {
      gsap.set(el, { height: open ? "auto" : 0, display: open ? "block" : "none" });
      return;
    }
    const items = el.querySelectorAll("li");
    if (open) {
      gsap.set(el, { display: "block" });
      gsap.fromTo(el, { height: 0 }, { height: "auto", duration: 0.45, ease: "power3.out" });
      gsap.fromTo(items, { autoAlpha: 0, x: -8 }, { autoAlpha: 1, x: 0, duration: 0.4, ease: "power3.out", stagger: 0.03 });
    } else {
      gsap.to(el, { height: 0, duration: 0.35, ease: "power3.inOut", onComplete: () => gsap.set(el, { display: "none" }) });
    }
  }, [open]);
  return (
    <div ref={ref} id={id} className="overflow-hidden" style={open ? undefined : { display: "none", height: 0 }}>
      {children}
    </div>
  );
}
