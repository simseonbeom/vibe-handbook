"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { SearchEntry } from "@/lib/search-index";
import { Icon } from "@/components/ui/Icon";

let cache: SearchEntry[] | null = null;

/** 검색어를 입력하기 전에 보여 주는 바로가기 [이름, 주소, 표시] */
const QUICK_LINKS: [string, string, string][] = [
  ["프롬프트 모아 보기", "/guide/prompts", "GUIDE"],
  ["AI 티 체크리스트", "/guide/ai-check", "GUIDE"],
  ["도구와 요금", "/guide/tools", "GUIDE"],
  ["자주 막히는 곳", "/guide/troubles", "GUIDE"],
  ["용어 사전", "/guide/glossary", "GUIDE"],
  ["Higgsfield를 Claude에 연결", "/videos/3-2", "3-2"],
  ["Claude Code 설치 · 터미널", "/videos/4-2", "4-2"],
  ["GitHub Pages로 배포", "/videos/6-2", "6-2"],
  ["Supabase 회원가입 · 로그인", "/videos/8-3", "8-3"],
];

/** 누르면 바로 검색되는 단어 */
const KEYWORDS = ["AI 티", "크레딧", "MCP", "Nano Banana", "히어로", "GSAP", "배포", "Figma", "로그인", "광고"];

function score(entry: SearchEntry, terms: string[]) {
  let total = 0;
  const title = entry.title.toLowerCase();
  const headings = entry.headings.join(" ").toLowerCase();
  const body = entry.body.toLowerCase();
  for (const term of terms) {
    if (title.includes(term)) total += 10;
    else if (headings.includes(term)) total += 4;
    else if (body.includes(term)) total += 1;
    else return 0; // 모든 검색어가 포함되어야 합니다.
  }
  return total;
}

function snippet(body: string, term: string) {
  const index = body.toLowerCase().indexOf(term);
  if (index === -1) return body.slice(0, 90);
  const start = Math.max(0, index - 30);
  return (start > 0 ? "…" : "") + body.slice(start, start + 110) + "…";
}

/** 전체 가이드 검색 (⌘K / Ctrl+K / "/") */
export function SearchDialog() {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [entries, setEntries] = useState<SearchEntry[] | null>(cache);
  const [active, setActive] = useState(0);
  const listId = useId();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target;
      const typing =
        target instanceof Element && target.closest("input, textarea, select, [contenteditable=true]");
      if ((event.key === "k" && (event.metaKey || event.ctrlKey)) || (event.key === "/" && !typing)) {
        event.preventDefault();
        setOpen(true);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("p03-open-search", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("p03-open-search", onOpen);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
      if (!cache) {
        fetch(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/search-index.json`)
          .then((res) => res.json())
          .then((data: SearchEntry[]) => {
            cache = data;
            setEntries(data);
          })
          .catch(() => setEntries([]));
      }
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const terms = useMemo(
    () => query.toLowerCase().split(/\s+/).filter(Boolean),
    [query],
  );
  const results = useMemo(() => {
    if (!entries || terms.length === 0) return [];
    return entries
      .map((entry) => ({ entry, score: score(entry, terms) }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12)
      .map((r) => r.entry);
  }, [entries, terms]);

  const go = (href: string) => {
    setOpen(false);
    setQuery("");
    router.push(href);
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={() => setOpen(false)}
      onClick={(event) => {
        if (event.target === dialogRef.current) setOpen(false);
      }}
      aria-label="가이드 검색"
      className="mx-auto mt-[12vh] w-[calc(100vw-32px)] max-w-[640px] overflow-hidden rounded-lg border border-line bg-canvas p-0 text-ink shadow-2xl"
    >
      <div className="flex items-center gap-3 border-b border-line px-4">
        <Icon name="search" size={18} className="text-faint" />
        <label htmlFor={`${listId}-input`} className="sr-only">
          검색어
        </label>
        <input
          ref={inputRef}
          id={`${listId}-input`}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((i) => Math.min(i + 1, results.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((i) => Math.max(i - 1, 0));
            } else if (e.key === "Enter" && results[active]) {
              e.preventDefault();
              go(results[active].href);
            }
          }}
          role="combobox"
          aria-expanded={results.length > 0}
          aria-controls={listId}
          aria-activedescendant={results[active] ? `${listId}-${active}` : undefined}
          placeholder="영상 · 프롬프트 · 용어 검색 (예: 크레딧, MCP, 배포)"
          className="h-14 w-full bg-transparent text-[15px] outline-none placeholder:text-faint"
        />
        <kbd className="hidden rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-faint sm:block">
          ESC
        </kbd>
      </div>

      <div className="max-h-[56vh] overflow-y-auto">
        {terms.length === 0 ? (
          <div className="p-5 text-sm text-muted">
            <p className="font-mono text-[10.5px] tracking-[0.14em] text-faint">QUICK LINKS</p>
            <ul className="mt-3 grid gap-1 sm:grid-cols-2">
              {QUICK_LINKS.map(([label, href, tag]) => (
                <li key={href}>
                  <button
                    type="button"
                    onClick={() => go(href)}
                    className="group flex w-full items-center gap-2.5 rounded px-2 py-2 text-left text-ink hover:bg-subtle"
                  >
                    <span className="w-9 shrink-0 font-mono text-[10.5px] text-faint">{tag}</span>
                    <span className="min-w-0 flex-1 truncate">{label}</span>
                    <Icon name="arrowRight" size={14} className="shrink-0 text-faint transition-transform group-hover:translate-x-0.5" />
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-5 font-mono text-[10.5px] tracking-[0.14em] text-faint">자주 찾는 말</p>
            <ul className="mt-2.5 flex flex-wrap gap-1.5">
              {KEYWORDS.map((k) => (
                <li key={k}>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery(k);
                      inputRef.current?.focus();
                    }}
                    className="rounded-full border border-line px-2.5 py-1 text-[12.5px] text-ink-2 hover:border-ink hover:text-ink"
                  >
                    {k}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : entries === null ? (
          <p className="p-5 text-sm text-muted">검색 색인을 불러오는 중입니다…</p>
        ) : results.length === 0 ? (
          <p className="p-5 text-sm text-muted" role="status">
            &lsquo;{query}&rsquo;에 대한 검색 결과가 없습니다. 다른 키워드로 검색해 보세요.
          </p>
        ) : (
          <ul id={listId} role="listbox" aria-label="검색 결과" className="p-2">
            {results.map((entry, i) => (
              <li
                key={entry.href}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
                onMouseEnter={() => setActive(i)}
                onClick={() => go(entry.href)}
                className={`cursor-pointer rounded-md px-3 py-2.5 ${i === active ? "bg-subtle" : ""}`}
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] tracking-wider text-faint">{entry.section}</span>
                </div>
                <p className="mt-0.5 text-sm font-medium">{entry.title}</p>
                <p className="mt-0.5 line-clamp-1 text-xs text-muted">{snippet(entry.body, terms[0])}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="flex gap-4 border-t border-line px-4 py-2 font-mono text-[10.5px] text-faint">
        <span>↑↓ 이동</span>
        <span>Enter 열기</span>
        <span>Esc 닫기</span>
      </div>
    </dialog>
  );
}

export function openSearch() {
  window.dispatchEvent(new Event("p03-open-search"));
}
