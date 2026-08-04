"use client";

import { useRef } from "react";
import { LuArrowUpRight, LuBookOpenCheck, LuRoute, LuSparkles } from "react-icons/lu";
import { SplitText, SUB_SPLIT, TITLE_SPLIT } from "@/components/core/split-text";
import { KIP_PLATFORM_GAINS } from "@/components/features/kids-individual/_kids-individual-data";
import { gsap, MQ, registerGsap, ScrollTrigger, useGSAP } from "@/lib/motion";
import styles from "./individual-kids-platform.module.css";

registerGsap();

const CARD_META = [
  { icon: LuRoute, className: styles.cardFront, note: "Know where the lesson is going." },
  { icon: LuBookOpenCheck, className: styles.cardLeft, note: "Keep each lesson connected." },
  { icon: LuSparkles, className: styles.cardRight, note: "Make the next step easy to follow." },
] as const;

export function IndividualKidsPlatform() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const stage = stageRef.current;
      const deck = deckRef.current;
      if (!section || !stage || !deck) return;

      const cards = gsap.utils.toArray<HTMLElement>("[data-platform-card]", deck);
      if (cards.length !== 3) return;

      const mm = gsap.matchMedia();

      mm.add(MQ.desktop, () => {
        gsap.set(cards, {
          x: 0,
          y: 18,
          rotation: 0,
          scale: 0.99,
          autoAlpha: 0,
          transformOrigin: "50% 50%",
          force3D: true,
        });

        const reveal = gsap.timeline({
          scrollTrigger: {
            trigger: deck,
            start: "top 88%",
            end: "top 38%",
            scrub: 0.25,
            invalidateOnRefresh: true,
          },
        });

        cards.forEach((card, index) => {
          reveal.to(card, {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            duration: 0.28,
            ease: "none",
          }, index * 0.36);
        });

        return () => {
          reveal.scrollTrigger?.kill();
          reveal.kill();
        };
      });

      mm.add(
        {
          isMobile: MQ.mobile,
          motionAllowed: MQ.motionOk,
        },
        (context) => {
          const { isMobile, motionAllowed } = context.conditions ?? {};
          if (!isMobile || !motionAllowed) return;

          gsap.set(cards, { clearProps: "all" });

          const reveals = cards.map((card) =>
            gsap.fromTo(
              card,
              {
                autoAlpha: 0,
                y: 18,
                scale: 0.995,
                rotation: 0,
              },
              {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                rotation: 0,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top 92%",
                  end: "top 70%",
                  scrub: 0.25,
                  invalidateOnRefresh: true,
                },
              },
            ),
          );

          ScrollTrigger.refresh();

          return () => {
            reveals.forEach((reveal) => {
              reveal.scrollTrigger?.kill();
              reveal.kill();
            });
          };
        },
      );

      mm.add(MQ.reduced, () => {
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
          <p>06 / The platform</p>
          <h2>
            <SplitText {...TITLE_SPLIT} tag="span" textAlign="left" text="Personal, but" className="!block" />
            <SplitText {...TITLE_SPLIT} tag="span" textAlign="left" text="never improvised." className="!block" />
          </h2>
          <div>
            <SplitText
              {...SUB_SPLIT}
              tag="span"
              textAlign="left"
              text="One-to-one should still feel organised—for both the child and the parent."
            />
          </div>
        </header>

        <div ref={deckRef} className={styles.deck} aria-label="What parents gain">
          {KIP_PLATFORM_GAINS.map((gain, index) => {
            const meta = CARD_META[index];
            const Icon = meta.icon;
            return (
              <article
                key={gain.label}
                data-platform-card
                className={`${styles.card} ${meta.className}`}
              >
                <div className={styles.cardTop}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <Icon aria-hidden />
                </div>
                <div className={styles.cardCopy}>
                  <p>What parents gain</p>
                  <h3>{gain.label}</h3>
                  <div>{gain.detail}</div>
                  <small>{meta.note}</small>
                </div>
                <LuArrowUpRight className={styles.arrow} aria-hidden />
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
