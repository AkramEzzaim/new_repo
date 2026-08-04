"use client";

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { SplitText, SUB_SPLIT, TITLE_SPLIT } from "@/components/core/split-text";
import { KIP_FORMAT_CARDS } from "@/components/features/kids-individual/_kids-individual-data";
import { gsap, MQ, registerGsap, useGSAP } from "@/lib/motion";
import styles from "./individual-kids-format.module.css";

registerGsap();

const STAR_PARTICLES = Array.from({ length: 28 }, (_, index) => ({
  x: (index * 37 + 11) % 100,
  y: (index * 53 + 7) % 100,
  size: 2 + (index % 4),
  duration: 3.2 + (index % 6) * 0.7,
  delay: -((index * 0.47) % 5),
}));

const FIRST_CARD_HOLD = 1.45;
const TRACK_TRAVEL = 8.2;
const FINAL_CARD_HOLD = 0.85;

export function IndividualKidsFormat() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const mobilePathRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const stage = stageRef.current;
      const scene = sceneRef.current;
      const track = trackRef.current;
      const path = pathRef.current;
      const mobilePath = mobilePathRef.current;
      if (!section || !stage || !scene || !track || !path || !mobilePath) return;

      const cards = gsap.utils.toArray<HTMLElement>("[data-format-card]", track);
      const mm = gsap.matchMedia();

      mm.add(MQ.desktop, () => {
        const pathLength = path.getTotalLength();
        const travelDistance = () =>
          Math.max(0, track.scrollWidth - stage.clientWidth);

        gsap.set(track, { x: 0, force3D: true });
        gsap.set(path, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength,
        });
        gsap.set(cards, {
          y: 90,
          scale: 0.9,
          autoAlpha: 0.12,
          rotation: 3,
          transformOrigin: "50% 70%",
          force3D: true,
        });
        gsap.set(cards[0], {
          y: 0,
          scale: 1,
          autoAlpha: 1,
          rotation: -1.2,
        });

        const trackTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.15,
            invalidateOnRefresh: true,
          },
        });
        trackTimeline
          .to({}, { duration: FIRST_CARD_HOLD })
          .addLabel("travel")
          .to(
            track,
            {
              x: () => -travelDistance(),
              duration: TRACK_TRAVEL,
              ease: "none",
            },
            "travel",
          )
          .to(
            path,
            {
              strokeDashoffset: 0,
              duration: TRACK_TRAVEL,
              ease: "none",
            },
            "travel",
          )
          .to({}, { duration: FINAL_CARD_HOLD });

        const zoomTween = gsap.fromTo(
          scene,
          { scale: 0.82, autoAlpha: 0.68 },
          {
            scale: 1,
            autoAlpha: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "top top",
              scrub: 0.9,
              invalidateOnRefresh: true,
            },
          },
        );

        const cardTweens = cards.slice(1).map((card, cardIndex) => {
          const index = cardIndex + 1;
          return gsap.to(card, {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            rotation: index % 2 === 0 ? -1.2 : 1.2,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              containerAnimation: trackTimeline,
              start: "left 98%",
              end: "center 48%",
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          });
        });

        return () => {
          cardTweens.forEach((tween) => {
            tween.scrollTrigger?.kill();
            tween.kill();
          });
          zoomTween.scrollTrigger?.kill();
          zoomTween.kill();
          trackTimeline.scrollTrigger?.kill();
          trackTimeline.kill();
        };
      });

      mm.add(
        {
          mobile: MQ.mobile,
          reduced: MQ.reduced,
        },
        (context) => {
          const isMobile = Boolean(context.conditions?.mobile);
          const prefersReducedMotion = Boolean(context.conditions?.reduced);

          if (prefersReducedMotion) {
            gsap.set([scene, track, path, mobilePath, ...cards], {
              clearProps: "all",
            });
            return;
          }

          if (!isMobile) return;

          const header = scene.querySelector<HTMLElement>(
            `.${styles.header}`,
          );
          const reassurance = scene.querySelector<HTMLElement>(
            `.${styles.reassurance}`,
          );
          const mobilePathLength = mobilePath.getTotalLength();

          gsap.set(mobilePath, {
            strokeDasharray: mobilePathLength,
            strokeDashoffset: mobilePathLength,
          });
          gsap.set(cards, {
            y: 68,
            x: 0,
            scale: 0.985,
            rotation: 0,
            autoAlpha: 0,
            transformOrigin: "50% 72%",
            force3D: true,
          });

          const headerTween = header
            ? gsap.fromTo(
                header,
                { y: 24, autoAlpha: 0 },
                {
                  y: 0,
                  autoAlpha: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: header,
                    start: "top 92%",
                    end: "top 76%",
                    scrub: 0.28,
                    invalidateOnRefresh: true,
                  },
                },
              )
            : null;

          const pathTween = gsap.to(mobilePath, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: track,
              start: "top 90%",
              end: "bottom 28%",
              scrub: 0.32,
              invalidateOnRefresh: true,
            },
          });

          const cardTweens = cards.map((card) =>
            gsap.to(card, {
              y: 0,
              x: 0,
              scale: 1,
              rotation: 0,
              autoAlpha: 1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top 92%",
                end: "top 72%",
                scrub: 0.3,
                invalidateOnRefresh: true,
              },
            }),
          );

          const reassuranceTween = reassurance
            ? gsap.fromTo(
                reassurance,
                { y: 20, autoAlpha: 0 },
                {
                  y: 0,
                  autoAlpha: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: reassurance,
                    start: "top 94%",
                    end: "top 82%",
                    scrub: 0.25,
                    invalidateOnRefresh: true,
                  },
                },
              )
            : null;

          return () => {
            headerTween?.scrollTrigger?.kill();
            headerTween?.kill();
            pathTween.scrollTrigger?.kill();
            pathTween.kill();
            cardTweens.forEach((tween) => {
              tween.scrollTrigger?.kill();
              tween.kill();
            });
            reassuranceTween?.scrollTrigger?.kill();
            reassuranceTween?.kill();
          };
        },
      );

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className={styles.section}>
      <div ref={stageRef} className={styles.stage}>
        <div ref={sceneRef} className={styles.scene}>
          <div className={styles.stars} aria-hidden />
          <div className={styles.particles} aria-hidden>
            {STAR_PARTICLES.map((particle, index) => (
              <i
                key={index}
                style={{
                  "--particle-x": `${particle.x}%`,
                  "--particle-y": `${particle.y}%`,
                  "--particle-size": `${particle.size}px`,
                  "--particle-duration": `${particle.duration}s`,
                  "--particle-delay": `${particle.delay}s`,
                } as CSSProperties}
              />
            ))}
          </div>

          <header className={styles.header}>
            <p>03 / Format &amp; pricing</p>
            <h2>
              <SplitText {...TITLE_SPLIT} tag="span" textAlign="left" text="A private lesson route," className="!block" />
              <SplitText {...TITLE_SPLIT} tag="span" textAlign="left" text="mapped clearly." className="!block" />
            </h2>
            <div>
              <SplitText
                {...SUB_SPLIT}
                tag="span"
                textAlign="left"
                text="Live online lessons, 60 minutes, placed by age and level—with a timetable agreed around availability and fit."
              />
            </div>
          </header>

          <div ref={trackRef} className={styles.track}>
            <svg className={styles.route} viewBox="0 0 4100 420" preserveAspectRatio="none" aria-hidden>
              <path className={styles.routeTrack} d="M0 206C300 70 590 322 900 190C1210 58 1490 318 1810 184C2110 58 2410 310 2720 178C3030 48 3330 304 3650 172C3830 98 3975 122 4100 160" />
              <path ref={pathRef} className={styles.routeProgress} d="M0 206C300 70 590 322 900 190C1210 58 1490 318 1810 184C2110 58 2410 310 2720 178C3030 48 3330 304 3650 172C3830 98 3975 122 4100 160" />
            </svg>
            <svg
              className={styles.mobileRoute}
              viewBox="0 0 4 1000"
              preserveAspectRatio="none"
              aria-hidden
            >
              <path className={styles.mobileRouteTrack} d="M2 0V1000" />
              <path
                ref={mobilePathRef}
                className={styles.mobileRouteProgress}
                d="M2 0V1000"
              />
            </svg>

            {KIP_FORMAT_CARDS.map((item, index) => {
              const Icon = item.icon;
              const isPrice = index >= 4;
              return (
                <article
                  key={item.label}
                  data-format-card
                  className={`${styles.card} ${isPrice ? styles.priceCard : ""}`}
                >
                  <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.node} aria-hidden><i /></span>
                  <div className={styles.cardPanel}>
                    <div className={styles.cardTopline}>
                      <span>{isPrice ? "Lesson option" : "Private format"}</span>
                      <Icon aria-hidden />
                    </div>
                    <h3>{item.label}</h3>
                    <p>{item.hint}</p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className={styles.astronaut} aria-hidden>
            <Image src="/small-astronaut.png" alt="" width={385} height={740} />
          </div>

          <p className={styles.reassurance}>The Bridgeway standard, with more personal focus.</p>
        </div>
      </div>
    </section>
  );
}
