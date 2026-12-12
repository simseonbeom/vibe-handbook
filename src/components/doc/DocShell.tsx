import { CourseCTA } from "@/components/course/CourseCTA";
import Link from "next/link";
import type { ReactNode } from "react";
import { getPrevNext, type NavItem } from "@/content/nav";
import type { TocItem } from "@/content";
import { Icon } from "@/components/ui/Icon";
import { Toc } from "./Toc";
import { PinnedAside } from "./PinnedAside";

/**
 * 공통 문서 레이아웃
 * - 중앙: 문서 헤더 + 본문
 * - 우측: 현재 섹션을 표시하는 목차 (wide 모드에서는 생략)
 * - 하단: 이전 / 다음 문서
 */
export function DocShell({
  href,
  eyebrow,
  title,
  summary,
  meta,
  toc = [],
  wide = false,
  prevNext,
  children,
}: {
  href: string;
  eyebrow: string;
  title: string;
  summary?: string;
  meta?: ReactNode;
  toc?: TocItem[];
  wide?: boolean;
  prevNext?: { prev?: NavItem; next?: NavItem };
  children: ReactNode;
}) {
  const nav = prevNext ?? getPrevNext(href);
  const showToc = !wide && toc.length > 1;

  return (
    <div data-doc={href} className="px-4 pb-24 pt-10 sm:px-6 md:px-10 md:pt-14">
      <div className={`mx-auto ${wide ? "max-w-[1280px]" : "max-w-[1120px] xl:grid xl:grid-cols-[minmax(0,1fr)_220px] xl:gap-14"}`}>
        <article className={`min-w-0 ${wide ? "" : "max-w-[760px]"} print-full`}>
          <header className="mb-12">
            <p className="font-mono text-[11.5px] font-medium tracking-[0.16em] text-accent-ink">{eyebrow}</p>
            <h1 className="mt-3 text-balance text-[34px] font-bold leading-[1.15] tracking-[-0.025em] md:text-[46px]">
              {title}
            </h1>
            {summary && (
              <p className="mt-5 max-w-[680px] text-pretty text-[17px] leading-[1.75] text-muted md:text-[18px]">{summary}</p>
            )}
            {meta && <div className="mt-6">{meta}</div>}
          </header>

          {children}

          <CourseCTA />

          {(nav.prev || nav.next) && (
            <nav aria-label="이전 / 다음 문서" className="no-print mt-24 grid gap-3 border-t border-line pt-8 sm:grid-cols-2">
              {nav.prev ? (
                <Link href={nav.prev.href} className="group rounded-md border border-line bg-canvas p-4 transition-colors duration-300 hover:border-ink">
                  <span className="flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-faint">
                    <Icon name="arrowLeft" size={13} className="transition-transform duration-300 group-hover:-translate-x-1" /> 이전
                  </span>
                  <span className="mt-1.5 block text-[15px] font-semibold">{nav.prev.title}</span>
                </Link>
              ) : (
                <span />
              )}
              {nav.next && (
                <Link href={nav.next.href} className="group rounded-md border border-line bg-canvas p-4 text-right transition-colors duration-300 hover:border-ink">
                  <span className="flex items-center justify-end gap-1.5 font-mono text-[11px] tracking-wider text-faint">
                    다음 <Icon name="arrowRight" size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                  <span className="mt-1.5 block text-[15px] font-semibold">{nav.next.title}</span>
                </Link>
              )}
            </nav>
          )}
        </article>

        {showToc && (
          <aside className="no-print hidden xl:block">
            <PinnedAside>
              <Toc items={toc} scope={href} />
            </PinnedAside>
          </aside>
        )}
      </div>
    </div>
  );
}
