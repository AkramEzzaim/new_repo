"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { IconType } from "react-icons";
import { PageRail } from "@/components/core/page-rail";
import { MissionBadge, SpaceStarfield } from "@/components/features/kids-shared/kids-space-decor";
import { KEC_SPEC_CARDS } from "@/components/features/kids-english-course/_kids-english-course-data";
import kidAstro from "@/components/features/kids-hub/kid_astro.png";
import styles from "./kids-english-course-structure.module.css";

type OrbitStyle = CSSProperties & {
  "--card-angle": string;
  "--card-counter-angle": string;
  "--card-delay": string;
};

type WordStyle = CSSProperties & {
  "--word-heading-delay": string;
  "--word-body-delay": string;
};

function SplitWords({ text, startIndex = 0 }: { text: string; startIndex?: number }) {
  return (
    <span className={styles.splitText} aria-label={text}>
      {text.split(" ").map((word, index) => (
        <span aria-hidden="true" key={`${word}-${index}`}>
          <span className={styles.wordFrame}>
            <span
              className={styles.splitWord}
              style={
                {
                  "--word-heading-delay": `${80 + (startIndex + index) * 54}ms`,
                  "--word-body-delay": `${390 + (startIndex + index) * 30}ms`,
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

function CourseCard({
  label,
  hint,
  icon: Icon,
  index,
}: {
  label: string;
  hint: string;
  icon: IconType;
  index: number;
}) {
  return (
    <article className={styles.courseCard}>
      <span className={styles.cardNumber}>{String(index + 1).padStart(2, "0")}</span>
      <span className={styles.cardIcon}>
        <Icon aria-hidden />
      </span>
      <span className={styles.cardCopy}>
        <strong>{label}</strong>
        <small>{hint}</small>
      </span>
    </article>
  );
}

export function KidsEnglishCourseStructure() {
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
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="the-course"
      className={`${styles.section} ${motionReady ? styles.motionReady : ""} ${revealed ? styles.revealed : ""}`}
    >
      <SpaceStarfield density={0.65} sparkles />
      <PageRail className={styles.rail}>
        <header className={styles.header}>
          <div className={styles.headingCopy}>
            <div className={styles.badge}>
              <MissionBadge>The course</MissionBadge>
            </div>
            <h2>
              <SplitWords text="A clear weekly rhythm," />{" "}
              <span><SplitWords text="properly structured" startIndex={4} /></span>
            </h2>
          </div>
          <p>
            <SplitWords text="Connected to English every week, without losing the structure around it." />
          </p>
        </header>

        <div className={styles.orbitStage} aria-label="Kids English course details">
          <div className={styles.orbitLine} aria-hidden />
          <div className={styles.innerOrbitLine} aria-hidden />

          <div className={styles.rocketCenter}>
            <div className={styles.rocketGlow} aria-hidden />
            <Image
              src={kidAstro}
              alt="A smiling child dressed as an astronaut"
              className={styles.rocketKid}
              priority={false}
              sizes="(max-width: 700px) 210px, 330px"
            />
            <span className={styles.centerLabel}>Your child&apos;s learning journey</span>
          </div>

          <div className={styles.orbitTrack}>
            {KEC_SPEC_CARDS.map((card, index) => (
              <div
                className={styles.orbitItem}
                style={
                  {
                    "--card-angle": `${(360 / KEC_SPEC_CARDS.length) * index}deg`,
                    "--card-counter-angle": `${(-360 / KEC_SPEC_CARDS.length) * index}deg`,
                    "--card-delay": `${680 + index * 70}ms`,
                  } as OrbitStyle
                }
                key={card.label}
              >
                <div className={styles.cardUpright} data-kids-tilt>
                  <CourseCard {...card} index={index} />
                </div>
              </div>
            ))}
          </div>

        </div>

        <div className={styles.priceBar}>
          <strong>2990 MDL</strong>
          <span aria-hidden>•</span>
          <span>two instalments available</span>
          <span aria-hidden>•</span>
          <span>14-day refund policy</span>
        </div>
      </PageRail>
    </section>
  );
}
