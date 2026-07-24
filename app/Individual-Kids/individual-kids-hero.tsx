import Image from "next/image";
import Link from "next/link";
import { LuArrowDownRight, LuClock3, LuUserRound } from "react-icons/lu";
import { Button } from "@/components/core/button";
import { PageRail } from "@/components/core/page-rail";
import { SiteHeader } from "@/components/layout/site-header";
import kidHeroImage from "@/components/features/kids-hub/img/KID-HERO.png";
import lightSpaceBackground from "@/public/individual-kids/hero-space-light-v2.png";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import styles from "./individual-kids-hero.module.css";

export function IndividualKidsHero() {
  return (
    <section className={styles.hero}>
      <Image
        src={lightSpaceBackground}
        alt=""
        fill
        priority
        sizes="100vw"
        className={styles.sceneImage}
        draggable={false}
      />

      <div className={styles.shade} aria-hidden />

      <div className={styles.chrome}>
        <SiteHeader theme="light" />
      </div>

      <div className={styles.heroContent}>
        <PageRail className={styles.rail}>
          <div className={styles.heroIntro}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowIndex}>01</span>
              <span>Kids Private Lessons</span>
            </div>

            <h1 className={styles.title}>
              <span className={styles.titleLine}>
                One-to-one English lessons for children
              </span>
              <span className={styles.titleLine}>
                who need a{" "}
                <strong className={styles.titleAccent}>more tailored path.</strong>
              </span>
            </h1>
          </div>

          <div className={styles.heroStage}>
            <div className={styles.leftPanel}>
              <span className={styles.panelKicker}>Built around your child</span>
              <p className={styles.subheadline}>
                For parents who want more flexibility, more personal attention,
                or a pace built around the child instead of around the group.
              </p>

              <div className={styles.actions}>
                <Button variant="primary" href="#enroll">
                  Enroll Now
                </Button>
                <Button variant="ghost" href={LEVEL_TEST_HREF}>
                  Take Free Level Test
                </Button>
              </div>

              <Link href="#private-fit" className={styles.supportLink}>
                Not sure? Get Started <LuArrowDownRight aria-hidden />
              </Link>
            </div>

            <div className={styles.centerVisual}>
              <div
                className={styles.kidVisual}
                tabIndex={0}
                aria-label="Show private lesson options"
              >
                <span className={styles.orbitOne} />
                <span className={styles.orbitTwo} />
                <span className={styles.kidStarOne}>★</span>
                <span className={styles.kidStarTwo}>✦</span>
                <div className={styles.kidFloat}>
                  <Image
                    src={kidHeroImage}
                    alt=""
                    priority
                    sizes="(max-width: 599px) 118vw, (max-width: 1099px) 86vw, 58vw"
                    className={styles.kidImage}
                    draggable={false}
                  />
                </div>
              </div>
            </div>

            <aside className={styles.rightPanel} aria-label="Private lesson options">
              <span className={styles.panelKicker}>Private lesson options</span>
              <h2 className={styles.panelTitle}>A personal route, with a clear format.</h2>

              <div className={styles.pricing} aria-label="Private lesson pricing">
                <article className={styles.priceCard}>
                  <div>
                    <span className={styles.priceLabel}>Single lesson</span>
                    <strong>520 <small>MDL</small></strong>
                  </div>
                  <span className={styles.priceMeta}>
                    <LuClock3 aria-hidden /> 60 minutes
                  </span>
                </article>
                <article className={`${styles.priceCard} ${styles.priceCardAccent}`}>
                  <div>
                    <span className={styles.priceLabel}>Pack of 10</span>
                    <strong>4900 <small>MDL</small></strong>
                  </div>
                  <span className={styles.priceMeta}>
                    <LuUserRound aria-hidden /> one-to-one
                  </span>
                </article>
              </div>

              <div className={styles.supportRow}>
                <span>1:1 attention</span>
                <span>Flexible pace</span>
                <span>Clear individual focus</span>
              </div>
            </aside>
          </div>
        </PageRail>
      </div>
    </section>
  );
}
