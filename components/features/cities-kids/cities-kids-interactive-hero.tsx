"use client";

import Image from "next/image";
import { useState } from "react";
import { LuUsers, LuVideo } from "react-icons/lu";
import emoji100 from "@/components/features/kids-hub/img/emoji-100.png";
import emojiClapping from "@/components/features/kids-hub/img/emoji-clapping.png";
import emojiHappyCat from "@/components/features/kids-hub/img/emoji-happy-cat.png";
import emojiHeartEyes from "@/components/features/kids-hub/img/emoji-heart-eyes.png";
import emojiSun from "@/components/features/kids-hub/img/emoji-sun.png";
import kidDefault from "@/public/cities-kids/kid-default.png";
import kidHover from "@/public/cities-kids/kid-hover.png";
import { Button } from "@/components/core/button";
import { SplitText, SUB_SPLIT } from "@/components/core/split-text";

const START_HREF = "/groupe_kids";
const TALK_HREF = "mailto:hello@bridgeway.md";

export function CitiesKidsInteractiveHero() {
  const [active, setActive] = useState(false);

  return (
    <div
      className="ck-kid-showcase"
      data-active={active ? "true" : "false"}
    >
      <div className="ck-kid-showcase__halo" aria-hidden />

      <div className="ck-kid-showcase__heading">
        <div className="ck-kid-showcase__eyebrow">
          <span /> Kids English Across Moldova
        </div>

        <h1
          className="ck-kid-showcase__title"
          aria-label="Better English Starts Across Moldova"
        >
          <SplitText
            tag="span"
            text="Better English Starts"
            className="ck-kid-showcase__title-line"
            splitType="chars"
            delay={25}
            duration={0.82}
            ease="power3.out"
            from={{ opacity: 0, y: 44, filter: "blur(12px)" }}
            to={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            threshold={0.01}
            rootMargin="0px"
            textAlign="center"
          />
          <span className="ck-kid-showcase__title-row">
            <SplitText
              tag="span"
              text="Across"
              className="ck-kid-showcase__title-chunk"
              splitType="chars"
              delay={27}
              duration={0.86}
              ease="power3.out"
              from={{ opacity: 0, y: 44, filter: "blur(12px)" }}
              to={{ opacity: 1, y: 0, filter: "blur(0px)", delay: 0.16 }}
              threshold={0.01}
              rootMargin="0px"
              textAlign="center"
            />
            <span
              className="ck-kid-showcase__zone"
              role="button"
              tabIndex={0}
              aria-label="Meet a Bridgeway learner"
              aria-pressed={active}
              onPointerEnter={(event) => {
                if (event.pointerType !== "touch") setActive(true);
              }}
              onPointerLeave={(event) => {
                if (event.pointerType !== "touch") setActive(false);
              }}
              onFocus={() => setActive(true)}
              onBlur={() => setActive(false)}
              onPointerUp={(event) => {
                if (event.pointerType === "touch") setActive((value) => !value);
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setActive((value) => !value);
                }
                if (event.key === "Escape") {
                  setActive(false);
                  event.currentTarget.blur();
                }
              }}
            >
              <span className="ck-kid-showcase__plate" aria-hidden />
              <Image
                src={kidDefault}
                alt="Child in traditional Moldovan clothing"
                width={1023}
                height={1537}
                priority
                draggable={false}
                className="ck-kid-showcase__kid ck-kid-showcase__kid--default"
              />
              <Image
                src={kidHover}
                alt=""
                width={1023}
                height={1537}
                priority
                draggable={false}
                className="ck-kid-showcase__kid ck-kid-showcase__kid--hover"
              />
              <span className="ck-kid-showcase__hint">Hover</span>
            </span>
            <SplitText
              tag="span"
              text="Moldova"
              className="ck-kid-showcase__title-chunk"
              splitType="chars"
              delay={27}
              duration={0.86}
              ease="power3.out"
              from={{ opacity: 0, y: 44, filter: "blur(12px)" }}
              to={{ opacity: 1, y: 0, filter: "blur(0px)", delay: 0.28 }}
              threshold={0.01}
              rootMargin="0px"
              textAlign="center"
            />
          </span>
        </h1>
      </div>

      <div className="ck-kid-showcase__float ck-kid-showcase__float--one" aria-hidden>
        <Image src={emojiHeartEyes} alt="" />
      </div>
      <div className="ck-kid-showcase__float ck-kid-showcase__float--two" aria-hidden>
        <Image src={emojiClapping} alt="" />
      </div>
      <div className="ck-kid-showcase__float ck-kid-showcase__float--three" aria-hidden>
        <Image src={emojiHappyCat} alt="" />
      </div>
      <div className="ck-kid-showcase__float ck-kid-showcase__float--four" aria-hidden>
        <Image src={emoji100} alt="" />
      </div>
      <div className="ck-kid-showcase__float ck-kid-showcase__float--five" aria-hidden>
        <Image src={emojiSun} alt="" />
      </div>

      <div className="ck-kid-showcase__pill ck-kid-showcase__pill--top">
        <LuVideo aria-hidden /> Live online classes
      </div>
      <div className="ck-kid-showcase__pill ck-kid-showcase__pill--side">
        <LuUsers aria-hidden /> Groups of 5–8
      </div>

      <div className="ck-kid-showcase__footer">
        <SplitText
          {...SUB_SPLIT}
          tag="p"
          text="Live online classes for parents who want more than convenience—they want a course they can actually trust."
          textAlign="left"
          className="!block"
          threshold={0.01}
          rootMargin="0px"
        />
        <div className="ck-kid-showcase__ctas">
          <Button href={START_HREF}>Get Started</Button>
          <Button href={TALK_HREF} variant="ghost">Talk to Us</Button>
        </div>
        <div className="ck-kid-showcase__snapshot" aria-label="Course details">
          <span><strong>8</strong> weeks</span>
          <span><strong>3×</strong> weekly</span>
          <span><strong>60</strong> min</span>
          <span><strong>2990</strong> MDL</span>
        </div>
      </div>
    </div>
  );
}
