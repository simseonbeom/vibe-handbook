"use client";

import { useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import { Icon } from "@/components/ui/Icon";

/**
 * 영상에서 실제로 입력한 프롬프트. 복사 버튼으로 바로 붙여 넣을 수 있습니다.
 */
export function PromptBox({ where, text, note, index }: { where: string; text: string; note?: string; index?: number }) {
  const [copied, setCopied] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const flash = useRef<HTMLSpanElement>(null);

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
    if (!prefersReducedMotion()) {
      gsap.fromTo(btn.current, { scale: 0.86 }, { scale: 1, duration: 0.55, ease: "back.out(3)" });
      gsap.fromTo(
        flash.current,
        { xPercent: -100, autoAlpha: 1 },
        { xPercent: 100, duration: 0.7, ease: "power2.inOut", onComplete: () => gsap.set(flash.current, { autoAlpha: 0 }) },
      );
    }
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <figure className="group/prompt relative my-4 overflow-hidden rounded-md border border-line bg-canvas transition-[border-color,box-shadow] duration-300 hover:border-line-strong hover:shadow-[0_6px_24px_-12px_rgb(12_12_13/0.18)]">
      <span
        ref={flash}
        aria-hidden="true"
        className="pointer-events-none invisible absolute inset-0 z-10 bg-gradient-to-r from-transparent via-accent/10 to-transparent"
      />
      <figcaption className="flex items-center gap-3 border-b border-line bg-subtle/60 px-4 py-2.5">
        <span className="font-mono text-[10.5px] tracking-[0.14em] text-accent-ink">
          PROMPT{typeof index === "number" ? ` ${String(index).padStart(2, "0")}` : ""}
        </span>
        <span className="truncate text-[12.5px] text-muted">{where}</span>
        <button
          ref={btn}
          type="button"
          onClick={copy}
          className={`no-print ml-auto inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full border px-3 text-[12px] font-medium transition-colors ${
            copied ? "border-ink bg-ink text-on-ink" : "border-line bg-canvas text-ink hover:border-ink"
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
