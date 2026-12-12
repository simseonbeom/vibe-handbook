import Link from "next/link";
import type { Block, CompareSide } from "@/content/types";
import { slugify } from "@/content";
import { Rich } from "@/components/ui/Rich";
import { Icon } from "@/components/ui/Icon";
import { Checklist } from "./Checklist";
import { CodeHighlight } from "./CodeHighlight";
import { PromptBox } from "./PromptBox";

/** 블록 배열을 문서로 렌더링합니다. (서버 컴포넌트) */
export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, i) => (
        <BlockView key={i} block={block} />
      ))}
    </>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return (
        <h2
          id={block.id}
          tabIndex={-1}
          className="mb-5 mt-20 scroll-mt-24 border-t border-ink pt-5 text-[26px] font-bold leading-tight tracking-tight outline-none first:mt-0 md:text-[30px]"
        >
          {block.eyebrow && (
            <span className="mb-2 block font-mono text-[11px] font-medium tracking-[0.14em] text-accent-ink">
              {block.eyebrow}
            </span>
          )}
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3
          id={block.id ?? slugify(block.text)}
          tabIndex={-1}
          className="mb-3 mt-10 scroll-mt-24 text-[19px] font-semibold tracking-tight outline-none"
        >
          {block.text}
        </h3>
      );
    case "lead":
      return (
        <p className="my-5 text-[18px] leading-[1.75] text-ink-2 md:text-[19px]">
          <Rich text={block.text} />
        </p>
      );
    case "p":
      return (
        <p className="my-4 text-[15.5px] leading-[1.85] text-ink-2">
          <Rich text={block.text} />
        </p>
      );
    case "list": {
      const Tag = block.ordered ? "ol" : "ul";
      return (
        <Tag className="my-5 space-y-2.5 text-[15.5px] leading-[1.75] text-ink-2">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3">
              {block.ordered ? (
                <span className="mt-[3px] w-5 shrink-0 font-mono text-[12px] text-faint">{String(i + 1).padStart(2, "0")}</span>
              ) : (
                <span className="mt-[13px] h-px w-3 shrink-0 bg-ink" aria-hidden="true" />
              )}
              <span>
                <Rich text={item} />
              </span>
            </li>
          ))}
        </Tag>
      );
    }
    case "callout": {
      const tone = {
        note: { icon: "info" as const, label: "NOTE", cls: "border-line bg-subtle/70", iconCls: "text-muted" },
        warn: { icon: "alert" as const, label: "CAUTION", cls: "border-[#e7c9a9] bg-[#fdf6ee]", iconCls: "text-[#9a4a00]" },
        key: { icon: "key" as const, label: "KEY POINT", cls: "border-ink bg-canvas", iconCls: "text-accent-ink" },
      }[block.tone];
      return (
        <aside className={`my-7 flex gap-3.5 rounded-md border p-5 ${tone.cls}`} aria-label={block.title ?? tone.label}>
          <Icon name={tone.icon} size={18} className={`mt-0.5 shrink-0 ${tone.iconCls}`} />
          <div className="min-w-0 text-[14.5px] leading-[1.75] text-ink-2">
            <p className="font-mono text-[10.5px] tracking-[0.14em] text-faint">{tone.label}</p>
            {block.title && <p className="mt-1 font-semibold text-ink">{block.title}</p>}
            <p className="mt-1">
              <Rich text={block.text} />
            </p>
          </div>
        </aside>
      );
    }
    case "quote":
      return (
        <figure className="my-10 border-l-2 border-accent pl-6">
          <blockquote className="text-[20px] font-medium leading-[1.6] tracking-tight md:text-[22px]">
            <Rich text={block.text} />
          </blockquote>
          {block.cite && <figcaption className="mt-3 text-sm text-muted">— {block.cite}</figcaption>}
        </figure>
      );
    case "compare":
      return (
        <div className="my-8 space-y-6">
          {block.items.map((item, i) => (
            <section key={i} className="overflow-hidden rounded-md border border-line bg-canvas" aria-label={item.title}>
              <p className="border-b border-line px-5 py-3 text-[14.5px] font-semibold">{item.title}</p>
              <div className="grid md:grid-cols-2">
                <CompareCell side={item.bad} kind="bad" />
                <CompareCell side={item.good} kind="good" />
              </div>
              {item.note && (
                <p className="border-t border-line bg-subtle/50 px-5 py-3 text-[13px] leading-relaxed text-muted">
                  <Rich text={item.note} />
                </p>
              )}
            </section>
          ))}
        </div>
      );
    case "code":
      return (
        <figure className="my-6">
          <div className="overflow-hidden rounded-md border border-line bg-[#111113]">
            {block.lang && (
              <div className="border-b border-white/10 px-4 py-2 font-mono text-[10.5px] tracking-wider text-white/50">
                {block.lang}
              </div>
            )}
            <CodeHighlight code={block.code} lang={block.lang} className="p-4 text-[13px] leading-[1.7]" />
          </div>
          {block.caption && <figcaption className="mt-2 text-[12.5px] text-muted">{block.caption}</figcaption>}
        </figure>
      );
    case "table":
      return (
        <div className="my-7 overflow-x-auto rounded-md border border-line bg-canvas">
          <table className="w-full min-w-[560px] border-collapse text-left text-[14px]">
            {block.caption && <caption className="px-4 pt-3 text-left text-[12.5px] text-muted">{block.caption}</caption>}
            <thead>
              <tr className="border-b border-line">
                {block.head.map((h) => (
                  <th key={h} scope="col" className="px-4 py-3 font-mono text-[11px] font-medium tracking-wider text-faint">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-b border-line align-top last:border-0">
                  {row.map((cell, c) =>
                    c === 0 ? (
                      <th key={c} scope="row" className="px-4 py-3 font-semibold text-ink">
                        <Rich text={cell} />
                      </th>
                    ) : (
                      <td key={c} className="px-4 py-3 leading-relaxed text-ink-2">
                        <Rich text={cell} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "steps":
      return (
        <ol className="my-8 border-l border-line">
          {block.items.map((step, i) => (
            <li key={i} className="relative pb-7 pl-8 last:pb-0">
              <span className="absolute -left-[13px] top-0 grid size-[26px] place-items-center rounded-full border border-ink bg-paper font-mono text-[11px] font-medium">
                {i + 1}
              </span>
              <p className="pt-0.5 text-[15.5px] font-semibold">{step.title}</p>
              <p className="mt-1.5 text-[14.5px] leading-[1.75] text-ink-2">
                <Rich text={step.text} />
              </p>
            </li>
          ))}
        </ol>
      );
    case "cards":
      return (
        <ul className={`my-7 grid gap-px overflow-hidden rounded-md border border-line bg-line ${block.columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
          {block.items.map((card, i) => {
            const inner = (
              <>
                {card.tag && <p className="font-mono text-[10.5px] tracking-[0.14em] text-accent-ink">{card.tag}</p>}
                <p className="mt-1.5 text-[15px] font-semibold leading-snug">{card.title}</p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                  <Rich text={card.text} />
                </p>
              </>
            );
            return (
              <li key={i} className="bg-canvas">
                {card.href ? (
                  <Link href={card.href} className="block h-full p-5 hover:bg-subtle/60">
                    {inner}
                    <Icon name="arrowRight" size={14} className="mt-3 text-faint" />
                  </Link>
                ) : (
                  <div className="h-full p-5">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      );
    case "questions":
      return (
        <ol className="my-8 divide-y divide-line border-y border-line">
          {block.items.map((item, i) => (
            <li key={i} className="grid gap-1 py-4 sm:grid-cols-[56px_1fr]">
              <span className="font-mono text-[13px] text-accent-ink">Q{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="text-[16px] font-semibold leading-snug">{item.q}</p>
                {item.hint && (
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
                    <Rich text={item.hint} />
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      );
    case "checklist":
      return <Checklist id={block.id} title={block.title} items={block.items} track={block.track} />;
    case "links":
      return (
        <nav className="my-7" aria-label={block.title ?? "관련 링크"}>
          {block.title && <p className="mb-3 font-mono text-[11px] tracking-[0.14em] text-faint">{block.title}</p>}
          <ul className="divide-y divide-line rounded-md border border-line bg-canvas">
            {block.items.map((link) => {
              const external = /^https?:\/\//.test(link.href);
              const content = (
                <>
                  <span className="min-w-0">
                    <span className="block text-[14.5px] font-medium">{link.label}</span>
                    {link.desc && <span className="mt-0.5 block text-[12.5px] text-muted">{link.desc}</span>}
                  </span>
                  <Icon name={external ? "external" : "arrowRight"} size={15} className="shrink-0 text-faint" />
                </>
              );
              const cls = "flex items-center justify-between gap-4 px-4 py-3 hover:bg-subtle/60";
              return (
                <li key={link.href}>
                  {external ? (
                    <a href={link.href} target="_blank" rel="noreferrer" className={cls}>
                      {content}
                      <span className="sr-only">(새 창)</span>
                    </a>
                  ) : (
                    <Link href={link.href} className={cls}>
                      {content}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      );
    case "stats":
      return (
        <figure className="my-7">
          <dl className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-3">
            {block.items.map((s) => (
              <div key={s.label} className="bg-canvas p-5">
                <dt className="text-[12.5px] text-muted">{s.label}</dt>
                <dd className="mt-1.5 font-mono text-[28px] font-semibold tracking-tight tabular">{s.value}</dd>
                {s.note && <dd className="mt-1 text-[12px] text-faint">{s.note}</dd>}
              </div>
            ))}
          </dl>
          {block.caption && <figcaption className="mt-2.5 text-[12.5px] text-muted"><Rich text={block.caption} /></figcaption>}
        </figure>
      );
    case "case":
      return (
        <section className="my-7 overflow-hidden rounded-md border border-line bg-canvas" aria-label={`AI 활용 사례: ${block.title}`}>
          <p className="border-b border-line px-5 py-3 text-[14.5px] font-semibold">
            <span className="mr-2 font-mono text-[10.5px] tracking-[0.14em] text-accent-ink">AI CASE</span>
            {block.title}
          </p>
          <ol className="grid gap-px bg-line md:grid-cols-4">
            {[
              ["01 문제", block.problem],
              ["02 활용 방식", block.approach],
              ["03 검증", block.verify],
              ["04 결과", block.result],
            ].map(([label, text]) => (
              <li key={label} className="bg-canvas p-4">
                <p className="font-mono text-[11px] tracking-wider text-faint">{label}</p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-2">
                  <Rich text={text} />
                </p>
              </li>
            ))}
          </ol>
        </section>
      );
    case "prompt":
      return <PromptBox where={block.where} text={block.text} note={block.note} />;
    case "divider":
      return <hr className="my-12 border-line" />;
  }
}

function CompareCell({ side, kind }: { side: CompareSide; kind: "bad" | "good" }) {
  const bad = kind === "bad";
  return (
    <div className={`min-w-0 p-5 ${bad ? "border-b border-line md:border-b-0 md:border-r" : ""}`}>
      <p className={`flex items-center gap-1.5 text-[12.5px] font-semibold ${bad ? "text-bad" : "text-good"}`}>
        <span className={`grid size-[18px] place-items-center rounded-full ${bad ? "bg-bad-soft" : "bg-good-soft"}`}>
          <Icon name={bad ? "x" : "check"} size={12} strokeWidth={2.5} />
        </span>
        {side.label ?? (bad ? "잘못된 예" : "올바른 예")}
      </p>
      {side.text && (
        <p className="mt-2.5 text-[14px] leading-relaxed text-ink-2">
          <Rich text={side.text} />
        </p>
      )}
      {side.points && (
        <ul className="mt-2.5 space-y-1.5 text-[13.5px] leading-relaxed text-ink-2">
          {side.points.map((p, i) => (
            <li key={i} className="flex gap-2">
              <span aria-hidden="true" className={bad ? "text-bad" : "text-good"}>{bad ? "−" : "+"}</span>
              <Rich text={p} />
            </li>
          ))}
        </ul>
      )}
      {side.code && (
        <CodeHighlight
          code={side.code}
          theme="light"
          className={`mt-3 rounded-[4px] border p-3 text-[12px] leading-[1.65] ${bad ? "border-bad/20 bg-bad-soft/60" : "border-good/20 bg-good-soft/60"}`}
        />
      )}
    </div>
  );
}
