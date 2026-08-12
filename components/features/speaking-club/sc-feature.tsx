"use client";

import Image from "next/image";
import { useRef } from "react";
import { LuCalendarDays, LuLayers, LuWallet, LuRadio } from "react-icons/lu";
import type { IconType } from "react-icons";
import kidAstronaut from "@/components/features/kids-hub/kid_astro.png";
import { registerGsap, gsap, useGSAP, useMotionMedia, M } from "@/lib/motion";

registerGsap();

/* ============================================================
   "Our Features" — light section. A floating tilted Speaking Club
   card is surrounded by connector lines and labeled stat chips.
   Stacks on mobile.

   NOTE: All presentation is Tailwind utility classes (arbitrary
   values where exact tokens are needed). The `.ft-*` class hooks
   are kept ONLY as JS selectors for the GSAP timeline below — they
   carry no styling. ScrollReveal-driven inline styles are beaten
   with Tailwind's `!` important modifier where needed.
   ============================================================ */

// Chips flank the centered card: two left, two right. `side` controls which way
// the chip's icon/text and its connector stub face.
type ChipDef = {
  big: string;
  small: string;
  detail: string;
  icon: IconType;
  side: "left" | "right";
};

const LEFT_CHIPS: ChipDef[] = [
  {
    big: "4",
    small: "sessions / month",
    detail: "Four sessions every month keep speaking regular, harder to abandon than a drop-in room.",
    icon: LuCalendarDays,
    side: "left",
  },
  {
    big: "By level",
    small: "grouped",
    detail: "You're placed with adults at your level, not dropped into a random mixed group.",
    icon: LuLayers,
    side: "left",
  },
];
const RIGHT_CHIPS: ChipDef[] = [
  {
    big: "790 MDL",
    small: "/ month",
    detail: "One clear monthly price for a structured speaking format, not an open-ended drop-in fee.",
    icon: LuWallet,
    side: "right",
  },
  {
    big: "Live",
    small: "real practice",
    detail: "Real-time guided conversation: active speaking, not passive listening or solo drills.",
    icon: LuRadio,
    side: "right",
  },
];

const KIDS_LEFT_CHIPS: ChipDef[] = [
  {
    big: "Live",
    small: "online sessions",
    detail: "Guided real-time conversation gives children regular speaking practice with a teacher and a group.",
    icon: LuRadio,
    side: "left",
  },
  {
    big: "4",
    small: "sessions / month",
    detail: "Four sessions each month keep English active through a steady, manageable rhythm.",
    icon: LuCalendarDays,
    side: "left",
  },
];

const KIDS_RIGHT_CHIPS: ChipDef[] = [
  {
    big: "By age & level",
    small: "grouped",
    detail: "Children join a speaking group shaped around both their age and their current English level.",
    icon: LuLayers,
    side: "right",
  },
  {
    big: "790 MDL",
    small: "/ month",
    detail: "One clear monthly price for a focused speaking format with four live sessions.",
    icon: LuWallet,
    side: "right",
  },
];

