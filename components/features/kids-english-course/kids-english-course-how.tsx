"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import { LuClipboardCheck, LuUsers, LuCreditCard, LuRocket } from "react-icons/lu";
import { PageRail } from "@/components/core/page-rail";
import { MissionBadge } from "@/components/features/kids-shared/kids-space-decor";
import { KEC_STEPS } from "@/components/features/kids-english-course/_kids-english-course-data";
import styles from "./kids-english-course-how.module.css";

const STEP_ICONS: ComponentType<{ className?: string; strokeWidth?: number }>[] = [
  LuClipboardCheck,
  LuUsers,
  LuCreditCard,
  LuRocket,
];

export function KidsEnglishCourseHow() {
  const sectionRef = useRef<HTMLElement>(null);
  const [motionReady, setMotionReady] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    setMotionReady(true);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add(styles.visible);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -10% 0px" },
    );

    section.querySelectorAll("[data-timeline-reveal]").forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className={`${styles.section} ${motionReady ? styles.motionReady : ""}`}
    >
      <PageRail className={styles.rail}>
        <header className={styles.header} data-timeline-reveal>
          <div className={styles.badgeWrap}>
            <MissionBadge className={styles.badge}>How it works</MissionBadge>
          </div>
          <h2>
            How enrollment <span>works</span>
          </h2>
          <p>Four clear steps from finding the right fit to starting the course.</p>
        </header>

        <ol className={styles.timeline}>
          {KEC_STEPS.map((step, index) => {
            const Icon = STEP_ICONS[index] ?? LuClipboardCheck;
            const dark = index === 0 || index === 3;

            return (
              <li className={styles.timelineItem} key={step.title}>
                <div className={styles.stepReveal} data-timeline-reveal>
                  <div className={`${styles.marker} ${dark ? styles.markerDark : ""}`}>
                    <Icon aria-hidden strokeWidth={2.1} />
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>

                  <article className={`${styles.stepCard} ${dark ? styles.darkCard : styles.lightCard}`}>
                    <span className={styles.ghostNumber} aria-hidden>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className={styles.stepLabel}>Step {String(index + 1).padStart(2, "0")}</p>
                    <h3>{step.title}</h3>
                    <p className={styles.stepDetail}>{step.detail}</p>
                  </article>
                </div>

                {index < KEC_STEPS.length - 1 && (
                  <div className={styles.connector} data-timeline-reveal aria-hidden>
                    <span className={styles.connectorTrack} />
                    <span className={styles.connectorFill} />
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </PageRail>
    </section>
  );
}
