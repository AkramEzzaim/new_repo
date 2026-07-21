"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function GroupeKidsScrollCard({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      card.style.setProperty("--card-offset", "0px");
      return;
    }

    let frame = 0;
    let layoutTop = 0;

    const measure = () => {
      layoutTop = 0;
      let node: HTMLElement | null = card;
      while (node) {
        layoutTop += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
      }
    };

    const update = () => {
      frame = 0;
      const maxOffset = window.innerWidth <= 720 ? 110 : 160;
      const distance = Math.max(240, window.innerHeight * 0.3);
      const start = layoutTop - window.innerHeight + maxOffset - 20;
      const progress = Math.min(1, Math.max(0, (window.scrollY - start) / distance));
      card.style.setProperty("--card-offset", `${Math.round((1 - progress) * maxOffset)}px`);
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    const handleResize = () => {
      measure();
      requestUpdate();
    };

    measure();
    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", handleResize);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={cardRef} className={className}>
      {children}
    </div>
  );
}
