"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  LuArrowRight,
  LuCircleCheck,
  LuTriangleAlert,
} from "react-icons/lu";
import { PageRail } from "@/components/core/page-rail";
import { MissionBadge } from "@/components/features/kids-shared/kids-space-decor";
import { registerGsap, gsap, useGSAP, M, MQ } from "@/lib/motion";

/* Motion note: all three matchMedia scaffolds in this file are
   width-independent (motion-only work plus a reduce restore, at any width),
   so none fit useMotionMedia's width-gated {desktop, static} pair — they
   stay raw with MQ.motionOk for the exact-match query. The card hovers are
   boxShadow/borderColor lifts, not a hoverTilt shape. */

registerGsap();

const SUB =
  "Best for children who already have some base and need more time using English out loud.";

function ScrollSplitWords({ text }: { text: string }) {
  const words = text.split(" ");

  return (
    <span aria-hidden="true">
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom">
          <span data-who-word className="inline-block will-change-transform">
            {word}
          </span>
          {index < words.length - 1 ? "\u00a0" : null}
        </span>
      ))}
    </span>
  );
}

function BestFitCard() {
  const cardRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const card = cardRef.current;
      if (!card) return;

      const mm = gsap.matchMedia();

      mm.add(MQ.motionOk, () => {
        let hoverTl: gsap.core.Timeline | null = null;
        const killHover = () => {
          hoverTl?.kill();
          hoverTl = null;
        };

        const enter = () => {
          killHover();
          hoverTl = gsap.timeline({ defaults: { ease: M.easeOut, duration: 0.42 } });
          hoverTl.to(card, {
            y: -4,
            boxShadow: "0 30px 64px -30px rgba(15,75,210,0.52)",
          });
        };

        const leave = () => {
          killHover();
          hoverTl = gsap.timeline({ defaults: { ease: M.easeInOut, duration: 0.38 } });
          hoverTl.to(card, {
            y: 0,
            boxShadow: "0 24px 52px -32px rgba(15,75,210,0.42)",
          });
        };

        card.addEventListener("mouseenter", enter);
        card.addEventListener("mouseleave", leave);
        card.addEventListener("focusin", enter);
        card.addEventListener("focusout", leave);

        return () => {
          killHover();
          card.removeEventListener("mouseenter", enter);
          card.removeEventListener("mouseleave", leave);
          card.removeEventListener("focusin", enter);
          card.removeEventListener("focusout", leave);
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(card, { autoAlpha: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" });
      });

      return () => mm.revert();
    },
    { scope: cardRef },
  );

  return (
    <article
      ref={cardRef}
      tabIndex={0}
      className="ksc-who-card ksc-who-card--fit relative h-full min-h-[clamp(280px,22vw,340px)] overflow-hidden rounded-[clamp(22px,2.2vw,30px)] border border-[#62a0ff]/55 bg-[linear-gradient(145deg,#1672ff_0%,#0758e8_55%,#0648c8_100%)] p-[clamp(26px,3vw,40px)] text-white shadow-[0_24px_52px_-32px_rgba(15,75,210,0.42)] outline-none will-change-transform focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#eaf2ff]"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 [background:radial-gradient(100%_90%_at_0%_0%,rgba(89,169,255,0.5)_0%,transparent_58%)]" />
      <span aria-hidden className="pointer-events-none absolute right-7 top-5 h-24 w-36 opacity-25 [background-image:radial-gradient(circle,#fff_2px,transparent_2.5px)] [background-size:15px_15px] [mask-image:linear-gradient(135deg,#000,transparent_90%)]" />

      <div className="relative flex h-full flex-col justify-center">
          <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-white text-[#1264eb] shadow-[0_8px_20px_-10px_rgba(0,30,100,0.5)]">
            <LuCircleCheck className="size-5" strokeWidth={2.5} aria-hidden />
          </span>
          <span className="font-[family-name:var(--font-inter)] text-[clamp(13px,1.3vw,18px)] font-extrabold uppercase tracking-[0.06em] text-white">
            Best fit
          </span>
        </div>
          <span aria-hidden className="my-5 block h-px w-full max-w-[260px] bg-white/55" />
          <p className="m-0 max-w-[36ch] font-[family-name:var(--font-inter)] text-[clamp(15px,1.4vw,18px)] leading-[1.65] text-white/95">
            Your child has some base and would gain from more speaking confidence; you want more speaking exposure without committing to another full course.
          </p>
      </div>
    </article>
  );
}

function LessIdealCard() {
  const cardRef = useRef<HTMLElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);

  useGSAP(
    () => {
      const card = cardRef.current;
      if (!card) return;

      const mm = gsap.matchMedia();

      mm.add(MQ.motionOk, () => {
        let hoverTl: gsap.core.Timeline | null = null;
        const killHover = () => {
          hoverTl?.kill();
          hoverTl = null;
        };

        const enter = () => {
          killHover();
          hoverTl = gsap.timeline({ defaults: { ease: M.easeOut, duration: 0.42 } });
          hoverTl.to(card, {
            y: -3,
            borderColor: "rgba(37,99,235,0.26)",
            boxShadow: "0 20px 44px -34px rgba(30,64,175,0.24)",
          });
        };

        const leave = () => {
          killHover();
          hoverTl = gsap.timeline({ defaults: { ease: M.easeInOut, duration: 0.38 } });
          hoverTl.to(card, {
            y: 0,
            borderColor: "rgba(37,99,235,0.14)",
            boxShadow: "0 14px 34px -30px rgba(30,64,175,0.18)",
          });
        };

        card.addEventListener("mouseenter", enter);
        card.addEventListener("mouseleave", leave);

        const link = linkRef.current;
        const onLinkEnter = () => {
          gsap.to(link, { x: 3, duration: 0.28, ease: M.easeOut });
        };
        const onLinkLeave = () => {
          gsap.to(link, { x: 0, duration: 0.28, ease: M.easeOut });
        };
        link?.addEventListener("mouseenter", onLinkEnter);
        link?.addEventListener("mouseleave", onLinkLeave);

        return () => {
          killHover();
          card.removeEventListener("mouseenter", enter);
          card.removeEventListener("mouseleave", leave);
          link?.removeEventListener("mouseenter", onLinkEnter);
          link?.removeEventListener("mouseleave", onLinkLeave);
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(card, { autoAlpha: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" });
      });

      return () => mm.revert();
    },
    { scope: cardRef },
  );

  return (
    <article
      ref={cardRef}
      className="ksc-who-card ksc-who-card--alt relative h-full min-h-[clamp(280px,22vw,340px)] overflow-hidden rounded-[clamp(22px,2.2vw,30px)] border border-white/90 bg-white/95 p-[clamp(26px,3vw,40px)] shadow-[0_24px_52px_-34px_rgba(30,64,175,0.3)] will-change-transform"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 [background:radial-gradient(65%_75%_at_100%_100%,rgba(154,198,255,0.32)_0%,transparent_72%)]" />
      <div className="relative flex h-full flex-col justify-center">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-[#edf4ff] text-[#1264eb] ring-1 ring-[#cfe0ff]">
              <LuTriangleAlert className="size-5" strokeWidth={2.3} aria-hidden />
            </span>
            <span className="font-[family-name:var(--font-inter)] text-[clamp(13px,1.3vw,18px)] font-extrabold uppercase tracking-[0.06em] text-[#0a0f4c]">
              Less ideal
            </span>
          </div>
          <span aria-hidden className="my-5 block h-px w-full max-w-[220px] bg-[#83adf8]" />
          <p className="m-0 max-w-[34ch] font-[family-name:var(--font-inter)] text-[clamp(15px,1.4vw,18px)] leading-[1.65] text-[#24345f]">
            Your child needs a full structured route from the start.
          </p>
          <Link
            ref={linkRef}
            href="/groupe_kids"
            className="mt-4 inline-flex items-start gap-2 font-[family-name:var(--font-inter)] text-[clamp(15px,1.35vw,17px)] font-bold leading-[1.45] text-[#0758e8] transition-colors hover:text-[#0a0f4c] will-change-transform"
          >
            <LuArrowRight className="mt-1 size-4 shrink-0" strokeWidth={2.4} aria-hidden />
            <span>The Kids English Course is the better first step.</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export function KidsSpeakingClubWho() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const items = gsap.utils.toArray<HTMLElement>("[data-who-reveal]", section);
      const words = gsap.utils.toArray<HTMLElement>("[data-who-word]", section);
      const mm = gsap.matchMedia();

      mm.add(MQ.motionOk, () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 86%",
            end: "top 44%",
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });

        timeline.fromTo(
          items,
          { autoAlpha: 0, y: 48, scale: 0.97, filter: "blur(8px)" },
          { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", ease: "none", duration: 1 },
          0,
        );
        timeline.fromTo(
          words,
          { autoAlpha: 0, yPercent: 110, filter: "blur(7px)" },
          {
            autoAlpha: 1,
            yPercent: 0,
            filter: "blur(0px)",
            ease: "none",
            duration: 0.7,
            stagger: 0.012,
          },
          0,
        );

        return () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(items, { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)" });
        gsap.set(words, { autoAlpha: 1, yPercent: 0, filter: "blur(0px)" });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="speaking-fit"
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[#eaf2ff] bg-[url('/kids-speaking-club/who-classroom-bg.png')] bg-[length:100%_auto] bg-top bg-no-repeat py-[clamp(72px,8vw,108px)] text-navy max-[700px]:bg-[length:auto_420px] max-[700px]:bg-[position:62%_0]"
    >
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] bg-[linear-gradient(180deg,transparent_0%,rgba(234,242,255,0.82)_32%,#eaf2ff_100%)]" />
      <PageRail className="relative z-[1] max-w-[1500px]">
        <div className="max-w-[720px] max-[700px]:rounded-[28px] max-[700px]:bg-white/78 max-[700px]:p-5 max-[700px]:backdrop-blur-sm">
          <div data-who-reveal className="mb-4">
            <MissionBadge className="!border-[#2563eb]/30 !bg-white/80 !text-[#1e3a8a] [&_.size-2]:!bg-[#2563eb]">
              Who it&apos;s for
            </MissionBadge>
          </div>

          <h2 aria-label="The speaking layer, not the foundation course" className="m-0 font-[family-name:var(--font-gotham)] text-[clamp(28px,4vw,46px)] font-bold leading-[1.08] tracking-[-0.02em] text-[#0a0f4c]">
            <span className="block"><ScrollSplitWords text="The speaking layer," /></span>
            <span className="mt-[0.06em] block text-[#2563eb]"><ScrollSplitWords text="not the foundation course" /></span>
          </h2>

          <p aria-label={SUB} className="mt-5 max-w-[52ch] font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,19px)] font-normal leading-[1.62] text-[var(--color-text-muted)]">
            <ScrollSplitWords text={SUB} />
          </p>
        </div>

        <div className="relative mt-[clamp(100px,10vw,160px)] grid grid-cols-1 items-stretch gap-[clamp(18px,2vw,26px)] min-[900px]:grid-cols-2 max-[700px]:mt-[130px]">
          <div data-who-reveal className="h-full"><BestFitCard /></div>
          <div data-who-reveal className="h-full"><LessIdealCard /></div>
        </div>
      </PageRail>
    </section>
  );
}
