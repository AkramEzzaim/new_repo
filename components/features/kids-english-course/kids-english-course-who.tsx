"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { LuArrowUpRight } from "react-icons/lu";
import courseAudienceKids from "@/public/kids/course-audience-kids.png";
import { PageRail } from "@/components/core/page-rail";
import { Button } from "@/components/core/button";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { MissionBadge } from "@/components/features/kids-shared/kids-space-decor";
import styles from "./kids-english-course-who.module.css";

type RevealStyle = CSSProperties & {
  "--reveal-delay": string;
};

type WordStyle = CSSProperties & {
  "--word-delay": string;
};

function SplitWords({
  text,
  baseDelay,
  step = 38,
  startIndex = 0,
}: {
  text: string;
  baseDelay: number;
  step?: number;
  startIndex?: number;
}) {
  return (
    <span className={styles.splitText} aria-label={text}>
      {text.split(" ").map((word, index) => (
        <span aria-hidden="true" key={`${word}-${index}`}>
          <span className={styles.wordFrame}>
            <span
              className={styles.splitWord}
              style={
                {
                  "--word-delay": `${baseDelay + (startIndex + index) * step}ms`,
                } as WordStyle
              }
            >
              {word}
            </span>
          </span>{" "}
        </span>
      ))}
    </span>
  );
}

const CHILD_FIT_POINTS = [
  "need a better start in English from the beginning",
  "benefit from learning with other children at a similar stage",
  "need consistency, rhythm, and a group that makes sense",
  "are more likely to grow in confidence inside a small-group setting",
  "need a course that feels structured, not improvised",
] as const;

const PARENT_FIT_POINTS = [
  "more visibility around the course",
  "stronger group quality",
  "clearer progression",
  "a learning path that feels properly built",
] as const;

export function KidsEnglishCourseWho() {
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
      { threshold: 0.08, rootMargin: "0px 0px -5% 0px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} ${motionReady ? styles.motionReady : ""} ${revealed ? styles.revealed : ""} relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)] text-navy`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_24%_18%,rgba(255,255,255,0.65)_0%,transparent_42%),radial-gradient(circle_at_78%_82%,rgba(219,234,254,0.55)_0%,transparent_48%)]"
        aria-hidden
      />

      <PageRail className="relative z-[1]">
        <div className={styles.introGrid}>
          <div className={styles.introCopy}>
            <div className={`${styles.badgeReveal} mb-4`}>
              <MissionBadge className="!border-[#2563eb]/30 !bg-white/80 !text-[#1e3a8a] [&_.size-2]:!bg-[#2563eb]">
                Who this course is for
              </MissionBadge>
            </div>

            <h2 className="m-0 font-[family-name:var(--font-gotham)] text-[clamp(28px,4vw,46px)] font-medium leading-[1.08] tracking-[-0.035em] text-navy">
              <SplitWords text="Who this course" baseDelay={70} />{" "}
              <span className="text-[#3478df]"><SplitWords text="is for" baseDelay={70} startIndex={3} /></span>
            </h2>

            <p className="mt-5 max-w-[54ch] font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,19px)] font-normal leading-[1.62] text-[var(--color-text-muted)]">
              <SplitWords
                text="Built for children who need a stronger English foundation inside a clear, age-appropriate structure."
                baseDelay={300}
                step={25}
              />
            </p>
          </div>

          <div
            className={`${styles.visualReveal} ${styles.courseVisual}`}
            style={{ "--reveal-delay": "460ms" } as RevealStyle}
            aria-label="Two children learning English together"
          >
            <div className="absolute inset-[16%_8%_8%] rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.2),transparent_68%)] blur-2xl" aria-hidden />
            <Image
              src={courseAudienceKids}
              alt="Two children smiling and learning together from an open book"
              width={1536}
              height={1024}
              sizes="(max-width: 899px) 90vw, 620px"
              className={styles.audienceImage}
            />
          </div>
        </div>

        <div className={styles.audienceGrid}>
          <article
            className={`${styles.contentCardReveal} ${styles.audienceColumn} ${styles.childColumn}`}
            style={{ "--reveal-delay": "530ms" } as RevealStyle}
          >
            <h3>
              <SplitWords text="This course is right for children who:" baseDelay={610} step={28} />
            </h3>
            <ul className={styles.audienceList}>
              {CHILD_FIT_POINTS.map((point, index) => (
                <li
                  key={point}
                  className={`${styles.listItemReveal} ${styles.audienceItem}`}
                  style={{ "--reveal-delay": `${790 + index * 68}ms` } as RevealStyle}
                >
                  <span className={styles.itemNumber}>{String(index + 1).padStart(2, "0")}</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>

          <article
            className={`${styles.contentCardReveal} ${styles.audienceColumn} ${styles.parentColumn}`}
            style={{ "--reveal-delay": "610ms" } as RevealStyle}
          >
            <h3>
              <SplitWords text="It is especially right for parents who want:" baseDelay={690} step={28} />
            </h3>
            <ul className={styles.audienceList}>
              {PARENT_FIT_POINTS.map((point, index) => (
                <li
                  key={point}
                  className={`${styles.listItemReveal} ${styles.audienceItem}`}
                  style={{ "--reveal-delay": `${870 + index * 68}ms` } as RevealStyle}
                >
                  <span className={styles.itemNumber}>{String(index + 1).padStart(2, "0")}</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className={styles.fitBlock}>
          <div
            className={styles.fitLabelReveal}
            style={{ "--reveal-delay": "1030ms" } as RevealStyle}
          >
            <p className={styles.fitLabel}>Choosing the right format</p>
          </div>

          <p
            className={`${styles.fitCardReveal} ${styles.fitStatement}`}
            style={{ "--reveal-delay": "1100ms" } as RevealStyle}
          >
            This group course is the best fit if you want the main, structured Bridgeway path for your child. If you need one-to-one flexibility or a highly specific personal focus right now,{" "}
            <Link href="/kids/individual" className={styles.fitLink}>
              Individual Kids is the better fit
              <LuArrowUpRight aria-hidden />
            </Link>
            .
          </p>
        </div>

        <div
          className={`${styles.ctaReveal} mt-[clamp(32px,4vw,44px)] flex flex-wrap gap-3.5`}
          style={{ "--reveal-delay": "1280ms" } as RevealStyle}
        >
          <Button variant="primary">Enroll Now</Button>
          <Button variant="ghost" href={LEVEL_TEST_HREF}>Take Free Level Test</Button>
        </div>
      </PageRail>
    </section>
  );
}
