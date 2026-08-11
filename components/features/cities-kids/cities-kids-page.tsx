import Link from "next/link";
import {
  LuArrowRight,
  LuChevronDown,
} from "react-icons/lu";
import { Button } from "@/components/core/button";
import { PageRail } from "@/components/core/page-rail";
import { SplitText, SUB_SPLIT } from "@/components/core/split-text";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CitiesKidsBenefitCards } from "@/components/features/cities-kids/cities-kids-benefit-cards";
import { CitiesKidsConnectedClassroom } from "@/components/features/cities-kids/cities-kids-connected-classroom";
import { CitiesKidsGrid } from "@/components/features/cities-kids/cities-kids-grid";
import { CitiesKidsInteractiveHero } from "@/components/features/cities-kids/cities-kids-interactive-hero";
import { CitiesKidsProcess } from "@/components/features/cities-kids/cities-kids-process";
import { CitiesKidsStandardCards } from "@/components/features/cities-kids/cities-kids-standard-cards";

const START_HREF = "/groupe_kids";
const TALK_HREF = "mailto:hello@bridgeway.md";

const cities = [
  {
    name: "Chișinău",
    kicker: "No extra commute",
    copy: "A clear, calm English path that fits around a busy family week, without adding another journey across the city.",
  },
  {
    name: "Bălți",
    kicker: "The same strong standard",
    copy: "Children can join the same structured online course from home, without settling for whichever option happens to be closest.",
  },
  {
    name: "Ungheni",
    kicker: "More time for learning",
    copy: "A stronger course structure without extra travel, wasted time, or lower expectations.",
  },
  {
    name: "Tiraspol",
    kicker: "Clearer continuity",
    copy: "Live, small-group English with a steady weekly rhythm and a process that makes sense from the start.",
  },
  {
    name: "Cahul",
    kicker: "Easy to follow",
    copy: "A more visible, organised English course parents can trust all without building travel around every lesson.",
  },
  {
    name: "Comrat",
    kicker: "Strong foundations",
    copy: "Children join from home and follow the same route designed to build confidence and foundations properly.",
  },
  {
    name: "Bender",
    kicker: "Access from home",
    copy: "The same Bridgeway structure, small-group logic, and better start in English without relying on a nearby school.",
  },
] as const;

const faqs = [
  ["Does my child need to live in Chișinău to join?", "No. Bridgeway’s kids course is online, so children can join from across Moldova."],
  ["Are the classes live?", "Yes. The course is built around live online teaching with a teacher and a small group."],
  ["How long is the course?", "The core Kids English Course runs for 8 weeks, with 3 live classes per week."],
  ["How big are the groups?", "Groups are kept small, with 5–8 students, so participation feels manageable and personal."],
  ["How much does it cost?", "The 8-week Kids English Course costs 2990 MDL."],
  ["How do you choose the right group?", "Placement is based on your child’s age, level, and the best-fit group available."],
] as const;

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div className={`ck-eyebrow ${dark ? "ck-eyebrow--dark" : ""}`}>
      <span />
      {children}
    </div>
  );
}

function Ctas({ dark = false, centered = false }: { dark?: boolean; centered?: boolean }) {
  return (
    <div className={`ck-ctas flex flex-wrap gap-3.5 ${centered ? "justify-center" : ""}`}>
      <Button href={START_HREF}>Get Started</Button>
      <Button href={TALK_HREF} variant="ghost" dark={dark}>
        Talk to Us
      </Button>
    </div>
  );
}

function AnimatedSectionTitle({
  lines,
  textAlign = "left",
}: {
  lines: readonly string[];
  textAlign?: "left" | "center";
}) {
  return (
    <h2 aria-label={lines.join(" ")}>
      {lines.map((line, index) => (
        <SplitText
          key={`${index}-${line}`}
          tag="span"
          text={line}
          textAlign={textAlign}
          className="ck-section-title__split"
          splitType="chars"
          delay={27}
          duration={0.86}
          ease="power3.out"
          from={{ opacity: 0, y: 44, filter: "blur(12px)" }}
          to={{ opacity: 1, y: 0, filter: "blur(0px)", delay: index * 0.14 }}
          threshold={0.12}
          rootMargin="-40px"
        />
      ))}
    </h2>
  );
}

