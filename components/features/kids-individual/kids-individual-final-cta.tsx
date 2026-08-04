"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/core/button";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { PageRail } from "@/components/core/page-rail";
import { SplitText, SUB_SPLIT, TITLE_SPLIT } from "@/components/core/split-text";
import kidHeroImage from "@/components/features/kids-hub/img/KID-HERO.png";
import {
  KidsStarShineStyles,
  MissionBadge,
  SpaceStarfield,
  SparkleDoodle,
} from "@/components/features/kids-shared/kids-space-decor";
import { useScrollReveal } from "@/lib/motion";
import styles from "./kids-individual-final-cta.module.css";

export function KidsIndividualFinalCta({
  appearance = "dark",
  visual = "orbit",
}: {
  appearance?: "dark" | "light";
  visual?: "orbit" | "rocket-kid";
}) {
  const root = useScrollReveal<HTMLElement>();
  const rocketSceneRef = useRef<HTMLDivElement>(null);
  const [rocketVisible, setRocketVisible] = useState(false);
  const isLight = appearance === "light";

  useEffect(() => {
    if (visual !== "rocket-kid") return;

    const scene = rocketSceneRef.current;
    if (!scene) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setRocketVisible(true);
        observer.disconnect();
      },
      { threshold: 0.28 },
    );

    observer.observe(scene);
    return () => observer.disconnect();
  }, [visual]);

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

      <PageRail
        className={`relative z-[1] grid grid-cols-1 items-center gap-[clamp(40px,6vw,72px)] ${
          visual === "rocket-kid"
            ? "min-[900px]:grid-cols-[minmax(0,0.9fr)_minmax(410px,1.1fr)]"
            : "min-[900px]:grid-cols-[minmax(0,1.05fr)_minmax(240px,360px)]"
        }`}
      >
        <div className="min-w-0 text-center min-[900px]:text-left">
          <div data-reveal className="mb-5 flex justify-center min-[900px]:justify-start">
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

          <h2 className="m-0 font-[family-name:var(--font-gotham)] text-[clamp(30px,4.6vw,54px)] font-bold leading-[1.08] tracking-[-0.03em] [text-wrap:balance]">
            <SplitText
              {...TITLE_SPLIT}
              tag="span"
              text="One-to-one,"
              className={`!block !text-center min-[900px]:!text-left ${isLight ? "text-[#071a42]" : "text-white"}`}
            />
            <SplitText
              {...TITLE_SPLIT}
              tag="span"
              text="when they need it"
              className={`!block !text-center min-[900px]:!text-left ${isLight ? "text-[#2f73e8]" : "text-[#bfdbfe]"}`}
            />
          </h2>

          <div className="mx-auto mt-6 max-w-[480px] min-[900px]:mx-0">
            <SplitText
              {...SUB_SPLIT}
              tag="p"
              text="Flexible lessons, personal attention, built around your child."
              className={`w-full !text-center font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,19px)] font-normal leading-[1.62] min-[900px]:!text-left ${
                isLight ? "text-[#475569]" : "text-[#dbeafe]"
              }`}
            />
          </div>

          <div data-reveal className="mt-[clamp(32px,4vw,44px)] flex flex-wrap items-center justify-center gap-3.5 min-[900px]:justify-start">
            <Button variant="primary">Enroll Now</Button>
            <Button variant="ghost" dark={!isLight} href={LEVEL_TEST_HREF}>
              Take Free Level Test
            </Button>
          </div>

          <p
            data-reveal
            className={`mt-4 text-center font-[family-name:var(--font-inter)] text-[13px] min-[900px]:text-left ${
              isLight ? "text-[#475569]" : "text-[#dbeafe]/90"
            }`}
          >
            <Link href="#" className="underline-offset-2 hover:underline">
              Not sure? Get Started
            </Link>
          </p>
        </div>

        {visual === "rocket-kid" ? (
          <div
            ref={rocketSceneRef}
            data-reveal
            className="relative flex items-center justify-center"
          >
            <div className={styles.rocketScene} aria-hidden>
              <svg
                className={styles.spaceShape}
                viewBox="0 0 920 690"
                fill="none"
                aria-hidden
              >
                <defs>
                  <linearGradient id="ctaShapeBlue" x1="156" y1="68" x2="720" y2="635" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#f7faff" />
                    <stop offset="0.52" stopColor="#e4edff" />
                    <stop offset="1" stopColor="#cddcff" />
                  </linearGradient>
                  <linearGradient id="ctaShapeGold" x1="126" y1="220" x2="450" y2="635" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#eff6ff" />
                    <stop offset="1" stopColor="#bfdbfe" />
                  </linearGradient>
                  <filter id="ctaShapeShadow" x="-20%" y="-20%" width="140%" height="150%">
                    <feDropShadow dx="0" dy="24" stdDeviation="24" floodColor="#071a42" floodOpacity="0.18" />
                  </filter>
                </defs>

                <path
                  d="M115 178C136 82 222 24 315 61L495 153C584 198 655 206 737 172C823 136 902 190 899 285L886 431C877 539 803 622 698 649L485 686C362 707 239 673 157 584L90 508C20 428 35 305 115 178Z"
                  fill="url(#ctaShapeGold)"
                  opacity="0.98"
                />
                <path
                  d="M159 111C191 26 280 15 361 61L504 145C598 200 692 215 782 181C869 148 920 220 898 318L871 438C847 545 770 622 664 651L452 680C334 696 224 649 160 561L98 475C43 398 63 274 118 199L159 111Z"
                  fill="url(#ctaShapeBlue)"
                  filter="url(#ctaShapeShadow)"
                />

                <path
                  d="M58 337C98 199 199 160 310 154C455 146 542 99 664 113C778 126 832 213 894 244C938 266 944 342 901 386C844 444 795 489 790 555C784 639 676 676 582 648C488 621 413 631 335 672C258 712 135 669 91 575C43 472 24 455 58 337Z"
                  stroke="#6f9df3"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray="15 18"
                  opacity="0.76"
                />

                <g className={styles.shapePlanet}>
                  <ellipse cx="254" cy="154" rx="46" ry="17" fill="#7da8f5" opacity="0.55" transform="rotate(-16 254 154)" />
                  <circle cx="254" cy="154" r="29" fill="#8bb4ff" />
                  <path d="M228 153C246 162 265 163 282 154" stroke="#f7fbff" strokeWidth="6" strokeLinecap="round" opacity="0.78" />
                </g>
                <g className={styles.shapeMoon}>
                  <path d="M775 215C744 218 724 248 733 278C742 308 777 322 802 305C782 304 766 290 761 271C756 251 762 232 775 215Z" fill="#f9fbff" stroke="#8db2f5" strokeWidth="2" />
                </g>
                <g fill="#dbeafe">
                  <path d="M342 105L348 122L365 128L348 134L342 151L336 134L319 128L336 122L342 105Z" />
                  <path d="M679 278L684 292L698 297L684 302L679 316L674 302L660 297L674 292L679 278Z" />
                  <path d="M742 502L748 519L765 525L748 531L742 548L736 531L719 525L736 519L742 502Z" />
                </g>
                <path d="M694 246L703 268L727 270L708 285L713 309L694 296L674 309L680 285L660 270L685 268L694 246Z" fill="#93c5fd" stroke="#60a5fa" strokeWidth="3" />
                <circle cx="200" cy="431" r="14" fill="#6b9cf3" />
                <circle cx="827" cy="451" r="10" fill="#93c5fd" />
              </svg>

              <div
                className={`${styles.rocketEntrance} ${
                  rocketVisible ? styles.rocketVisible : ""
                }`}
              >
                <div className={styles.rocketFloat}>
                  <Image
                    src={kidHeroImage}
                    alt=""
                    sizes="(max-width: 899px) 88vw, 48vw"
                    className={styles.rocketImage}
                    draggable={false}
                  />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div data-reveal className="relative flex items-center justify-center">
            <div className="relative aspect-square w-full max-w-[min(100%,300px)]">
              <SparkleDoodle className="absolute -right-2 top-[8%] size-6 text-[#93c5fd]" />
              <SparkleDoodle
                className={`absolute bottom-[12%] left-0 size-4 rotate-12 ${
                  isLight ? "text-[#2563eb]/55" : "text-[#bfdbfe]/80"
                }`}
              />
              <svg className="h-full w-full" viewBox="0 0 200 200" fill="none" aria-hidden>
                <ellipse cx="100" cy="100" rx="78" ry="34" stroke={isLight ? "#2563eb" : "#bfdbfe"} strokeWidth="2" strokeDasharray="5 7" opacity="0.45" transform="rotate(-14 100 100)" />
                <circle cx="100" cy="100" r="22" fill={isLight ? "rgba(37,99,235,0.1)" : "rgba(255,255,255,0.12)"} stroke={isLight ? "rgba(37,99,235,0.35)" : "rgba(255,255,255,0.35)"} strokeWidth="1.5" />
                <circle cx="100" cy="58" r="12" fill="#93c5fd" opacity="0.95" />
                <circle cx="100" cy="58" r="5" fill="white" opacity="0.9" />
              </svg>
            </div>
          </div>
        )}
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
