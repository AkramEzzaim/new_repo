"use client";

import Image from "next/image";
import { useRef } from "react";
import { PageRail } from "@/components/core/page-rail";
import {
  KSC_LEFT_CHIPS,
  KSC_RIGHT_CHIPS,
  type KscChipDef,
} from "@/components/features/kids-speaking-club/_kids-speaking-club-data";
import {
  KidsSpeakingClubSplitHeading,
  KidsSpeakingClubSplitText,
} from "@/components/features/kids-speaking-club/kids-speaking-club-split-text";
import {
  KidsStarShineStyles,
  MissionBadge,
  OrbitRing,
  SpacePlanet,
  SpaceStarfield,
  SparkleDoodle,
} from "@/components/features/kids-shared/kids-space-decor";
import {
  gsap,
  M,
  MQ,
  registerGsap,
  useGSAP,
} from "@/lib/motion";

registerGsap();

const CHIP_ICON_STYLES = [
  "bg-[linear-gradient(135deg,#fde047_0%,#fb923c_100%)] text-[#78350f]",
  "bg-[linear-gradient(135deg,#c4b5fd_0%,#8b5cf6_100%)] text-white",
  "bg-[linear-gradient(135deg,#7dd3fc_0%,#0ea5e9_100%)] text-white",
  "bg-[linear-gradient(135deg,#f9a8d4_0%,#f472b6_100%)] text-white",
] as const;

const FORMAT_SPECS = [
  "Live online sessions",
  "4 per month",
  "groups by age & level",
  "790 MDL/month",
] as const;

const WHERE_IT_FITS = [
  "a complement to the Kids English Course",
  "a speaking layer alongside other study",
  "an ongoing way to keep English active.",
] as const;

const ORBIT_STOPS = [
  "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2",
  "right-0 top-1/2 translate-x-1/2 -translate-y-1/2",
  "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2",
  "left-0 top-1/2 -translate-x-1/2 -translate-y-1/2",
] as const;

function FormatChip({
  big,
  small,
  icon: Icon,
  side,
  chipIndex,
}: KscChipDef & { chipIndex: number }) {
  const left = side === "left";

  return (
    <div
      data-ksc-chip
      data-side={side}
      className={`flex w-full items-center max-[899px]:justify-center ${left ? "justify-end" : "flex-row-reverse justify-end"}`}
    >
      <article
        className={`ksc-chip-card relative z-[1] flex w-full max-w-[236px] items-center gap-3 rounded-[20px] border-2 border-[#2563eb]/14 bg-white/95 px-4 py-3.5 shadow-[0_16px_34px_-22px_rgba(30,64,175,0.28)] backdrop-blur-sm will-change-transform ${left ? "" : "flex-row-reverse text-right"}`}
      >
        <span
          className={`grid size-11 shrink-0 place-items-center rounded-[14px] shadow-[0_10px_20px_-10px_rgba(37,99,235,0.55)] ${CHIP_ICON_STYLES[chipIndex]}`}
          aria-hidden
        >
          <Icon size={20} />
        </span>
        <span className={`flex min-w-0 flex-col ${left ? "" : "items-end"}`}>
          <span className="font-[family-name:var(--font-gotham)] text-[15px] font-bold tracking-[-0.02em] text-[#1e3a8a]">
            {big}
          </span>
          <span className="mt-0.5 font-[family-name:var(--font-inter)] text-[13px] font-medium leading-[1.3] text-[#64748b]">
            {small}
          </span>
        </span>
      </article>

      <span className="ksc-connector hidden min-[900px]:flex min-w-0 flex-1 items-center" aria-hidden>
        {left ? (
          <>
            <span className="ksc-connector-line h-px min-w-5 flex-1 border-t-2 border-dashed border-[#7da9ff]/45 will-change-transform" />
            <span className="ksc-connector-node ml-2 block size-3 shrink-0 rounded-full bg-[#fde047] shadow-[0_0_14px_3px_rgba(250,204,21,0.48)]" />
          </>
        ) : (
          <>
            <span className="ksc-connector-node mr-2 block size-3 shrink-0 rounded-full bg-[#fde047] shadow-[0_0_14px_3px_rgba(250,204,21,0.48)]" />
            <span className="ksc-connector-line h-px min-w-5 flex-1 border-t-2 border-dashed border-[#7da9ff]/45 will-change-transform" />
          </>
        )}
      </span>
    </div>
  );
}

