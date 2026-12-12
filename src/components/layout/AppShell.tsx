"use client";

import { createContext, useContext, useEffect, useState } from "react";

const KEY = "vhb:sidebar-collapsed";
const Ctx = createContext<{ collapsed: boolean; toggle: () => void }>({ collapsed: false, toggle: () => {} });
export const useSidebar = () => useContext(Ctx);

/** PC에서 왼쪽 메뉴 전체를 접었다 펼 수 있게 합니다. */
export function AppShell({ sidebar, children }: { sidebar: React.ReactNode; children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  useEffect(() => {
    try {
      setCollapsed(localStorage.getItem(KEY) === "1");
    } catch {}
  }, []);
  const toggle = () =>
    setCollapsed((c) => {
      try {
        localStorage.setItem(KEY, c ? "0" : "1");
      } catch {}
      return !c;
    });
  return (
    <Ctx.Provider value={{ collapsed, toggle }}>
      <div
        className={`lg:grid lg:transition-[grid-template-columns] lg:duration-200 ${
          collapsed ? "lg:grid-cols-[0px_minmax(0,1fr)]" : "lg:grid-cols-[304px_minmax(0,1fr)]"
        }`}
      >
        <div className={`min-w-0 overflow-x-clip ${collapsed ? "lg:invisible" : ""}`} aria-hidden={collapsed || undefined}>
          {sidebar}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </Ctx.Provider>
  );
}
