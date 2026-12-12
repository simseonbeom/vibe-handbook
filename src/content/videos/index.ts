import type { SectionInfo, Term, Trouble, Video } from "./types";
import { VIDEOS_A, TERMS_A, TROUBLES_A } from "./group-a";
import { VIDEOS_B, TERMS_B, TROUBLES_B } from "./group-b";
import { VIDEOS_C, TERMS_C, TROUBLES_C } from "./group-c";
import { VIDEOS_D, TERMS_D, TROUBLES_D } from "./group-d";

export type { SectionInfo, Term, Trouble, Video, VideoPart, VideoPrompt, VideoTip } from "./types";

export const SECTIONS: SectionInfo[] = [
  { key: "0", label: "SECTION 00", title: "오리엔테이션", summary: "강의에서 만들 것과 흐름, 쓰는 도구, 준비물과 비용을 먼저 봅니다." },
  { key: "1", label: "SECTION 01", title: "브랜드 만들기", summary: "사진 한 장으로 Claude와 함께 브랜드 이름 · 컨셉 · 타깃 · 톤을 정합니다." },
  { key: "2", label: "SECTION 02", title: "Claude Design으로 디자인 초안", summary: "AI 티의 기준을 세우고 첫 시안을 만든 뒤 레퍼런스로 하나씩 고칩니다." },
  { key: "3", label: "SECTION 03", title: "Higgsfield로 비주얼 끌어올리기", summary: "로고 · 제품 · 모델 · 히어로 이미지를 만들어 시안을 완성합니다." },
  { key: "4", label: "SECTION 04", title: "개발로 넘기기", summary: "Claude Code로 시안을 실제 웹으로 만들고 영상까지 넣습니다." },
  { key: "5", label: "SECTION 05", title: "인터랙션 · 애니메이션", summary: "레퍼런스의 움직임을 말로 설명하고 GSAP으로 구현합니다." },
  { key: "6", label: "SECTION 06", title: "배포", summary: "GitHub에 올리고 GitHub Pages로 누구나 들어올 수 있는 주소를 만듭니다." },
  { key: "7", label: "SECTION 07", title: "Figma로 디자인 관리하기", summary: "만든 웹을 Figma로 옮겨 고치고, 새 페이지를 만들어 다시 코드로 반영합니다." },
  { key: "8", label: "SECTION 08", title: "로그인과 데이터 저장", summary: "Supabase로 회원가입 · 로그인 · 상담 예약 저장을 실제로 동작하게 합니다." },
  { key: "B", label: "BONUS", title: "런칭 홍보물 만들기", summary: "Higgsfield Ads Studio로 SNS 광고를 만들어 인스타그램에 올립니다." },
  { key: "E", label: "ENDING", title: "끝인사", summary: "강의를 마치며." },
];

export const VIDEOS: Video[] = [...VIDEOS_A, ...VIDEOS_B, ...VIDEOS_C, ...VIDEOS_D];

export const TERMS: Term[] = [...TERMS_A, ...TERMS_B, ...TERMS_C, ...TERMS_D]
  .filter((t, i, all) => all.findIndex((x) => x.term === t.term) === i)
  .sort((a, b) => a.term.localeCompare(b.term, "ko"));

export const TROUBLES: Trouble[] = [...TROUBLES_A, ...TROUBLES_B, ...TROUBLES_C, ...TROUBLES_D];

export function getVideo(code: string) {
  return VIDEOS.find((v) => v.code === code);
}

export function videosIn(section: string) {
  return VIDEOS.filter((v) => v.section === section);
}

export function sectionOf(code: string) {
  const v = getVideo(code);
  return SECTIONS.find((s) => s.key === v?.section);
}

export const videoHref = (code: string) => `/videos/${code}`;

export function promptCount(v: Video) {
  return v.parts.reduce((n, p) => n + (p.prompts?.length ?? 0), 0);
}

/** 진행률 체크리스트 id */
export const videoChecklistId = (code: string) => `video-${code}`;
