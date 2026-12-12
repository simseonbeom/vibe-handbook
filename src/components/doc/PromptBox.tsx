"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

/**
 * 영상에서 실제로 입력한 프롬프트. 복사 버튼으로 바로 붙여 넣을 수 있습니다.
 */
export function PromptBox({ where, text, note, index }: { where: string; text: string; note?: string; index?: number }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <figure className="my-4 overflow-hidden rounded-md border border-line bg-canvas">
      <figcaption className="flex items-center gap-3 border-b border-line bg-subtle/60 px-4 py-2.5">
        <span className="font-mono text-[10.5px] tracking-[0.14em] text-accent-ink">
          PROMPT{typeof index === "number" ? ` ${String(index).padStart(2, "0")}` : ""}
        </span>
        <span className="truncate text-[12.5px] text-muted">{where}</span>
        <button
          type="button"
          onClick={copy}
          className={`ml-auto inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full border px-3 text-[12px] font-medium transition-colors ${
            copied ? "border-ink bg-ink text-white" : "border-line bg-canvas text-ink hover:border-ink"
          }`}
          aria-label={copied ? "복사했습니다" : "프롬프트 복사"}
        >
          <Icon name={copied ? "check" : "copy"} size={13} />
          {copied ? "복사됨" : "복사"}
        </button>
      </figcaption>
      <pre className="whitespace-pre-wrap break-words px-4 py-3.5 font-sans text-[14.5px] leading-[1.75] text-ink">{text}</pre>
      {note && <p className="border-t border-line px-4 py-2 text-[12.5px] leading-relaxed text-muted">{note}</p>}
      <span className="sr-only" aria-live="polite">
        {copied ? "클립보드에 복사했습니다" : ""}
      </span>
    </figure>
  );
}
