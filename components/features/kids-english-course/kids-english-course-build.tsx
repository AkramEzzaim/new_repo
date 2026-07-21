"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { PageRail } from "@/components/core/page-rail";
import { MissionBadge } from "@/components/features/kids-shared/kids-space-decor";
import { KEC_SKILLS } from "@/components/features/kids-english-course/_kids-english-course-data";
import styles from "./kids-english-course-build.module.css";

type RevealStyle = CSSProperties & {
  "--reveal-delay": string;
};

type WordStyle = CSSProperties & {
  "--word-delay": string;
};

function SplitWords({
  text,
  baseDelay,
  step = 40,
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

function SkillIllustration({ index }: { index: number }) {
  const commonProps = {
    className: styles.skillSvg,
    viewBox: "0 0 260 210",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true,
  } as const;

  if (index === 0) {
    return (
      <svg {...commonProps}>
        <circle cx="130" cy="105" r="82" className={styles.svgHalo} />
        <g className={styles.floatOne}>
          <path d="M51 57h103a18 18 0 0 1 18 18v31a18 18 0 0 1-18 18H96l-28 23 7-23H51a18 18 0 0 1-18-18V75a18 18 0 0 1 18-18Z" className={styles.svgSolid} />
          <circle cx="77" cy="91" r="6" className={styles.svgInk} />
          <circle cx="103" cy="91" r="6" className={styles.svgInk} />
          <circle cx="129" cy="91" r="6" className={styles.svgInk} />
        </g>
        <g className={styles.floatTwo}>
          <path d="M158 113h49a15 15 0 0 1 15 15v20a15 15 0 0 1-15 15h-13l5 17-21-17h-20a15 15 0 0 1-15-15v-20a15 15 0 0 1 15-15Z" className={styles.svgGlass} />
          <path d="M164 138h34" className={styles.svgLine} />
        </g>
      </svg>
    );
  }

  if (index === 1) {
    return (
      <svg {...commonProps}>
        <circle cx="130" cy="105" r="82" className={styles.svgHalo} />
        <path d="M66 111v-15a64 64 0 0 1 128 0v15" className={`${styles.svgOutline} ${styles.drawLine}`} />
        <rect x="51" y="103" width="35" height="62" rx="17" className={`${styles.svgSolid} ${styles.floatOne}`} />
        <rect x="174" y="103" width="35" height="62" rx="17" className={`${styles.svgSolid} ${styles.floatTwo}`} />
        <g className={styles.pulseBars}>
          <path d="M105 107v22M122 94v48M139 102v32M156 89v58" className={styles.svgLine} />
        </g>
      </svg>
    );
  }

  if (index === 2) {
    return (
      <svg {...commonProps}>
        <circle cx="130" cy="105" r="82" className={styles.svgHalo} />
        <g className={styles.floatOne}>
          <rect x="43" y="63" width="65" height="78" rx="15" className={styles.svgGlass} />
          <text x="75.5" y="116" textAnchor="middle" className={styles.svgLetter}>A</text>
        </g>
        <g className={styles.floatTwo}>
          <rect x="99" y="42" width="65" height="78" rx="15" className={styles.svgSolid} />
          <text x="131.5" y="95" textAnchor="middle" className={`${styles.svgLetter} ${styles.svgInk}`}>B</text>
        </g>
        <g className={styles.floatThree}>
          <rect x="155" y="73" width="65" height="78" rx="15" className={styles.svgGlass} />
          <text x="187.5" y="126" textAnchor="middle" className={styles.svgLetter}>C</text>
        </g>
      </svg>
    );
  }

  if (index === 3) {
    return (
      <svg {...commonProps}>
        <circle cx="130" cy="105" r="82" className={styles.svgHalo} />
        <path d="M37 61c38-10 70 0 93 18v88c-23-18-55-28-93-18V61Z" className={styles.svgGlass} />
        <path d="M223 61c-38-10-70 0-93 18v88c23-18 55-28 93-18V61Z" className={styles.svgSolid} />
        <path d="M130 79v88" className={styles.svgLine} />
        <path d="m62 105 12 12 25-29M157 105h39M157 124h29" className={`${styles.svgLine} ${styles.drawLine}`} />
      </svg>
    );
  }

  return (
    <svg {...commonProps}>
      <circle cx="130" cy="105" r="82" className={styles.svgHalo} />
      <path d="M63 161h134" className={styles.svgLine} />
      <path d="M77 161v-27h35v27M112 161v-48h35v48M147 161V88h35v73" className={styles.svgGlass} />
      <g className={styles.floatOne}>
        <circle cx="130" cy="60" r="24" className={styles.svgSolid} />
        <path d="m130 44 5 10 12 2-9 8 2 12-10-6-10 6 2-12-9-8 12-2 5-10Z" className={styles.svgInk} />
      </g>
      <path d="m77 124 16-17 14 9 24-29 17 9 26-31" className={`${styles.svgLine} ${styles.drawLine}`} />
    </svg>
  );
}

export function KidsEnglishCourseBuild() {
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
      className={`${styles.section} ${motionReady ? styles.motionReady : ""} ${revealed ? styles.revealed : ""}`}
    >
      <PageRail className={styles.rail}>
        <div className={styles.showcase}>
          <div className={styles.intro}>
            <div>
              <div className={styles.badgeReveal}>
                <MissionBadge className={styles.badge}>What they build</MissionBadge>
              </div>
              <h2>
                <SplitWords text="A stronger base across" baseDelay={70} />{" "}
                <span><SplitWords text="the skills that matter early" baseDelay={70} startIndex={4} /></span>
              </h2>
              <p className={styles.subheadline}>
                <SplitWords
                  text="Not just exposure or repetition. Real growth where it counts."
                  baseDelay={360}
                  step={27}
                />
              </p>
            </div>

            <p
              className={`${styles.coda} ${styles.codaReveal}`}
              style={{ "--reveal-delay": "980ms" } as RevealStyle}
            >
              The goal isn&apos;t early perfection. It&apos;s a better base, built properly.
            </p>
          </div>

          <div className={styles.skillsArea}>
            <p
              className={`${styles.skillsLabel} ${styles.skillsLabelReveal}`}
              style={{ "--reveal-delay": "430ms" } as RevealStyle}
            >Skills</p>
            <ul className={styles.accordion}>
              {KEC_SKILLS.map((item, index) => (
                <li
                  className={styles.skillItem}
                  key={item.label}
                  style={{ "--reveal-delay": `${520 + index * 85}ms` } as RevealStyle}
                >
                  <article
                    className={styles.skillCard}
                    tabIndex={0}
                    aria-label={`${item.label}: ${item.detail}`}
                  >
                    <div className={styles.collapsedContent} aria-hidden="true">
                      <span className={styles.verticalTitle}>{item.label}</span>
                      <span className={styles.largeNumber}>{index + 1}</span>
                    </div>

                    <div className={styles.expandedContent}>
                      <span className={styles.cardNumber}>{String(index + 1).padStart(2, "0")}</span>
                      <div className={styles.illustrationWrap}>
                        <SkillIllustration index={index} />
                      </div>
                      <div className={styles.cardCopy}>
                        <h3>{item.label}</h3>
                        <p>{item.detail}</p>
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PageRail>
    </section>
  );
}
