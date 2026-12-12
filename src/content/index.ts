/**
 * 콘텐츠 진입점: 공통 문서와 영상 데이터를 모아 조회 함수를 제공합니다.
 */
import type { Block, DocPage } from "./types";
import { VIDEOS, videoChecklistId, videoHref } from "./videos";

const PRICE_NOTE = "가격과 크레딧은 강의 제작 시점 기준이며 바뀔 수 있습니다. 결제하기 전에 공식 요금 페이지를 꼭 확인해 주세요.";

export const DOC_PAGES: DocPage[] = [
  {
    section: "start",
    slug: "how-to",
    title: "이 핸드북 쓰는 법",
    eyebrow: "HOW TO USE",
    summary: "영상을 보기 전에 무엇을 할지 훑고, 보는 중에는 프롬프트를 복사해 따라 하고, 본 뒤에는 알아두면 좋은 것을 챙깁니다.",
    blocks: [
      { type: "h2", id: "flow", eyebrow: "BEFORE · DURING · AFTER", text: "영상 한 편을 이렇게 보세요" },
      {
        type: "steps",
        items: [
          { title: "보기 전 — 할 일과 준비물 확인", text: "영상 페이지 맨 위에서 **이 영상에서 할 일**과 **시작 전에 있어야 하는 것**을 확인합니다. 앞 영상의 결과물이 필요한 경우가 많습니다." },
          { title: "보는 중 — 파트별로 따라 하기", text: "파트마다 중점적으로 설명하는 내용과 그 파트에서 입력한 프롬프트가 있습니다. **복사** 버튼을 누르면 영상과 같은 문장을 그대로 붙여 넣을 수 있습니다." },
          { title: "결과가 다르면 — 당황하지 않기", text: "AI의 답은 매번 조금씩 다릅니다. 영상 페이지의 **결과가 영상과 다를 때**와 [자주 막히는 곳](/guide/troubles)을 보세요." },
          { title: "본 뒤 — 알아두면 좋은 것 · 체크", text: "**함께 알아두면 좋은 것**을 읽고, 맨 아래 체크리스트에 할 수 있게 된 것을 체크합니다. 체크한 만큼 왼쪽 아래 진행률이 올라갑니다." },
        ],
      },
      { type: "h2", id: "prompts", eyebrow: "PROMPTS", text: "프롬프트는 그대로 써도, 바꿔 써도 됩니다" },
      { type: "p", text: "영상에 나온 프롬프트는 화면에 입력한 문장 그대로 담았습니다. 내 브랜드로 따라 한다면 **물숲 · 세럼** 같은 단어만 내 것으로 바꾸면 됩니다. 3섹션부터는 프롬프트를 일부러 짧게 씁니다. 하고 싶은 것만 말하고 나머지는 AI에게 맡기는 방식입니다." },
      { type: "callout", tone: "note", title: "진행률은 이 브라우저에만 저장됩니다", text: "체크 표시는 로그인 없이 지금 쓰는 브라우저에 저장됩니다. 다른 기기나 다른 브라우저와는 동기화되지 않습니다." },
      { type: "h2", id: "where", eyebrow: "MORE", text: "함께 쓰면 좋은 페이지" },
      {
        type: "cards",
        columns: 2,
        items: [
          { title: "도구와 요금", text: "Claude · Higgsfield · Figma · GitHub · Supabase를 언제부터 어떤 요금제로 쓰는지", href: "/guide/tools", tag: "GUIDE" },
          { title: "프롬프트 모아 보기", text: "모든 영상의 프롬프트를 한 페이지에서 찾고 복사합니다", href: "/guide/prompts", tag: "GUIDE" },
          { title: "용어 사전", text: "MCP, 크레딧, 커밋, 배포, RLS처럼 처음 듣는 말을 쉬운 말로", href: "/guide/glossary", tag: "GUIDE" },
          { title: "자주 막히는 곳", text: "영상에서 실제로 멈췄거나 다르게 나온 곳과 해결 방법", href: "/guide/troubles", tag: "GUIDE" },
        ],
      },
    ],
  },
  {
    section: "guide",
    slug: "tools",
    title: "도구와 요금",
    eyebrow: "TOOLS & PRICING",
    summary: "처음부터 전부 결제할 필요는 없습니다. 섹션에 들어갈 때 필요한 것만 준비하면 됩니다.",
    blocks: [
      { type: "h2", id: "when", eyebrow: "WHEN", text: "언제 무엇이 필요한가요" },
      {
        type: "table",
        head: ["도구", "하는 일", "필요한 요금제", "처음 쓰는 곳"],
        rows: [
          ["Claude", "기획 · 디자인 시안 · 대화", "1 · 2섹션은 무료로도 가능, Pro 기준으로 진행", "1섹션"],
          ["Claude Code", "내 컴퓨터에서 웹 코드를 직접 만들고 고침", "Claude **Pro 이상** 필수", "4섹션"],
          ["Higgsfield", "로고 · 제품 사진 · 모델 · 영상 · 광고 만들기", "**유료 플랜** 필수 (무료 플랜은 크레딧 0)", "3섹션"],
          ["GitHub", "코드 저장 · GitHub Pages 배포", "무료", "6섹션"],
          ["Figma", "만든 웹을 디자인 파일로 관리", "Professional 권장 (무료는 작업 중간에 멈출 수 있음)", "7섹션"],
          ["Supabase", "회원가입 · 로그인 · 데이터 저장", "무료로 충분", "8섹션"],
        ],
      },
      { type: "callout", tone: "warn", text: PRICE_NOTE },
      { type: "h2", id: "claude", eyebrow: "CLAUDE", text: "Claude" },
      {
        type: "table",
        head: ["요금제", "가격", "특징"],
        rows: [
          ["무료", "$0", "5시간 · 주 단위 사용량 제한, 상위 모델 선택 불가, **Claude Code 없음**"],
          ["Pro", "월 $20 (연간 결제 시 월 $17)", "더 많은 사용량, Opus 등 상위 모델, **Claude Code 포함** — 이 강의 기준"],
          ["Max", "월 $100부터", "Pro의 5배 사용량. 이 강의에는 필수 아님"],
        ],
        caption: "세금 별도",
      },
      { type: "h2", id: "higgsfield", eyebrow: "HIGGSFIELD", text: "Higgsfield" },
      { type: "p", text: "이미지 한 장, 영상 한 편을 만들 때마다 **크레딧**이 빠집니다. 다시 뽑아도 또 빠지고, 매달 받은 크레딧은 남아도 다음 달로 넘어가지 않습니다." },
      {
        type: "table",
        head: ["요금제", "가격", "매달 크레딧", "Nano Banana Pro 2K 이미지로"],
        rows: [
          ["무료", "$0", "0", "—"],
          ["Starter", "월 $19", "270", "약 135장 · 일부 모델만"],
          ["Plus", "월 $59", "1,200", "약 600장 · 모든 모델 — 이 강의 녹화 기준"],
          ["Ultra", "월 $129부터", "3,000부터", "약 1,500장"],
        ],
      },
      { type: "callout", tone: "key", title: "크레딧을 아끼는 습관", text: "바로 만들어 달라고 하지 말고 **기획안을 먼저** 받으세요. 기획안은 크레딧이 들지 않고, 마음에 들 때 만들면 다시 뽑는 일이 줄어듭니다. 각 영상 페이지에 그 영상에서 쓴 크레딧을 적어 두었습니다." },
      { type: "h2", id: "figma", eyebrow: "FIGMA", text: "Figma" },
      { type: "p", text: "무료(Starter)로도 MCP 연결은 되지만 한도가 작아 사이트 하나를 옮기는 도중에 \"한도를 다 썼다\"는 안내와 함께 멈출 수 있습니다. 이 강의는 **Professional**로 진행합니다." },
      { type: "h2", id: "supabase", eyebrow: "SUPABASE", text: "Supabase" },
      {
        type: "table",
        head: ["요금제", "용도", "특징"],
        rows: [
          ["Free", "연습 · 작은 프로젝트", "켜 둘 수 있는 프로젝트 2개, 데이터베이스 500MB, 백업 없음, **일주일 동안 안 쓰면 일시 정지**"],
          ["Pro", "실제 운영", "일시 정지 없음, 매일 백업, 요금은 조직 단위 · 프로젝트마다 서버 비용"],
        ],
      },
      { type: "h2", id: "etc", eyebrow: "ETC", text: "그 밖에 필요한 것" },
      {
        type: "list",
        items: [
          "**컴퓨터** — Mac이나 Windows. Claude Code는 4섹션에서 함께 설치합니다.",
          "**사진 한 장** — 집에 있는 물건을 스마트폰으로 찍은 사진. 1섹션에서 브랜드 기획을 시작할 때 씁니다.",
          "**인스타그램 계정** — 보너스 섹션에서 광고를 올려 볼 때만 필요합니다.",
        ],
      },
      {
        type: "links",
        title: "공식 요금 페이지",
        items: [
          { label: "Claude 요금", href: "https://claude.com/pricing" },
          { label: "Higgsfield 요금", href: "https://higgsfield.ai/pricing" },
          { label: "Figma 요금", href: "https://www.figma.com/pricing/" },
          { label: "Supabase 요금", href: "https://supabase.com/pricing" },
        ],
      },
    ],
  },
];

export function getDocPage(section: string, slug: string) {
  return DOC_PAGES.find((page) => page.section === section && page.slug === slug);
}

export function docHref(page: DocPage) {
  return `/${page.section}/${page.slug}`;
}

/* ---------------- 목차 ---------------- */

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
}

export function buildToc(blocks: Block[]): TocItem[] {
  const items: TocItem[] = [];
  for (const block of blocks) {
    if (block.type === "h2") items.push({ id: block.id, text: block.text, level: 2 });
    if (block.type === "h3") items.push({ id: block.id ?? slugify(block.text), text: block.text, level: 3 });
  }
  return items;
}

/* ---------------- 진행률 ---------------- */

export interface TrackedChecklist {
  id: string;
  title: string;
  href: string;
  itemIds: string[];
}

/** 영상마다 "이 영상을 마치면" 체크리스트가 전체 진행률에 들어갑니다. */
export const TRACKED_CHECKLISTS: TrackedChecklist[] = VIDEOS.filter((v) => v.goals.length > 0).map((v) => ({
  id: videoChecklistId(v.code),
  title: `${v.code} ${v.title}`,
  href: videoHref(v.code),
  itemIds: v.goals.map((_, i) => `g${i + 1}`),
}));
