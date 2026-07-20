"use client";

import { useRef } from "react";
import { LuClock3, LuCompass, LuRoute, LuShieldCheck, LuSparkles } from "react-icons/lu";
import SpotlightCard from "@/components/landing/SpotlightCard";
import { gsap, registerGsap, useMotionMedia } from "@/lib/motion";

registerGsap();

const benefits = [
  [LuRoute, "Less unnecessary logistics", "No extra travel around every class. Children simply join from home."],
  [LuClock3, "A stable weekly rhythm", "Three live classes each week make consistency easier to protect."],
  [LuCompass, "Quality beyond geography", "The right course is chosen by fit and structure—not by the nearest address."],
  [LuSparkles, "Better foundations early", "Small groups and careful placement help children settle and progress naturally."],
  [LuShieldCheck, "More confidence for parents", "The process stays visible, organised, and easier to trust from day one."],
] as const;

export function CitiesKidsBenefitCards() {
  const gridRef = useRef<HTMLDivElement>(null);

  useMotionMedia(gridRef, {
    motion: () => {
      const grid = gridRef.current;
      if (!grid) return;
      const cards = gsap.utils.toArray<HTMLElement>(".ck-benefit-card-slot", grid);
      const reveal = gsap.fromTo(
        cards,
        {
          autoAlpha: 0,
          x: (index) => (index % 2 === 0 ? -150 : 150),
          y: 86,
          scale: 0.9,
          rotationY: (index) => (index % 2 === 0 ? -11 : 11),
          filter: "blur(14px)",
        },
        {
          autoAlpha: 1,
          x: 0,
          y: 0,
          scale: 1,
          rotationY: 0,
          filter: "blur(0px)",
          duration: 1.05,
          stagger: 0.13,
          ease: "power3.out",
          scrollTrigger: { trigger: grid, start: "top 82%", once: true },
        },
      );

      return () => {
        reveal.scrollTrigger?.kill();
        reveal.kill();
      };
    },
    static: () => {
      const grid = gridRef.current;
      if (!grid) return;
      const cards = gsap.utils.toArray<HTMLElement>(".ck-benefit-card-slot", grid);
      gsap.set(cards, { clearProps: "opacity,visibility,transform,filter" });
    },
  });

  return (
    <div ref={gridRef} className="ck-benefit-grid">
      {benefits.map(([Icon, title, copy], index) => (
        <div className="ck-benefit-card-slot" key={title}>
          <SpotlightCard
            className="ck-benefit-card"
            spotlightColor="rgba(84, 147, 255, 0.28)"
            tilt
          >
            <div className="ck-benefit-card__icon"><Icon aria-hidden /></div>
            <span>0{index + 1}</span>
            <h3>{title}</h3>
            <p>{copy}</p>
          </SpotlightCard>
        </div>
      ))}
    </div>
  );
}
