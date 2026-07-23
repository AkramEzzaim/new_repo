"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/core/button";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { PageRail } from "@/components/core/page-rail";
import ScrollReveal from "@/components/core/scroll-reveal";
import {
  KidsStarShineStyles,
  MissionBadge,
  SpaceStarfield,
  SparkleDoodle,
} from "@/components/features/kids-shared/kids-space-decor";
import { useScrollReveal } from "@/lib/motion";

export function KidsIndividualFinalCta({
  appearance = "dark",
}: {
  appearance?: "dark" | "light";
}) {
  const root = useScrollReveal<HTMLElement>();
  const [subPlay, setSubPlay] = useState(false);
  const isLight = appearance === "light";

  return (
    <section
      ref={root}
      id="enroll"
      className={`relative flex min-h-[80svh] flex-col justify-center overflow-hidden rounded-[var(--radius-section)] py-[clamp(96px,12vw,150px)] ${
        isLight
          ? "bg-[linear-gradient(180deg,#eef5ff_0%,#e6eefb_52%,#eef1f8_100%)] text-navy"
          : "bg-[linear-gradient(180deg,#070f24_0%,#0c1f4a_22%,#1e3a8a_52%,#2563eb_78%,#3b82f6_100%)] text-white"
      }`}
    >
      <KidsStarShineStyles />
      <SpaceStarfield
        density={1.3}
        sparkles
        palette="blue"
        shine
        className={isLight ? "opacity-40" : "opacity-60"}
      />

      <div
        className={`pointer-events-none absolute inset-0 ${
          isLight
            ? "bg-[radial-gradient(ellipse_120%_70%_at_50%_0%,rgba(255,255,255,0.92)_0%,transparent_58%)]"
            : "bg-[radial-gradient(ellipse_120%_70%_at_50%_0%,rgba(219,234,254,0.2)_0%,transparent_55%)]"
        }`}
        aria-hidden
      />

      <PageRail className="relative z-[1] grid grid-cols-1 items-center gap-[clamp(40px,6vw,72px)] min-[900px]:grid-cols-[minmax(0,1.05fr)_minmax(240px,360px)]">
        <div data-reveal className="min-w-0 text-center min-[900px]:text-left">
          <div className="mb-5 flex justify-center min-[900px]:justify-start">
            <MissionBadge
              className={
                isLight
                  ? "!border-[#2563eb]/25 !bg-white/85 !text-[#1e3a8a] [&_.size-2]:!bg-[#2563eb]"
                  : ""
              }
            >
              Ready when you are
            </MissionBadge>
          </div>

          <HedCursorEntry
            as="h2"
            tone={isLight ? "light" : "dark"}
            lead="One-to-one,"
            accent="when they need it"
            size="clamp(30px, 4.6vw, 54px)"
            style={{ lineHeight: 1.08, letterSpacing: "-0.03em", textWrap: "balance" }}
            onComplete={() => setSubPlay(true)}
          />

          <div className="mx-auto mt-6 max-w-[480px] min-[900px]:mx-0">
            <ScrollReveal
              play={subPlay}
              as="div"
              enableBlur
              baseOpacity={0.2}
              baseRotation={2}
              blurStrength={3}
              size="clamp(16px, 1.7vw, 19px)"
              color={isLight ? "#475569" : "#dbeafe"}
              containerClassName="w-full"
              textClassName="!font-normal !leading-[1.62] text-center min-[900px]:!text-left"
            >
              Flexible lessons, personal attention, built around your child.
            </ScrollReveal>
          </div>

          <div className="mt-[clamp(32px,4vw,44px)] flex flex-wrap items-center justify-center gap-3.5 min-[900px]:justify-start">
            <Button variant="primary">Enroll Now</Button>
            <Button variant="ghost" dark={!isLight} href={LEVEL_TEST_HREF}>
              Take Free Level Test
            </Button>
          </div>

          <p
            className={`mt-4 text-center font-[family-name:var(--font-inter)] text-[13px] min-[900px]:text-left ${
              isLight ? "text-[#475569]" : "text-[#dbeafe]/90"
            }`}
          >
            <Link href="#" className="underline-offset-2 hover:underline">
              Not sure? Get Started
            </Link>
          </p>
        </div>

        <div data-reveal className="relative flex items-center justify-center">
          <div className="relative aspect-square w-full max-w-[min(100%,300px)]">
            <SparkleDoodle className="absolute -right-2 top-[8%] size-6 text-[#fde047]" />
            <SparkleDoodle
              className={`absolute bottom-[12%] left-0 size-4 rotate-12 ${
                isLight ? "text-[#2563eb]/55" : "text-[#bfdbfe]/80"
              }`}
            />
            <svg className="h-full w-full" viewBox="0 0 200 200" fill="none" aria-hidden>
              <ellipse cx="100" cy="100" rx="78" ry="34" stroke={isLight ? "#2563eb" : "#bfdbfe"} strokeWidth="2" strokeDasharray="5 7" opacity="0.45" transform="rotate(-14 100 100)" />
              <circle cx="100" cy="100" r="22" fill={isLight ? "rgba(37,99,235,0.1)" : "rgba(255,255,255,0.12)"} stroke={isLight ? "rgba(37,99,235,0.35)" : "rgba(255,255,255,0.35)"} strokeWidth="1.5" />
              <circle cx="100" cy="58" r="12" fill="#fde047" opacity="0.95" />
              <circle cx="100" cy="58" r="5" fill="white" opacity="0.9" />
            </svg>
          </div>
        </div>
      </PageRail>

      <p
        data-reveal
        className={`relative z-[1] mt-[clamp(36px,5vw,56px)] text-center font-[family-name:var(--font-inter)] text-[13.5px] tracking-[0.04em] ${
          isLight ? "text-[#475569]" : "text-[#bfdbfe]/85"
        }`}
      >
        60-minute live lessons • single or 10-lesson pack • personal focus
      </p>
    </section>
  );
}
