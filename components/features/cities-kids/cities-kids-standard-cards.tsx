"use client";

import { useRef } from "react";
import { LuCompass, LuRoute, LuUsers, LuVideo } from "react-icons/lu";
import SpotlightCard from "@/components/landing/SpotlightCard";
import { gsap, registerGsap, useMotionMedia } from "@/lib/motion";

registerGsap();

const standards = [
  [LuUsers, "Small groups", "Groups of 5–8 give every child more space to speak, join in, and be seen."],
  [LuCompass, "Guided placement", "Age, level, and group fit shape the starting point before the first lesson."],
  [LuVideo, "Live teaching", "Three live 60-minute classes each week create a steady, connected rhythm."],
  [LuRoute, "A route forward", "The 8-week course sits inside a clear progression—not a set of disconnected lessons."],
] as const;

export function CitiesKidsStandardCards() {
  const gridRef = useRef<HTMLDivElement>(null);

  useMotionMedia(gridRef, {
    motion: () => {
      const grid = gridRef.current;
      if (!grid) return;
      const cards = gsap.utils.toArray<HTMLElement>(".ck-standard-card-slot", grid);
      const reveal = gsap.fromTo(
        cards,
        {
          autoAlpha: 0,
          y: 150,
          scale: 0.86,
          rotationX: 17,
          rotationZ: (index) => (index % 2 === 0 ? -2.5 : 2.5),
          filter: "blur(15px)",
          transformOrigin: "50% 100%",
        },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          rotationX: 0,
          rotationZ: 0,
          filter: "blur(0px)",
          duration: 1.1,
          stagger: 0.15,
          ease: "back.out(1.25)",
          scrollTrigger: { trigger: grid, start: "top 84%", once: true },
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
      const cards = gsap.utils.toArray<HTMLElement>(".ck-standard-card-slot", grid);
      gsap.set(cards, { clearProps: "opacity,visibility,transform,filter" });
    },
  });

  return (
    <div ref={gridRef} className="ck-standard__grid">
      {standards.map(([Icon, title, copy]) => (
        <div className="ck-standard-card-slot" key={title}>
          <SpotlightCard
            className="ck-standard-card"
            spotlightColor="rgba(255, 244, 168, 0.2)"
            tilt
          >
            <Icon aria-hidden />
            <h3>{title}</h3>
            <p>{copy}</p>
          </SpotlightCard>
        </div>
      ))}
    </div>
  );
}
