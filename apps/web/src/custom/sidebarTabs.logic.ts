import { type Msg } from "gt-react";
import type { LucideIcon } from "lucide-react";

import type { SidebarProjectSnapshot } from "../sidebarProjectGrouping";

export interface SidebarTab {
  readonly id: string;
  readonly label: string | Msg;
  readonly icon: LucideIcon;
  readonly color: string;
  readonly kind: "all" | "scratch" | "projects";
  readonly names?: readonly string[];
  readonly paths?: readonly string[];
}

export type SidebarTabGroup = Pick<
  SidebarProjectSnapshot,
  "projectKey" | "displayName" | "isScratch" | "memberProjects"
>;

function groupMatchesTab(tab: SidebarTab, group: SidebarTabGroup): boolean {
  if (tab.kind === "all") return false;
  if (tab.kind === "scratch") return group.isScratch === true;
  if (group.isScratch) return false;
  const name = group.displayName.trim().toLowerCase();
  if (tab.names?.some((candidate) => candidate.toLowerCase() === name)) return true;
  const paths = tab.paths ?? [];
  return group.memberProjects.some((member) =>
    paths.some((path) => member.workspaceRoot.includes(path)),
  );
}

export function resolveSidebarTabKeys(
  tab: SidebarTab,
  groups: ReadonlyArray<SidebarTabGroup>,
): string[] {
  if (tab.kind === "all") return [];
  return groups.filter((group) => groupMatchesTab(tab, group)).map((group) => group.projectKey);
}

export function findActiveSidebarTabId(
  tabs: ReadonlyArray<SidebarTab>,
  groups: ReadonlyArray<SidebarTabGroup>,
  selectedKeys: ReadonlyArray<string>,
): string | null {
  if (selectedKeys.length === 0) return tabs.find((tab) => tab.kind === "all")?.id ?? null;
  const selected = new Set(selectedKeys);
  for (const tab of tabs) {
    const keys = resolveSidebarTabKeys(tab, groups);
    if (
      keys.length > 0 &&
      keys.length === selected.size &&
      keys.every((key) => selected.has(key))
    ) {
      return tab.id;
    }
  }
  return null;
}
