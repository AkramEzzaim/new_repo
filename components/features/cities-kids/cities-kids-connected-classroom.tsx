"use client";

import { useRef } from "react";
import {
  LuBookOpen,
  LuChartNoAxesCombined,
  LuUserRound,
  LuUsersRound,
} from "react-icons/lu";
import { PageRail } from "@/components/core/page-rail";
import { SplitText, SUB_SPLIT } from "@/components/core/split-text";
import {
  gsap,
  pinnedTimeline,
  registerGsap,
  useMotionMedia,
} from "@/lib/motion";

registerGsap();

const classroomCards = [
  {
    icon: LuUserRound,
    title: "Age-and-level placement",
    copy: "A group shaped around your child’s age, current level, and learning pace.",
  },
  {
    icon: LuUsersRound,
    title: "Small groups",
    copy: "Groups of 5–8 give every child room to speak, participate, and be noticed.",
  },
  {
    icon: LuChartNoAxesCombined,
    title: "Clear progression",
    copy: "A connected route helps every new week build naturally on the last.",
  },
  {
    icon: LuBookOpen,
    title: "Visible learning process",
    copy: "Parents can follow the weekly rhythm, see progress, and know what comes next.",
  },
] as const;

export function CitiesKidsConnectedClassroom() {
  const sectionRef = useRef<HTMLElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollRangeRef = useRef<{ start: number; end: number } | null>(null);
  const activeIndexRef = useRef(0);

  const goToCard = (requestedIndex: number) => {
    const index = Math.max(0, Math.min(classroomCards.length - 1, requestedIndex));
    const range = scrollRangeRef.current;
    if (range) {
      const progress = index / Math.max(1, classroomCards.length - 1);
      window.scrollTo({
        top: range.start + (range.end - range.start) * progress,
        behavior: "smooth",
      });
      return;
    }

    const viewport = windowRef.current;
    const card = trackRef.current?.querySelectorAll<HTMLElement>(".ck-intro-card")[index];
    if (!viewport || !card) return;
    viewport.scrollTo({
      left: card.offsetLeft - (viewport.clientWidth - card.offsetWidth) / 2,
      behavior: "smooth",
    });
  };

  useMotionMedia(sectionRef, {
    motion: () => {
      const section = sectionRef.current;
      const viewport = windowRef.current;
      const track = trackRef.current;
      if (!section || !viewport || !track) return;

      const cards = gsap.utils.toArray<HTMLElement>(".ck-intro-card", track);
      let tiltX = 0;
      let tiltY = 0;
      let currentProgress = 0;

      const renderCarousel = (progress: number) => {
        currentProgress = Math.max(0, Math.min(1, progress));
        const position = currentProgress * Math.max(1, cards.length - 1);
        const slideWidth = cards[0]?.offsetWidth ?? 620;
        const isCompact = viewport.clientWidth < 700;
        const span = slideWidth + (isCompact ? 18 : 34);

        cards.forEach((card, index) => {
          const distance = index - position;
          const absoluteDistance = Math.abs(distance);
          const x = -slideWidth / 2 + distance * span;
          const z = -absoluteDistance * (isCompact ? 72 : 130);
          const rotateY = -distance * (isCompact ? 15 : 27) + tiltY * Math.max(0, 1 - absoluteDistance);
          const rotateX = tiltX * Math.max(0, 1 - absoluteDistance);
          const scale = 1 - Math.min(absoluteDistance * (isCompact ? 0.055 : 0.085), 0.3);
          const blur = Math.min(absoluteDistance * (isCompact ? 1.15 : 1.8), 3);
          const opacity = Math.max(0.2, 1 - absoluteDistance * 0.24);
          const parallaxX = Math.max(-1, Math.min(1, -distance)) * 44 + tiltY * 2;
          const parallaxY = tiltX * -1.5;

          card.style.transform = `translate3d(${x}px, -50%, ${z}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`;
          card.style.filter = `blur(${blur}px)`;
          card.style.opacity = String(opacity);
          card.style.zIndex = String(Math.round(100 - absoluteDistance * 10));
          card.style.setProperty("--ck-card-par-x", `${parallaxX.toFixed(2)}px`);
          card.style.setProperty("--ck-card-par-y", `${parallaxY.toFixed(2)}px`);
          card.dataset.state = Math.round(position) === index ? "active" : "rest";
        });

        const activeIndex = Math.max(0, Math.min(cards.length - 1, Math.round(position)));
        activeIndexRef.current = activeIndex;
        section.style.setProperty("--ck-intro-progress", String(currentProgress));
      };

      const onPointerMove = (event: PointerEvent) => {
        const bounds = viewport.getBoundingClientRect();
        tiltY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 6;
        tiltX = ((event.clientY - bounds.top) / bounds.height - 0.5) * -6;
        renderCarousel(currentProgress);
      };
      const onPointerLeave = () => {
        tiltX = 0;
        tiltY = 0;
        renderCarousel(currentProgress);
      };

      const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      if (hasFinePointer) {
        viewport.addEventListener("pointermove", onPointerMove);
        viewport.addEventListener("pointerleave", onPointerLeave);
      }
      renderCarousel(0);

      const reveal = gsap.fromTo(
        viewport,
        { autoAlpha: 0, y: 28, filter: "blur(14px)" },
        {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 78%", once: true },
        },
      );

      const playhead = { value: 0 };

      const cleanupPin = pinnedTimeline({
        trigger: section,
        end: () => {
          const segment = window.innerWidth < 700 ? window.innerHeight * 0.72 : 720;
          return `+=${Math.max(window.innerHeight * 2.2, (cards.length - 1) * segment)}`;
        },
        scrub: 0.72,
        vars: {
          // This page is a flex column. ScrollTrigger's default padding-based
          // pin spacing does not reserve space reliably for flex children,
          // so the following section can slide underneath the pin. Margin
          // spacing keeps the next section below the pinned viewport.
          pinSpacing: "margin",
          onUpdate: (self) => {
            scrollRangeRef.current = { start: self.start, end: self.end };
            renderCarousel(self.progress);
          },
          onRefresh: (self) => {
            scrollRangeRef.current = { start: self.start, end: self.end };
            renderCarousel(self.progress);
          },
        },
        build: (timeline) => {
          timeline.to(playhead, { value: 1, ease: "none", duration: 1 });
        },
      });

      return () => {
        cleanupPin();
        reveal.scrollTrigger?.kill();
        reveal.kill();
        if (hasFinePointer) {
          viewport.removeEventListener("pointermove", onPointerMove);
          viewport.removeEventListener("pointerleave", onPointerLeave);
        }
        scrollRangeRef.current = null;
        gsap.set(viewport, { clearProps: "opacity,visibility,transform,filter" });
        gsap.set(cards, { clearProps: "transform,filter,opacity,zIndex" });
        cards.forEach((card) => {
          card.style.removeProperty("--ck-card-par-x");
          card.style.removeProperty("--ck-card-par-y");
          delete card.dataset.state;
        });
      };
    },
    static: () => {
      const section = sectionRef.current;
      const viewport = windowRef.current;
      const track = trackRef.current;
      if (!section || !viewport || !track) return;
      const cards = gsap.utils.toArray<HTMLElement>(".ck-intro-card", track);
      scrollRangeRef.current = null;
      gsap.set(viewport, { clearProps: "opacity,visibility,transform,filter" });
      gsap.set(cards, { clearProps: "transform,filter,opacity,zIndex" });
      cards.forEach((card) => {
        card.style.removeProperty("--ck-card-par-x");
        card.style.removeProperty("--ck-card-par-y");
      });

      const update = () => {
        const center = viewport.scrollLeft + viewport.clientWidth / 2;
        let nearest = 0;
        let nearestDistance = Number.POSITIVE_INFINITY;
        cards.forEach((card, index) => {
          const distance = Math.abs(card.offsetLeft + card.offsetWidth / 2 - center);
          if (distance < nearestDistance) {
            nearest = index;
            nearestDistance = distance;
          }
        });
        activeIndexRef.current = nearest;
        const progress = nearest / Math.max(1, cards.length - 1);
        section.style.setProperty("--ck-intro-progress", String(progress));
      };
      viewport.addEventListener("scroll", update, { passive: true });
      update();
      return () => viewport.removeEventListener("scroll", update);
    },
  });

  return (
    <section ref={sectionRef} className="ck-intro ck-intro--pinned-cards" aria-labelledby="ck-intro-title">
      <PageRail className="ck-intro__stage">
        <div className="ck-intro__copy-block">
          <div className="ck-eyebrow">
            <span />
            One connected classroom
          </div>

          <h2
            id="ck-intro-title"
            aria-label="One English standard. Across Moldova."
          >
            <SplitText
              tag="span"
              text="One English standard."
              className="ck-intro-title__split"
              splitType="chars"
              delay={27}
              duration={0.86}
              ease="power3.out"
              from={{ opacity: 0, y: 44, filter: "blur(12px)" }}
              to={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              threshold={0.12}
              rootMargin="-40px"
              textAlign="left"
            />
            <SplitText
              tag="span"
              text="Across Moldova."
              className="ck-intro-title__split"
              splitType="chars"
              delay={27}
              duration={0.86}
              ease="power3.out"
              from={{ opacity: 0, y: 44, filter: "blur(12px)" }}
              to={{ opacity: 1, y: 0, filter: "blur(0px)", delay: 0.18 }}
              threshold={0.12}
              rootMargin="-40px"
              textAlign="left"
            />
          </h2>
          <div className="ck-intro__rule" aria-hidden><span /></div>

          <SplitText
            {...SUB_SPLIT}
            tag="p"
            text="Your child can join live English classes from home, with thoughtful placement and a group that fits."
            textAlign="left"
            className="ck-intro__lead !block"
          />
          <p>
            Every week follows a clear rhythm, so children know where they are going and parents
            know what comes next.
          </p>

          <div className="ck-statement">
            <span>Different cities.</span>
            <strong>One Bridgeway standard.</strong>
          </div>
        </div>

        <div className="ck-intro__cards-area">
          <div
            ref={windowRef}
            className="ck-intro__card-window ck-intro__card-window--carousel"
            role="region"
            aria-roledescription="carousel"
            aria-label="What children and parents can expect"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") goToCard(activeIndexRef.current - 1);
              if (event.key === "ArrowRight") goToCard(activeIndexRef.current + 1);
            }}
          >
            <div ref={trackRef} className="ck-intro__card-track ck-intro__card-track--carousel">
              {classroomCards.map(({ icon: Icon, title, copy }, index) => (
                <article
                  className="ck-intro-card ck-intro-card--carousel"
                  key={title}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${classroomCards.length}`}
                >
                  <div className="ck-intro-card__top ck-card-parallax ck-card-parallax--one">
                    <span className="ck-intro-card__icon"><Icon aria-hidden /></span>
                    <span className="ck-intro-card__number">0{index + 1}</span>
                  </div>
                  <h3 className="ck-card-parallax ck-card-parallax--two">{title}</h3>
                  <p className="ck-card-parallax ck-card-parallax--three">{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </PageRail>
    </section>
  );
}
