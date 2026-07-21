"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { LuPlus } from "react-icons/lu";
import { PageRail } from "@/components/core/page-rail";
import { KEC_FAQ } from "@/components/features/kids-english-course/_kids-english-course-data";
import faqFinger from "@/public/kids/faq-finger.png";
import styles from "./kids-english-course-faq.module.css";

type RevealStyle = CSSProperties & {
  "--reveal-delay": string;
};

export function KidsEnglishCourseFaq() {
  const [open, setOpen] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const handRef = useRef<HTMLDivElement>(null);
  const [motionReady, setMotionReady] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRevealed(true);
      return;
    }

    setMotionReady(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setRevealed(true);
        observer.disconnect();
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const hand = handRef.current;
    if (!section || !hand) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      hand.style.opacity = "1";
      hand.style.transform = "translate3d(0, 0, 0) rotate(-3deg) scale(1)";
      return;
    }

    let animationFrame = 0;

    const update = () => {
      animationFrame = 0;
      const rect = section.getBoundingClientRect();
      const travel = Math.max(1, window.innerHeight * 0.82);
      const rawProgress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / travel));
      const progress = 1 - Math.pow(1 - rawProgress, 3);
      const distance = Math.min(650, Math.max(380, window.innerWidth * 0.48));
      const x = (1 - progress) * distance;
      const settleLift = rawProgress > 0.78
        ? -Math.sin(((rawProgress - 0.78) / 0.22) * Math.PI) * 9
        : 0;
      const y = (1 - progress) * -42 + settleLift;
      const rotation = 31 * (1 - progress) - 3 * progress;
      const scale = 0.84 + progress * 0.16;

      hand.style.opacity = String(Math.min(1, rawProgress / 0.28));
      hand.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rotation.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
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
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} ${motionReady ? styles.motionReady : ""} ${revealed ? styles.revealed : ""} relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)] py-[clamp(80px,10vw,120px)] text-navy`}
    >
      <div ref={handRef} className={styles.handWrap} aria-hidden>
        <Image src={faqFinger} alt="" className={styles.handImage} sizes="(max-width: 700px) 240px, 390px" />
      </div>
      <PageRail className="relative z-[1] max-w-[860px]">
        <div className={`${styles.headerReveal} max-w-[640px]`}>
          <h2 className="font-[family-name:var(--font-gotham)] text-[clamp(28px,4vw,46px)] font-medium leading-[1.08] tracking-[-0.035em] text-navy">
            A few answers <span className="text-[#3478df]">before you enroll</span>
          </h2>
          <p className="mt-4 font-[family-name:var(--font-inter)] text-[clamp(15px,1.5vw,17px)] leading-[1.6] text-[var(--color-text-muted)]">
            If the fit already feels clear, go straight to{" "}
            <Link href="#enroll" className="font-semibold text-[#2563eb] underline-offset-2 hover:underline">
              Enroll Now
            </Link>
            .
          </p>
        </div>

        <ul className="mt-[clamp(36px,4vw,52px)] m-0 flex list-none flex-col gap-3 p-0">
          {KEC_FAQ.map((item, i) => {
            const isOpen = open === i;
            return (
              <li
                key={item.q}
                className={`${styles.itemReveal} overflow-hidden rounded-[18px] border border-[rgba(10,15,76,0.08)] bg-white/80`}
                style={{ "--reveal-delay": `${220 + i * 75}ms` } as RevealStyle}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-[family-name:var(--font-gotham)] text-[clamp(15px,1.6vw,18px)] font-bold text-navy">
                    {item.q}
                  </span>
                  <span className={`grid size-7 shrink-0 place-items-center rounded-full bg-[rgba(37,99,235,0.08)] text-primary transition-transform duration-300 ${isOpen ? "rotate-45" : "rotate-0"}`}>
                    <LuPlus className="size-[15px]" strokeWidth={2.5} aria-hidden />
                  </span>
                </button>
                <div className={`grid transition-all duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 font-[family-name:var(--font-inter)] text-[15px] leading-[1.6] text-[var(--color-text-muted)]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </PageRail>
    </section>
  );
}
