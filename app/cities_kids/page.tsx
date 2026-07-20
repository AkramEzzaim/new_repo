import type { Metadata } from "next";
import { CitiesKidsPage } from "@/components/features/cities-kids/cities-kids-page";
import "@/components/features/cities-kids/cities-kids.css";
import "@/components/features/cities-kids/stack.css";

export const metadata: Metadata = {
  title: "Kids English Across Moldova | Bridgeway",
  description:
    "Live online English classes for children across Moldova, with small groups, guided placement, and a clear 8-week learning path.",
};

export default function CitiesKidsRoute() {
  return <CitiesKidsPage />;
}
