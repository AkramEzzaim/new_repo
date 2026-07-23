"use client";

import Image from "next/image";
import { useEffect, useRef, type PointerEvent } from "react";
import { LuArrowRight } from "react-icons/lu";
import { Button } from "@/components/core/button";
import { SiteHeader } from "@/components/layout/site-header";
import { VerifiedIcon } from "@/components/features/kids-hub/kids-icons";
import heroKidImage from "@/components/features/kids-hub/img/KID-HERO.png";
import backgroundImage from "@/public/cities-kids/hero-space.png";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { KEC_SPEC_CHIPS } from "@/components/features/kids-english-course/_kids-english-course-data";
import styles from "./kids-english-course-hero.module.css";

const HERO_DETAIL_TEXT = [
  "8 weeks",
  "3 classes per week",
  "60 minutes per class",
  "groups of 5–8",
  "2990 MDL",
] as const;

export function KidsEnglishCourseHero() {
  const factsRef = useRef<HTMLDivElement>(null);
  const pointerFrameRef = useRef<number | null>(null);
  const pointerTransformRef = useRef({ x: 0, y: 0, rotate: 0 });

  useEffect(() => {
    return () => {
      if (pointerFrameRef.current !== null) {
        window.cancelAnimationFrame(pointerFrameRef.current);
      }
    };
  }, []);

  function renderPointerTransform() {
    pointerFrameRef.current = null;
    const facts = factsRef.current;
    if (!facts) return;

    const { x, y, rotate } = pointerTransformRef.current;
    facts.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rotate}deg)`;
  }

  function requestPointerTransform() {
    if (pointerFrameRef.current !== null) return;
    pointerFrameRef.current = window.requestAnimationFrame(renderPointerTransform);
  }

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    pointerTransformRef.current = {
      x: x * 18,
      y: y * 12,
      rotate: x * 1.1,
    };
    requestPointerTransform();
  }

  function handlePointerLeave() {
    pointerTransformRef.current = { x: 0, y: 0, rotate: 0 };
    requestPointerTransform();
  }

  return (
    <section
      className={styles.hero}
      aria-labelledby="kids-course-hero-title"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <Image
        className={styles.background}
        src={backgroundImage}
        alt=""
        fill
        priority
        sizes="100vw"
      />

      <SiteHeader theme="light" />

      <div className={styles.layout}>
        <div className={styles.copy}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            Kids English Course
          </span>

          <h1
            id="kids-course-hero-title"
            aria-label="Online English classes for children who need the right start"
          >
            <span className={`${styles.headlineLine} ${styles.headlinePrimary}`}>
              Online English classes
            </span>
            <span className={`${styles.headlineLine} ${styles.headlinePrimary}`}>
              for children who need
            </span>
            <span className={`${styles.headlineLine} ${styles.headlineAccent}`}>
              the right start
            </span>
          </h1>

          <p className={styles.description}>
            A structured kids English course built for stronger foundations, better confidence, and a learning rhythm parents can actually trust.
          </p>

          <div className={styles.actions}>
            <Button
              variant="primary"
              icon={<LuArrowRight className="size-[1.1em]" aria-hidden />}
            >
              Enroll Now
            </Button>
            <Button
              variant="ghost"
              href={LEVEL_TEST_HREF}
              icon={<LuArrowRight className="size-[1.1em]" aria-hidden />}
            >
              Take Free Level Test
            </Button>
          </div>

          <div className={styles.placementNote}>
            <VerifiedIcon />
            <span>
              Small groups <strong>•</strong> 8-week structure <strong>•</strong> Clear foundations from the start
            </span>
          </div>
        </div>

        <div ref={factsRef} className={styles.facts}>
          <div className={styles.orbitScene} aria-hidden="true">
            <span className={styles.orbitRing} />
            <span className={styles.orbitRingInner} />
            <span className={styles.sceneStarOne} />
            <span className={styles.sceneStarTwo} />
          </div>

          <div
            className={styles.jetStage}
            tabIndex={0}
            role="img"
            aria-label="A child flying a rocket. Hover or focus to reveal the course details."
          >
            <div className={styles.jetMotion}>
              <div className={styles.jetGlow} aria-hidden="true" />
              <Image
                className={styles.jetImage}
                src={heroKidImage}
                alt=""
                priority
                sizes="(max-width: 720px) 145vw, (max-width: 1100px) 100vw, 58vw"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className={styles.factGrid} aria-label="Course details">
            {KEC_SPEC_CHIPS.map(({ icon: Icon }, index) => (
              <div className={styles.factChip} key={HERO_DETAIL_TEXT[index]}>
                <Icon aria-hidden="true" />
                <span>{HERO_DETAIL_TEXT[index]}</span>
              </div>
            ))}
          </div>

          <div className={styles.hoverHint} aria-hidden="true">
            <span className={styles.hoverHintDesktop}>Hover the rocket</span>
            <span className={styles.hoverHintTouch}>Tap the rocket</span>
            <LuArrowRight />
          </div>

        </div>
      </div>
    </section>
  );
}
