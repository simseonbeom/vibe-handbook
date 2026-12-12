/**
 * 영상별 핸드북 데이터 스키마
 * 텍스트 필드 인라인 문법: **굵게**  `코드`  [링크](/href)
 */

export type VideoKind = "오리엔테이션" | "이론" | "실습" | "이론+실습" | "끝인사";

/** 영상에서 실제로 입력한 프롬프트 (복사 버튼이 붙습니다) */
export interface VideoPrompt {
  /** 어디에 입력하나 — 예: "Claude 채팅", "Claude Design 시안 대화", "터미널 (Claude Code)" */
  where: string;
  /** 영상에서 입력한 문장 그대로 */
  text: string;
  /** 짧은 보충 (선택) — 예: "이미지 한 장을 같이 올립니다" */
  note?: string;
}

/** 영상 안의 파트(단계) */
export interface VideoPart {
  title: string;
  /** 대략 길이 — 예: "약 3분" */
  length?: string;
  /** 이 파트에서 중점적으로 설명하는 것 (1~3문장) */
  point: string;
  /** 이 파트에서 입력한 프롬프트 */
  prompts?: VideoPrompt[];
}

export interface VideoTip {
  title: string;
  text: string;
  /** note: 알아두기 · warn: 주의 · key: 핵심 */
  tone?: "note" | "warn" | "key";
}

export interface Video {
  /** "3-4" */
  code: string;
  /** 섹션 키: "0" ~ "8", "B", "E" */
  section: string;
  kind: VideoKind;
  title: string;
  /** 예상 길이(분) */
  minutes: number;
  /** 이 영상에서 할 일 한 줄 */
  oneLine: string;
  /** 쓰는 도구 — 예: ["Claude Design", "Higgsfield MCP"] */
  tools: string[];
  /** 끝나면 할 수 있게 되는 것 2~4개 */
  goals: string[];
  /** 시작 전에 있어야 하는 것 (앞 영상 결과물 · 계정 · 요금제) */
  before?: string[];
  parts: VideoPart[];
  /** 이 영상에서 든 비용 — 예: "Higgsfield 12크레딧 (Nano Banana Pro 6장)" */
  cost?: string;
  /** 결과가 영상과 다르게 나올 때 */
  ifDifferent?: { situation: string; fix: string }[];
  /** 함께 알아두면 좋은 것 */
  tips: VideoTip[];
  /** 끝나면 갖게 되는 결과물 */
  outputs?: string[];
}

/** 용어 사전 항목 */
export interface Term {
  term: string;
  /** 영어 원어나 다른 이름 (선택) */
  en?: string;
  desc: string;
  /** 처음 나오는 영상 코드 */
  first: string;
}

/** 자주 막히는 곳 */
export interface Trouble {
  /** 관련 영상 코드 */
  video: string;
  problem: string;
  fix: string;
}

export interface SectionInfo {
  key: string;
  /** "0" → "SECTION 00" 같은 표기에 쓰는 영문 라벨 */
  label: string;
  title: string;
  summary: string;
}
