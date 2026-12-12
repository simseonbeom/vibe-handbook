import { CourseCTA } from "@/components/course/CourseCTA";
import Link from "next/link";
import { SECTIONS, VIDEOS, promptCount, videoHref } from "@/content/videos";
import { Icon } from "@/components/ui/Icon";

const totalMinutes = VIDEOS.reduce((n, v) => n + v.minutes, 0);
const totalPrompts = VIDEOS.reduce((n, v) => n + promptCount(v), 0);

const META = [
  ["영상", `${VIDEOS.length}편`],
  ["전체 길이", `약 ${Math.floor(totalMinutes / 60)}시간 ${totalMinutes % 60}분`],
  ["바로 쓰는 프롬프트", `${totalPrompts}개`],
  ["만드는 것", "물숲 브랜드 웹사이트"],
];

const QUESTIONS = [
  { q: "이 영상에서 뭘 하나요?", a: "영상마다 한 페이지씩 있어요. 뭘 하는 영상인지 맨 위에 적어 뒀어요.", href: "/start/how-to", cta: "핸드북 쓰는 법" },
  { q: "영상 속 프롬프트를 그대로 쓰고 싶어요", a: "영상에서 입력한 그대로 모아 뒀어요. 복사해서 쓰시면 돼요.", href: "/guide/prompts", cta: "프롬프트 모아 보기" },
  { q: "결과가 영상과 달라요", a: "찍으면서 실제로 막혔던 곳이랑 해결한 방법이에요.", href: "/guide/troubles", cta: "자주 막히는 곳" },
];

const FLOW = [
  ["Brand", "사진 한 장으로 브랜드 기획"],
  ["Design", "Claude Design 시안과 AI 티 지우기"],
  ["Visual", "Higgsfield로 제품 · 모델 · 히어로"],
  ["Build", "Claude Code로 실제 웹"],
  ["Motion", "GSAP 인터랙션"],
  ["Ship", "GitHub Pages 배포"],
  ["Manage", "Figma로 디자인 관리"],
  ["Data", "Supabase 로그인 · 저장"],
];

/** "36편"처럼 숫자로 시작하는 값은 숫자 부분을 세어 올라가게 합니다. */
function CountUp({ text }: { text: string }) {
  const m = text.match(/^(\D*?)(\d+)(.*)$/);
  if (!m) return <>{text}</>;
  return (
    <>
      {m[1]}
      <span data-count={m[2]} className="tabular-nums">
        {m[2]}
      </span>
      {m[3]}
    </>
  );
}

function SectionHead({ n, en, ko, children }: { n: string; en: string; ko: string; children?: React.ReactNode }) {
  return (
    <div className="relative mb-10 grid gap-4 pt-5 md:grid-cols-[180px_minmax(0,1fr)] md:gap-10">
      <span data-rule aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-ink" />
      <p data-reveal className="font-mono text-[11.5px] tracking-[0.16em] text-faint">SECTION {n}</p>
      <div data-reveal>
        <h2 className="text-balance text-[32px] font-bold leading-[1.1] tracking-[-0.03em] md:text-[48px]">{en}</h2>
        <p className="mt-2 text-[17px] font-medium text-muted">{ko}</p>
        {children && <div className="mt-5 max-w-[640px] text-[15.5px] leading-[1.8] text-ink-2">{children}</div>}
      </div>
    </div>
  );
}

