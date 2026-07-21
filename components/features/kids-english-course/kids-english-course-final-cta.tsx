"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/core/button";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { PageRail } from "@/components/core/page-rail";
import { KidsMoon } from "@/components/features/kids-shared/kids-moon";
import { MissionBadge, SpaceStarfield } from "@/components/features/kids-shared/kids-space-decor";
import styles from "./kids-english-course-final-cta.module.css";

export function KidsEnglishCourseFinalCta() {
  const sectionRef = useRef<HTMLElement>(null);
  const [motionReady, setMotionReady] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRevealed(true);
      return;
    }

    setMotionReady(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setRevealed(true);
        observer.disconnect();
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="enroll"
      className={`${styles.section} ${motionReady ? styles.motionReady : ""} ${revealed ? styles.revealed : ""} relative flex min-h-[100svh] flex-col justify-center overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#070f24_0%,#0c1f4a_24%,#1e3a8a_58%,#2563eb_100%)] py-[clamp(96px,12vw,150px)] text-white`}
    >
      <SpaceStarfield density={0.8} sparkles palette="blue" className="opacity-50" />
      <PageRail className="relative z-[1] grid grid-cols-1 items-center gap-[clamp(40px,6vw,72px)] min-[900px]:grid-cols-[minmax(0,1.05fr)_minmax(280px,440px)]">
        <div className={`${styles.copyReveal} relative min-w-0 text-center min-[900px]:text-left`}>
          <div className="mb-5 flex justify-center min-[900px]:justify-start">
            <MissionBadge>Ready to launch?</MissionBadge>
          </div>
          <h2 className="font-[family-name:var(--font-gotham)] text-[clamp(30px,4.6vw,54px)] font-medium leading-[1.08] tracking-[-0.03em] text-white">
            Start your child in the <span className="text-[#93c5fd]">right English course</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[520px] font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,19px)] leading-[1.62] text-[#dbeafe] min-[900px]:mx-0">
            Stronger foundations, better group fit, a course that feels properly built from the start.
          </p>
          <div className="mt-[clamp(32px,4vw,44px)] flex flex-wrap items-center justify-center gap-3.5 min-[900px]:justify-start">
            <Button variant="primary">Enroll Now</Button>
            <Button variant="ghost" dark href={LEVEL_TEST_HREF}>Take Free Level Test</Button>
          </div>
        </div>

        <div className={`${styles.artReveal} relative mx-auto aspect-square w-full max-w-[min(100%,440px)]`} aria-hidden>
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 440 440" fill="none">
            <path d="M36 372 C 120 340, 180 260, 248 188 S 320 108, 328 92" stroke="#fde047" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="8 10" opacity="0.55" />
          </svg>
          <div className="absolute bottom-[14%] left-[2%] z-[2] w-[clamp(100px,28%,148px)]">
            <Image src="/rocket_no-bg.png" alt="" width={296} height={640} sizes="148px" className="h-auto w-full -rotate-[28deg] drop-shadow-[0_16px_32px_rgba(37,99,235,0.45)]" />
          </div>
          <div className="absolute right-[-2%] top-[2%] z-[3] w-[min(78%,340px)]">
            <KidsMoon variant="hero" sizes="(max-width: 899px) 72vw, 340px" />
          </div>
        </div>
      </PageRail>
      <p className={`${styles.supportReveal} relative z-[1] mt-[clamp(36px,5vw,56px)] text-center font-[family-name:var(--font-inter)] text-[13.5px] tracking-[0.04em] text-[#bfdbfe]/85`}>
        8-week course • 3 live classes/week • groups of 5–8 • 2990 MDL
      </p>
    </section>
  );
}