function ChipRow({ big, small, detail, icon: Icon, side }: ChipDef) {
  const rowRef = useRef<HTMLDivElement>(null);
  const chipRef = useRef<HTMLSpanElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);
  const detailRef = useRef<HTMLParagraphElement>(null);
  const nodeRef = useRef<HTMLSpanElement>(null);
  const left = side === "left";

  useGSAP(
    () => {
      const chip = chipRef.current;
      const detailEl = detailRef.current;
      const icon = iconRef.current;
      const node = nodeRef.current;
      if (!chip || !detailEl) return;

      const chars = gsap.utils.toArray<HTMLElement>(detailEl.querySelectorAll(".ft-detail-char"));
      const drift = left ? -6 : 6;
      let hoverTl: gsap.core.Timeline | null = null;

      const resetDetail = () => {
        gsap.set(detailEl, { autoAlpha: 0, maxHeight: 0, marginTop: 0 });
        gsap.set(chars, { opacity: 0, filter: "blur(6px)", y: 6 });
      };
      resetDetail();

      const killHover = () => {
        hoverTl?.kill();
        hoverTl = null;
      };

      const enter = (instant = false) => {
        killHover();
        chip.style.zIndex = "20";
        const tl = gsap.timeline({ defaults: { ease: M.easeOut } });
        hoverTl = tl;

        tl.to(
          chip,
          {
            scale: 1.06,
            x: drift,
            boxShadow: "0 24px 56px -22px rgba(37,99,235,0.28)",
            borderColor: "rgba(37,99,235,0.42)",
            backgroundColor: "rgba(255,255,255,0.96)",
            duration: instant ? 0.01 : 0.48,
          },
          0,
        );
        if (icon) {
          tl.to(
            icon,
            { scale: 1.1, backgroundColor: "rgba(37,99,235,0.16)", duration: instant ? 0.01 : 0.42 },
            0,
          );
        }
        if (node) {
          tl.to(
            node,
            {
              scale: 1.25,
              boxShadow: "0 0 18px 4px rgba(125,143,214,0.85)",
              duration: instant ? 0.01 : 0.42,
            },
            0,
          );
        }
        tl.to(
          detailEl,
          { autoAlpha: 1, maxHeight: 140, marginTop: 10, duration: instant ? 0.01 : 0.38 },
          instant ? 0 : 0.06,
        );
        tl.to(
          chars,
          {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            duration: instant ? 0.01 : 0.022,
            stagger: instant ? 0 : { each: 0.011, from: "start" },
            ease: "power2.out",
          },
          instant ? 0 : 0.1,
        );
      };

      const leave = (instant = false) => {
        killHover();
        chip.style.zIndex = "1";
        const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } });
        hoverTl = tl;

        tl.to(
          chars,
          {
            opacity: 0,
            filter: "blur(5px)",
            y: -4,
            duration: instant ? 0.01 : 0.018,
            stagger: instant ? 0 : { each: 0.008, from: "end" },
          },
          0,
        );
        tl.to(
          detailEl,
          { autoAlpha: 0, maxHeight: 0, marginTop: 0, duration: instant ? 0.01 : 0.28 },
          instant ? 0 : 0.04,
        );
        tl.to(
          chip,
          {
            scale: 1,
            x: 0,
            boxShadow: "0 0 0 transparent",
            borderColor: "rgba(37,99,235,0.18)",
            backgroundColor: "rgba(255,255,255,0.78)",
            duration: instant ? 0.01 : 0.42,
          },
          0,
        );
        if (icon) {
          tl.to(
            icon,
            { scale: 1, backgroundColor: "rgba(37,99,235,0.09)", duration: instant ? 0.01 : 0.35 },
            0,
          );
        }
        if (node) {
          tl.to(
            node,
            { scale: 1, boxShadow: "0 0 12px 2px rgba(125,143,214,0.6)", duration: instant ? 0.01 : 0.35 },
            0,
          );
        }
      };

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const onEnter = () => enter(false);
        const onLeave = () => leave(false);

        chip.addEventListener("mouseenter", onEnter);
        chip.addEventListener("mouseleave", onLeave);
        chip.addEventListener("focus", onEnter);
        chip.addEventListener("blur", onLeave);

        return () => {
          chip.removeEventListener("mouseenter", onEnter);
          chip.removeEventListener("mouseleave", onLeave);
          chip.removeEventListener("focus", onEnter);
          chip.removeEventListener("blur", onLeave);
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        const onEnter = () => enter(true);
        const onLeave = () => {
          leave(true);
          resetDetail();
        };

        chip.addEventListener("mouseenter", onEnter);
        chip.addEventListener("mouseleave", onLeave);
        chip.addEventListener("focus", onEnter);
        chip.addEventListener("blur", onLeave);

        return () => {
          chip.removeEventListener("mouseenter", onEnter);
          chip.removeEventListener("mouseleave", onLeave);
          chip.removeEventListener("focus", onEnter);
          chip.removeEventListener("blur", onLeave);
        };
      });

      return () => {
        killHover();
        mm.revert();
      };
    },
    { scope: rowRef, dependencies: [detail, side] },
  );

  const connector = (
    <span className="ft-conn flex shrink-0 items-center max-[899px]:hidden" aria-hidden>
      {left ? (
        <>
          <span className="ft-line h-px w-[clamp(36px,7vw,96px)] border-t border-dashed border-[rgba(160,178,255,0.55)]" />
          <span
            ref={nodeRef}
            className="ft-node ml-2 block h-[9px] w-[9px] rounded-full bg-[#7d8fd6] shadow-[0_0_12px_2px_rgba(125,143,214,0.6)] will-change-transform"
          />
        </>
      ) : (
        <>
          <span
            ref={nodeRef}
            className="ft-node mr-2 block h-[9px] w-[9px] rounded-full bg-[#7d8fd6] shadow-[0_0_12px_2px_rgba(125,143,214,0.6)] will-change-transform"
          />
          <span className="ft-line h-px w-[clamp(36px,7vw,96px)] border-t border-dashed border-[rgba(160,178,255,0.55)]" />
        </>
      )}
    </span>
  );

  return (
    <div
      ref={rowRef}
      data-side={side}
      className={`ft-chip-row flex items-center overflow-visible max-[899px]:justify-center ${left ? "" : "flex-row-reverse"}`}
    >
      <span
        ref={chipRef}
        tabIndex={0}
        className={`ft-chip relative z-[1] inline-flex max-w-[220px] cursor-pointer items-start gap-3 rounded-xl border border-[rgba(37,99,235,0.18)] bg-[rgba(255,255,255,0.78)] px-[18px] py-2.5 shadow-[0_16px_45px_-30px_rgba(0,5,62,0.35)] backdrop-blur-[6px] will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(37,99,235,0.35)] ${left ? "" : "flex-row-reverse text-right"}`}
      >
        <span
          ref={iconRef}
          className="grid h-9 w-9 shrink-0 place-content-center rounded-lg border border-[rgba(37,99,235,0.16)] bg-[rgba(37,99,235,0.09)] text-[var(--color-primary)] will-change-transform"
        >
          <Icon size={18} />
        </span>
        <span className={`flex min-w-0 flex-col gap-0.5 ${left ? "" : "items-end"}`}>
          <span className="font-[var(--font-gotham),sans-serif] text-[15px] font-bold tracking-[-0.01em] text-[var(--color-navy)]">
            {big}
          </span>
          <span className="text-xs text-[#52628f]">{small}</span>
          <p
            ref={detailRef}
            className={`ft-chip-detail overflow-hidden text-[13px] leading-[1.58] text-[#445275] ${left ? "text-left" : "text-right"}`}
          >
            {detail.split("").map((char, i) => (
              <span key={i} className="ft-detail-char inline-block whitespace-pre">
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </p>
        </span>
      </span>
      {connector}
    </div>
  );
}

export function ScFeature({ audience = "adults" }: { audience?: "adults" | "kids" }) {
  const root = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const cardTrackRef = useRef<HTMLDivElement>(null);
  const cardViewportRef = useRef<HTMLDivElement>(null);
  const isKids = audience === "kids";
  const leftChips = isKids ? KIDS_LEFT_CHIPS : LEFT_CHIPS;
  const rightChips = isKids ? KIDS_RIGHT_CHIPS : RIGHT_CHIPS;

  // Five distinct queries live here (motion-only, mobile+motion,
  // desktop+reduce, mobile+reduce, plus the desktop+motion branch below),
  // more than useMotionMedia's two-branch {desktop, static} shape can hold
  // without either merging unrelated states or dropping the per-combo static
  // fallback — so this scaffold keeps a direct gsap.matchMedia. Only the
  // desktop+motion query (repeated 3x below) folds cleanly into `desktop`
  // and is broken out into its own useMotionMedia call underneath.
  useGSAP(
    () => {
      const scope = root.current!;
      const mm = gsap.matchMedia();

      // Cursor-following glow — same technique as HeroDark, but driven off the
      // section's local coords so the light reads as one continuous glow flowing
      // out of the hero and across this (now seamless) dark surface. Tracks the
      // pointer anywhere on the page so it stays in lockstep with the hero glow.
      const rect = scope.getBoundingClientRect();
      // Rest invisible (autoAlpha 0) and centered, so it never paints a static
      // lift at the section's top edge — that resting bloom was the visible seam.
      // It fades in only once the pointer actually moves, like the hero glow.
      gsap.set(glowRef.current, { x: rect.width / 2, y: rect.height * 0.32, autoAlpha: 0 });
      const xTo = gsap.quickTo(glowRef.current, "x", { duration: 0.7, ease: M.easeOut });
      const yTo = gsap.quickTo(glowRef.current, "y", { duration: 0.7, ease: M.easeOut });
      let shown = false;
      const onMove = (e: PointerEvent) => {
        const r = scope.getBoundingClientRect();
        xTo(e.clientX - r.left);
        yTo(e.clientY - r.top);
        if (!shown) {
          shown = true;
          gsap.to(glowRef.current, { autoAlpha: 1, duration: 0.8, ease: "power2.out" });
        }
      };
      window.addEventListener("pointermove", onMove);

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const reveal = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll("[data-reveal]"));
        gsap.from(reveal, {
          autoAlpha: 0,
          y: M.dist,
          duration: M.dur,
          stagger: M.stagger,
          ease: M.ease,
          scrollTrigger: { trigger: scope, start: "top 78%", once: true },
        });
      });

      // (desktop+motion pinned card/chip stage lives in the useMotionMedia
      // `desktop` branch below, merged with the idle-float and pointer-tilt
      // branches that used to repeat this exact query.)

      mm.add("(max-width: 899px) and (prefers-reduced-motion: no-preference)", () => {
        const cardViewport = cardViewportRef.current;
        const cardSpin = scope.querySelector<HTMLElement>(".ft-card-spin");
        const stageGlow = scope.querySelector<HTMLElement>(".ft-stage-glow");
        const mobileRows = gsap.utils.toArray<HTMLElement>(
          scope.querySelectorAll(".ft-mobile-chips .ft-chip-row"),
        );
        const mobileChips = mobileRows.map((r) => r.querySelector<HTMLElement>(".ft-chip"));

        if (cardSpin) {
          gsap.set(cardSpin, { autoAlpha: 0, scale: 0.92, rotation: -6, rotationX: 0, rotationY: 0 });
        }
        if (stageGlow) gsap.set(stageGlow, { autoAlpha: 0, scale: 0.85 });
        gsap.set(mobileChips.filter(Boolean), { autoAlpha: 0, y: 20 });

        if (!cardViewport) return;

        const mobileTl = gsap.timeline({
          scrollTrigger: { trigger: cardViewport, start: "top 75%", once: true },
          defaults: { ease: M.easeOut },
        });

        if (stageGlow) mobileTl.to(stageGlow, { autoAlpha: 1, scale: 1, duration: 0.9 }, 0);
        if (cardSpin) {
          mobileTl.to(cardSpin, { autoAlpha: 1, scale: 1, rotation: -6, duration: 0.85 }, 0.08);
        }
        mobileTl.to(
          mobileChips.filter(Boolean),
          { autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.55 },
          0.35,
        );
      });

      mm.add("(min-width: 900px) and (prefers-reduced-motion: reduce)", () => {
        const cardSpin = scope.querySelector<HTMLElement>(".ft-card-spin");
        const stageGlow = scope.querySelector<HTMLElement>(".ft-stage-glow");
        gsap.set(cardSpin, { autoAlpha: 1, scale: 1, rotation: -8, rotationX: 0, rotationY: 0 });
        gsap.set(stageGlow, { autoAlpha: 1, scale: 1 });
        scope.querySelectorAll(".ft-line").forEach((ln) => gsap.set(ln, { scaleX: 1 }));
        scope.querySelectorAll(".ft-node").forEach((n) => gsap.set(n, { scale: 1, autoAlpha: 1 }));
        scope.querySelectorAll(".ft-side .ft-chip").forEach((c) => gsap.set(c, { autoAlpha: 1, x: 0 }));
      });

      mm.add("(max-width: 899px) and (prefers-reduced-motion: reduce)", () => {
        gsap.set(scope.querySelector(".ft-card-spin"), {
          autoAlpha: 1,
          scale: 1,
          rotation: -6,
          rotationX: 0,
          rotationY: 0,
        });
        gsap.set(scope.querySelector(".ft-stage-glow"), { autoAlpha: 1, scale: 1 });
        gsap.set(scope.querySelectorAll(".ft-mobile-chips .ft-chip"), { autoAlpha: 1, y: 0 });
      });

      // (idle float + pointer tilt now live in the useMotionMedia `desktop`
      // branch below, merged with the main pinned card/chip stage.)

      return () => {
        window.removeEventListener("pointermove", onMove);
        mm.revert();
      };
    },
    { scope: root },
  );

  useMotionMedia(
    root,
    {
      desktop: () => {
        const scope = root.current;
        if (!scope) return;

        const cardTrack = cardTrackRef.current;
        const cardViewport = cardViewportRef.current;
        const cardSpin = scope.querySelector<HTMLElement>(".ft-card-spin");
        const stageGlow = scope.querySelector<HTMLElement>(".ft-stage-glow");
        const rows = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll(".ft-side .ft-chip-row"));
        const sides = rows.map((r) => (r.dataset.side === "right" ? "right" : "left"));
        const lines = rows.map((r) => r.querySelector<HTMLElement>(".ft-line"));
        const nodes = rows.map((r) => r.querySelector<HTMLElement>(".ft-node"));
        const chips = rows.map((r) => r.querySelector<HTMLElement>(".ft-chip"));

        if (cardSpin) {
          gsap.set(cardSpin, {
            autoAlpha: 0,
            scale: 0.86,
            rotation: -8,
            rotationX: 0,
            rotationY: 0,
            transformOrigin: "50% 50%",
          });
        }
        if (stageGlow) gsap.set(stageGlow, { autoAlpha: 0, scale: 0.7 });
        lines.forEach((ln) => ln && gsap.set(ln, { scaleX: 0 }));
        nodes.forEach((n) => n && gsap.set(n, { scale: 0, autoAlpha: 0 }));
        rows.forEach((_, i) => {
          const chip = chips[i];
          if (!chip) return;
          gsap.set(chip, { autoAlpha: 0, x: sides[i] === "right" ? 48 : -48 });
        });

        const cleanups: Array<() => void> = [];

        // Sticky card stage — card in, then chips one-by-one. The native sticky
        // track keeps the stage continuously visible and avoids pin-spacer
        // handoff jumps when earlier sections change height after hydration.
        if (cardTrack && cardViewport && rows.length) {
          const nodePulse: gsap.core.Tween[] = [];
          const startNodePulse = () => {
            if (nodePulse.length) return;
            nodes.forEach((n, i) => {
              if (!n) return;
              nodePulse.push(
                gsap.to(n, {
                  boxShadow: "0 0 18px 5px rgba(125,143,214,0.85)",
                  duration: 1.4,
                  repeat: -1,
                  yoyo: true,
                  ease: "sine.inOut",
                  delay: i * 0.25,
                }),
              );
            });
          };
          const stopNodePulse = () => {
            nodePulse.forEach((t) => t.kill());
            nodePulse.length = 0;
            nodes.forEach(
              (n) =>
                n &&
                gsap.set(n, {
                  boxShadow: "0 0 12px 2px rgba(125,143,214,0.6)",
                }),
            );
          };

          const CARD_IN = 0.12;
          const FRONT_HOLD = 0.1;
          const CARD_FLIP_START = CARD_IN + FRONT_HOLD;
          const CARD_FLIP = 0.2;
          const BACK_HOLD = 0.06;
          const CHIP_START = CARD_FLIP_START + CARD_FLIP + BACK_HOLD;
          const CHIP_END = 0.9;
          const CHIP_HOLD = 0.95;
          const chipStep = (CHIP_END - CHIP_START) / rows.length;

          const stageTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: cardTrack,
              start: "top top",
              end: "bottom bottom",
              scrub: M.scrub,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const p =
                  (self.animation as gsap.core.Timeline | undefined)?.progress() ?? self.progress;
                cardViewport.dataset.pinProgress = String(p);
                if (p >= CHIP_HOLD) startNodePulse();
                else stopNodePulse();
              },
            },
          });

          if (stageGlow) {
            stageTimeline.to(stageGlow, { autoAlpha: 1, scale: 1, ease: "none", duration: CARD_IN }, 0);
          }
          if (cardSpin) {
            stageTimeline.to(
              cardSpin,
              { autoAlpha: 1, scale: 1, rotation: -8, ease: "none", duration: CARD_IN },
              0.02,
            );
            stageTimeline.to(
              cardSpin,
              { rotationY: 180, ease: "none", duration: CARD_FLIP },
              CARD_FLIP_START,
            );
          }

          rows.forEach((_, i) => {
            const at = CHIP_START + i * chipStep;
            const d = chipStep;
            const side = sides[i];
            const line = lines[i];
            const node = nodes[i];
            const chip = chips[i];

            if (line) {
              stageTimeline.to(
                line,
                {
                  scaleX: 1,
                  transformOrigin: side === "right" ? "right center" : "left center",
                  ease: "none",
                  duration: d * 0.4,
                },
                at,
              );
            }
            if (node) {
              stageTimeline.to(
                node,
                { scale: 1, autoAlpha: 1, ease: "none", duration: d * 0.3 },
                at + d * 0.28,
              );
            }
            if (chip) {
              stageTimeline.to(
                chip,
                { autoAlpha: 1, x: 0, ease: "none", duration: d * 0.42 },
                at + d * 0.32,
              );
            }
          });

          cleanups.push(() => {
            stageTimeline.scrollTrigger?.kill();
            stageTimeline.kill();
          });

          if (stageGlow) {
            gsap.to(stageGlow, {
              scale: 1.14,
              autoAlpha: 0.62,
              duration: 4.2,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: 1.6,
            });
          }

          cleanups.push(() => stopNodePulse());
        }

        // Card idle float — starts after the entrance settles.
        if (cardSpin) {
          const float = gsap.to(cardSpin, {
            y: "+=14",
            duration: 3.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: 1.8,
          });
          cleanups.push(() => float.kill());
        }

        // Subtle 3D tilt on pointer — desktop card viewport only.
        if (cardSpin && cardViewport) {
          const rotXTo = gsap.quickTo(cardSpin, "rotationX", { duration: 0.65, ease: M.easeOut });
          const rotZTo = gsap.quickTo(cardSpin, "rotation", { duration: 0.65, ease: M.easeOut });

          const onCardMove = (e: PointerEvent) => {
            const p = parseFloat(cardViewport.dataset.pinProgress ?? "1");
            if (p < 0.5) return;
            const r = cardSpin.getBoundingClientRect();
            const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
            const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
            rotZTo(-8 + dx * 4);
            rotXTo(-dy * 10);
          };
          const onCardLeave = () => {
            rotXTo(0);
            rotZTo(-8);
          };

          cardViewport.addEventListener("pointermove", onCardMove);
          cardViewport.addEventListener("pointerleave", onCardLeave);
          cleanups.push(() => {
            cardViewport.removeEventListener("pointermove", onCardMove);
            cardViewport.removeEventListener("pointerleave", onCardLeave);
          });
        }

        return () => cleanups.forEach((fn) => fn());
      },
    },
    [],
  );

  return (
    <section
      ref={root}
      aria-label={isKids ? "Kids Speaking Club format" : "Adults Speaking Club format"}
      className={`relative overflow-visible rounded-[var(--radius-section)] pt-[clamp(32px,5vw,64px)] pb-[clamp(96px,12vh,160px)] text-[var(--color-navy)] ${
        isKids
          ? "bg-[#dce9ff] bg-[url('/kids-speaking-club/format-soft-blue-bg.png')] bg-cover bg-center"
          : "bg-[#f5f7ff]"
      }`}
    >
      {/* Soft blue wash keeps depth in the light treatment. */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 ${isKids ? "bg-white/5" : "[background:radial-gradient(70%_55%_at_55%_60%,rgba(37,99,235,0.11)_0%,transparent_68%)]"}`}
      />

      {/* cursor-following glow — continuous with the hero's (see useGSAP above) */}
      <div ref={glowRef} className="hero-glow" aria-hidden />

      {/* Native sticky runway keeps the animated stage continuously onscreen. */}
      <div ref={cardTrackRef} className="relative h-[calc(100svh+5400px)] max-[899px]:h-auto">
      <div
        ref={cardViewportRef}
        className="ft-card-viewport sticky top-0 flex min-h-[100svh] w-full items-center justify-center overflow-visible px-[clamp(20px,5vw,80px)] py-[clamp(32px,5vh,64px)] max-[899px]:relative max-[899px]:min-h-0 max-[899px]:overflow-hidden max-[899px]:py-12"
      >
        {/* central bloom behind the card */}
        <div
          aria-hidden
          className="ft-stage-glow pointer-events-none absolute left-1/2 top-1/2 h-[min(92vw,540px)] w-[min(92vw,540px)] -translate-x-1/2 -translate-y-1/2 [background:radial-gradient(closest-side,rgba(37,99,235,0.32)_0%,rgba(37,99,235,0.1)_42%,transparent_72%)]"
        />

        <div className="relative z-[1] mx-auto w-full max-w-[1180px]">
          {/* Stage: 3-column grid — left chips | centered card | right chips */}
          <div className="ft-stage grid grid-cols-[1fr_auto_1fr] items-center gap-[clamp(16px,3vw,48px)] overflow-visible max-[899px]:grid-cols-1 max-[899px]:gap-8">
            {/* LEFT column: two chips, pushed to top & bottom of the card */}
            <div className="ft-side flex flex-col justify-between gap-[clamp(80px,18vh,200px)] overflow-visible py-[clamp(20px,5vh,60px)] max-[899px]:hidden">
              {leftChips.map((c) => (
                <div key={c.big} className="flex justify-end">
                  <ChipRow {...c} />
                </div>
              ))}
            </div>

            {/* 3D card — perspective wrapper + spin layer + front/back faces */}
            <div className={`ft-card-3d mx-auto [perspective:1400px] [transform-style:preserve-3d] max-[899px]:[perspective:1000px] ${isKids ? "w-[min(76vw,380px)]" : "w-[min(70vw,300px)]"}`}>
              <div className={`ft-card-spin relative w-full [transform-style:preserve-3d] will-change-transform ${isKids ? "aspect-[0.75]" : "aspect-[0.66]"}`}>
                <div
                  className={`ft-card absolute inset-0 overflow-hidden rounded-3xl border shadow-[0_40px_90px_-40px_rgba(37,99,235,0.7)] [backface-visibility:hidden] backdrop-blur-[10px] ${
                    isKids
                      ? "border-[4px] border-white/95 bg-[#dce9ff] bg-[url('/kids-speaking-club/communication-card-bg.png')] bg-cover bg-center [transform:rotateY(180deg)_translateZ(2px)]"
                      : "border-[rgba(160,178,255,0.4)] [background:linear-gradient(150deg,rgba(120,140,255,0.22)_0%,rgba(37,99,235,0.32)_55%,rgba(10,15,76,0.5)_100%)] [transform:translateZ(2px)]"
                  }`}
                >
                  {isKids ? (
                    <>
                      <div className="absolute left-[10%] top-[11%] z-[3] w-[49%]">
                        <h3 className="m-0 font-[var(--font-gotham),sans-serif] text-[clamp(27px,3.15vw,40px)] font-bold leading-[0.95] tracking-[-0.055em] text-[#08266e]">
                          <span className="block">Kids</span>
                          <span className="block">Speaking</span>
                          <span className="block">Club</span>
                        </h3>
                      </div>

                      <div className="absolute bottom-[1%] -right-[8%] z-[2] h-[80%] w-[82%]">
                        <Image
                          src={kidAstronaut}
                          alt="A child dressed as an astronaut"
                          className="h-full w-full object-contain object-bottom drop-shadow-[0_22px_28px_rgba(30,64,175,0.24)]"
                          sizes="(min-width: 900px) 300px, 60vw"
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div aria-hidden className="absolute inset-0 [background:radial-gradient(120%_80%_at_30%_0%,rgba(255,255,255,0.18)_0%,transparent_50%)]" />
                      <div className="absolute left-[22px] top-5 font-[var(--font-gotham),sans-serif] text-[13px] font-bold tracking-[0.04em] text-[rgba(255,255,255,0.9)]">Speaking Club</div>
                      <div className="absolute bottom-[22px] left-[22px] font-[var(--font-inter),sans-serif] text-[13px] tracking-[0.18em] text-[rgba(217,228,252,0.85)]">•••• &nbsp;ADULTS</div>
                    </>
                  )}
                </div>
                <div
                  aria-hidden
                  className={`ft-card-back absolute inset-0 overflow-hidden rounded-3xl border shadow-[0_40px_90px_-40px_rgba(37,99,235,0.5)] [backface-visibility:hidden] ${
                    isKids
                      ? "border-[4px] border-white/95 bg-[#dce9ff] bg-[url('/kids-speaking-club/communication-card-bg.png')] bg-cover bg-center [transform:translateZ(2px)]"
                      : "border-[rgba(37,99,235,0.45)] bg-[var(--color-navy-deep)] [transform:rotateY(180deg)_translateZ(2px)]"
                  }`}
                >
                  <div aria-hidden className={`absolute inset-0 ${isKids ? "[background:radial-gradient(120%_90%_at_70%_20%,rgba(255,255,255,0.95)_0%,transparent_60%)]" : "[background:radial-gradient(120%_90%_at_70%_20%,rgba(37,99,235,0.35)_0%,transparent_55%)]"}`} />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                    <span className={`font-[var(--font-gotham),sans-serif] text-[11px] font-bold uppercase tracking-[0.22em] ${isKids ? "text-[#2563eb]/65" : "text-[rgba(160,178,255,0.55)]"}`}>
                      Bridgeway
                    </span>
                    <span className={`font-[var(--font-gotham),sans-serif] text-[clamp(18px,2.2vw,22px)] font-bold tracking-[-0.02em] ${isKids ? "text-[#1e3a8a]" : "text-[rgba(217,228,252,0.92)]"}`}>
                      {isKids ? "Kids Speaking Club" : "Speaking Club"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT column: two chips, pushed to top & bottom of the card */}
            <div className="ft-side flex flex-col justify-between gap-[clamp(80px,18vh,200px)] overflow-visible py-[clamp(20px,5vh,60px)] max-[899px]:hidden">
              {rightChips.map((c) => (
                <div key={c.big} className="flex justify-start">
                  <ChipRow {...c} />
                </div>
              ))}
            </div>

            {/* MOBILE-only: all four chips as a simple 2-col grid under the card */}
            <div className="ft-mobile-chips hidden max-[899px]:grid max-[899px]:grid-cols-2 max-[899px]:gap-3">
              {[...leftChips, ...rightChips].map((c) => (
                <div key={c.big} className="flex justify-center">
                  <ChipRow {...c} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      </div>

      <div className="h-[clamp(64px,10vh,96px)] max-[899px]:hidden" aria-hidden />
    </section>
  );
}
