"use client";

import { useState } from "react";
import Link from "next/link";
import { LuPlus } from "react-icons/lu";
import { PageRail } from "@/components/core/page-rail";
import { SplitText, SUB_SPLIT, TITLE_SPLIT } from "@/components/core/split-text";
import { KIP_FAQ } from "@/components/features/kids-individual/_kids-individual-data";
import { useScrollReveal } from "@/lib/motion";

export function KidsIndividualFaq() {
  const ref = useScrollReveal<HTMLElement>();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)] py-[clamp(80px,10vw,120px)] text-navy"
    >
      <PageRail className="relative z-[1] max-w-[860px]">
        <div className="max-w-[640px]">
          <h2 className="m-0 font-[family-name:var(--font-gotham)] text-[clamp(28px,4vw,46px)] font-bold leading-[1.08] tracking-[-0.02em]">
            <SplitText {...TITLE_SPLIT} tag="span" textAlign="left" text="A few answers before you choose" className="!block text-navy" />
            <SplitText {...TITLE_SPLIT} tag="span" textAlign="left" text="private lessons" className="!block text-[#2f73e8]" />
          </h2>
          <p className="mt-4 font-[family-name:var(--font-inter)] text-[clamp(15px,1.5vw,17px)] leading-[1.6] text-[var(--color-text-muted)]">
            <SplitText
              {...SUB_SPLIT}
              tag="span"
              textAlign="left"
              text="If the fit already feels right, go straight to"
            />{" "}
            <Link href="#enroll" className="font-semibold text-[#2563eb] underline-offset-2 hover:underline">
              <SplitText {...SUB_SPLIT} tag="span" textAlign="left" text="Enroll Now" />
            </Link>
            .
          </p>
        </div>

        <ul className="mt-[clamp(36px,4vw,52px)] m-0 flex list-none flex-col gap-2.5 p-0">
          {KIP_FAQ.map((item, i) => {
            const isOpen = open === i;
            return (
              <li
                key={item.q}
                data-reveal
                className="overflow-hidden rounded-xl border border-[#d7e1ef] bg-white shadow-[0_10px_28px_-26px_rgba(7,26,66,0.5)]"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-[family-name:var(--font-gotham)] text-[clamp(15px,1.6vw,18px)] font-bold text-navy">
                    {item.q}
                  </span>
                  <span
                    className={`grid size-7 shrink-0 place-items-center rounded-lg border border-[rgba(37,99,235,0.12)] bg-[#f4f8fd] text-primary transition-transform duration-200 ${
                      isOpen ? "rotate-45" : "rotate-0"
                    }`}
                  >
                    <LuPlus className="size-[15px]" strokeWidth={2.5} aria-hidden />
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 font-[family-name:var(--font-inter)] text-[15px] leading-[1.6] text-[var(--color-text-muted)]">
                      {item.q === "Private lessons or the group course?" ? (
                        <>
                          If your child needs more individual attention, flexibility, or a tailored pace, private may fit better. Otherwise{" "}
                          <Link
                            href="/kids"
                            className="font-semibold text-[#2563eb] underline-offset-2 hover:underline"
                          >
                            the Kids English Course
                          </Link>{" "}
                          is usually the stronger main path.
                        </>
                      ) : item.q === "Not sure of your child's level?" ? (
                        <>
                          Start with the free level test, or use{" "}
                          <Link href="#" className="font-semibold text-[#2563eb] underline-offset-2 hover:underline">
                            Get Started
                          </Link>
                          .
                        </>
                      ) : (
                        item.a
                      )}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </PageRail>
    </section>
  );
}
