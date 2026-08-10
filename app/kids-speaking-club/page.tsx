import type { Metadata } from "next";
import { KidsSpeakingClubFaq } from "@/components/features/kids-speaking-club/kids-speaking-club-faq";
import { KidsSpeakingClubFinalCta } from "@/components/features/kids-speaking-club/kids-speaking-club-final-cta";
import { KidsSpeakingClubFormat } from "@/components/features/kids-speaking-club/kids-speaking-club-format";
import { KidsSpeakingClubHero } from "@/components/features/kids-speaking-club/kids-speaking-club-hero";
import { KidsSpeakingClubHow } from "@/components/features/kids-speaking-club/kids-speaking-club-how";
import { KidsSpeakingClubWho } from "@/components/features/kids-speaking-club/kids-speaking-club-who";
import { KidsSpeakingClubWhy } from "@/components/features/kids-speaking-club/kids-speaking-club-why";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: "Kids Speaking Club Online | Speaking Practice for Children | Bridgeway",
  description:
    "A structured online speaking club for children who need more live speaking practice, more confidence, and more regular English use. 4 sessions per month.",
  alternates: {
    canonical: "/kids-speaking-club",
  },
};

export default function KidsSpeakingClubPage() {
  return (
    <main className="page-stack">
      <KidsSpeakingClubHero />
      <KidsSpeakingClubWho />
      <KidsSpeakingClubWhy />
      <KidsSpeakingClubFormat />
      <KidsSpeakingClubHow />
      <KidsSpeakingClubFaq />
      <KidsSpeakingClubFinalCta />
      <SiteFooter />
    </main>
  );
}
