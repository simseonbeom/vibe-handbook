import { COURSE_NAME, COURSE_URL } from "@/content/site";
import { Icon } from "@/components/ui/Icon";

/**
 * 인프런 강의로 연결하는 안내. COURSE_URL이 비어 있으면 「오픈 예정」으로만 보입니다.
 * - compact: 왼쪽 메뉴 아래
 * - banner: 문서 끝 · 홈
 */
export function CourseCTA({ variant = "banner" }: { variant?: "banner" | "compact" }) {
  const open = COURSE_URL.length > 0;

  if (variant === "compact") {
    const inner = (
      <>
        <span className="min-w-0">
          <span className="block font-mono text-[10px] tracking-[0.14em] text-accent-ink">INFLEARN</span>
          <span className="mt-0.5 block truncate text-[13px] font-semibold">{open ? "영상 강의 보러 가기" : "영상 강의 오픈 예정"}</span>
        </span>
        {open && <Icon name="external" size={14} className="ml-auto shrink-0 text-muted" />}
      </>
    );
    return open ? (
      <a href={COURSE_URL} target="_blank" rel="noopener" className="no-print mb-3 flex items-center gap-3 rounded-md border border-line bg-canvas px-3.5 py-2.5 transition-colors hover:border-ink">
        {inner}
      </a>
    ) : (
      <div className="no-print mb-3 flex items-center gap-3 rounded-md border border-dashed border-line px-3.5 py-2.5 text-muted">{inner}</div>
    );
  }

  return (
    <aside aria-label="인프런 강의 안내" className="no-print mt-20 overflow-hidden rounded-md border border-ink bg-ink text-on-ink">
      <div className="grid gap-6 p-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:p-8">
        <div>
          <p className="font-mono text-[11px] tracking-[0.16em] text-accent-on-ink">INFLEARN · VIDEO COURSE</p>
          <p className="mt-3 text-[22px] font-bold leading-snug tracking-tight md:text-[26px]">
            이 핸드북은 인프런 강의
            <br />「{COURSE_NAME}」의 실습 자료예요
          </p>
          <p className="mt-3 max-w-[520px] text-[14.5px] leading-relaxed text-on-ink/70">
            사진 한 장으로 브랜드를 정하고, AI 티 안 나는 디자인부터 배포 · 로그인 · 광고까지. 화면을 보며 그대로 따라 하는 영상 36편으로 만나 보세요.
          </p>
        </div>
        {open ? (
          <a
            href={COURSE_URL}
            target="_blank"
            rel="noopener"
            data-magnetic
            className="inline-flex items-center justify-center gap-2 rounded-full bg-on-ink px-6 py-3.5 text-[15px] font-semibold text-ink transition-colors hover:opacity-85"
          >
            강의 보러 가기
            <Icon name="external" size={15} />
          </a>
        ) : (
          <span className="inline-flex items-center justify-center rounded-full border border-on-ink/30 px-6 py-3.5 text-[15px] font-semibold text-on-ink/80">
            인프런 오픈 예정
          </span>
        )}
      </div>
    </aside>
  );
}
