"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/core/button";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { PageRail } from "@/components/core/page-rail";
import { KidsMoon } from "@/components/features/kids-shared/kids-moon";
import { SpaceStarfield } from "@/components/features/kids-shared/kids-space-decor";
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
      <div className={styles.ambientOrb} aria-hidden="true" />

      <PageRail className="relative z-[1]">
        <div className={styles.launchLayout}>
          <div className={`${styles.copyReveal} ${styles.copy}`}>
            <div className={styles.editorialLabel}>
              <span>Final step</span>
              <strong>Ready to launch?</strong>
            </div>

            <h2>
              Start your child in the <span>right English course</span>
            </h2>
            <p className={styles.description}>
              Stronger foundations, better group fit, a course that feels properly built from the start.
            </p>

            <div className={styles.actions}>
              <Button variant="primary">Enroll Now</Button>
              <Button variant="ghost" dark href={LEVEL_TEST_HREF}>Take Free Level Test</Button>
            </div>

            <p className={styles.reassurance}>
              Placement comes first, so your child starts in a group that makes sense.
            </p>
          </div>

          <div className={`${styles.artReveal} ${styles.flightWindow}`} aria-hidden>
            <svg className={styles.flightPath} viewBox="0 0 560 500" fill="none">
              <path d="M218 340 C 292 300, 356 184, 494 116" />
            </svg>

            <div className={styles.rocketLaunch}>
              <div className={styles.rocketFloat}>
                <Image
                  src="/rocket_no-bg.png"
                  alt=""
                  width={296}
                  height={640}
                  sizes="(max-width: 680px) 110px, 150px"
                />
              </div>
            </div>

            <div className={styles.moon}>
              <KidsMoon variant="hero" sizes="(max-width: 899px) 60vw, 330px" />
            </div>
          </div>

          <ul className={styles.supportRail} aria-label="Course summary">
            <li data-kids-tilt><span>Duration</span><div><strong>8</strong><small>weeks</small></div></li>
            <li data-kids-tilt><span>Weekly rhythm</span><div><strong>3</strong><small>live classes</small></div></li>
            <li data-kids-tilt><span>Group size</span><div><strong>5–8</strong><small>children</small></div></li>
            <li data-kids-tilt><span>Course fee</span><div><strong>2990</strong><small>MDL</small></div></li>
          </ul>
        </div>
      </PageRail>
    </section>
  );
}
