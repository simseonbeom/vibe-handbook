import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { VIDEOS, getVideo, promptCount, sectionOf, videoChecklistId, videoHref } from "@/content/videos";
import type { TocItem } from "@/content";
import { DocShell } from "@/components/doc/DocShell";
import { PromptBox } from "@/components/doc/PromptBox";
import { Checklist } from "@/components/doc/Checklist";
import { Rich } from "@/components/ui/Rich";
import { Icon } from "@/components/ui/Icon";

export function generateStaticParams() {
  return VIDEOS.map((v) => ({ code: v.code }));
}

export async function generateMetadata({ params }: PageProps<"/videos/[code]">): Promise<Metadata> {
  const { code } = await params;
  const v = getVideo(code);
  if (!v) return {};
  return {
    title: `${v.code} ${v.title}`,
    description: `${v.oneLine} 바이브 코딩 & 바이브 디자인 영상 ${v.code} 가이드와 프롬프트.`,
    alternates: { canonical: `./` },
  };
}

const TONE = {
  note: { icon: "info" as const, label: "NOTE", cls: "border-line bg-subtle/70", iconCls: "text-muted" },
  warn: { icon: "alert" as const, label: "CAUTION", cls: "border-[#e7c9a9] bg-[#fdf6ee]", iconCls: "text-[#9a4a00]" },
  key: { icon: "key" as const, label: "KEY POINT", cls: "border-ink bg-canvas", iconCls: "text-accent-ink" },
};

function H2({ id, eyebrow, children }: { id: string; eyebrow: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      tabIndex={-1}
      className="mb-6 mt-20 scroll-mt-24 border-t border-ink pt-5 text-[26px] font-bold leading-tight tracking-tight outline-none md:text-[30px]"
    >
      <span className="mb-2 block font-mono text-[11px] font-medium tracking-[0.14em] text-accent-ink">{eyebrow}</span>
      {children}
    </h2>
  );
}

