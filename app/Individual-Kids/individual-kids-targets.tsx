"use client";

import { useRef } from "react";
import { KIP_FOCUS_TAGS } from "@/components/features/kids-individual/_kids-individual-data";
import { gsap, MQ, registerGsap, useGSAP } from "@/lib/motion";
import styles from "./individual-kids-targets.module.css";

registerGsap();

const CARD_ROTATIONS = [-1.5, 1.2, -0.9, 1.4, -1.2, 0.8] as const;

export function IndividualKidsTargets() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const stage = stageRef.current;
      const stack = stackRef.current;
      if (!section || !stage || !stack) return;

      const cards = gsap.utils.toArray<HTMLElement>("[data-target-card]", stack);
      const mm = gsap.matchMedia();

      mm.add(MQ.desktop, () => {
        const fromBottom = () => Math.max(520, window.innerHeight * 0.7);

        cards.forEach((card, index) => {
          gsap.set(card, {
            y: index === 0 ? 0 : fromBottom,
            scale: index === 0 ? 1 : 0.96,
            rotation: index === 0 ? CARD_ROTATIONS[0] : 4,
            autoAlpha: 1,
            transformOrigin: "50% 8%",
            force3D: true,
          });
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.72,
            invalidateOnRefresh: true,
          },
        });

        timeline.to({}, { duration: 0.55 });

        for (let index = 1; index < cards.length; index++) {
          const label = `target-${index}`;
          timeline.addLabel(label);

          cards.slice(0, index).forEach((card, previousIndex) => {
            const depth = index - previousIndex;
            timeline.to(
              card,
              {
                y: -depth * 12,
                scale: 1 - depth * 0.035,
                rotation: (CARD_ROTATIONS[previousIndex] ?? 0) - depth * 0.7,
                autoAlpha: Math.max(0.55, 1 - depth * 0.08),
                duration: 1.15,
                ease: "none",
              },
              label,
            );
          });

          timeline.fromTo(
            cards[index],
            { y: fromBottom, scale: 0.96, rotation: 4, autoAlpha: 1 },
            {
              y: index * 12,
              scale: 1,
              rotation: CARD_ROTATIONS[index] ?? 0,
              autoAlpha: 1,
              duration: 1.15,
              ease: "none",
            },
            label,
          );

          timeline.to({}, { duration: 0.18 });
        }

        timeline.to({}, { duration: 0.95 });

        return () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
        };
      });

      mm.add(MQ.staticFallback, () => {
        gsap.set(cards, { clearProps: "all" });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className={styles.section}>
      <div ref={stageRef} className={styles.stage}>
        <div className={styles.stars} aria-hidden />

        <header className={styles.header}>
          <p>04 / What children work on</p>
          <h2>Not more content.<br /><span>More precision.</span></h2>
          <div>
            Private lessons focus more directly on the child&apos;s current stage and what is slowing progress down.
          </div>
        </header>

        <div ref={stackRef} className={styles.stack}>
          {KIP_FOCUS_TAGS.map((item, index) => {
            const Icon = item.icon;
            return (
              <article
                key={item.label}
                data-target-card
                className={`${styles.card} bg-gradient-to-br ${item.accent}`}
                style={{ zIndex: index + 1 }}
              >
                <span className={styles.icon}><Icon aria-hidden /></span>
                <div>
                  <span className={styles.cardEyebrow}>Focus area {String(index + 1).padStart(2, "0")}</span>
                  <h3>{item.label}</h3>
                </div>
                <strong>{String(index + 1).padStart(2, "0")}</strong>
              </article>
            );
          })}
        </div>

        <p className={styles.closing}>
          The aim is to help the child move with more support, not just more intensity.
        </p>
      </div>
    </section>
  );
}