function AnimatedSectionSubtitle({
  children,
  className = "",
  textAlign = "left",
  delay,
  duration,
}: {
  children: string;
  className?: string;
  textAlign?: "left" | "center" | "right";
  delay?: number;
  duration?: number;
}) {
  return (
    <SplitText
      {...SUB_SPLIT}
      tag="p"
      text={children}
      textAlign={textAlign}
      className={`!block ${className}`}
      delay={delay ?? SUB_SPLIT.delay}
      duration={duration ?? SUB_SPLIT.duration}
    />
  );
}

export function CitiesKidsPage() {
  return (
    <main className="ck-page">
      <section className="ck-hero ck-hero--interactive">
        <div className="ck-hero__header"><SiteHeader theme="light" /></div>
        <PageRail className="ck-hero__rail ck-hero__rail--showcase">
          <CitiesKidsInteractiveHero />
        </PageRail>
      </section>

      <CitiesKidsConnectedClassroom />

      <section className="ck-cities">
        <PageRail>
          <div className="ck-section-head">
            <Eyebrow>Cities across Moldova</Eyebrow>
            <AnimatedSectionTitle lines={["The same Bridgeway standard,", "made to feel close to home."]} />
            <AnimatedSectionSubtitle>The course stays online. The teaching, placement, and support stay the same.</AnimatedSectionSubtitle>
          </div>
          <CitiesKidsGrid cities={cities} startHref={START_HREF} />
          <aside className="ck-anywhere">
            <div className="ck-anywhere__copy">
              <span className="ck-anywhere__label">Anywhere in Moldova</span>
              <p>Your child can join from home, wherever you live.</p>
            </div>
            <Link href={START_HREF}>Check availability <LuArrowRight aria-hidden /></Link>
          </aside>
        </PageRail>
      </section>

      <section className="ck-benefits">
        <div className="ck-benefits__glow" aria-hidden />
        <PageRail>
          <div className="ck-section-head ck-section-head--dark">
            <Eyebrow dark>Why it works</Eyebrow>
            <AnimatedSectionTitle lines={["Not more English activity.", "A course that holds together."]} />
            <AnimatedSectionSubtitle>Online learning works when it removes friction without lowering the standard.</AnimatedSectionSubtitle>
          </div>
          <CitiesKidsBenefitCards />
          <div className="mt-10"><Ctas dark /></div>
        </PageRail>
      </section>

      <CitiesKidsProcess />

      <section className="ck-standard">
        <PageRail>
          <div className="ck-standard__top">
            <div>
              <Eyebrow dark>Built for children</Eyebrow>
              <AnimatedSectionTitle lines={["Online is the format.", "Structure is the difference."]} />
            </div>
            <AnimatedSectionSubtitle delay={8} duration={0.45}>A weak children’s course does not become strong just because it is online. The group still has to fit. The pace still has to make sense. Parents still need visibility.</AnimatedSectionSubtitle>
          </div>
          <CitiesKidsStandardCards />
        </PageRail>
      </section>

      <section className="ck-faq">
        <PageRail>
          <div className="ck-faq__layout">
            <div className="ck-faq__intro">
              <Eyebrow>Clear answers</Eyebrow>
              <AnimatedSectionTitle lines={["A few things parents usually ask."]} />
              <AnimatedSectionSubtitle delay={8} duration={0.45}>If the structure already feels right, you can move straight to Get Started.</AnimatedSectionSubtitle>
              <Ctas />
            </div>
            <div className="ck-faq__list">
              {faqs.map(([question, answer], index) => (
                <details key={question} open={index === 0}>
                  <summary>{question}<LuChevronDown aria-hidden /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </PageRail>
      </section>

      <section className="ck-final" id="get-started">
        <div className="ck-final__planet" aria-hidden />
        <PageRail className="relative z-10 text-center">
          <Eyebrow dark>From anywhere in Moldova</Eyebrow>
          <AnimatedSectionTitle
            lines={["Give your child a stronger", "English path from home."]}
            textAlign="center"
          />
          <AnimatedSectionSubtitle textAlign="center" delay={8} duration={0.45}>If you want clearer structure, better group fit, and a course built properly from the beginning, start here.</AnimatedSectionSubtitle>
          <div className="mt-8"><Ctas dark centered /></div>
          <div className="ck-final__support">8-week course <span /> groups of 5–8 <span /> 2990 MDL <span /> 14-day refund policy</div>
        </PageRail>
      </section>

      <SiteFooter />
    </main>
  );
}
