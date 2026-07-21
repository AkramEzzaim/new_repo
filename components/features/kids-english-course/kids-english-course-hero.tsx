"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import { LuArrowRight } from "react-icons/lu";
import { Button } from "@/components/core/button";
import { SiteHeader } from "@/components/layout/site-header";
import { VerifiedIcon } from "@/components/features/kids-hub/kids-icons";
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
  const videoRef = useRef<HTMLVideoElement>(null);

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    factsRef.current?.style.setProperty("--facts-x", `${x * 18}px`);
    factsRef.current?.style.setProperty("--facts-y", `${y * 12}px`);
    factsRef.current?.style.setProperty("--facts-rotate", `${x * 1.1}deg`);
  }

  function handlePointerLeave() {
    factsRef.current?.style.setProperty("--facts-x", "0px");
    factsRef.current?.style.setProperty("--facts-y", "0px");
    factsRef.current?.style.setProperty("--facts-rotate", "0deg");
  }

  function playAnimation() {
    const video = videoRef.current;
    if (!video) return;
    void video.play();
  }

  function pauseAnimation() {
    videoRef.current?.pause();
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
            onPointerEnter={playAnimation}
            onPointerLeave={pauseAnimation}
            onFocus={playAnimation}
            onBlur={pauseAnimation}
          >
            <div className={styles.jetMotion}>
              <div className={styles.jetGlow} aria-hidden="true" />
              <video
                ref={videoRef}
                className={styles.jetVideo}
                loop
                muted
                playsInline
                preload="metadata"
                aria-hidden="true"
              >
                <source src="/kids/kid-jet.webm" type="video/webm" />
              </video>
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
