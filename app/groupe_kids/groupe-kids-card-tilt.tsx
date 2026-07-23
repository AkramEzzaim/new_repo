"use client";

import { useEffect } from "react";

const CARD_SELECTOR = "[data-kids-tilt]";

export function GroupeKidsCardTiltController() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>("[data-groupe-kids-page]");
    if (!page) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");
    if (reducedMotion.matches || coarsePointer.matches) return;

    const cards = Array.from(page.querySelectorAll<HTMLElement>(CARD_SELECTOR));
    const cleanups = cards.map((card) => {
      const glowEnabled = card.dataset.kidsGlow !== "off";
      let frame = 0;
      let pointerX = 0;
      let pointerY = 0;
      let resetAnimation: Animation | null = null;
      let glowAnimation: Animation | null = null;
      let glowActive = false;

      const glowOff = (base: string) => {
        const baseFilter = base === "none" ? "" : `${base} `;
        return `${baseFilter}drop-shadow(0 22px 26px rgba(44, 112, 255, 0)) drop-shadow(0 0 22px rgba(93, 163, 255, 0))`;
      };

      const glowOn = (base: string) => {
        const baseFilter = base === "none" ? "" : `${base} `;
        return `${baseFilter}drop-shadow(0 22px 26px rgba(44, 112, 255, 0.3)) drop-shadow(0 0 22px rgba(93, 163, 255, 0.22))`;
      };

      const startGlow = () => {
        if (glowActive) return;
        glowActive = true;

        const naturalFilter = getComputedStyle(card).filter;
        const fromFilter = glowOff(naturalFilter);
        const toFilter = glowOn(naturalFilter);

        glowAnimation?.cancel();
        glowAnimation = card.animate(
          [{ filter: fromFilter }, { filter: toFilter }],
          { duration: 260, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" },
        );

        const animation = glowAnimation;
        void animation.finished.then(
          () => {
            if (glowAnimation !== animation) return;
            card.style.filter = toFilter;
            animation.cancel();
            glowAnimation = null;
          },
          () => undefined,
        );
      };

      const stopGlow = () => {
        if (!glowActive) return;
        glowActive = false;

        const currentFilter = getComputedStyle(card).filter;
        glowAnimation?.cancel();
        card.style.removeProperty("filter");
        const naturalFilter = getComputedStyle(card).filter;
        card.style.filter = currentFilter;

        const animation = card.animate(
          [
            { filter: currentFilter },
            { filter: glowOff(naturalFilter) },
          ],
          { duration: 340, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" },
        );
        glowAnimation = animation;

        void animation.finished.then(
          () => {
            if (glowAnimation !== animation) return;
            card.style.removeProperty("filter");
            animation.cancel();
            glowAnimation = null;
          },
          () => undefined,
        );
      };

      const renderTilt = () => {
        frame = 0;
        const bounds = card.getBoundingClientRect();
        if (!bounds.width || !bounds.height) return;

        const x = (pointerX - bounds.left) / bounds.width - 0.5;
        const y = (pointerY - bounds.top) / bounds.height - 0.5;
        const axisX = -y;
        const axisY = x;
        const strength = Math.min(1, Math.hypot(x, y) * 1.5);
        const angle = 3 * strength;

        resetAnimation?.cancel();
        resetAnimation = null;
        if (glowEnabled) startGlow();
        card.dataset.kidsTiltActive = "true";
        card.style.rotate = strength < 0.01
          ? "0deg"
          : `${axisX.toFixed(3)} ${axisY.toFixed(3)} 0 ${angle.toFixed(2)}deg`;
      };

      const handlePointerMove = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (!frame) frame = window.requestAnimationFrame(renderTilt);
      };

      const handlePointerLeave = () => {
        if (frame) {
          window.cancelAnimationFrame(frame);
          frame = 0;
        }

        if (glowEnabled) stopGlow();

        const currentRotate = card.style.rotate || "0deg";
        resetAnimation?.cancel();
        const animation = card.animate(
          [
            { rotate: currentRotate },
            { rotate: "0deg" },
          ],
          { duration: 380, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" },
        );
        resetAnimation = animation;

        void animation.finished.then(
          () => {
            if (resetAnimation !== animation) return;
            card.style.removeProperty("rotate");
            delete card.dataset.kidsTiltActive;
            resetAnimation = null;
          },
          () => undefined,
        );
      };

      card.addEventListener("pointermove", handlePointerMove);
      card.addEventListener("pointerleave", handlePointerLeave);

      return () => {
        if (frame) window.cancelAnimationFrame(frame);
        resetAnimation?.cancel();
        if (glowEnabled) glowAnimation?.cancel();
        card.style.removeProperty("rotate");
        if (glowEnabled) card.style.removeProperty("filter");
        delete card.dataset.kidsTiltActive;
        card.removeEventListener("pointermove", handlePointerMove);
        card.removeEventListener("pointerleave", handlePointerLeave);
      };
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return null;
}
