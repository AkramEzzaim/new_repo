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
import { SplitText, SUB_SPLIT, TITLE_SPLIT } from "@/components/core/split-text";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { gsap, MQ, registerGsap, useGSAP } from "@/lib/motion";
import styles from "./individual-kids-fit.module.css";

registerGsap();

const CHILD_POINTS = [
  "more individual attention",
  "the right pace and level",
  "flexible scheduling",
] as const;

const PARENT_POINTS = [
  "a pace that suits them",
  "focus on current needs",
  "lessons that adapt",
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
        const landingRotation = [0, 0, 0];
        const fromBottom = () => window.innerHeight * 0.72;

        cards.forEach((card, index) => {
          gsap.set(card, {
            y: fromBottom,
            x: 0,
            rotation: 0,
            scale: 0.99,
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
          y: -10, scale: 0.975, rotation: 0, duration: 1.35, ease: "none",
        }, "second-card");
        timeline.to(cards[1], {
          y: landingY[1], x: 0, rotation: landingRotation[1], scale: 1, autoAlpha: 1,
          duration: 1.45, ease: "none",
        }, "second-card");
        timeline.to({}, { duration: 0.34 });

        timeline.addLabel("third-card");
        timeline.to(cards[0], {
          y: -20, scale: 0.95, rotation: 0, duration: 1.35, ease: "none",
        }, "third-card");
        timeline.to(cards[1], {
          y: 24, scale: 0.975, rotation: 0, duration: 1.35, ease: "none",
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
                    end: "top 76%",
                    scrub: 0.28,
                    invalidateOnRefresh: true,
                  },
                },
              )
            : null;

          gsap.set(cards, {
            y: 72,
            x: 0,
            rotation: 0,
            scale: 0.985,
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
                end: "top 72%",
                scrub: 0.3,
                invalidateOnRefresh: true,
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
            <h2>
              <SplitText {...TITLE_SPLIT} tag="span" textAlign="left" text="Who private lessons" className="!block" />
              <SplitText {...TITLE_SPLIT} tag="span" textAlign="left" text="are right for." className="!block" />
            </h2>
            <div className={styles.headerNote}>
              <SplitText
                {...SUB_SPLIT}
                tag="span"
                textAlign="left"
                text="Not every child needs one-to-one learning. For the right child, it can be the strongest format."
              />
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
                <h3>Built around your child.</h3>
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
                <h3>More clarity and control.</h3>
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
                <h3>Choose the right learning path.</h3>
                <p className={styles.comparison}>
                  Prefer group learning? Explore the Kids English Course.
                </p>
                <Link href="/groupe_kids" className={styles.courseLink}>
                  View group course <LuArrowUpRight aria-hidden />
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
