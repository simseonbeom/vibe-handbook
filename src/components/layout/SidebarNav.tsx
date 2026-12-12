"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV, FLAT_NAV } from "@/content/nav";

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
  return (
    <nav aria-label="핸드북 메뉴">
      <ul className="space-y-7">
        {NAV.map((section) => (
          <li key={section.key}>
            <p className="mb-2 px-3 font-mono text-[10.5px] font-medium tracking-[0.14em] text-faint">
              {section.label}
            </p>
            <ul className="space-y-px">
              {section.items.map((item) => {
                const isActive = item.href === active;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={isActive ? "page" : undefined}
                      className={`group relative flex items-center justify-between gap-2 rounded-[4px] px-3 py-[7px] text-[13.5px] leading-snug transition-colors ${
                        isActive
                          ? "bg-ink font-medium text-white"
                          : "text-ink-2 hover:bg-subtle hover:text-ink"
                      }`}
                    >
                      <span>{item.title}</span>
                      {item.badge && (
                        <span
                          className={`font-mono text-[10px] ${isActive ? "text-white/60" : "text-faint"}`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
    </nav>
  );
}
