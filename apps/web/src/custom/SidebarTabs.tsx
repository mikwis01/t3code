import { useGT, useMessages } from "gt-react";
import type { CSSProperties } from "react";

import { cn } from "~/lib/utils";
import { SharedTooltipTrigger } from "../components/ui/shared-tooltip";
import { SIDEBAR_TABS } from "./sidebarTabs.config";
import {
  findActiveSidebarTabId,
  resolveSidebarTabKeys,
  type SidebarTabGroup,
} from "./sidebarTabs.logic";

export function SidebarTabs({
  groups,
  selectedKeys,
  onSelectKeys,
}: {
  groups: ReadonlyArray<SidebarTabGroup>;
  selectedKeys: ReadonlyArray<string>;
  onSelectKeys: (keys: readonly string[]) => void;
}) {
  const gt = useGT();
  const m = useMessages();
  const activeTabId = findActiveSidebarTabId(SIDEBAR_TABS, groups, selectedKeys);
  return (
    <nav
      aria-label={gt`Sidebar tabs`}
      data-custom-sidebar-tabs
      className="mt-1.5 grid auto-cols-fr grid-flow-col gap-0.5 border-b border-sidebar-border pb-1.5"
    >
      {SIDEBAR_TABS.map((tab) => {
        const keys = resolveSidebarTabKeys(tab, groups);
        const isActive = tab.id === activeTabId;
        const isEmpty = tab.kind !== "all" && keys.length === 0;
        const label = m(tab.label);
        const Icon = tab.icon;
        return (
          <SharedTooltipTrigger
            key={tab.id}
            label={isEmpty ? gt`${{ label }}: no matching projects` : label}
            render={
              <button
                type="button"
                aria-pressed={isActive}
                aria-disabled={isEmpty}
                onClick={() => {
                  if (!isEmpty) onSelectKeys(keys);
                }}
                style={{ "--tab-color": tab.color } as CSSProperties}
                className={cn(
                  "group/tab relative flex min-w-0 flex-col items-center gap-1 rounded-md px-1 pb-1.5 pt-2 text-2xs font-medium leading-none text-sidebar-muted-foreground outline-none transition-colors",
                  "hover:bg-sidebar-row-hover hover:text-sidebar-foreground focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-ring/70",
                  isEmpty &&
                    "cursor-default opacity-35 hover:bg-transparent hover:text-sidebar-muted-foreground",
                  isActive && "bg-sidebar-row-active text-sidebar-foreground",
                )}
              />
            }
          >
            <Icon
              className={cn(
                "size-4 shrink-0 transition-colors",
                isActive ? "text-(--tab-color)" : "text-(--sidebar-icon-color)",
                !isEmpty && "group-hover/tab:text-(--tab-color)",
              )}
            />
            <span className="max-w-full truncate">{label}</span>
            {isActive ? (
              <span
                aria-hidden
                className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-(--tab-color)"
              />
            ) : null}
          </SharedTooltipTrigger>
        );
      })}
    </nav>
  );
}
