import { AREAS, CORE } from "@/content/ai-check";
import { DOC_PAGES, docHref } from "@/content";
import { SECTIONS, TERMS, TROUBLES, VIDEOS, videoHref } from "@/content/videos";
import type { Block } from "@/content/types";
import { plain } from "@/components/ui/Rich";

export interface SearchEntry {
  href: string;
  title: string;
  section: string;
  headings: string[];
  body: string;
}

function blockText(block: Block): string[] {
  switch (block.type) {
    case "h2":
    case "h3":
    case "p":
    case "lead":
      return [block.text];
    case "list":
      return block.items;
    case "callout":
      return [block.title ?? "", block.text];
    case "quote":
      return [block.text];
    case "table":
      return [...block.head, ...block.rows.flat()];
    case "steps":
    case "cards":
      return block.items.flatMap((item) => [item.title, item.text]);
    case "checklist":
      return block.items.map((item) => item.text);
    case "links":
      return block.items.map((item) => item.label);
    case "prompt":
      return [block.where, block.text];
    default:
      return [];
  }
}

/** 빌드 시점에 한 번 만들어 클라이언트 검색 다이얼로그에 전달합니다. */
export function buildSearchIndex(): SearchEntry[] {
  const docs = DOC_PAGES.map((page) => ({
    href: docHref(page),
    title: page.title,
    section: page.section === "start" ? "START HERE" : "GUIDE",
    headings: page.blocks.filter((b) => b.type === "h2" || b.type === "h3").map((b) => ("text" in b ? b.text : "")),
    body: [page.summary, ...page.blocks.flatMap(blockText)].map(plain).join(" "),
  }));

  const videos = VIDEOS.map((v) => {
    const s = SECTIONS.find((x) => x.key === v.section);
    return {
      href: videoHref(v.code),
      title: `${v.code} ${v.title}`,
      section: s ? `${s.label} · ${s.title}` : "VIDEO",
      headings: v.parts.map((p) => p.title),
      body: [
        v.oneLine,
        ...v.tools,
        ...v.goals,
        ...(v.before ?? []),
        ...v.parts.flatMap((p) => [p.point, ...(p.prompts ?? []).map((x) => x.text)]),
        ...(v.ifDifferent ?? []).flatMap((d) => [d.situation, d.fix]),
        ...v.tips.flatMap((t) => [t.title, t.text]),
        v.cost ?? "",
      ]
        .map(plain)
        .join(" "),
    };
  });

  const extra: SearchEntry[] = [
    {
      href: "/",
      title: "핸드북 홈",
      section: "START HERE",
      headings: ["Curriculum", "One Brand, Start to Ship"],
      body: "바이브 코딩 바이브 디자인 핸드북 물숲 MULSOOP 커리큘럼",
    },
    {
      href: "/guide/prompts",
      title: "프롬프트 모아 보기",
      section: "GUIDE",
      headings: SECTIONS.map((s) => s.title),
      body: "모든 영상의 프롬프트 복사",
    },
    {
      href: "/guide/ai-check",
      title: "AI 티 체크리스트",
      section: "GUIDE",
      headings: ["핵심 여섯 가지", ...AREAS.map((a) => a.title)],
      body: [...CORE, ...AREAS.flatMap((a) => a.items)].map((i) => plain(i.text)).join(" ") + " " + AREAS.flatMap((a) => a.fixes.map((f) => f.text)).join(" "),
    },
    {
      href: "/guide/glossary",
      title: "용어 사전",
      section: "GUIDE",
      headings: TERMS.map((t) => t.term),
      body: TERMS.map((t) => `${t.term} ${t.en ?? ""} ${plain(t.desc)}`).join(" "),
    },
    {
      href: "/guide/troubles",
      title: "자주 막히는 곳",
      section: "GUIDE",
      headings: [],
      body: TROUBLES.map((t) => `${plain(t.problem)} ${plain(t.fix)}`).join(" "),
    },
  ];

  return [...extra, ...docs, ...videos];
}