export default function Home() {
  const first = VIDEOS[0];
  return (
    <div className="px-4 pb-24 sm:px-6 md:px-10">
      <div className="mx-auto max-w-[1280px]">
        {/* Hero */}
        <section aria-labelledby="hero-title" className="relative pb-20 pt-12 md:pb-28 md:pt-20">
          <div data-speed="0.7" className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[78%] opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
          <div className="relative">
            <div data-intro="-6" className="flex flex-wrap items-center gap-3">
              <span className="bg-ink px-2 py-1 font-mono text-[12px] font-semibold tracking-[0.12em] text-on-ink">HANDBOOK</span>
              <span className="font-mono text-[12px] tracking-[0.12em] text-muted">VIBE CODING &amp; VIBE DESIGN · STUDENT GUIDE</span>
            </div>
            <h1 id="hero-title" data-split="chars" className="mt-8 text-[clamp(52px,10vw,152px)] font-extrabold leading-[0.88] tracking-[-0.055em]">
              Vibe Coding
              <br />
              &amp; Design.
            </h1>
            <p data-split="words" className="mt-6 text-[clamp(26px,4.6vw,60px)] font-bold leading-[1] tracking-[-0.04em]">
              Brand. Design. Build. <span className="text-accent">Ship.</span>
            </p>

            <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
              <div>
                <p data-intro="1" className="text-balance text-[22px] font-semibold leading-[1.45] tracking-tight md:text-[26px]">
                  영상을 보면서 옆에 띄워 두는
                  <br />
                  수강생용 핸드북입니다.
                </p>
                <p data-intro="2" className="mt-5 max-w-[540px] text-[15.5px] leading-[1.85] text-ink-2">
                  영상마다 무엇을 하는지, 파트별로 어디에 집중하면 되는지, 함께 알아두면 좋은 것을 정리했습니다. 영상에서
                  입력한 프롬프트는 복사 버튼 하나로 그대로 가져다 쓸 수 있습니다. 결과가 영상과 다르게 나와도 당황하지 마세요.
                  AI의 답은 원래 매번 조금씩 다릅니다.
                </p>
                <div data-intro="3" className="mt-8 flex flex-wrap gap-3">
                  {first && (
                    <Link href={videoHref(first.code)} data-magnetic className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-semibold text-on-ink hover:bg-ink-2">
                      첫 영상부터 시작하기 <Icon name="arrowRight" />
                    </Link>
                  )}
                  <Link href="/guide/tools" data-magnetic className="inline-flex h-12 items-center gap-2 rounded-full border border-ink px-6 text-[15px] font-semibold hover:bg-ink hover:text-on-ink">
                    준비물 · 요금
                  </Link>
                </div>
              </div>
              <dl data-intro="4" className="grid grid-cols-2 self-end border-t border-ink">
                {META.map(([k, v], i) => (
                  <div key={k} className={`border-b border-line py-5 ${i % 2 === 0 ? "pr-4" : "border-l pl-5"}`}>
                    <dt className="font-mono text-[11px] tracking-[0.12em] text-faint">{k}</dt>
                    <dd className="mt-2 text-[19px] font-semibold tracking-tight md:text-[22px]">
                      <CountUp text={v} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* 바로가기 */}
        <nav aria-label="지금 필요한 안내 바로가기" className="mb-28">
          <ul className="grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-3">
            {QUESTIONS.map((item, i) => (
              <li key={item.href} data-reveal className="bg-canvas">
                <Link href={item.href} data-tilt className="group flex h-full flex-col p-6 transition-colors duration-300 hover:bg-subtle/60">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-accent-ink">Q0{i + 1}</span>
                  <span className="mt-3 text-[18px] font-semibold tracking-tight">{item.q}</span>
                  <span className="mt-1.5 text-[13.5px] text-muted">{item.a}</span>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-medium">
                    {item.cta}
                    <Icon name="arrowRight" size={14} className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* 흐름 */}
        <section aria-label="One Brand, Start to Ship" className="mb-32">
          <SectionHead n="01" en="One Brand, Start to Ship" ko="물숲(MULSOOP) 하나로 기획부터 배포 · 데이터까지">
            강의 전체가 가상의 세럼 브랜드 물숲 하나로 이어집니다. 앞 영상의 결과물이 다음 영상의 재료가 되니, 순서대로 따라오는
            것을 추천합니다. 내 브랜드로 바꿔서 따라 해도 좋습니다.
          </SectionHead>
          <ol className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
            {FLOW.map(([en, ko], i) => (
              <li key={en} data-reveal className="group border-b border-line py-6 sm:pr-6 [&:nth-child(even)]:sm:border-l [&:nth-child(even)]:sm:pl-6 lg:border-l lg:px-6 lg:[&:nth-child(4n+1)]:border-l-0 lg:[&:nth-child(4n+1)]:pl-0">
                <span className="font-mono text-[11px] text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-3 text-[22px] font-bold leading-tight tracking-tight transition-transform duration-500 group-hover:translate-x-1.5">{en}</p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{ko}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 커리큘럼 */}
        <section aria-label="Curriculum" className="mb-32">
          <SectionHead n="02" en="Curriculum" ko={`${SECTIONS.length}개 섹션 · ${VIDEOS.length}편. 영상을 누르면 핸드북 페이지로 갑니다`} />
          <div className="space-y-px overflow-hidden rounded-md border border-line bg-line">
            {SECTIONS.map((s) => {
              const videos = VIDEOS.filter((v) => v.section === s.key);
              if (!videos.length) return null;
              return (
                <div key={s.key} data-reveal className="grid bg-canvas md:grid-cols-[280px_minmax(0,1fr)]">
                  <div className="border-b border-line p-6 md:border-b-0 md:border-r">
                    <p className="font-mono text-[11px] tracking-[0.14em] text-accent-ink">{s.label}</p>
                    <p className="mt-2 text-[19px] font-bold tracking-tight">{s.title}</p>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">{s.summary}</p>
                  </div>
                  <ul className="divide-y divide-line">
                    {videos.map((v) => (
                      <li key={v.code}>
                        <Link href={videoHref(v.code)} className="group flex items-center gap-4 px-6 py-3.5 hover:bg-subtle/60">
                          <span className="w-9 shrink-0 font-mono text-[12px] text-faint">{v.code}</span>
                          <span className="min-w-0 flex-1 text-[14.5px] font-medium transition-transform duration-300 group-hover:translate-x-1">{v.title}</span>
                          <span className="hidden shrink-0 rounded-full border border-line px-2 py-0.5 text-[11px] text-muted sm:inline">{v.kind}</span>
                          <span className="w-12 shrink-0 text-right font-mono text-[11.5px] text-faint">{v.minutes}분</span>
                          <Icon name="arrowRight" size={14} className="shrink-0 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-ink" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* Closing */}
        <section aria-label="Closing Message" className="relative pt-16 md:pt-24">
          <span data-rule aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-ink" />
          <p data-reveal className="font-mono text-[11.5px] tracking-[0.16em] text-faint">SECTION 03 · CLOSING</p>
          <blockquote data-reveal className="mt-8 max-w-[1040px] text-balance text-[28px] font-bold leading-[1.35] tracking-[-0.03em] md:text-[44px]">
            &ldquo;AI에게 조건 없이 맡기면 가장 흔한 답이 나옵니다. 내 브랜드의 기준을 말로 전할 수 있으면
            <span className="text-accent"> AI 티 나지 않는 결과</span>가 나옵니다.&rdquo;
          </blockquote>
          <div data-reveal className="mt-12 flex flex-wrap gap-3">
            {first && (
              <Link href={videoHref(first.code)} data-magnetic className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-semibold text-on-ink hover:bg-ink-2">
                첫 영상부터 시작하기 <Icon name="arrowRight" />
              </Link>
            )}
            <Link href="/guide/glossary" data-magnetic className="inline-flex h-12 items-center gap-2 rounded-full border border-ink px-6 text-[15px] font-semibold hover:bg-ink hover:text-on-ink">
              용어 사전
            </Link>
          </div>
          <CourseCTA />
        </section>
      </div>
    </div>
  );
}
