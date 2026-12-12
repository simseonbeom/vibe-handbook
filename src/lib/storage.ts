"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * localStorage 기반의 아주 작은 상태 저장소
 * - 같은 탭의 다른 컴포넌트에도 즉시 반영되도록 커스텀 이벤트를 발생시킵니다.
 * - 다른 탭의 변경은 storage 이벤트로 동기화됩니다.
 * - 서버 렌더링 시에는 항상 fallback 값을 사용합니다.
 */

const PREFIX = "vhb:";
const EVENT = "vhb-storage";

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(PREFIX + key);
  } catch {
    return null;
  }
}

export function writeStorage(key: string, value: unknown) {
  try {
    if (value === undefined || value === null) {
      window.localStorage.removeItem(PREFIX + key);
    } else {
      window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
    }
  } catch {
    // 시크릿 모드 등 저장소를 사용할 수 없는 환경에서는 조용히 무시합니다.
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: key }));
}

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

/** 원본 문자열을 구독합니다. (문자열은 값 비교가 가능해 리렌더 루프가 생기지 않습니다) */
function useRaw(key: string) {
  return useSyncExternalStore(
    subscribe,
    () => read(key),
    () => null,
  );
}

const parseCache = new Map<string, unknown>();

function parse<T>(raw: string | null, fallback: T): T {
  if (raw === null) return fallback;
  if (parseCache.has(raw)) return parseCache.get(raw) as T;
  try {
    const value = JSON.parse(raw) as T;
    parseCache.set(raw, value);
    return value;
  } catch {
    return fallback;
  }
}

export function useStoredValue<T>(key: string, fallback: T) {
  const raw = useRaw(key);
  const value = parse(raw, fallback);
  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      const prev = parse(read(key), fallback);
      const resolved =
        typeof next === "function" ? (next as (p: T) => T)(prev) : next;
      writeStorage(key, resolved);
    },
    // fallback은 호출부에서 상수로 넘기는 것을 전제로 합니다.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key],
  );
  return [value, setValue] as const;
}

/** 하이드레이션이 끝났는지 여부 (저장된 값 표시 전 깜빡임 방지용) */
export function useHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

/* ---------------- 체크리스트 ---------------- */

const EMPTY: string[] = [];

export function checklistKey(id: string) {
  return `check:${id}`;
}

export function useChecklist(id: string) {
  return useStoredValue<string[]>(checklistKey(id), EMPTY);
}

/** 여러 체크리스트의 체크된 항목 수를 한 번에 읽습니다. */
export function useChecklistCounts(ids: string[]) {
  const raw = useSyncExternalStore(
    subscribe,
    () => ids.map((id) => read(checklistKey(id)) ?? "").join("\u0000"),
    () => "",
  );
  return ids.map((id, index) => {
    const part = raw.split("\u0000")[index];
    if (!part) return { id, checked: EMPTY };
    return { id, checked: parse<string[]>(part, EMPTY) };
  });
}
