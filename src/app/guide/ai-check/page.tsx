import type { Metadata } from "next";
import Link from "next/link";
import { AREAS, CORE, AI_CHECK_HREF } from "@/content/ai-check";
import { videoHref } from "@/content/videos";
import { DocShell } from "@/components/doc/DocShell";
import { Checklist } from "@/components/doc/Checklist";
import { PromptBox } from "@/components/doc/PromptBox";
import { PrintButton } from "@/components/doc/PrintButton";

export const metadata: Metadata = {
  title: "AI 티 체크리스트",
  description: "AI가 만든 웹에서 티가 나는 곳을 찾는 기준과, 강의에서 실제로 고쳐 달라고 한 요청을 모았습니다.",
};

const H2 =
  "mb-5 mt-20 scroll-mt-24 border-t border-ink pt-5 text-[24px] font-bold leading-tight tracking-tight outline-none md:text-[28px]";

export default function AiCheckPage() {
  return (
    <DocShell
      href={AI_CHECK_HREF}
      eyebrow="CHECKLIST"
      title="AI 티 체크리스트"
      summary="AI는 조건이 없으면 가장 흔한 답을 냅니다. 결과가 나올 때마다 이 기준으로 보고, 걸리는 곳을 한 줄로 콕 집어 다시 요청하세요. 강의가 끝난 뒤 내 사이트를 만들 때도 그대로 쓸 수 있습니다."
      meta={<PrintButton />}
      toc={[
        { id: "core", text: "핵심 여섯 가지", level: 2 as const },
        ...AREAS.map((a) => ({ id: `area-${a.id}`, text: a.title, level: 2 as const })),
        { id: "how", text: "이렇게 쓰세요", level: 2 as const },
      ]}
    >
      <section aria-labelledby="core">
        <h2 id="core" tabIndex={-1} className={`${H2} mt-0`}>
          <span className="mb-2 block font-mono text-[11px] font-medium tracking-[0.14em] text-accent-ink">CORE SIX</span>
          핵심 여섯 가지
        </h2>
        <p className="text-[15.5px] leading-[1.8] text-ink-2">
          <Link href={videoHref("2-1")} className="underline underline-offset-4 hover:text-ink">2-1</Link>에서 만든 기준입니다. 첫 시안을 볼 때와 완성된 사이트를 점검할 때 이 여섯 가지부터 봅니다.
        </p>
        <Checklist id="ai-check-core" title="핵심 여섯 가지" items={CORE} />
      </section>

      {AREAS.map((a) => (
        <section key={a.id} aria-labelledby={`area-${a.id}`} className="break-inside-avoid-page">
          <h2 id={`area-${a.id}`} tabIndex={-1} className={H2}>
            <span className="mb-2 block font-mono text-[11px] font-medium tracking-[0.14em] text-accent-ink">AREA {a.label}</span>
            {a.title}
          </h2>
          <p className="text-[15.5px] leading-[1.8] text-ink-2">{a.intro}</p>
          <Checklist id={`ai-check-${a.id}`} title={`${a.title} 점검`} items={a.items} />
          {a.fixes.length > 0 && (
            <div className="mt-8">
              <p className="mb-3 text-[13px] font-semibold text-muted">강의에서 이렇게 고쳐 달라고 했어요</p>
              <div className="space-y-4">
                {a.fixes.map((f, i) => (
                  <PromptBox key={i} where={`${f.video} 영상`} text={f.text} note={f.note} />
                ))}
              </div>
            </div>
          )}
        </section>
      ))}

      <section aria-labelledby="how">
        <h2 id="how" tabIndex={-1} className={H2}>
          <span className="mb-2 block font-mono text-[11px] font-medium tracking-[0.14em] text-accent-ink">HOW TO USE</span>
          이렇게 쓰세요
        </h2>
        <ol className="list-decimal space-y-3 pl-5 text-[15.5px] leading-[1.8] text-ink-2 marker:font-mono marker:text-muted">
          <li><strong className="font-semibold text-ink">처음부터 기준을 줍니다.</strong> 기획서(말투 · 색상 코드 · 하지 않을 표현)를 먼저 주면 걸리는 곳이 크게 줄어듭니다.</li>
          <li><strong className="font-semibold text-ink">결과가 나올 때마다 봅니다.</strong> 「AI 티 벗겨 줘」 한 줄로는 한 번에 벗겨지지 않습니다. 걸리는 곳을 하나씩 찾는 게 사람의 일입니다.</li>
          <li><strong className="font-semibold text-ink">콕 집어 말합니다.</strong> &quot;이상해&quot; 대신 무엇이 어떻게 다른지, 무엇은 그대로 둘지까지 말하면 결과가 원하는 쪽으로 갑니다.</li>
          <li><strong className="font-semibold text-ink">배치는 보여 줍니다.</strong> 말로 설명하기 어려운 배치는 레퍼런스 캡처를 보여 주는 게 가장 빠릅니다.</li>
        </ol>
        <p className="mt-6 text-[13px] leading-relaxed text-faint">체크 상태는 이 브라우저에만 저장됩니다. 새 작업을 시작할 때는 각 목록의 「초기화」를 누르세요.</p>
      </section>
    </DocShell>
  );
}
