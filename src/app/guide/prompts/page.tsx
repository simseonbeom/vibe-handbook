import type { Metadata } from "next";
import Link from "next/link";
import { SECTIONS, VIDEOS, promptCount, videoHref } from "@/content/videos";
import { DocShell } from "@/components/doc/DocShell";
import { PromptBox } from "@/components/doc/PromptBox";

export const metadata: Metadata = {
  title: "프롬프트 모아 보기",
  description: "모든 영상에서 입력한 프롬프트를 한곳에 모았습니다. 복사 버튼으로 바로 쓸 수 있습니다.",
};

export default function PromptsPage() {
  const total = VIDEOS.reduce((n, v) => n + promptCount(v), 0);
  const sections = SECTIONS.map((s) => ({ s, videos: VIDEOS.filter((v) => v.section === s.key && promptCount(v) > 0) })).filter(
    (x) => x.videos.length > 0,
  );
  return (
    <DocShell
      href="/guide/prompts"
      eyebrow="ALL PROMPTS"
      title="프롬프트 모아 보기"
      summary={`영상에서 입력한 프롬프트 ${total}개를 순서대로 모았습니다. 내 브랜드로 따라 한다면 물숲 · 세럼 같은 단어만 바꿔 쓰세요.`}
      toc={sections.map(({ s }) => ({ id: `s-${s.key}`, text: `${s.label} ${s.title}`, level: 2 as const }))}
    >
      {sections.map(({ s, videos }) => (
        <section key={s.key} aria-labelledby={`s-${s.key}`}>
          <h2
            id={`s-${s.key}`}
            tabIndex={-1}
            className="mb-5 mt-20 scroll-mt-24 border-t border-ink pt-5 text-[26px] font-bold leading-tight tracking-tight outline-none first:mt-0 md:text-[30px]"
          >
            <span className="mb-2 block font-mono text-[11px] font-medium tracking-[0.14em] text-accent-ink">{s.label}</span>
            {s.title}
          </h2>
          {videos.map((v) => {
            let n = 0;
            return (
              <div key={v.code} className="mb-10">
                <h3 className="mb-2 flex items-baseline gap-3 text-[18px] font-semibold tracking-tight">
                  <span className="font-mono text-[12px] text-faint">{v.code}</span>
                  <Link href={videoHref(v.code)} className="hover:underline hover:underline-offset-4">
                    {v.title}
                  </Link>
                </h3>
                {v.parts.flatMap((part) =>
                  (part.prompts ?? []).map((p) => {
                    n += 1;
                    return (
                      <PromptBox key={`${v.code}-${n}`} where={`${part.title} · ${p.where}`} text={p.text} note={p.note} index={n} />
                    );
                  }),
                )}
              </div>
            );
          })}
        </section>
      ))}
    </DocShell>
  );
}
