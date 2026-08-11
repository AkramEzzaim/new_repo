"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { gsap, M, registerGsap, SplitText, useGSAP } from "@/lib/motion";

registerGsap();

type SplitTag = "div" | "h1" | "h2" | "h3" | "p" | "span";

type KidsSpeakingClubSplitTextProps = {
  as?: SplitTag;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  split?: "lines" | "words" | "chars";
  delay?: number;
  duration?: number;
  stagger?: number;
  play?: boolean;
  onComplete?: () => void;
};

type KidsSpeakingClubSplitHeadingProps = {
  as?: "h1" | "h2" | "h3";
  lead: string;
  accent: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  size?: string;
  className?: string;
  style?: CSSProperties;
  id?: string;
  duration?: number;
  stagger?: number;
  accentDelay?: number;
  onComplete?: () => void;
};

export function KidsSpeakingClubSplitText({
  as: Tag = "div",
  children,
  className,
  style,
  split = "lines",
  delay = 0,
  duration,
  stagger,
  play,
  onComplete,
}: KidsSpeakingClubSplitTextProps) {
  const ref = useRef<HTMLElement>(null);
  const onCompleteRef = useRef(onComplete);
  const [fontsReady, setFontsReady] = useState(false);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    let active = true;
    document.fonts.ready.then(() => active && setFontsReady(true));
    return () => {
      active = false;
    };
  }, []);

  useGSAP(
    () => {
      const element = ref.current;
      if (!element || !fontsReady) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        onCompleteRef.current?.();
        return;
      }

      let observer: IntersectionObserver | null = null;
      let tween: gsap.core.Tween | null = null;
      let played = false;
      const splitText = SplitText.create(element, {
        type: split,
        mask: split === "lines" ? "lines" : undefined,
        linesClass: "ksc-split-line",
        wordsClass: "ksc-split-word",
        charsClass: "ksc-split-char",
      });
      const targets =
        split === "chars"
          ? splitText.chars
          : split === "words"
            ? splitText.words
            : splitText.lines;

      gsap.set(targets, {
        autoAlpha: 0,
        yPercent: split === "lines" ? 110 : 0,
        y: split === "lines" ? 0 : split === "words" ? 22 : 28,
        filter: split === "chars" ? "blur(7px)" : "blur(0px)",
      });

      const run = () => {
        if (played) return;
        played = true;
        observer?.disconnect();
        tween = gsap.to(targets, {
          autoAlpha: 1,
          yPercent: 0,
          y: 0,
          filter: "blur(0px)",
          duration: duration ?? (split === "lines" ? 0.9 : 0.72),
          stagger: stagger ?? (split === "chars" ? 0.018 : split === "words" ? 0.055 : 0.11),
          delay,
          ease: M.ease,
          onComplete: () => onCompleteRef.current?.(),
        });
      };

      if (play === true) {
        run();
      } else if (play === undefined) {
        observer = new IntersectionObserver(
          ([entry]) => entry.isIntersecting && run(),
          { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
        );
        observer.observe(element);
      }

      return () => {
        observer?.disconnect();
        tween?.kill();
        splitText.revert();
      };
    },
    { scope: ref, dependencies: [fontsReady, split, delay, duration, stagger, play] },
  );

  return (
    <Tag ref={(element) => { ref.current = element; }} className={className} style={style}>
      {children}
    </Tag>
  );
}

export function KidsSpeakingClubSplitHeading({
  as: Tag = "h2",
  lead,
  accent,
  align = "left",
  tone = "light",
  size = "clamp(28px, 4vw, 46px)",
  className,
  style,
  id,
  duration,
  stagger,
  accentDelay = 0.12,
  onComplete,
}: KidsSpeakingClubSplitHeadingProps) {
  const leadColor = tone === "dark" ? "#f3f6ff" : "var(--color-navy)";
  const accentColor = tone === "dark" ? "#ffffff" : "var(--color-primary)";

  return (
    <Tag
      id={id}
      className={className}
      style={{
        margin: 0,
        fontFamily: "var(--font-gotham), sans-serif",
        fontWeight: 700,
        fontSize: size,
        lineHeight: 1.08,
        letterSpacing: "-0.02em",
        textAlign: align,
        textWrap: "balance",
        ...style,
      }}
    >
      <KidsSpeakingClubSplitText
        as="span"
        split="words"
        duration={duration}
        stagger={stagger}
        style={{ display: "block", color: leadColor }}
      >
        {lead}
      </KidsSpeakingClubSplitText>
      {" "}
      <KidsSpeakingClubSplitText
        as="span"
        split="words"
        delay={accentDelay}
        duration={duration}
        stagger={stagger}
        onComplete={onComplete}
        style={{ display: "block", marginTop: "0.06em", color: accentColor }}
      >
        {accent}
      </KidsSpeakingClubSplitText>
    </Tag>
  );
}