export default async function VideoPage({ params }: PageProps<"/videos/[code]">) {
  const { code } = await params;
  const v = getVideo(code);
  if (!v) notFound();
  const section = sectionOf(v.code);
  const prompts = promptCount(v);
  let promptNo = 0;

  const toc: TocItem[] = [
    { id: "parts", text: "파트별 가이드", level: 2 },
    ...(v.ifDifferent?.length ? [{ id: "different", text: "결과가 영상과 다를 때", level: 2 as const }] : []),
    ...(v.tips.length ? [{ id: "tips", text: "함께 알아두면 좋은 것", level: 2 as const }] : []),
    ...(v.goals.length ? [{ id: "done", text: "이 영상을 마치면", level: 2 as const }] : []),
  ];

  const meta = (
    <dl className="grid grid-cols-2 border-t border-ink sm:grid-cols-4">
      {[
        ["유형", v.kind],
        ["길이", `약 ${v.minutes}분`],
        ["프롬프트", prompts ? `${prompts}개` : "없음"],
        ["비용", v.cost ? "크레딧 사용" : "추가 비용 없음"],
      ].map(([k, val], i) => (
        <div key={k} className={`border-b border-line py-4 ${i % 2 === 1 ? "border-l pl-4" : "pr-4"} sm:border-l sm:pl-4 sm:first:border-l-0 sm:first:pl-0`}>
          <dt className="font-mono text-[10.5px] tracking-[0.12em] text-faint">{k}</dt>
          <dd className="mt-1.5 text-[16px] font-semibold tracking-tight">{val}</dd>
        </div>
      ))}
    </dl>
  );

  return (
    <DocShell
      href={videoHref(v.code)}
      eyebrow={`${section?.label ?? ""} · ${section?.title ?? ""} — ${v.code}`}
      title={v.title}
      summary={v.oneLine}
      meta={meta}
      toc={toc}
    >
      {/* 쓰는 도구 · 준비물 */}
      <div className="grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-2">
        <div className="bg-canvas p-5">
          <p className="font-mono text-[10.5px] tracking-[0.14em] text-faint">TOOLS</p>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {v.tools.map((t) => (
              <li key={t} className="rounded-full border border-line px-2.5 py-1 text-[12.5px] font-medium">
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-canvas p-5">
          <p className="font-mono text-[10.5px] tracking-[0.14em] text-faint">BEFORE YOU START</p>
          {v.before?.length ? (
            <ul className="mt-3 space-y-1.5 text-[14px] leading-relaxed text-ink-2">
              {v.before.map((b) => (
                <li key={b} className="flex gap-2.5">
                  <span className="mt-[11px] h-px w-2.5 shrink-0 bg-ink" aria-hidden="true" />
                  <span>
                    <Rich text={b} />
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-[14px] text-muted">따로 준비할 것은 없습니다.</p>
          )}
        </div>
      </div>

      {v.cost && (
        <p className="mt-4 flex items-start gap-2.5 rounded-md border border-line bg-accent-soft px-4 py-3 text-[14px] leading-relaxed text-ink-2">
          <Icon name="info" size={16} className="mt-0.5 shrink-0 text-accent-ink" />
          <span>
            <strong className="font-semibold text-ink">이 영상에서 든 비용</strong> · <Rich text={v.cost} />
          </span>
        </p>
      )}

      {/* 파트별 가이드 */}
      <H2 id="parts" eyebrow="PART BY PART">
        파트별 가이드
      </H2>
      <ol className="space-y-0">
        {v.parts.map((part, i) => (
          <li key={i} className="grid gap-x-6 border-t border-line py-7 first:border-t-0 first:pt-0 md:grid-cols-[72px_minmax(0,1fr)]">
            <div className="mb-2 flex items-baseline gap-3 md:mb-0 md:block">
              <span className="font-mono text-[26px] font-semibold leading-none tracking-tight text-ink">
                {String(i + 1).padStart(2, "0")}
              </span>
              {part.length && <span className="font-mono text-[11px] text-faint md:mt-2 md:block">{part.length}</span>}
            </div>
            <div className="min-w-0">
              <h3 className="text-[19px] font-semibold tracking-tight">{part.title}</h3>
              <p className="mt-2 text-[15.5px] leading-[1.85] text-ink-2">
                <Rich text={part.point} />
              </p>
              {part.prompts?.map((p) => {
                promptNo += 1;
                return <PromptBox key={promptNo} where={p.where} text={p.text} note={p.note} index={promptNo} />;
              })}
            </div>
          </li>
        ))}
      </ol>

      {/* 결과가 다를 때 */}
      {v.ifDifferent && v.ifDifferent.length > 0 && (
        <>
          <H2 id="different" eyebrow="IF IT LOOKS DIFFERENT">
            결과가 영상과 다를 때
          </H2>
          <p className="mb-5 text-[15px] leading-[1.8] text-muted">
            AI의 답은 매번 조금씩 다릅니다. 틀린 게 아니라 다른 답이 나온 것이니, 아래처럼 한 줄로 다시 부탁해 보세요.
          </p>
          <div className="overflow-hidden rounded-md border border-line bg-canvas">
            {v.ifDifferent.map((d, i) => (
              <div key={i} className="grid border-t border-line first:border-t-0 md:grid-cols-2">
                <div className="p-5 md:border-r md:border-line">
                  <p className="font-mono text-[10.5px] tracking-[0.14em] text-faint">SITUATION</p>
                  <p className="mt-1.5 text-[14.5px] font-medium leading-relaxed">
                    <Rich text={d.situation} />
                  </p>
                </div>
                <div className="border-t border-line bg-subtle/40 p-5 md:border-t-0">
                  <p className="font-mono text-[10.5px] tracking-[0.14em] text-accent-ink">TRY THIS</p>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-2">
                    <Rich text={d.fix} />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* 알아두면 좋은 것 */}
      {v.tips.length > 0 && (
        <>
          <H2 id="tips" eyebrow="GOOD TO KNOW">
            함께 알아두면 좋은 것
          </H2>
          {v.tips.map((tip, i) => {
            const tone = TONE[tip.tone ?? "note"];
            return (
              <aside key={i} className={`my-4 flex gap-3.5 rounded-md border p-5 ${tone.cls}`} aria-label={tip.title}>
                <Icon name={tone.icon} size={18} className={`mt-0.5 shrink-0 ${tone.iconCls}`} />
                <div className="min-w-0 text-[14.5px] leading-[1.75] text-ink-2">
                  <p className="font-mono text-[10.5px] tracking-[0.14em] text-faint">{tone.label}</p>
                  <p className="mt-1 font-semibold text-ink">{tip.title}</p>
                  <p className="mt-1">
                    <Rich text={tip.text} />
                  </p>
                </div>
              </aside>
            );
          })}
        </>
      )}

      {/* 마치면 */}
      {v.goals.length > 0 && (
        <>
          <H2 id="done" eyebrow="CHECK">
            이 영상을 마치면
          </H2>
          <Checklist
            id={videoChecklistId(v.code)}
            title="할 수 있게 된 것을 체크하세요"
            track
            items={v.goals.map((g, i) => ({ id: `g${i + 1}`, text: g }))}
          />
          {v.outputs && v.outputs.length > 0 && (
            <div className="rounded-md border border-line bg-canvas p-5">
              <p className="font-mono text-[10.5px] tracking-[0.14em] text-faint">OUTPUTS · 이 영상이 끝나면 갖게 되는 것</p>
              <ul className="mt-3 space-y-1.5 text-[14.5px] leading-relaxed text-ink-2">
                {v.outputs.map((o) => (
                  <li key={o} className="flex gap-2.5">
                    <Icon name="check" size={15} className="mt-1 shrink-0 text-good" />
                    <span>
                      <Rich text={o} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}

      <p className="mt-10 text-[13px] text-muted">
        <Link href="/guide/prompts" className="underline underline-offset-2 hover:text-ink">
          모든 영상의 프롬프트 모아 보기
        </Link>
        {" · "}
        <Link href="/guide/troubles" className="underline underline-offset-2 hover:text-ink">
          자주 막히는 곳
        </Link>
      </p>
    </DocShell>
  );
}
