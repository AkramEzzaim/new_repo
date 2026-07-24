import type { Metadata } from "next";
import { KidsIndividualFaq } from "@/components/features/kids-individual/kids-individual-faq";
import { KidsIndividualFinalCta } from "@/components/features/kids-individual/kids-individual-final-cta";
import { KidsIndividualHow } from "@/components/features/kids-individual/kids-individual-how";
import { SiteFooter } from "@/components/layout/site-footer";
import { IndividualKidsHero } from "./individual-kids-hero";
import { IndividualKidsFit } from "./individual-kids-fit";
import { IndividualKidsFormat } from "./individual-kids-format";
import { IndividualKidsTargets } from "./individual-kids-targets";
import { IndividualKidsPlatform } from "./individual-kids-platform";

export const metadata: Metadata = {
  title: "Kids Private English Lessons Online | 1:1 Classes for Children | Bridgeway",
  description:
    "Online private English lessons for children who need one-to-one support, a more flexible pace, or more personal attention. 60-minute live lessons.",
};

export default function IndividualKidsPage() {
  return (
    <main className="page-stack">
      <IndividualKidsHero />
      <IndividualKidsFit />
      <IndividualKidsFormat />
      <IndividualKidsTargets />
      <KidsIndividualHow appearance="light" />
      <IndividualKidsPlatform />
      <KidsIndividualFaq />
      <KidsIndividualFinalCta visual="rocket-kid" />
      <SiteFooter />
    </main>
  );
}
