"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type PointerEvent } from "react";
import {
  LuArrowRight,
  LuBadgeCheck,
  LuMessageCircle,
  LuRadio,
} from "react-icons/lu";
import { Button } from "@/components/core/button";
import Particles from "@/components/decor/particles";
import { SiteHeader } from "@/components/layout/site-header";
import SplitText from "@/components/features/kids-hub/split-text";
import { KSC_SPEC_CHIPS } from "@/components/features/kids-speaking-club/_kids-speaking-club-data";
import backgroundImage from "@/components/features/kids-hub/img/bg-space.png";
import jumpRopeImage from "@/components/features/kids-hub/img/jump_rope_human.png";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import styles from "./kids-speaking-club-hero.module.css";

export function KidsSpeakingClubHero() {
  const heroRef = useRef<HTMLElement>(null);

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    event.currentTarget.style.setProperty("--art-x", `${x * 18}px`);
    event.currentTarget.style.setProperty("--art-y", `${y * 12}px`);
    event.currentTarget.style.setProperty("--art-rotate", `${x * 1.2}deg`);
    event.currentTarget.style.setProperty("--orbit-x", `${x * -10}px`);
    event.currentTarget.style.setProperty("--orbit-y", `${y * -7}px`);
  }

  function handlePointerLeave(event: PointerEvent<HTMLElement>) {
    event.currentTarget.style.setProperty("--art-x", "0px");
    event.currentTarget.style.setProperty("--art-y", "0px");
    event.currentTarget.style.setProperty("--art-rotate", "0deg");
    event.currentTarget.style.setProperty("--orbit-x", "0px");
    event.currentTarget.style.setProperty("--orbit-y", "0px");
  }

  return (
    <section
      ref={heroRef}
      className={styles.heroFrame}
      aria-labelledby="kids-speaking-club-title"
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

      <div className={styles.particleLayer} aria-hidden>
        <Particles
          className={styles.particles}
          particleColors={["#ffffff", "#d9ecff", "#8fc7ff"]}
          particleCount={150}
          particleSpread={13}
          speed={0.08}
          particleBaseSize={72}
          sizeRandomness={1.4}
          cameraDistance={22}
          moveParticlesOnHover
          particleHoverFactor={0.32}
          alphaParticles
          pixelRatio={1.25}
        />
      </div>

      <div className={styles.header}>
        <SiteHeader theme="light" />
      </div>

      <div className={styles.layout}>
        <div className={styles.copy}>
          <div className={styles.eyebrowRow}>
            <span className={styles.eyebrow}>Kids Speaking Club</span>
          </div>

          <h1
            id="kids-speaking-club-title"
            aria-label="More speaking practice, so English stays active"
            className={styles.title}
          >
            <span className={`${styles.titleLine} ${styles.titlePrimary}`}>
              <SplitText
                tag="span"
                text="More speaking practice,"
                className={styles.splitText}
                delay={22}
                duration={0.72}
                ease="power3.out"
                splitType="chars"
                from={{ opacity: 0, y: 34, filter: "blur(11px)" }}
                to={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                threshold={0}
                rootMargin="0px"
                textAlign="left"
              />
            </span>
            <span className={`${styles.titleLine} ${styles.titleAccent}`}>
              <SplitText
                tag="span"
                text="so English stays active"
                className={styles.splitText}
                delay={22}
                duration={0.72}
                ease="power3.out"
                splitType="chars"
                from={{ opacity: 0, y: 36, filter: "blur(11px)" }}
                to={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                threshold={0}
                rootMargin="0px"
                textAlign="left"
              />
            </span>
          </h1>

          <SplitText
            tag="p"
            text="A structured club for children who want more confidence, more live speaking time, and more regular use of English."
            className={styles.description}
            delay={38}
            duration={0.72}
            ease="power2.out"
            splitType="words"
            from={{ opacity: 0, y: 24 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0}
            rootMargin="0px"
            textAlign="left"
          />

          <ul className={styles.specChips} aria-label="Speaking Club details">
            {KSC_SPEC_CHIPS.map(({ icon: Icon, text }) => (
              <li key={text} className={styles.specChip}>
                <span aria-hidden>
                  <Icon size={16} />
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            <Button
              variant="primary"
              href="#enroll"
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

          <div className={styles.supportLine}>
            <LuBadgeCheck aria-hidden />
            <span>Speaking practice • age-and-level groups • monthly format</span>
          </div>

          <Link href="#speaking-fit" className={styles.supportCta}>
            Not sure? <span>Get Started</span>
          </Link>

          <Link href="/groupe_kids" className={styles.microReveal}>
            Works best alongside the Kids English Course.
          </Link>
        </div>

        <div className={styles.art} aria-hidden>
          <div className={styles.artScene}>
            <div className={styles.artDecor}>
              <span className={`${styles.speechPlanet} ${styles.speechPlanetOne}`}>
                <span className={styles.speechOrbit} />
                <LuMessageCircle />
              </span>
              <span className={`${styles.speechPlanet} ${styles.speechPlanetTwo}`}>
                <span className={styles.speechOrbit} />
                <span className={styles.speechDots}><i /><i /><i /></span>
              </span>
              <span className={styles.signalBeacon}>
                <span /><span /><span />
                <LuRadio />
              </span>
              <span className={`${styles.sparkDot} ${styles.dotOne}`} />
              <span className={`${styles.sparkDot} ${styles.dotTwo}`} />
              <span className={`${styles.sparkDot} ${styles.dotThree}`} />
              <span className={`${styles.comet} ${styles.cometOne}`} />
              <span className={`${styles.comet} ${styles.cometTwo}`} />
              <svg className={styles.orbits} viewBox="0 0 760 520">
                <path d="M70 280C202 96 520 82 692 226" />
                <path d="M108 382C302 498 580 434 710 278" />
                <path d="M126 162C292 42 558 86 722 354" />
              </svg>
            </div>
            <Image
              className={styles.heroImage}
              src={jumpRopeImage}
              alt=""
              priority
              sizes="(max-width: 900px) 96vw, 58vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
