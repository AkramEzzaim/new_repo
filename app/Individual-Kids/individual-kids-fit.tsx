"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  LuArrowUpRight,
  LuCheck,
  LuRoute,
  LuSlidersHorizontal,
  LuUserRound,
} from "react-icons/lu";
import { Button } from "@/components/core/button";
import { PageRail } from "@/components/core/page-rail";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { gsap, MQ, registerGsap, useGSAP } from "@/lib/motion";
import styles from "./individual-kids-fit.module.css";

registerGsap();

const CHILD_POINTS = [
  "benefits from more individual attention",
  "needs support at a very specific level or pace",
  "is not ready for the group environment yet",
  "needs flexibility around scheduling",
  "would progress better with a personalised focus",
] as const;

const PARENT_POINTS = [
  "more control over pace",
  "more tailored lesson focus",
  "a format that adapts directly to the child",
] as const;

function PointList({ points }: { points: readonly string[] }) {
  return (
    <ul className={styles.points}>
      {points.map((point) => (
        <li key={point}>
          <span><LuCheck aria-hidden /></span>
          {point}
        </li>
      ))}
    </ul>
  );
}

export function IndividualKidsFit() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const stage = stageRef.current;
      if (!section || !stage) return;

      const cards = gsap.utils.toArray<HTMLElement>("[data-fit-card]", stage);
      if (cards.length !== 3) return;

      const mm = gsap.matchMedia();

      mm.add(MQ.desktop, () => {
        const landingY = [0, 34, 68];
        const landingRotation = [-1.6, 1.25, -0.7];
        const fromBottom = () => window.innerHeight * 0.72;

        cards.forEach((card, index) => {
          gsap.set(card, {
            y: fromBottom,
            x: index === 1 ? 20 : index === 2 ? -16 : 0,
            rotation: landingRotation[index] + (index % 2 ? 4 : -4),
            scale: 0.975,
            autoAlpha: 1,
            transformOrigin: "50% 10%",
            force3D: true,
          });
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        });

        timeline.to(cards[0], {
          y: landingY[0], x: 0, rotation: landingRotation[0], scale: 1, autoAlpha: 1,
          duration: 1.45, ease: "none",
        });
        timeline.to({}, { duration: 0.34 });

        timeline.addLabel("second-card");
        timeline.to(cards[0], {
          y: -10, scale: 0.965, rotation: -2.1, duration: 1.35, ease: "none",
        }, "second-card");
        timeline.to(cards[1], {
          y: landingY[1], x: 0, rotation: landingRotation[1], scale: 1, autoAlpha: 1,
          duration: 1.45, ease: "none",
        }, "second-card");
        timeline.to({}, { duration: 0.34 });

        timeline.addLabel("third-card");
        timeline.to(cards[0], {
          y: -20, scale: 0.93, rotation: -2.5, duration: 1.35, ease: "none",
        }, "third-card");
        timeline.to(cards[1], {
          y: 24, scale: 0.968, rotation: 1.8, duration: 1.35, ease: "none",
        }, "third-card");
        timeline.to(cards[2], {
          y: landingY[2], x: 0, rotation: landingRotation[2], scale: 1, autoAlpha: 1,
          duration: 1.45, ease: "none",
        }, "third-card");
        timeline.to({}, { duration: 0.75 });

        return () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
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
            gsap.set(cards, { clearProps: "all" });
            return;
          }

          if (!isMobile) return;

          const header = section.querySelector<HTMLElement>(
            `.${styles.header}`,
          );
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
                    end: "top 72%",
                    scrub: 0.35,
                  },
                },
              )
            : null;

          gsap.set(cards, {
            y: 72,
            x: (index) => [-14, 14, -10][index] ?? 0,
            rotation: (index) => [-1.8, 1.6, -1.2][index] ?? 0,
            scale: 0.96,
            autoAlpha: 0,
            transformOrigin: "50% 16%",
            force3D: true,
          });

          const cardTweens = cards.map((card) =>
            gsap.to(card, {
              y: 0,
              x: 0,
              rotation: 0,
              scale: 1,
              autoAlpha: 1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top 92%",
                end: "top 64%",
                scrub: 0.4,
              },
            }),
          );

          return () => {
            headerTween?.scrollTrigger?.kill();
            headerTween?.kill();
            cardTweens.forEach((tween) => {
              tween.scrollTrigger?.kill();
              tween.kill();
            });
          };
        },
      );

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} id="private-fit" className={styles.section}>
      <div ref={stageRef} className={styles.stage}>
        <PageRail className={styles.rail}>
          <header className={styles.header}>
            <p>02 / The right fit</p>
            <h2>Who private lessons<br /><span>are right for.</span></h2>
            <div className={styles.headerNote}>
              Not every child needs one-to-one learning. For the right child, it can be the strongest format.
            </div>
          </header>

          <div className={styles.stack}>
            <article data-fit-card className={`${styles.card} ${styles.cardOne}`}>
              <div className={styles.cardLabel}>
                <i aria-hidden />
                <span>For your child</span>
                <i aria-hidden />
              </div>
              <div className={styles.cardBody}>
                <LuUserRound className={styles.cardIcon} aria-hidden />
                <p className={styles.cardIndex}>01</p>
                <h3>A lesson rhythm built more closely around them.</h3>
                <PointList points={CHILD_POINTS} />
              </div>
            </article>

            <article data-fit-card className={`${styles.card} ${styles.cardTwo}`}>
              <div className={styles.cardLabel}>
                <i aria-hidden />
                <span>For you as a parent</span>
                <i aria-hidden />
              </div>
              <div className={styles.cardBody}>
                <LuSlidersHorizontal className={styles.cardIcon} aria-hidden />
                <p className={styles.cardIndex}>02</p>
                <h3>More control where personal attention matters.</h3>
                <PointList points={PARENT_POINTS} />
              </div>
            </article>

            <article data-fit-card className={`${styles.card} ${styles.cardThree}`}>
              <div className={styles.cardLabel}>
                <i aria-hidden />
                <span>Choosing the format</span>
                <i aria-hidden />
              </div>
              <div className={styles.cardBody}>
                <LuRoute className={styles.cardIcon} aria-hidden />
                <p className={styles.cardIndex}>03</p>
                <h3>Choose 1:1 when the route needs to be more personal.</h3>
                <p className={styles.comparison}>
                  Want the main structured path with small-group rhythm and social learning? The Kids English Course is usually the better first option.
                </p>
                <Link href="/groupe_kids" className={styles.courseLink}>
                  Explore the group course <LuArrowUpRight aria-hidden />
                </Link>
                <div className={styles.cardActions}>
                  <Button variant="primary" href="#enroll">Enroll Now</Button>
                  <Button variant="ghost" dark href={LEVEL_TEST_HREF}>Take Free Level Test</Button>
                </div>
              </div>
            </article>
          </div>
        </PageRail>
      </div>
    </section>
  );
}
