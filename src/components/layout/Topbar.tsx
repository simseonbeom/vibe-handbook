"use client";

import Image from "next/image";
import logo from "@/assets/logo.png";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { FLAT_NAV } from "@/content/nav";
import type { TrackedChecklist } from "@/content";
import { Icon } from "@/components/ui/Icon";
import { SidebarNav, useActiveHref } from "./SidebarNav";
import { ProgressMeter } from "./ProgressMeter";
import { openSearch } from "./SearchDialog";
import { SidebarToggle } from "./SidebarToggle";
import { DisplayToggles } from "./DisplayToggles";
import { useSidebar } from "./AppShell";
import { getSmoother } from "@/lib/motion";

export function Topbar({ checklists }: { checklists: TrackedChecklist[] }) {
  const active = useActiveHref();
  const pathname = usePathname();
  const current = FLAT_NAV.find((item) => item.href === active);
  const isExactPage = current?.href === pathname;
  const { collapsed } = useSidebar();

  return (
    <header className="no-print relative border-b border-line bg-paper/90 backdrop-blur supports-[backdrop-filter]:bg-paper/75">
      <div className="flex h-14 items-center gap-3 px-4 md:px-6">
        <MobileMenu checklists={checklists} />
        <Link href="/" className="flex items-center gap-2 lg:hidden">
          <Image src={logo} alt="" width={28} height={28} className="size-7 shrink-0" priority />
          <span className="text-sm font-semibold tracking-tight">VIBE HANDBOOK</span>
        </Link>

        <SidebarToggle whenCollapsed className="-ml-1" />
        <nav aria-label="현재 위치" className="hidden min-w-0 items-center gap-2 text-[13px] lg:flex">
          {collapsed && <Image src={logo} alt="" width={24} height={24} className="size-6 shrink-0" />}
          <Link href="/" className="font-semibold tracking-tight">
            VIBE HANDBOOK
          </Link>
          {current && (
            <>
              <span className="text-line-strong" aria-hidden="true">/</span>
              <span className="font-mono text-[11px] tracking-[0.12em] text-faint">{current.section.label}</span>
              <span className="text-line-strong" aria-hidden="true">/</span>
              <span className="truncate text-muted" aria-current={isExactPage ? "page" : undefined}>
                {current.title}
              </span>
            </>
          )}
        </nav>

        <button
          type="button"
          onClick={openSearch}
          className="ml-auto flex h-9 items-center gap-2 rounded-md border border-line bg-canvas px-3 text-[13px] text-muted hover:border-line-strong sm:w-64"
        >
          <Icon name="search" size={15} />
          <span className="hidden sm:inline">영상 · 프롬프트 검색</span>
          <span className="sr-only sm:hidden">영상 · 프롬프트 검색</span>
          <kbd className="ml-auto hidden rounded border border-line px-1.5 font-mono text-[10px] text-faint sm:block">
            ⌘K
          </kbd>
        </button>
        <DisplayToggles />
      </div>
      <ReadingProgress />
    </header>
  );
}

function MobileMenu({ checklists }: { checklists: TrackedChecklist[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // 경로가 바뀌면 메뉴를 닫습니다.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    if (open) setOpen(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="메뉴 열기"
        aria-haspopup="dialog"
        aria-expanded={open}
        className="-ml-1 grid size-9 place-items-center rounded-md hover:bg-subtle lg:hidden"
      >
        <Icon name="menu" size={20} />
      </button>
      <dialog
        ref={ref}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === ref.current) setOpen(false);
        }}
        aria-label="핸드북 메뉴"
        className="m-0 h-dvh max-h-none w-[min(320px,86vw)] max-w-none bg-paper p-0 text-ink lg:hidden"
      >
        <div className="flex h-14 items-center justify-between border-b border-line px-4">
          <span className="text-sm font-semibold">VIBE HANDBOOK</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="메뉴 닫기"
            className="grid size-9 place-items-center rounded-md hover:bg-subtle"
          >
            <Icon name="close" size={20} />
          </button>
        </div>
        <div className="space-y-6 p-3 pb-10">
          <ProgressMeter checklists={checklists} />
          <SidebarNav onNavigate={() => setOpen(false)} />
        </div>
      </dialog>
    </>
  );
}

/** 상단 바 아래쪽에 읽은 만큼 차오르는 선 */
function ReadingProgress() {
  const bar = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const smoother = getSmoother();
      const y = smoother ? smoother.scrollTop() : window.scrollY;
      el.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, [pathname]);
  return (
    <span
      ref={bar}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 -bottom-px h-[2px] origin-left scale-x-0 bg-accent"
    />
  );
}
