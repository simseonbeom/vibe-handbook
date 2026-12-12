import Link from "next/link";
import type { ReactNode } from "react";

/**
 * 콘텐츠 문자열 안의 간단한 인라인 문법을 렌더링합니다.
 *   **굵게**   `코드`   [텍스트](/href)
 */
const TOKEN = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;

export function Rich({ text }: { text: string }) {
  const parts = text.split(TOKEN).filter(Boolean);
  const nodes: ReactNode[] = parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="rounded-[3px] border border-line bg-subtle px-1 py-px font-mono text-[0.86em] text-ink"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      const external = /^https?:\/\//.test(href);
      const className =
        "font-medium text-ink underline decoration-line-strong underline-offset-[3px] hover:decoration-accent";
      return external ? (
        <a key={i} href={href} target="_blank" rel="noreferrer" className={className}>
          {label}
          <span className="sr-only"> (새 창)</span>
        </a>
      ) : (
        <Link key={i} href={href} className={className}>
          {label}
        </Link>
      );
    }
    return part;
  });
  return <>{nodes}</>;
}

/** 검색 색인 등에서 인라인 문법을 제거한 순수 텍스트 */
export function plain(text: string) {
  return text
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}
