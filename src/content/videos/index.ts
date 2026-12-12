import type { SectionInfo, Term, Trouble, Video } from "./types";
import { VIDEOS_A, TERMS_A, TROUBLES_A } from "./group-a";
import { VIDEOS_B, TERMS_B, TROUBLES_B } from "./group-b";
import { VIDEOS_C, TERMS_C, TROUBLES_C } from "./group-c";
import { VIDEOS_D, TERMS_D, TROUBLES_D } from "./group-d";

export type { SectionInfo, Term, Trouble, Video, VideoPart, VideoPrompt, VideoTip } from "./types";

export const SECTIONS: SectionInfo[] = [
  { key: "0", label: "SECTION 00", title: "오리엔테이션", summary: "뭘 만드는지, 뭐가 필요하고 얼마나 드는지부터 볼게요." },
  { key: "1", label: "SECTION 01", title: "브랜드 만들기", summary: "사진 한 장 들고 Claude랑 브랜드 이름부터 정해요." },
  { key: "2", label: "SECTION 02", title: "Claude Design으로 디자인 초안", summary: "첫 시안을 뽑아 보고, AI 티 나는 곳을 하나씩 고쳐요." },
  { key: "3", label: "SECTION 03", title: "Higgsfield로 비주얼 끌어올리기", summary: "시안에 들어갈 로고, 제품 사진, 모델 컷을 직접 만들어요." },
  { key: "4", label: "SECTION 04", title: "개발로 넘기기", summary: "시안을 Claude Code에 넘겨서 진짜 웹으로 만들어요. 히어로 영상도 넣고요." },
  { key: "5", label: "SECTION 05", title: "인터랙션 · 애니메이션", summary: "마음에 드는 움직임을 찾아서 말로 설명하고, 우리 웹에 넣어요." },
  { key: "6", label: "SECTION 06", title: "배포", summary: "GitHub에 올려서 누구나 들어올 수 있는 주소를 만들어요." },
  { key: "7", label: "SECTION 07", title: "Figma로 디자인 관리하기", summary: "만든 웹을 Figma로 옮겨서 고치고, 다시 코드에 반영해요." },
  { key: "8", label: "SECTION 08", title: "로그인과 데이터 저장", summary: "Supabase를 붙여서 회원가입, 로그인, 상담 예약이 진짜 되게 해요." },
  { key: "B", label: "BONUS", title: "런칭 홍보물 만들기", summary: "Higgsfield로 광고를 만들어서 인스타그램에 올려요." },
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
