"use client";

import { Icon } from "@/components/ui/Icon";
import { useSidebar } from "./AppShell";

/** PC 전용: 왼쪽 메뉴 접기 / 펴기 버튼 */
export function SidebarToggle({ className = "", whenCollapsed = false }: { className?: string; whenCollapsed?: boolean }) {
  const { collapsed, toggle } = useSidebar();
  if (whenCollapsed && !collapsed) return null;
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={collapsed ? "메뉴 펴기" : "메뉴 접기"}
      title={collapsed ? "메뉴 펴기" : "메뉴 접기"}
      className={`hidden size-8 shrink-0 place-items-center rounded-md text-muted hover:bg-subtle hover:text-ink lg:grid ${className}`}
    >
      <Icon name="sidebar" size={17} />
    </button>
  );
}
