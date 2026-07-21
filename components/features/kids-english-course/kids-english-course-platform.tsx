"use client";

import Image from "next/image";
import { useEffect, useRef, type ComponentType, type CSSProperties } from "react";
import { LuEye, LuLink, LuMousePointerClick } from "react-icons/lu";
import { PageRail } from "@/components/core/page-rail";
import { MissionBadge, SpaceStarfield } from "@/components/features/kids-shared/kids-space-decor";
import { KEC_PLATFORM_GAINS } from "@/components/features/kids-english-course/_kids-english-course-data";
import platformPlanet from "@/public/kids/illustrations/planet.png";
import styles from "./kids-english-course-platform.module.css";

const GAIN_ICONS: ComponentType<{ className?: string; strokeWidth?: number }>[] = [
  LuEye,
  LuLink,
  LuMousePointerClick,
];

type StackStyle = CSSProperties & {
  "--stack-y": string;
  "--card-accent": string;
};

const CARD_ACCENTS = ["#93c5fd", "#60a5fa", "#2563eb"] as const;

const clamp = (value: number, minimum = 0, maximum = 1) =>
  Math.min(maximum, Math.max(minimum, value));

export function KidsEnglishCoursePlatform() {
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const intro = introRef.current;
    const cards = cardRefs.current.filter((card): card is HTMLLIElement => Boolean(card));

    if (!section || cards.length === 0) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cards.forEach((card) => {
        card.style.opacity = "1";
        card.style.transform = `translate3d(0, ${card.dataset.stackY ?? "0px"}, 0)`;
      });
      return;
    }

    if (intro) {
      intro.classList.add(styles.introWaiting);
    }

    const introObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || !intro) return;
        intro.classList.add(styles.introVisible);
        introObserver.disconnect();
      },
      { threshold: 0.2 },
    );

    if (intro) introObserver.observe(intro);

    let animationFrame = 0;

    const update = () => {
      animationFrame = 0;
      const rect = section.getBoundingClientRect();
      const scrollDistance = Math.max(1, section.offsetHeight - window.innerHeight);
      const sectionProgress = clamp(-rect.top / scrollDistance);
      const entryStarts = [0.06, 0.32, 0.58];

      cards.forEach((card, index) => {
        const cardProgress = clamp((sectionProgress - entryStarts[index]) / 0.18);
        const nextProgress = index < cards.length - 1
          ? clamp((sectionProgress - entryStarts[index + 1]) / 0.18)
          : 0;
        const horizontalDistance = Math.max(460, window.innerWidth * 0.82);
        const x = (1 - cardProgress) * horizontalDistance;
        const entryLift = (1 - cardProgress) * (index % 2 === 0 ? -30 : 42);
        const stackY = index * 24 - nextProgress * 7;
        const rotation = (1 - cardProgress) * (index % 2 === 0 ? -4.5 : 4.5);
        const scale = 1 - nextProgress * 0.035;

        card.style.opacity = String(cardProgress);
        card.style.transform = `translate3d(${x.toFixed(1)}px, ${(stackY + entryLift).toFixed(1)}px, 0) rotate(${rotation.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      });
    };

    const requestUpdate = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      introObserver.disconnect();
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <section ref={sectionRef} id="the-platform" className={styles.section}>
      <div className={styles.stickyStage}>
        <SpaceStarfield density={0.62} sparkles palette="blue" className={styles.starfield} />
        <PageRail className={styles.rail}>
          <div ref={introRef} className={styles.intro}>
            <div>
              <div className={styles.badgeWrap}>
                <MissionBadge>The platform</MissionBadge>
              </div>
              <h2>
                A course you can follow, <span>not guess at</span>
              </h2>
              <p>It shouldn&apos;t disappear between lessons.</p>
            </div>

            <div className={styles.planetWrap} aria-hidden>
              <div className={styles.planetRing} />
              <Image src={platformPlanet} alt="" className={styles.planet} sizes="220px" />
            </div>
          </div>

          <div className={styles.stackColumn}>
            <p className={styles.gainsLabel}>Gains</p>
            <ol className={styles.cardStack}>
              {KEC_PLATFORM_GAINS.map((item, index) => {
                const Icon = GAIN_ICONS[index] ?? LuEye;
                const stackY = `${index * 24}px`;

                return (
                  <li
                    ref={(element) => { cardRefs.current[index] = element; }}
                    className={styles.gainCard}
                    data-stack-y={stackY}
                    style={
                      {
                        "--stack-y": stackY,
                        "--card-accent": CARD_ACCENTS[index],
                        zIndex: index + 1,
                      } as StackStyle
                    }
                    key={item.label}
                  >
                    <div className={styles.cardTopline}>
                      <span>Platform gain</span>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                    </div>
                    <div className={styles.cardBody}>
                      <span className={styles.cardIcon}>
                        <Icon aria-hidden strokeWidth={1.9} />
                      </span>
                      <div>
                        <h3>{item.label}</h3>
                        <p>{item.detail}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </PageRail>
      </div>
    </section>
  );
}
