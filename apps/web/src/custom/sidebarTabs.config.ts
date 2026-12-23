import {
  BriefcaseIcon,
  CodeXmlIcon,
  GraduationCapIcon,
  LayersIcon,
  MessageCircleIcon,
  YoutubeIcon,
} from "lucide-react";
import { msg } from "gt-react";

import type { SidebarTab } from "./sidebarTabs.logic";

export const SIDEBAR_TABS: readonly SidebarTab[] = [
  {
    id: "all",
    label: msg("Wszystko"),
    icon: LayersIcon,
    color: "var(--sidebar-foreground)",
    kind: "all",
  },
  {
    id: "youtube",
    label: msg("YouTube"),
    icon: YoutubeIcon,
    color: "#ef4444",
    kind: "projects",
    names: ["youtube"],
    paths: ["/rbrain/projects/youtube"],
  },
  {
    id: "learning",
    label: msg("Learning"),
    icon: GraduationCapIcon,
    color: "#3b82f6",
    kind: "projects",
    names: ["learning", "uni", "studia", "university"],
    paths: ["/rbrain/university", "/rbrain/learning"],
  },
  {
    id: "work",
    label: msg("Praca"),
    icon: BriefcaseIcon,
    color: "#f59e0b",
    kind: "projects",
    names: ["praca", "work", "pay"],
    paths: ["/rbrain/projects/praca", "/rbrain/projects/work", "/Users/raev/pay"],
  },
  {
    id: "code",
    label: msg("Kod"),
    icon: CodeXmlIcon,
    color: "#10b981",
    kind: "projects",
    names: ["coding", "t3code"],
    paths: ["/rbrain/projects/coding"],
  },
  {
    id: "scratch",
    label: msg("Pytania"),
    icon: MessageCircleIcon,
    color: "#a855f7",
    kind: "scratch",
  },
];
