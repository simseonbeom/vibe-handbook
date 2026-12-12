"use client";

import { useSyncExternalStore } from "react";

/**
 * 화면 설정: 테마(라이트/다크) · 애니메이션(켜기/끄기)
 * - 기준은 <html data-theme · data-motion>이고, 첫 화면은 layout의 head 스크립트가 미리 정해 둡니다(깜빡임 없음).
 * - 선택은 localStorage(vhb:theme · vhb:motion)에 남습니다.
 */
export type Theme = "light" | "dark";

const EVENT = "vhb-prefs";
const html = () => document.documentElement;

function save(key: string, value: string) {
  try {
    localStorage.setItem(`vhb:${key}`, value);
  } catch {}
}
function emit() {
  window.dispatchEvent(new Event(EVENT));
}
function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

export function getTheme(): Theme {
  return html().dataset.theme === "dark" ? "dark" : "light";
}
/** 사용자가 고른 애니메이션 설정(운영체제의 '동작 줄이기'와는 별개) */
export function motionChosen() {
  return html().dataset.motion !== "off";
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, getTheme, () => "light");
}
export function useMotionChosen() {
  return useSyncExternalStore(subscribe, motionChosen, () => true);
}

/**
 * 테마 바꾸기: 새 테마가 누른 자리에서 원형으로 번져 나가며 물듭니다.
 * View Transitions API로 전·후 화면을 찍고, 새 화면을 가장자리가 흐린 원형 마스크로 넓혀 드러냅니다
 * (globals.css의 .theme-ink). 애니메이션을 껐거나 지원하지 않는 브라우저에서는 바로 바뀝니다.
 */
export function setTheme(next: Theme, origin?: { x: number; y: number }) {
  const root = html();
  const apply = () => {
    root.dataset.theme = next;
    save("theme", next);
    emit();
  };
  const reduced = !motionChosen() || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduced) return apply();

  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? 0;
  // 가장 먼 모서리까지 닿아야 화면 전체가 물듭니다.
  const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  root.style.setProperty("--ink-x", `${x}px`);
  root.style.setProperty("--ink-y", `${y}px`);
  root.style.setProperty("--ink-r", `${r}px`);
  root.classList.add("theme-ink");
  const vt = document.startViewTransition(apply);
  vt.finished.finally(() => root.classList.remove("theme-ink"));
}

export function setMotion(on: boolean) {
  const root = html();
  root.dataset.motion = on ? "on" : "off";
  // 'motion' 클래스는 첫 화면이 등장 애니메이션 전에 번쩍이지 않게 하는 용도라 끌 때만 뗍니다.
  if (!on) root.classList.remove("motion");
  save("motion", on ? "on" : "off");
  emit();
}
