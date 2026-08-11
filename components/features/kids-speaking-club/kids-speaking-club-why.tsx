"use client";

import { useEffect, useRef, useState } from "react";
import { PageRail } from "@/components/core/page-rail";
import { Button } from "@/components/core/button";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import {
  KidsSpeakingClubSplitHeading,
  KidsSpeakingClubSplitText,
} from "@/components/features/kids-speaking-club/kids-speaking-club-split-text";
import {
  MissionBadge,
  SpaceStarfield,
  SparkleDoodle,
} from "@/components/features/kids-shared/kids-space-decor";
import { KSC_BUILDS } from "@/components/features/kids-speaking-club/_kids-speaking-club-data";
import {
  registerGsap,
  gsap,
  useGSAP,
  useScrollReveal,
  pinnedHorizontalCarousel,
  MQ,
} from "@/lib/motion";

registerGsap();

function KidsBuildMotionStyles() {
  return (
    <style>{`
      @keyframes kscGraphicFloat { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-10px) } }
      @keyframes kscGraphicPulse { 0%,100% { opacity:.42; transform: scale(.88) } 50% { opacity:1; transform: scale(1.08) } }
      @keyframes kscGraphicWave { 0%,100% { transform: scaleY(.45) } 50% { transform: scaleY(1) } }
      @keyframes kscGraphicOrbit { to { transform: rotate(360deg) } }
      @keyframes kscGraphicPop { 0%,20%,100% { opacity:.25; transform: translateY(5px) scale(.84) } 45%,80% { opacity:1; transform: translateY(0) scale(1) } }
      .ksc-graphic-float { animation: kscGraphicFloat 3.2s ease-in-out infinite; transform-origin:center }
      .ksc-graphic-pulse { animation: kscGraphicPulse 2.2s ease-in-out infinite; transform-origin:center }
      .ksc-graphic-wave { animation: kscGraphicWave 1.15s ease-in-out infinite; transform-box:fill-box; transform-origin:center }
      .ksc-graphic-orbit { animation: kscGraphicOrbit 9s linear infinite; transform-origin:210px 150px }
      .ksc-graphic-pop { animation: kscGraphicPop 2.8s ease-in-out infinite; transform-origin:center }
      .ksc-graphic-delay-1 { animation-delay:.18s }
      .ksc-graphic-delay-2 { animation-delay:.36s }
      .ksc-graphic-delay-3 { animation-delay:.54s }
      @media (prefers-reduced-motion: reduce) {
        .ksc-graphic-float,.ksc-graphic-pulse,.ksc-graphic-wave,.ksc-graphic-orbit,.ksc-graphic-pop { animation:none !important }
      }
    `}</style>
  );
}

