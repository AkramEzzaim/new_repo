"use client";

import { useRef } from "react";
import { LuMessagesSquare } from "react-icons/lu";
import { PageRail } from "@/components/core/page-rail";
import { SplitText, SUB_SPLIT } from "@/components/core/split-text";
import { gsap, pinnedTimeline, registerGsap, useMotionMedia } from "@/lib/motion";

registerGsap();

const steps = [
  ["01", "Start the conversation", "Tell us your child’s age, level, and what kind of support you are looking for."],
  ["02", "We guide the placement", "We match by age, level, and best-fit group logic—not simply whichever class is open."],
  ["03", "Secure the place online", "Once the fit is clear, enrolment and payment stay simple and straightforward."],
  ["04", "See the full setup", "Group timing, access details, and the next step are all confirmed clearly."],
  ["05", "Begin the course", "Your child starts inside a structured system that is easy for the whole family to follow."],
] as const;

export function CitiesKidsProcess() {
  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLOListElement>(null);

  useMotionMedia(sectionRef, {
    desktop: () => {
      const section = sectionRef.current;
      const list = stepsRef.current;
      if (!section || !list) return;

      const stepElements = gsap.utils.toArray<HTMLElement>(".ck-step", list);
      gsap.set(stepElements, {
        autoAlpha: 0,
        y: 42,
        filter: "blur(12px)",
      });
      gsap.set(stepElements[0], {
        autoAlpha: 1,
        y: 0,
        filter: "blur(0px)",
      });

      const cleanupPin = pinnedTimeline({
        trigger: section,
        end: () => `+=${Math.max(window.innerHeight * 2.5, stepElements.length * 360)}`,
        scrub: 0.72,
        vars: { pinSpacing: "margin" },
        build: (timeline) => {
          timeline.to(stepElements.slice(1), {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.22,
            stagger: 0.23,
            ease: "power2.out",
          });
        },
      });

      return () => {
        cleanupPin();
        gsap.set(stepElements, { clearProps: "opacity,visibility,transform,filter" });
      };
    },
    static: () => {
      const list = stepsRef.current;
      if (!list) return;
      const stepElements = gsap.utils.toArray<HTMLElement>(".ck-step", list);
      gsap.set(stepElements, { clearProps: "opacity,visibility,transform,filter" });
    },
  });

  return (
    <section ref={sectionRef} className="ck-process ck-process--pinned">
      <PageRail className="ck-process__pin-stage">
        <div className="ck-process__layout">
          <div className="ck-process__intro">
            <div className="ck-eyebrow"><span />A clearer way to join</div>
            <h2 aria-label="Five simple steps. No guesswork.">
              <SplitText
                tag="span"
                text="Five simple steps. No guesswork."
                textAlign="left"
                className="ck-section-title__split"
                splitType="chars"
                delay={27}
                duration={0.86}
                ease="power3.out"
                from={{ opacity: 0, y: 44, filter: "blur(12px)" }}
                to={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                threshold={0.12}
                rootMargin="-40px"
              />
            </h2>
            <SplitText
              {...SUB_SPLIT}
              tag="p"
              text="Parents should know what happens next before their child even joins."
              textAlign="left"
              className="!block"
            />
            <div className="ck-process__mini">
              <LuMessagesSquare aria-hidden />
              <span><strong>Need help first?</strong> Talk to us and we’ll guide the fit.</span>
            </div>
          </div>

          <ol ref={stepsRef} className="ck-steps">
            {steps.map(([number, title, copy]) => (
              <li className="ck-step" key={number}>
                <span className="ck-step__number">{number}</span>
                <div><h3>{title}</h3><p>{copy}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </PageRail>
    </section>
  );
}
