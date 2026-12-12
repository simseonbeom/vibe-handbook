import { createHighlighter, type Highlighter } from "shiki";

/**
 * 빌드 시점(서버)에 Shiki로 코드에 문법 색을 입힙니다.
 * 클라이언트로는 색이 입혀진 HTML만 전달되므로 JS 번들이 늘지 않습니다.
 */

const LANGS = ["tsx", "ts", "jsx", "js", "json", "css", "html", "bash", "markdown", "dotenv", "yaml"] as const;
type Lang = (typeof LANGS)[number] | "text";

let highlighter: Promise<Highlighter> | null = null;
function getHighlighter() {
  highlighter ??= createHighlighter({
    themes: ["github-dark-default", "github-light-default"],
    langs: [...LANGS],
  });
  return highlighter;
}

/** 콘텐츠의 lang 라벨(파일명 포함)이나 코드 내용으로 언어를 추정합니다. */
export function detectLang(code: string, label?: string): Lang {
  const l = (label ?? "").toLowerCase();
  if (l) {
    if (l === "text" || l === "txt" || l === "plaintext") return "text";
    if (l.endsWith(".md") || l === "markdown" || l === "md") return "markdown";
    if (l === "bash" || l === "sh" || l === "shell" || l === "zsh") return "bash";
    if (l.includes(".env") || l === "dotenv" || l === "env") return "dotenv";
    if (l.endsWith(".yml") || l.endsWith(".yaml") || l === "yaml") return "yaml";
    const ext = l.split(".").pop() ?? l;
    if ((LANGS as readonly string[]).includes(ext)) return ext as Lang;
  }
  const t = code.trim();
  if (/^[A-Z][A-Z0-9_]*=/m.test(t) && /^#/m.test(t)) return "dotenv";
  if (/^(#{1,6} |- \[[ x]\])/m.test(t) && !/[{};]$/m.test(t)) return "markdown";
  if (/^(git|npm|npx|pnpm|yarn|cd) /m.test(t)) return "bash";
  if (/^[@.:*#a-z\-\s,>[\]="]+\{/m.test(t) && !/<[a-zA-Z]/.test(t) && !/\b(const|function|return)\b/.test(t)) return "css";
  if (/\bclass="/.test(t) && !/className=/.test(t)) return "html";
  return "tsx";
}

/** 같은 입력이면 결과가 같으므로 캐시해 정적 출력에 포함시킵니다. */
async function highlight(code: string, lang: Lang, theme: "dark" | "light") {

  const hl = await getHighlighter();
  if (theme === "dark") return hl.codeToHtml(code, { lang, theme: "github-dark-default" });
  // 밝은 상자용: 다크 모드에서 쓸 색도 --shiki-dark로 함께 넣어 둡니다(globals.css의 .code-hl.dual).
  return hl.codeToHtml(code, {
    lang,
    themes: { light: "github-light-default", dark: "github-dark-default" },
  });
}

export async function CodeHighlight({
  code,
  lang,
  theme = "dark",
  className = "",
}: {
  code: string;
  lang?: string;
  theme?: "dark" | "light";
  className?: string;
}) {
  const html = await highlight(code, detectLang(code, lang), theme);
  return <div className={`code-hl ${theme === "light" ? "dual" : ""} ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}