function BuildMotionGraphic({ index }: { index: number }) {
  const common = "h-full w-full overflow-visible drop-shadow-[0_24px_36px_rgba(15,23,42,0.22)]";

  if (index === 0) {
    return (
      <svg viewBox="0 0 420 300" className={common} aria-hidden>
        <circle cx="210" cy="150" r="112" fill="rgba(255,255,255,.16)" stroke="rgba(255,255,255,.5)" strokeWidth="3" />
        <g className="ksc-graphic-float">
          <rect x="171" y="67" width="78" height="122" rx="39" fill="#fff" />
          <rect x="186" y="82" width="48" height="88" rx="24" fill="#2563eb" />
          <path d="M149 146c0 38 25 64 61 64s61-26 61-64M210 210v34M177 244h66" fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" />
        </g>
        {[0,1,2,3,4,5,6].map((bar) => <rect key={`l${bar}`} x={75 + bar * 18} y="135" width="8" height={22 + (bar % 3) * 16} rx="4" fill="#fde047" className={`ksc-graphic-wave ksc-graphic-delay-${bar % 3 + 1}`} />)}
        {[0,1,2,3,4,5,6].map((bar) => <rect key={`r${bar}`} x={329 - bar * 18} y="135" width="8" height={22 + ((bar + 1) % 3) * 16} rx="4" fill="#bfdbfe" className={`ksc-graphic-wave ksc-graphic-delay-${bar % 3 + 1}`} />)}
      </svg>
    );
  }

  if (index === 1) {
    return (
      <svg viewBox="0 0 420 300" className={common} aria-hidden>
        <circle cx="210" cy="150" r="112" fill="rgba(255,255,255,.18)" stroke="rgba(255,255,255,.5)" strokeWidth="3" />
        <g className="ksc-graphic-float">
          <circle cx="165" cy="139" r="42" fill="#fff" />
          <path d="M103 244c7-50 29-76 62-76s55 26 62 76" fill="#2563eb" stroke="#fff" strokeWidth="6" />
          <path d="M148 142c9 8 25 8 34 0" fill="none" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" />
          <circle cx="150" cy="126" r="4" fill="#1e3a8a" /><circle cx="180" cy="126" r="4" fill="#1e3a8a" />
        </g>
        <g className="ksc-graphic-pop">
          <path d="M220 67h111a24 24 0 0 1 24 24v51a24 24 0 0 1-24 24h-51l-31 27 7-27h-36a24 24 0 0 1-24-24V91a24 24 0 0 1 24-24Z" fill="#fff" />
          <text x="275" y="128" textAnchor="middle" fill="#f97316" fontSize="44" fontWeight="800">Hi!</text>
        </g>
        <path d="m318 42 6 14 14 6-14 6-6 14-6-14-14-6 14-6 6-14Z" fill="#fde047" className="ksc-graphic-pulse" />
      </svg>
    );
  }

  if (index === 2) {
    return (
      <svg viewBox="0 0 420 300" className={common} aria-hidden>
        <circle cx="210" cy="150" r="112" fill="rgba(255,255,255,.16)" stroke="rgba(255,255,255,.48)" strokeWidth="3" />
        <path d="M75 214C132 214 136 93 210 93s80 121 136 121" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="8" strokeLinecap="round" strokeDasharray="3 18" />
        {[0,1,2].map((dot) => <circle key={dot} cx={137 + dot * 23} cy="151" r="8" fill="#fff" className={`ksc-graphic-pop ksc-graphic-delay-${dot + 1}`} />)}
        <g className="ksc-graphic-pop ksc-graphic-delay-3">
          <path d="M203 92h115a28 28 0 0 1 28 28v57a28 28 0 0 1-28 28h-48l-34 29 8-29h-41a28 28 0 0 1-28-28v-57a28 28 0 0 1 28-28Z" fill="#fff" />
          <path d="M214 148l23 22 48-51" fill="none" stroke="#a21caf" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <circle cx="93" cy="214" r="25" fill="#fde047" className="ksc-graphic-pulse" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 300" className={common} aria-hidden>
      <circle cx="210" cy="150" r="112" fill="rgba(255,255,255,.16)" stroke="rgba(255,255,255,.5)" strokeWidth="3" />
      <circle cx="210" cy="150" r="78" fill="none" stroke="#fff" strokeWidth="7" strokeDasharray="12 12" />
      <g className="ksc-graphic-orbit">
        <circle cx="210" cy="72" r="18" fill="#fde047" /><path d="M202 71h16M210 63v16" stroke="#1e3a8a" strokeWidth="4" strokeLinecap="round" />
        <circle cx="210" cy="228" r="18" fill="#fff" /><path d="M201 228h18" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />
      </g>
      <g className="ksc-graphic-float">
        <rect x="145" y="101" width="130" height="98" rx="18" fill="#fff" />
        <path d="M210 115v70M158 122c20-8 37-5 52 7 15-12 32-15 52-7v63c-20-8-37-5-52 7-15-12-32-15-52-7v-63Z" fill="#60a5fa" stroke="#1e3a8a" strokeWidth="5" strokeLinejoin="round" />
        <path d="M175 143h22M175 159h18M223 143h22M223 159h18" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function BuildShowcaseCard({
  item,
  index,
  total,
}: {
  item: (typeof KSC_BUILDS)[number];
  index: number;
  total: number;
}) {
  const num = String(index + 1).padStart(2, "0");
  const tot = String(total).padStart(2, "0");

  return (
    <article
      className={`ksc-build-card relative h-full w-[min(84vw,620px)] shrink-0 overflow-hidden rounded-[clamp(28px,3.5vw,40px)] border-[3px] shadow-[0_32px_80px_-28px_rgba(15,23,42,0.55)] will-change-transform [transform-style:preserve-3d] ${index === 0 ? "border-white/90 bg-[#eef4ff]" : index === 1 ? "border-[#fff4db] bg-[#ffb23f]" : index === 2 ? "border-[#eadcff] bg-[#b46bea]" : "border-[#b7dfbd] bg-[#58bd68]"}`}
    >
      {index <= 3 ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={index === 0 ? "/kids-speaking-club/speaking-time-card-bg.png" : index === 1 ? "/kids-speaking-club/comfort-aloud-card-bg.png" : index === 2 ? "/kids-speaking-club/less-hesitation-card-bg.png" : "/kids-speaking-club/continuity-card-bg.png"}
            alt=""
            className="absolute inset-0 size-full object-cover object-center"
          />
          <div className={`absolute inset-0 bg-gradient-to-b from-white/5 via-transparent ${index === 0 ? "to-[#dbeafe]/65" : index === 1 ? "to-[#fb923c]/45" : index === 2 ? "to-[#6d28d9]/45" : "to-[#15803d]/45"}`} aria-hidden />
        </>
      ) : (
        <>
          <div className={`absolute inset-0 bg-gradient-to-br ${item.accent}`} aria-hidden />
          <div className="absolute inset-0 [background:radial-gradient(95%_75%_at_50%_8%,rgba(255,255,255,0.38)_0%,transparent_55%)]" aria-hidden />
          <div className="absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-[#020617]/68 via-[#0f172a]/22 to-transparent" aria-hidden />
        </>
      )}

      <div className="relative flex h-full min-h-[min(70vh,640px)] flex-col p-[clamp(28px,3.5vw,40px)]">
        <div className="flex items-start justify-between gap-3">
          <span className={`rounded-full border border-white/25 px-4 py-1.5 font-[family-name:var(--font-inter)] text-[12px] font-bold uppercase tracking-[0.16em] text-white shadow-[0_4px_16px_-4px_rgba(0,0,0,0.35)] backdrop-blur-md ${index === 1 ? "bg-[#f97316]/95" : index === 2 ? "bg-[#4c1d95]/90" : index === 3 ? "bg-[#174d3b]/92" : "bg-[#0f172a]/75"}`}>
            {num} / {tot}
          </span>
          <span className={`grid size-9 shrink-0 place-items-center rounded-full border border-white/20 shadow-[0_4px_16px_-4px_rgba(0,0,0,0.35)] backdrop-blur-md ${index === 1 ? "bg-[#f97316]/95 text-white" : index === 2 ? "bg-[#5b21b6]/90 text-[#fde047]" : index === 3 ? "bg-[#073763]/95 text-[#fde047]" : "bg-[#0f172a]/65 text-[#fde047]"}`}>
            <SparkleDoodle className="size-4" />
          </span>
        </div>

        <div className="relative mx-auto mt-6 flex flex-1 w-full max-w-[min(88%,480px)] items-center justify-center">
          {index <= 3 ? null : <BuildMotionGraphic index={index} />}
        </div>

        <div className={`relative z-[1] mt-auto rounded-[24px] border p-[clamp(22px,3vw,32px)] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.4)] backdrop-blur-md ring-1 ${index === 1 ? "border-white/80 bg-white/92 ring-white/30" : index === 2 ? "border-[#c4b5fd]/55 bg-[#3b1f83]/94 ring-white/10" : "border-white/25 bg-[#071f5c]/94 ring-white/10"}`}>
          <div>
            <h3 className={`m-0 font-[family-name:var(--font-gotham)] text-[clamp(26px,3vw,38px)] font-bold leading-[1.06] tracking-[-0.03em] ${index === 1 ? "text-[#243247]" : "text-white"}`}>
              {item.label}
            </h3>
            <p className={`mt-3 m-0 font-[family-name:var(--font-inter)] text-[clamp(16px,1.6vw,19px)] leading-[1.58] ${index === 1 ? "text-[#64748b]" : "text-[#e2e8f0]"}`}>
              {item.detail}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

function BuildFallbackCard({ item, index }: { item: (typeof KSC_BUILDS)[number]; index: number }) {
  return (
    <article
      data-reveal
      className={`overflow-hidden rounded-[20px] border shadow-[0_16px_40px_-16px_rgba(0,0,0,0.4)] backdrop-blur-sm ${index === 1 ? "border-[#fff4db] bg-white" : index === 2 ? "border-[#eadcff] bg-[#3b1f83]" : index === 3 ? "border-[#b7dfbd] bg-[#073763]" : "border-white/20 bg-[#0a1628]/90"}`}
    >
      <div className={`relative px-6 pt-6 pb-4 ${index <= 3 ? `min-h-[220px] ${index === 0 ? "bg-[#eef4ff]" : index === 1 ? "bg-[#ffb23f]" : index === 2 ? "bg-[#b46bea]" : "bg-[#58bd68]"}` : `bg-gradient-to-br ${item.accent}`}`}>
        {index <= 3 ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={index === 0 ? "/kids-speaking-club/speaking-time-card-bg.png" : index === 1 ? "/kids-speaking-club/comfort-aloud-card-bg.png" : index === 2 ? "/kids-speaking-club/less-hesitation-card-bg.png" : "/kids-speaking-club/continuity-card-bg.png"}
              alt=""
              className="absolute inset-0 size-full object-cover object-center"
            />
            <div className={`absolute inset-0 bg-gradient-to-t ${index === 0 ? "from-[#071f5c]/35" : index === 1 ? "from-[#f97316]/30" : index === 2 ? "from-[#5b21b6]/35" : "from-[#15803d]/35"} to-transparent`} aria-hidden />
          </>
        ) : <div className="absolute inset-0 bg-gradient-to-t from-[#020617]/75 to-transparent" aria-hidden />}
        <div className="relative z-[1] mx-auto h-[140px] w-full max-w-[220px]">
          {index <= 3 ? null : <BuildMotionGraphic index={index} />}
        </div>
        <span className="absolute right-4 top-4 z-[2] rounded-full border border-white/20 bg-[#0f172a]/80 px-2.5 py-1 font-[family-name:var(--font-inter)] text-[10px] font-bold uppercase tracking-[0.14em] text-white">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="p-5">
        <h3 className={`m-0 font-[family-name:var(--font-gotham)] text-[17px] font-bold ${index === 1 ? "text-[#243247]" : "text-white"}`}>
          {item.label}
        </h3>
        <p className={`mt-2 m-0 font-[family-name:var(--font-inter)] text-[14px] leading-[1.58] ${index === 1 ? "text-[#64748b]" : "text-[#e2e8f0]"}`}>
          {item.detail}
        </p>
      </div>
    </article>
  );
}

export function KidsSpeakingClubWhy() {
  const ref = useScrollReveal<HTMLElement>();
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [subPlay, setSubPlay] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useGSAP(
    () => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;

      // Raw matchMedia kept: the second branch is desktop+reduce (clearing
      // any leftover transform), not useMotionMedia's staticFallback (which
      // also fires on mobile+motion) — so the pair doesn't fit its
      // {desktop, static} shape.
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        const cards = gsap.utils.toArray<HTMLElement>(".ksc-build-card", track);
        return pinnedHorizontalCarousel({
          viewport,
          track,
          cards,
          presetRestState: true,
        });
      });

      mm.add(MQ.desktopReduced, () => {
        gsap.utils.toArray<HTMLElement>(".ksc-build-card", track).forEach((card) => {
          gsap.set(card, { clearProps: "transform" });
        });
      });
      return () => mm.revert();
    },
    { scope: viewportRef, dependencies: [mounted] },
  );

  return (
    <section
      ref={ref}
      className="relative overflow-x-clip rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#1d4ed8_0%,#2563eb_38%,#3b82f6_62%,#60a5fa_100%)] pb-[clamp(28px,4vw,40px)] text-white"
    >
      <KidsBuildMotionStyles />
      <div
        className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(circle_at_18%_28%,rgba(253,224,71,0.28)_0%,transparent_42%),radial-gradient(circle_at_82%_68%,rgba(192,132,252,0.22)_0%,transparent_48%)]"
        aria-hidden
      />

      <PageRail className="relative z-[1] pt-[clamp(80px,10vw,120px)] pb-[clamp(28px,4vw,40px)]">
        <div data-reveal className="max-w-[680px]">
          <div className="mb-4">
            <MissionBadge>Why it works</MissionBadge>
          </div>
          <KidsSpeakingClubSplitHeading
            tone="dark"
            lead="Children often understand more"
            accent="than they're ready to say"
            size="clamp(28px, 4vw, 46px)"
            onComplete={() => setSubPlay(true)}
          />
          <KidsSpeakingClubSplitText
            as="p"
            split="words"
            play={subPlay}
            className="mt-5 max-w-[52ch] font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,19px)] font-normal leading-[1.62] text-[#dbeafe]"
          >
            Speaking Club closes that gap. Confidence grows through use, not only study.
          </KidsSpeakingClubSplitText>
        </div>

        <p
          data-reveal
          className="mt-[clamp(36px,4vw,48px)] font-[family-name:var(--font-inter)] text-[12px] font-bold uppercase tracking-[0.14em] text-[#fde047]"
        >
          What it builds
        </p>
      </PageRail>

      {mounted && (
        <div
          ref={viewportRef}
          className="ksc-build-viewport relative z-[1] hidden h-[min(100dvh,880px)] w-full items-center overflow-hidden bg-[linear-gradient(180deg,#1d4ed8_0%,#2563eb_38%,#3b82f6_62%,#60a5fa_100%)] px-[clamp(24px,4vw,48px)] [perspective:1600px] min-[900px]:flex"
        >
          <SpaceStarfield density={1.1} sparkles palette="blue" shine className="opacity-45" />
          <div
            ref={trackRef}
            className="ksc-build-track relative z-[1] flex h-[min(76vh,720px)] w-full items-center justify-start gap-[clamp(24px,3.5vw,40px)] [transform-style:preserve-3d] will-change-transform"
          >
            {KSC_BUILDS.map((item, i) => (
              <BuildShowcaseCard key={item.label} item={item} index={i} total={KSC_BUILDS.length} />
            ))}
          </div>
        </div>
      )}

      <PageRail className="relative z-[1] min-[900px]:hidden pb-[clamp(48px,8vw,72px)]">
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 min-[520px]:grid-cols-2">
          {KSC_BUILDS.map((item, i) => (
            <li key={item.label}>
              <BuildFallbackCard item={item} index={i} />
            </li>
          ))}
        </ul>
      </PageRail>

      <PageRail className="relative z-[1] py-[clamp(56px,8vw,96px)]">
        <p
          data-reveal
          className="max-w-[54ch] font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,19px)] leading-[1.62] text-[#f0f9ff]"
        >
          It&apos;s not about making children perform. It&apos;s about helping them feel at ease using English.
        </p>

        <div data-reveal className="mt-[clamp(32px,4vw,44px)] flex flex-wrap gap-3.5">
          <Button variant="primary" href="#enroll">Enroll Now</Button>
          <Button variant="ghost" dark href={LEVEL_TEST_HREF}>
            Take Free Level Test
          </Button>
        </div>
      </PageRail>
    </section>
  );
}
