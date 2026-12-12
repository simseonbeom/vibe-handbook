/**
 * 문서 콘텐츠 스키마
 * -------------------------------------------------------------
 * 공통 문서(시작하기 · 도구와 요금 · 용어 사전 · 자주 막히는 곳)는 "블록(Block)" 배열로 작성합니다.
 * 영상별 페이지 데이터는 ./videos/types.ts 를 따릅니다.
 *
 * 텍스트 필드에서 쓸 수 있는 인라인 문법
 *   **굵게**   `코드`   [링크 텍스트](/href)
 */

export type SectionKey = "start" | "guide";

/** 비교 예시 한쪽(잘못된 예 / 올바른 예) */
export interface CompareSide {
  label?: string;
  text?: string;
  code?: string;
  points?: string[];
}

export type Block =
  | { type: "h2"; text: string; id: string; eyebrow?: string }
  | { type: "h3"; text: string; id?: string }
  | { type: "p"; text: string }
  | { type: "lead"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | {
      type: "callout";
      tone: "note" | "warn" | "key";
      title?: string;
      text: string;
    }
  | { type: "quote"; text: string; cite?: string }
  | {
      type: "compare";
      items: {
        title: string;
        bad: CompareSide;
        good: CompareSide;
        note?: string;
      }[];
    }
  | { type: "code"; code: string; lang?: string; caption?: string }
  | { type: "table"; head: string[]; rows: string[][]; caption?: string }
  | { type: "steps"; items: { title: string; text: string }[] }
  | {
      type: "cards";
      columns?: 2 | 3;
      items: { title: string; text: string; tag?: string; href?: string }[];
    }
  | { type: "questions"; items: { q: string; hint?: string }[] }
  | {
      type: "checklist";
      id: string;
      title?: string;
      track?: boolean;
      items: { id: string; text: string; hint?: string }[];
    }
  | {
      type: "links";
      title?: string;
      items: { label: string; href: string; desc?: string }[];
    }
  | {
      type: "stats";
      items: { label: string; value: string; note?: string }[];
      caption?: string;
    }
  | {
      type: "case";
      title: string;
      problem: string;
      approach: string;
      verify: string;
      result: string;
    }
  /** 영상에서 쓴 프롬프트 (복사 버튼) */
  | { type: "prompt"; where: string; text: string; note?: string }
  | { type: "divider" };

export interface DocPage {
  section: SectionKey;
  /** URL 마지막 세그먼트. /{section}/{slug} */
  slug: string;
  title: string;
  /** 제목 위에 표시하는 영문 키워드 */
  eyebrow: string;
  summary: string;
  blocks: Block[];
}
