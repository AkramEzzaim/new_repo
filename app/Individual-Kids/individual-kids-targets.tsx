"use client";

import { useRef } from "react";
import { SplitText, SUB_SPLIT, TITLE_SPLIT } from "@/components/core/split-text";
import { KIP_FOCUS_TAGS } from "@/components/features/kids-individual/_kids-individual-data";
import { gsap, MQ, registerGsap, useGSAP } from "@/lib/motion";
import styles from "./individual-kids-targets.module.css";

registerGsap();

const CARD_ROTATIONS = [0, 0, 0, 0, 0, 0] as const;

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
            rotation: 0,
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
                rotation: 0,
                autoAlpha: Math.max(0.55, 1 - depth * 0.08),
                duration: 1.15,
                ease: "none",
              },
              label,
            );
          });

          timeline.fromTo(
            cards[index],
            { y: fromBottom, scale: 0.98, rotation: 0, autoAlpha: 1 },
            {
              y: index * 12,
              scale: 1,
              rotation: 0,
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

      mm.add("(max-width: 899px) and (prefers-reduced-motion: no-preference)", () => {
        const headerBits = gsap.utils.toArray<HTMLElement>(
          `.${styles.header} > p, .${styles.header} > h2, .${styles.header} > div`,
          stage,
        );
        const closing = stage.querySelector<HTMLElement>(`.${styles.closing}`);
        const timelines: gsap.core.Timeline[] = [];

        gsap.set(headerBits, { y: 24, autoAlpha: 0 });
        const headerTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top 88%",
            end: "top 68%",
            scrub: 0.28,
            invalidateOnRefresh: true,
          },
        });
        headerTimeline.to(headerBits, {
          y: 0,
          autoAlpha: 1,
          stagger: 0.08,
          duration: 1,
          ease: "none",
        });
        timelines.push(headerTimeline);

        cards.forEach((card) => {
          gsap.set(card, {
            y: 64,
            x: 0,
            scale: 0.985,
            rotation: 0,
            autoAlpha: 0,
            transformOrigin: "50% 70%",
            force3D: true,
          });

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: card,
              start: "top 92%",
              end: "top 72%",
              scrub: 0.3,
              invalidateOnRefresh: true,
            },
          });

          timeline.to(card, {
            y: 0,
            x: 0,
            scale: 1,
            rotation: 0,
            autoAlpha: 1,
            duration: 1,
            ease: "none",
          });
          timelines.push(timeline);
        });

        if (closing) {
          gsap.set(closing, { y: 28, autoAlpha: 0 });
          const closingTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: closing,
              start: "top 94%",
              end: "top 80%",
              scrub: 0.26,
              invalidateOnRefresh: true,
            },
          });
          closingTimeline.to(closing, {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            ease: "none",
          });
          timelines.push(closingTimeline);
        }

        return () => {
          timelines.forEach((timeline) => {
            timeline.scrollTrigger?.kill();
            timeline.kill();
          });
          gsap.set([...headerBits, ...cards, ...(closing ? [closing] : [])], {
            clearProps: "all",
          });
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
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
          <h2>
            <SplitText {...TITLE_SPLIT} tag="span" textAlign="left" text="Not more content." className="!block" />
            <SplitText {...TITLE_SPLIT} tag="span" textAlign="left" text="More precision." className="!block" />
          </h2>
          <div>
            <SplitText
              {...SUB_SPLIT}
              tag="span"
              textAlign="left"
              text="Private lessons focus more directly on the child's current stage and what is slowing progress down."
            />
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
