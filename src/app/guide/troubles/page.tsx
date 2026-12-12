import type { Metadata } from "next";
import Link from "next/link";
import { SECTIONS, TROUBLES, getVideo, videoHref } from "@/content/videos";
import { DocShell } from "@/components/doc/DocShell";
import { Rich } from "@/components/ui/Rich";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "자주 막히는 곳",
  description: "영상에서 실제로 멈췄거나 다르게 나온 곳과 해결 방법을 모았습니다.",
};

export default function TroublesPage() {
  const groups = SECTIONS.map((s) => ({
    s,
    items: TROUBLES.filter((t) => getVideo(t.video)?.section === s.key),
  })).filter((g) => g.items.length > 0);

  return (
    <DocShell
      href="/guide/troubles"
      eyebrow="TROUBLESHOOTING"
      title="자주 막히는 곳"
      summary="영상을 만들면서 실제로 멈췄거나 예상과 다르게 나온 곳들입니다. 같은 상황이 오면 오른쪽 방법대로 해 보세요."
      toc={groups.map(({ s }) => ({ id: `t-${s.key}`, text: `${s.label} ${s.title}`, level: 2 as const }))}
    >
      {groups.map(({ s, items }) => (
        <section key={s.key} aria-labelledby={`t-${s.key}`}>
          <h2
            id={`t-${s.key}`}
            tabIndex={-1}
            className="mb-5 mt-16 scroll-mt-24 border-t border-ink pt-5 text-[24px] font-bold leading-tight tracking-tight outline-none first:mt-0 md:text-[28px]"
          >
            <span className="mb-2 block font-mono text-[11px] font-medium tracking-[0.14em] text-accent-ink">{s.label}</span>
            {s.title}
          </h2>
          <div className="overflow-hidden rounded-md border border-line bg-canvas">
            {items.map((t, i) => (
              <div key={i} className="grid border-t border-line first:border-t-0 md:grid-cols-[64px_minmax(0,1fr)_minmax(0,1fr)]">
                <div className="px-5 pt-5 md:p-5">
                  <Link href={videoHref(t.video)} className="font-mono text-[12px] text-muted underline-offset-4 hover:text-ink hover:underline">
                    {t.video}
                  </Link>
                </div>
                <div className="flex gap-2.5 px-5 py-3 md:border-l md:border-line md:p-5">
                  <Icon name="alert" size={15} className="mt-1 shrink-0 text-[#9a4a00]" />
                  <p className="text-[14.5px] font-medium leading-relaxed">
                    <Rich text={t.problem} />
                  </p>
                </div>
                <div className="flex gap-2.5 border-t border-line bg-subtle/40 px-5 py-4 md:border-l md:border-t-0 md:p-5">
                  <Icon name="check" size={15} className="mt-1 shrink-0 text-good" />
                  <p className="text-[14.5px] leading-relaxed text-ink-2">
                    <Rich text={t.fix} />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </DocShell>
  );
}
