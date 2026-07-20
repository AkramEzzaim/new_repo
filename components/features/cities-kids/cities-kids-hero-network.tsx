"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LuUsers } from "react-icons/lu";

export function CitiesKidsHeroNetwork() {
  const networkRef = useRef<HTMLDivElement>(null);
  const kidRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const [detailsVisible, setDetailsVisible] = useState(false);

  useEffect(() => {
    const tick = () => {
      const current = currentRef.current;
      const target = targetRef.current;
      current.x += (target.x - current.x) * 0.12;
      current.y += (target.y - current.y) * 0.12;

      if (kidRef.current) {
        kidRef.current.style.setProperty("--kid-x", `${current.x.toFixed(2)}px`);
        kidRef.current.style.setProperty("--kid-y", `${current.y.toFixed(2)}px`);
      }

      if (
        Math.abs(target.x - current.x) > 0.05 ||
        Math.abs(target.y - current.y) > 0.05
      ) {
        frameRef.current = requestAnimationFrame(tick);
      } else {
        frameRef.current = null;
      }
    };

    const requestTick = () => {
      if (frameRef.current === null) frameRef.current = requestAnimationFrame(tick);
    };

    const network = networkRef.current;
    if (!network) return;

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const bounds = network.getBoundingClientRect();
      const nx = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      const ny = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;
      targetRef.current = { x: nx * 18, y: ny * 12 };
      requestTick();
    };

    const onPointerLeave = () => {
      targetRef.current = { x: 0, y: 0 };
      setDetailsVisible(false);
      requestTick();
    };

    network.addEventListener("pointermove", onPointerMove);
    network.addEventListener("pointerleave", onPointerLeave);

    return () => {
      network.removeEventListener("pointermove", onPointerMove);
      network.removeEventListener("pointerleave", onPointerLeave);
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <div
      ref={networkRef}
      className="ck-network"
      data-details-visible={detailsVisible ? "true" : "false"}
      aria-label="Bridgeway classes connect families across Moldova"
    >
      <div className="ck-network__orbit" aria-hidden />

      <div className="ck-network__detail ck-network__card ck-network__card--top">
        <span className="ck-live-dot" /> Live online
      </div>
      <div className="ck-network__detail ck-network__card ck-network__card--bottom">
        <LuUsers aria-hidden /> Groups of 5–8
      </div>
      <div className="ck-network__detail ck-network__city ck-network__city--one"><span />Bălți</div>
      <div className="ck-network__detail ck-network__city ck-network__city--two"><span />Ungheni</div>
      <div className="ck-network__detail ck-network__city ck-network__city--three"><span />Chișinău</div>
      <div className="ck-network__detail ck-network__city ck-network__city--four"><span />Comrat</div>
      <div className="ck-network__detail ck-network__city ck-network__city--five"><span />Cahul</div>

      <div className="ck-network__beam ck-network__beam--one" aria-hidden />
      <div className="ck-network__beam ck-network__beam--two" aria-hidden />
      <div className="ck-network__beam ck-network__beam--three" aria-hidden />

      <div
        ref={kidRef}
        className="ck-network__kid-wrap"
        role="button"
        tabIndex={0}
        aria-label="Reveal the live class locations"
        aria-expanded={detailsVisible}
        onPointerEnter={(event) => {
          if (event.pointerType !== "touch") setDetailsVisible(true);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType !== "touch") setDetailsVisible(false);
        }}
        onFocus={() => setDetailsVisible(true)}
        onBlur={() => setDetailsVisible(false)}
        onClick={() => setDetailsVisible((visible) => !visible)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setDetailsVisible((visible) => !visible);
          }
          if (event.key === "Escape") {
            setDetailsVisible(false);
            event.currentTarget.blur();
          }
        }}
      >
        <Image
          src="/kids/illustrations/Hero_kid.png"
          alt="Happy child learning English online"
          width={724}
          height={543}
          priority
          draggable={false}
          className="ck-network__kid"
        />
      </div>
    </div>
  );
}
