"use client";

import { Icon } from "@/components/ui/Icon";
import { setMotion, setTheme, useMotionChosen, useTheme } from "@/lib/prefs";

const BTN =
  "grid size-9 shrink-0 place-items-center rounded-md border border-line bg-canvas text-ink-2 transition-colors hover:border-line-strong hover:text-ink";

/** 상단 바 오른쪽: 라이트/다크 · 애니메이션 켜기/끄기 */
export function DisplayToggles() {
  const theme = useTheme();
  const motion = useMotionChosen();
  const dark = theme === "dark";

  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        className={BTN}
        onClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setTheme(dark ? "light" : "dark", { x: r.left + r.width / 2, y: r.top + r.height / 2 });
        }}
        aria-label={dark ? "라이트 모드로 바꾸기" : "다크 모드로 바꾸기"}
        title={dark ? "라이트 모드" : "다크 모드"}
      >
        <Icon name={dark ? "sun" : "moon"} size={17} />
      </button>
      <button
        type="button"
        className={BTN}
        onClick={() => setMotion(!motion)}
        aria-pressed={motion}
        aria-label="애니메이션"
        title={motion ? "애니메이션 끄기" : "애니메이션 켜기"}
      >
        <Icon name={motion ? "sparkle" : "motionOff"} size={17} />
      </button>
    </div>
  );
}
