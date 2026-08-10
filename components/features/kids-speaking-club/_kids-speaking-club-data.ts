import {
  LuCalendarDays,
  LuLayers,
  LuMessageCircle,
  LuRadio,
  LuWallet,
} from "react-icons/lu";
import type { ComponentType } from "react";

export const KSC_SPEC_CHIPS = [
  { icon: LuCalendarDays, text: "4 sessions/month" },
  { icon: LuLayers, text: "age & level groups" },
  { icon: LuWallet, text: "790 MDL/month" },
] as const;

export type KscChipDef = {
  big: string;
  small: string;
  detail: string;
  icon: ComponentType<{ size?: number }>;
  side: "left" | "right";
};

export const KSC_LEFT_CHIPS: KscChipDef[] = [
  {
    big: "Live",
    small: "online sessions",
    detail: "",
    icon: LuRadio,
    side: "left",
  },
  {
    big: "4",
    small: "per month",
    detail: "",
    icon: LuCalendarDays,
    side: "left",
  },
];

export const KSC_RIGHT_CHIPS: KscChipDef[] = [
  {
    big: "Groups",
    small: "by age & level",
    detail: "",
    icon: LuLayers,
    side: "right",
  },
  {
    big: "790 MDL",
    small: "/month",
    detail: "",
    icon: LuWallet,
    side: "right",
  },
];

export const KSC_BUILDS = [
  {
    label: "More speaking time",
    detail: "regular live use inside the right level group.",
    illustration: "/kids/illustrations/learning.svg",
    accent: "from-[#38bdf8] via-[#0ea5e9] to-[#6366f1]",
  },
  {
    label: "More comfort aloud",
    detail: "confidence grows when speaking stops feeling rare.",
    illustration: "/kids/illustrations/confidence.svg",
    accent: "from-[#fde047] via-[#fb923c] to-[#f97316]",
  },
  {
    label: "Less hesitation",
    detail: "responding and using familiar language more freely.",
    illustration: "/kids/illustrations/children.svg",
    accent: "from-[#e879f9] via-[#c026d3] to-[#7c3aed]",
  },
  {
    label: "Continuity",
    detail: "English stays active between lessons and course cycles.",
    illustration: "/kids/illustrations/progression.svg",
    accent: "from-[#4ade80] via-[#10b981] to-[#06b6d4]",
  },
] as const;

export const KSC_STEPS = [
  {
    title: "Check the fit",
    detail: "free level test, or Get Started if you'd like help deciding.",
    accent: "from-[#60a5fa] to-[#2563eb]",
  },
  {
    title: "We confirm age & level",
    detail: "your child is matched into the right speaking group.",
    accent: "from-[#818cf8] to-[#4f46e5]",
  },
  {
    title: "Enroll monthly",
    detail: "join on the monthly format.",
    accent: "from-[#38bdf8] to-[#0284c7]",
  },
  {
    title: "Start speaking more",
    detail: "regular practice in a lighter, focused format.",
    accent: "from-[#a78bfa] to-[#7c3aed]",
  },
] as const;

export const KSC_FAQ = [
  {
    q: "Is Speaking Club a full course?",
    a: "No. It's a speaking-focused format, not the main path.",
  },
  {
    q: "Best option if my child is just starting English?",
    a: "Usually not. For a full structured route from the beginning, the Kids English Course is the better first step.",
  },
  {
    q: "Are the groups mixed?",
    a: "No. Groups are organised by age and level.",
  },
  {
    q: "Not sure your child is ready?",
    a: "Start with the free level test, or use Get Started.",
  },
] as const;
