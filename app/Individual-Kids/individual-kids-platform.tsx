"use client";

import { useRef } from "react";
import { LuArrowUpRight, LuBookOpenCheck, LuRoute, LuSparkles } from "react-icons/lu";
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
        const [frontCard, leftCard, rightCard] = cards;

        gsap.set(frontCard, {
          x: 0,
          y: 0,
          rotation: 0,
          scale: 1,
          autoAlpha: 1,
          transformOrigin: "50% 88%",
          force3D: true,
        });

        gsap.set([leftCard, rightCard], {
          x: 0,
          y: () => Math.max(window.innerHeight * 0.95, 720),
          rotation: 0,
          scale: 0.9,
          autoAlpha: 0,
          transformOrigin: "50% 88%",
          force3D: true,
        });

        const fanDistance = () => Math.min(260, Math.max(170, window.innerWidth * 0.17));

        const clamp = gsap.utils.clamp(0, 1);
        const startY = () => Math.max(window.innerHeight * 0.95, 720);

        const leftXTo = gsap.quickTo(leftCard, "x", { duration: 0.9, ease: "power2.out" });
        const leftYTo = gsap.quickTo(leftCard, "y", { duration: 0.9, ease: "power2.out" });
        const leftRotateTo = gsap.quickTo(leftCard, "rotation", { duration: 0.9, ease: "power2.out" });
        const leftScaleTo = gsap.quickTo(leftCard, "scale", { duration: 0.9, ease: "power2.out" });
        const leftOpacityTo = gsap.quickTo(leftCard, "opacity", { duration: 0.48, ease: "power1.out" });
        const rightXTo = gsap.quickTo(rightCard, "x", { duration: 0.9, ease: "power2.out" });
        const rightYTo = gsap.quickTo(rightCard, "y", { duration: 0.9, ease: "power2.out" });
        const rightRotateTo = gsap.quickTo(rightCard, "rotation", { duration: 0.9, ease: "power2.out" });
        const rightScaleTo = gsap.quickTo(rightCard, "scale", { duration: 0.9, ease: "power2.out" });
        const rightOpacityTo = gsap.quickTo(rightCard, "opacity", { duration: 0.48, ease: "power1.out" });
        const frontYTo = gsap.quickTo(frontCard, "y", { duration: 0.9, ease: "power2.out" });
        const frontScaleTo = gsap.quickTo(frontCard, "scale", { duration: 0.9, ease: "power2.out" });

        const renderDeck = (progress: number, immediate = false) => {
          // Give the yellow card a short reading beat, then open the deck
          // without making the pinned section feel longer than the story.
          const leftProgress = clamp((progress - 0.25) / 0.27);
          const rightProgress = clamp((progress - 0.53) / 0.27);
          const distance = fanDistance();
          const below = startY();
          const leftVars = {
            x: -distance * leftProgress,
            y: below + (26 - below) * leftProgress,
            rotation: -17 * leftProgress,
            scale: 0.9 + 0.06 * leftProgress,
            opacity: leftProgress > 0 ? 1 : 0,
          };
          const rightVars = {
            x: distance * rightProgress,
            y: below + (30 - below) * rightProgress,
            rotation: 17 * rightProgress,
            scale: 0.9 + 0.06 * rightProgress,
            opacity: rightProgress > 0 ? 1 : 0,
          };
          const frontVars = {
            y: -12 * rightProgress,
            scale: 1 + 0.015 * rightProgress,
          };

          if (immediate) {
            gsap.set(leftCard, { ...leftVars, visibility: leftProgress > 0 ? "visible" : "hidden" });
            gsap.set(rightCard, { ...rightVars, visibility: rightProgress > 0 ? "visible" : "hidden" });
            gsap.set(frontCard, frontVars);
            return;
          }

          if (leftProgress > 0) leftCard.style.visibility = "visible";
          if (rightProgress > 0) rightCard.style.visibility = "visible";
          leftXTo(leftVars.x);
          leftYTo(leftVars.y);
          leftRotateTo(leftVars.rotation);
          leftScaleTo(leftVars.scale);
          leftOpacityTo(leftVars.opacity);
          rightXTo(rightVars.x);
          rightYTo(rightVars.y);
          rightRotateTo(rightVars.rotation);
          rightScaleTo(rightVars.scale);
          rightOpacityTo(rightVars.opacity);
          frontYTo(frontVars.y);
          frontScaleTo(frontVars.scale);
        };

        const trigger = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          invalidateOnRefresh: true,
          onUpdate: (self) => renderDeck(self.progress),
          onRefresh: (self) => renderDeck(self.progress, true),
        });

        renderDeck(trigger.progress, true);

        return () => {
          trigger.kill();
          [
            leftXTo, leftYTo, leftRotateTo, leftScaleTo, leftOpacityTo,
            rightXTo, rightYTo, rightRotateTo, rightScaleTo, rightOpacityTo,
            frontYTo, frontScaleTo,
          ].forEach((quickTo) => quickTo.tween.kill());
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

          const reveals = cards.map((card, index) =>
            gsap.fromTo(
              card,
              {
                autoAlpha: 0,
                y: 72,
                scale: 0.965,
                rotation: index % 2 === 0 ? -1.25 : 1.25,
              },
              {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                rotation: 0,
                duration: 0.82,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 88%",
                  once: true,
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
          <h2>Personal, but<br /><span>never improvised.</span></h2>
          <div>One-to-one should still feel organised—for both the child and the parent.</div>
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
                <div className={styles.orbit} aria-hidden><i /></div>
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

        <p className={styles.instruction}>Keep scrolling to open the deck</p>
      </div>
    </section>
  );
}