export function KidsSpeakingClubFormat() {
  const root = useRef<HTMLElement>(null);
  const cardViewportRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scope = root.current;
      const cardViewport = cardViewportRef.current;
      if (!scope || !cardViewport) return;

      const media = gsap.matchMedia();

      media.add(MQ.motionOk, () => {
        const reveals = gsap.utils.toArray<HTMLElement>(
          scope.querySelectorAll("[data-format-reveal]"),
        );
        const tween = gsap.from(reveals, {
          autoAlpha: 0,
          y: 22,
          duration: M.dur,
          stagger: M.stagger,
          ease: M.ease,
          scrollTrigger: {
            trigger: reveals[0] ?? scope,
            start: "top 82%",
            once: true,
          },
        });

        return () => tween.kill();
      });

      media.add(MQ.desktop, () => {
        const cardSpin = scope.querySelector<HTMLElement>(".ksc-card-spin");
        const stageGlow = scope.querySelector<HTMLElement>(".ksc-stage-glow");
        const rows = gsap.utils.toArray<HTMLElement>(
          scope.querySelectorAll(".ksc-side [data-ksc-chip]"),
        );
        const sides = rows.map((row) =>
          row.dataset.side === "right" ? "right" as const : "left" as const,
        );
        const lines = rows.map((row) =>
          row.querySelector<HTMLElement>(".ksc-connector-line"),
        );
        const nodes = rows.map((row) =>
          row.querySelector<HTMLElement>(".ksc-connector-node"),
        );
        const chips = rows.map((row) => row.querySelector<HTMLElement>(".ksc-chip-card"));

        if (!cardSpin || !rows.length) return;

        gsap.set(cardSpin, {
          autoAlpha: 0,
          y: 34,
          scale: 0.94,
          rotation: -5,
          rotationX: 0,
          rotationY: 0,
          transformOrigin: "50% 50%",
        });
        if (stageGlow) gsap.set(stageGlow, { autoAlpha: 0, scale: 0.72 });
        lines.forEach((line) => line && gsap.set(line, { scaleX: 0 }));
        nodes.forEach((node) => node && gsap.set(node, { autoAlpha: 0, scale: 0 }));
        chips.forEach((chip, index) => {
          if (!chip) return;
          gsap.set(chip, { autoAlpha: 0, x: sides[index] === "right" ? 48 : -48 });
        });

        const cleanups: Array<() => void> = [];
        const pulses: gsap.core.Tween[] = [];

        const startNodePulse = () => {
          if (pulses.length) return;

          nodes.forEach((node, index) => {
            if (!node) return;
            pulses.push(
              gsap.to(node, {
                boxShadow: "0 0 18px 5px rgba(250,204,21,0.78)",
                duration: 1.4,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: index * 0.2,
              }),
            );
          });
        };

        const stopNodePulse = () => {
          pulses.forEach((pulse) => pulse.kill());
          pulses.length = 0;
          nodes.forEach((node) => {
            if (!node) return;
            gsap.set(node, { boxShadow: "0 0 14px 3px rgba(250,204,21,0.48)" });
          });
        };

        const CARD_IN = 0.08;
        const FRONT_HOLD = 0.05;
        const CARD_FLIP_START = CARD_IN + FRONT_HOLD;
        const CARD_FLIP = 0.14;
        const BACK_HOLD = 0.03;
        const CHIP_START = CARD_FLIP_START + CARD_FLIP + BACK_HOLD;
        const CHIP_END = 0.72;
        const CHIP_HOLD = 0.78;
        const chipStep = (CHIP_END - CHIP_START) / rows.length;

        const timeline = gsap.timeline({ paused: true });
        timeline.to({ progress: 0 }, { progress: 1, duration: 1, ease: "none" }, 0);

        if (stageGlow) {
          timeline.to(
            stageGlow,
            { autoAlpha: 1, scale: 1, ease: "none", duration: CARD_IN },
            0,
          );
        }
        timeline.to(
          cardSpin,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            rotation: -5,
            ease: "none",
            duration: CARD_IN,
          },
          0,
        );
        timeline.to(
          cardSpin,
          { rotationY: 180, ease: "none", duration: CARD_FLIP },
          CARD_FLIP_START,
        );

        rows.forEach((_, index) => {
          const at = CHIP_START + index * chipStep;
          const duration = chipStep;
          const line = lines[index];
          const node = nodes[index];
          const chip = chips[index];

          if (line) {
            timeline.to(
              line,
              {
                scaleX: 1,
                transformOrigin: sides[index] === "right" ? "right center" : "left center",
                ease: "none",
                duration: duration * 0.4,
              },
              at,
            );
          }
          if (node) {
            timeline.to(
              node,
              { autoAlpha: 1, scale: 1, ease: "none", duration: duration * 0.3 },
              at + duration * 0.28,
            );
          }
          if (chip) {
            timeline.to(
              chip,
              { autoAlpha: 1, x: 0, ease: "none", duration: duration * 0.42 },
              at + duration * 0.32,
            );
          }
        });
        let scrollFrame = 0;
        const updateScrollProgress = () => {
          scrollFrame = 0;
          const bounds = cardViewport.getBoundingClientRect();
          const start = window.innerHeight * 0.82;
          const distance = bounds.height + window.innerHeight * 0.64;
          const progress = gsap.utils.clamp(0, 1, (start - bounds.top) / distance);
          timeline.progress(progress);
          cardViewport.dataset.pinProgress = String(progress);
          if (progress >= CHIP_HOLD) startNodePulse();
          else stopNodePulse();
        };
        const requestScrollUpdate = () => {
          if (scrollFrame) return;
          scrollFrame = window.requestAnimationFrame(updateScrollProgress);
        };

        window.addEventListener("scroll", requestScrollUpdate, { passive: true });
        window.addEventListener("resize", requestScrollUpdate);
        updateScrollProgress();
        cleanups.push(() => {
          window.cancelAnimationFrame(scrollFrame);
          window.removeEventListener("scroll", requestScrollUpdate);
          window.removeEventListener("resize", requestScrollUpdate);
          timeline.kill();
        });

        const rotationX = gsap.quickTo(cardSpin, "rotationX", {
          duration: 0.65,
          ease: M.easeOut,
        });
        const rotation = gsap.quickTo(cardSpin, "rotation", {
          duration: 0.65,
          ease: M.easeOut,
        });
        const onPointerMove = (event: PointerEvent) => {
          const progress = Number(cardViewport.dataset.pinProgress ?? "0");
          if (progress < 0.5) return;

          const bounds = cardSpin.getBoundingClientRect();
          const horizontal = (event.clientX - (bounds.left + bounds.width / 2)) / (bounds.width / 2);
          const vertical = (event.clientY - (bounds.top + bounds.height / 2)) / (bounds.height / 2);
          rotation(-5 + horizontal * 3);
          rotationX(-vertical * 10);
        };
        const onPointerLeave = () => {
          rotation(-5);
          rotationX(0);
        };

        cardViewport.addEventListener("pointermove", onPointerMove);
        cardViewport.addEventListener("pointerleave", onPointerLeave);
        cleanups.push(() => {
          cardViewport.removeEventListener("pointermove", onPointerMove);
          cardViewport.removeEventListener("pointerleave", onPointerLeave);
        });
        cleanups.push(stopNodePulse);

        return () => cleanups.forEach((cleanup) => cleanup());
      });

      media.add("(max-width: 899px) and (prefers-reduced-motion: no-preference)", () => {
        const cardSpin = scope.querySelector<HTMLElement>(".ksc-card-spin");
        const stageGlow = scope.querySelector<HTMLElement>(".ksc-stage-glow");
        const mobileChips = gsap.utils.toArray<HTMLElement>(
          scope.querySelectorAll(".ksc-mobile-chips .ksc-chip-card"),
        );

        if (!cardSpin) return;

        gsap.set(cardSpin, { autoAlpha: 0, scale: 0.92, rotation: -6, rotationY: 0 });
        if (stageGlow) gsap.set(stageGlow, { autoAlpha: 0, scale: 0.85 });
        gsap.set(mobileChips, { autoAlpha: 0, y: 20 });

        const timeline = gsap.timeline({
          defaults: { ease: M.easeOut },
          scrollTrigger: { trigger: cardViewport, start: "top 75%", once: true },
        });

        if (stageGlow) timeline.to(stageGlow, { autoAlpha: 1, scale: 1, duration: 0.8 }, 0);
        timeline.to(cardSpin, { autoAlpha: 1, scale: 1, rotation: -6, duration: 0.8 }, 0.08);
        timeline.to(mobileChips, { autoAlpha: 1, y: 0, duration: 0.48, stagger: 0.1 }, 0.34);

        return () => timeline.kill();
      });

      media.add(MQ.desktopReduced, () => {
        gsap.set(scope.querySelector(".ksc-card-spin"), {
          autoAlpha: 1,
          scale: 1,
          rotation: -6,
          rotationX: 0,
          rotationY: 0,
        });
        gsap.set(scope.querySelector(".ksc-stage-glow"), { autoAlpha: 1, scale: 1 });
        scope.querySelectorAll(".ksc-connector-line").forEach((line) => {
          gsap.set(line, { scaleX: 1 });
        });
        scope.querySelectorAll(".ksc-connector-node").forEach((node) => {
          gsap.set(node, { autoAlpha: 1, scale: 1 });
        });
        scope.querySelectorAll(".ksc-side .ksc-chip-card").forEach((chip) => {
          gsap.set(chip, { autoAlpha: 1, x: 0 });
        });
      });

      media.add("(max-width: 899px) and (prefers-reduced-motion: reduce)", () => {
        gsap.set(scope.querySelector(".ksc-card-spin"), {
          autoAlpha: 1,
          scale: 1,
          rotation: -6,
          rotationY: 0,
        });
        gsap.set(scope.querySelector(".ksc-stage-glow"), { autoAlpha: 1, scale: 1 });
        scope.querySelectorAll(".ksc-mobile-chips .ksc-chip-card").forEach((chip) => {
          gsap.set(chip, { autoAlpha: 1, y: 0 });
        });
      });

      return () => {
        media.revert();
      };
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="kids-speaking-club-format-title"
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(145deg,#dcecff_0%,#bfdbfe_58%,#93c5fd_100%)] py-[clamp(72px,9vw,112px)] text-[#0a0f4c]"
    >
      <KidsStarShineStyles />
      <SpaceStarfield density={1.2} sparkles shine className="opacity-75" />
      <SpacePlanet
        tone="purple"
        size={104}
        className="absolute -left-12 top-[43%] opacity-85 max-[899px]:-left-16"
      />
      <SpacePlanet
        tone="coral"
        size={62}
        className="absolute -right-6 top-[17%] opacity-85 max-[899px]:-right-10"
      />

      <PageRail className="relative z-[1]">
        <div className="grid items-end gap-[clamp(24px,4vw,52px)] min-[900px]:grid-cols-[minmax(0,1fr)_minmax(280px,420px)]">
          <div className="max-w-[780px]">
            <MissionBadge className="!border-[#2563eb]/25 !bg-white/85 !text-[#1e3a8a] [&_.size-2]:!bg-[#2563eb]">
              The format
            </MissionBadge>
            <KidsSpeakingClubSplitHeading
              id="kids-speaking-club-format-title"
              lead="Lighter than a full course —"
              accent="still run properly"
              size="clamp(30px,4.8vw,58px)"
              className="mt-5"
              style={{ lineHeight: 1.04, letterSpacing: "-0.04em" }}
            />
            <KidsSpeakingClubSplitText
              as="p"
              split="words"
              delay={0.18}
              className="mt-5 max-w-[48ch] font-[family-name:var(--font-inter)] text-[clamp(16px,1.6vw,18px)] leading-[1.62] text-[#475569]"
            >
              Structured enough to be worth doing right.
            </KidsSpeakingClubSplitText>
          </div>

          <p className="m-0 max-w-[42ch] font-[family-name:var(--font-inter)] text-[clamp(15px,1.5vw,17px)] leading-[1.65] text-[#475569] min-[900px]:justify-self-end min-[900px]:text-right">
            A speaking-focused format, not the main full-course path — but the route still stays clear: access, continuity, and next steps are easy to follow.
          </p>
        </div>

        <div className="mt-[clamp(28px,4vw,42px)]">
          <p className="m-0 font-[family-name:var(--font-inter)] text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#1e64d8]">
            Format
          </p>
          <ul className="mt-3 flex list-none flex-wrap gap-2.5 p-0">
            {FORMAT_SPECS.map((item) => (
              <li
                key={item}
                className="rounded-full border border-[#2563eb]/15 bg-white/85 px-4 py-2.5 font-[family-name:var(--font-inter)] text-[13px] font-semibold text-[#334b78] shadow-[0_8px_24px_-20px_rgba(37,99,235,0.35)] backdrop-blur-sm"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div data-format-reveal className="mt-[clamp(24px,3vw,34px)]">
          <p className="m-0 font-[family-name:var(--font-inter)] text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#1e64d8]">
            Where it fits
          </p>
          <ul className="mt-3 flex list-none flex-wrap gap-2.5 p-0">
            {WHERE_IT_FITS.map((item) => (
              <li
                key={item}
                className="rounded-full border border-[#2563eb]/15 bg-white/70 px-4 py-2.5 font-[family-name:var(--font-inter)] text-[13px] font-medium text-[#475569] backdrop-blur-sm"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </PageRail>

      <div
        ref={cardViewportRef}
        className="ksc-format-panel relative z-[2] mx-auto mt-[clamp(36px,5vw,64px)] w-[92%] max-w-[1880px] overflow-hidden rounded-[clamp(30px,4vw,52px)] border border-white/90 bg-[linear-gradient(145deg,#ffffff_0%,#f7faff_100%)] px-[clamp(16px,4vw,64px)] py-[clamp(32px,4vw,58px)] shadow-[0_28px_80px_-42px_rgba(37,99,235,0.38)]"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 [background:radial-gradient(60%_75%_at_50%_60%,rgba(219,234,254,0.95)_0%,transparent_68%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-[22%] top-0 h-44 [background:radial-gradient(closest-side,rgba(255,255,255,0.98)_0%,transparent_78%)]"
        />
        <div
          aria-hidden
          className="ksc-stage-glow pointer-events-none absolute left-1/2 top-1/2 size-[min(76vw,680px)] -translate-x-1/2 -translate-y-1/2 [background:radial-gradient(closest-side,rgba(253,224,71,0.25)_0%,rgba(147,197,253,0.22)_42%,transparent_72%)]"
        />

        <div className="ksc-stage relative mx-auto grid max-w-[1500px] items-center gap-y-8 min-[900px]:min-h-[clamp(620px,42vw,820px)] min-[900px]:grid-cols-[minmax(0,1fr)_minmax(340px,500px)_minmax(0,1fr)] min-[900px]:gap-x-[clamp(14px,2vw,38px)]">
          <div className="ksc-side hidden min-[900px]:flex min-h-[460px] flex-col justify-center gap-[clamp(24px,3vw,38px)]">
            {KSC_LEFT_CHIPS.map((chip, index) => (
              <FormatChip key={chip.big} {...chip} chipIndex={index} />
            ))}
          </div>

          <div className="ksc-card-3d relative z-[1] mx-auto w-[min(78vw,330px)] [perspective:1400px] min-[900px]:w-[min(28vw,420px)]">
            <OrbitRing className="absolute left-1/2 top-1/2 z-[-1] size-[min(195%,820px)] -translate-x-1/2 -translate-y-1/2 text-[#5f92ec]/35" />
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-1/2 z-[-1] size-[min(152%,650px)] -translate-x-1/2 -translate-y-1/2 max-[899px]:hidden"
            >
              {ORBIT_STOPS.map((position, index) => (
                <span
                  key={position}
                  className={`absolute grid size-8 place-items-center rounded-full border border-white bg-[#2563eb] font-[family-name:var(--font-gotham)] text-[9px] font-bold text-white shadow-[0_8px_22px_-8px_rgba(37,99,235,0.65)] ${position}`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              ))}
            </div>
            <span className="absolute -right-5 top-2 z-[2] text-[#facc15] max-[899px]:-right-3">
              <SparkleDoodle className="size-6" />
            </span>
            <span className="absolute -right-10 top-7 z-[2] text-[#facc15] max-[899px]:hidden">
              <SparkleDoodle className="size-8" />
            </span>
            <span className="absolute -left-4 bottom-14 z-[2] text-[#c4b5fd] max-[899px]:hidden">
              <SparkleDoodle className="size-5" />
            </span>

            <div className="ksc-card-spin relative aspect-[0.64] w-full rotate-[-6deg] [transform-style:preserve-3d] will-change-transform">
              <div className="absolute inset-0 overflow-hidden rounded-[clamp(26px,3vw,38px)] border-[3px] border-white bg-[linear-gradient(160deg,#ffffff_0%,#f4f8ff_55%,#dbeafe_100%)] shadow-[0_34px_78px_-30px_rgba(37,99,235,0.38)] [backface-visibility:hidden]">
                <div
                  aria-hidden
                  className="absolute inset-0 [background:radial-gradient(110%_70%_at_26%_0%,rgba(255,255,255,0.98)_0%,transparent_58%)]"
                />
                <p className="absolute left-[clamp(18px,2vw,30px)] top-[clamp(20px,2.5vw,34px)] m-0 font-[family-name:var(--font-gotham)] text-[clamp(11px,1.15vw,16px)] font-bold uppercase tracking-[0.13em] text-[#2563eb]">
                  Speaking Club
                </p>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-center px-3 pt-12">
                  <Image
                    src="/character_speakingclub.png"
                    alt=""
                    width={765}
                    height={1024}
                    className="h-[min(56vw,430px)] w-auto max-w-[90%] object-contain object-bottom drop-shadow-[0_22px_32px_rgba(30,64,175,0.26)] min-[900px]:h-[min(26vw,430px)]"
                  />
                </div>
                <span className="absolute bottom-[clamp(14px,1.6vw,22px)] left-[clamp(14px,1.6vw,22px)] rounded-full border border-[#2563eb]/10 bg-white/90 px-3 py-1 font-[family-name:var(--font-gotham)] text-[10px] font-bold uppercase tracking-[0.14em] text-[#1e3a8a] shadow-[0_8px_18px_-14px_rgba(30,64,175,0.4)]">
                  Kids
                </span>
              </div>
              <div
                aria-hidden
                className="absolute inset-0 flex flex-col items-center justify-center gap-3 overflow-hidden rounded-[clamp(26px,3vw,38px)] border-[3px] border-[#2563eb]/20 bg-[linear-gradient(145deg,#60a5fa_0%,#2563eb_58%,#1e3a8a_100%)] px-6 text-center shadow-[0_34px_78px_-30px_rgba(37,99,235,0.38)] [backface-visibility:hidden] [transform:rotateY(180deg)]"
              >
                <SparkleDoodle className="size-8 text-[#fde047]" />
                <span className="font-[family-name:var(--font-gotham)] text-[11px] font-bold uppercase tracking-[0.22em] text-white/70">
                  Bridgeway
                </span>
                <span className="font-[family-name:var(--font-gotham)] text-[clamp(18px,2.2vw,24px)] font-bold tracking-[-0.02em] text-white">
                  Kids Speaking Club
                </span>
              </div>
            </div>
          </div>

          <div className="ksc-side hidden min-[900px]:flex min-h-[460px] flex-col justify-center gap-[clamp(24px,3vw,38px)]">
            {KSC_RIGHT_CHIPS.map((chip, index) => (
              <FormatChip key={chip.big} {...chip} chipIndex={index + 2} />
            ))}
          </div>

          <div className="ksc-mobile-chips grid grid-cols-2 gap-3 min-[900px]:hidden">
            {[...KSC_LEFT_CHIPS, ...KSC_RIGHT_CHIPS].map((chip, index) => (
              <FormatChip key={chip.big} {...chip} chipIndex={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
