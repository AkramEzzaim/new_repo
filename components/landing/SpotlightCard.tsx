"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import "./SpotlightCard.css";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  tilt?: boolean;
};

export default function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(255, 255, 255, 0.25)",
  tilt = false,
}: SpotlightCardProps) {
  const divRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const card = divRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
    card.style.setProperty("--spotlight-color", spotlightColor);
    if (tilt) {
      const normalizedX = (event.clientX - rect.left) / rect.width - 0.5;
      const normalizedY = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty("--spotlight-rotate-x", `${(-normalizedY * 5).toFixed(2)}deg`);
      card.style.setProperty("--spotlight-rotate-y", `${(normalizedX * 6).toFixed(2)}deg`);
    }
  };

  const handleMouseLeave = () => {
    const card = divRef.current;
    if (!card || !tilt) return;
    card.style.setProperty("--spotlight-rotate-x", "0deg");
    card.style.setProperty("--spotlight-rotate-y", "0deg");
  };

  return (
    <div
      ref={divRef}
      role="article"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`card-spotlight ${tilt ? "card-spotlight--tilt" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
