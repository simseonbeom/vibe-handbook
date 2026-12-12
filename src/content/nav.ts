import { SECTIONS, VIDEOS, videoHref } from "./videos";

export interface NavItem {
  title: string;
  href: string;
  /** 사이드바 보조 표기 (영상 코드) */
  badge?: string;
}

export interface NavSection {
  key: string;
  /** 상단 위치 표시용 (예: SECTION 03 · 배포) */
  label: string;
  /** 사이드바 그룹 머리: 번호 · 작은 제목 · 큰 제목 */
  num: string;
  eyebrow: string;
  title: string;
  items: NavItem[];
}

/**
 * 사이드바 메뉴와 이전/다음 순서는 이 배열 하나로 결정됩니다.
 * 영상 메뉴는 videos 데이터에서 자동으로 만듭니다.
 */
export const NAV: NavSection[] = [
  {
    key: "start",
    label: "START HERE",
    num: "★",
    eyebrow: "START HERE",
    title: "시작하기 · 가이드",
    items: [
      { title: "핸드북 홈", href: "/" },
      { title: "이 핸드북 쓰는 법", href: "/start/how-to" },
      { title: "도구와 요금", href: "/guide/tools" },
      { title: "프롬프트 모아 보기", href: "/guide/prompts" },
      { title: "AI 티 체크리스트", href: "/guide/ai-check" },
      { title: "용어 사전", href: "/guide/glossary" },
      { title: "자주 막히는 곳", href: "/guide/troubles" },
    ],
  },
  ...SECTIONS.map((section) => ({
    key: section.key,
    label: `${section.label} · ${section.title}`,
    num: /^\d+$/.test(section.key) ? section.key.padStart(2, "0") : section.key,
    eyebrow: section.label,
    title: section.title,
    items: VIDEOS.filter((v) => v.section === section.key).map((v) => ({
      title: v.title,
      href: videoHref(v.code),
    })),
  })).filter((s) => s.items.length > 0),
];

export const FLAT_NAV: (NavItem & { section: NavSection })[] = NAV.flatMap((section) =>
  section.items.map((item) => ({ ...item, section })),
);

export function findNav(href: string) {
  return FLAT_NAV.find((item) => item.href === href);
}

export function getPrevNext(href: string) {
  const index = FLAT_NAV.findIndex((item) => item.href === href);
  if (index === -1) return { prev: undefined, next: undefined };
  return {
    prev: index > 0 ? FLAT_NAV[index - 1] : undefined,
    next: index < FLAT_NAV.length - 1 ? FLAT_NAV[index + 1] : undefined,
  };
}
