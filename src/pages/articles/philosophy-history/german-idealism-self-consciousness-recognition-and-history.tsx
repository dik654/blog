import type { ReactNode } from "react";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import DeskRuleViz from "./german-idealism-self-consciousness-recognition-and-history/viz/DeskRuleViz";
import {
  PH_GID_BOX,
  PH_GID_COMPARE,
  PH_GID_LIMITS,
  PH_GID_MECHANISM,
  PH_GID_NAMES,
  PH_GID_NEED,
  PH_GID_OVERVIEW,
  PH_GID_SOURCE,
  PH_GID_WORLD,
} from "./german-idealism-self-consciousness-recognition-and-history/viz/sections.shorts";
import { germanIdealismData as data } from "./philosophy-history-modern-expansion-data";

type SectionId = (typeof data.sections)[number]["id"];

const section = (id: SectionId) => data.sections.find((item) => item.id === id)!;

/** 절 끝의 다리 문장까지 한 절의 본문이다. */
function Body({ id, children }: { id: SectionId; children?: ReactNode }) {
  return (
    <>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        {section(id).paragraphs.map((paragraph) => <p key={paragraph} className={id === "overview" ? "text-lg leading-8" : "leading-8"}>{paragraph}</p>)}
      </div>
      {children}
      <p data-stage-bridge={id} className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">{section(id).bridge}</p>
    </>
  );
}

export default function GermanIdealismSelfConsciousnessRecognitionAndHistory() {
  const [idealism, recognition] = data.sources;
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section("overview").title}</h2>
        <ShortExplainer spec={PH_GID_OVERVIEW} />
        <Body id="overview" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section("black-box").title}</h2>
        <ShortExplainer spec={PH_GID_BOX} />
        <Body id="black-box">
          <FlowRail title={data.overviewFlow.title} steps={[...data.overviewFlow.steps]} />
        </Body>
      </section>

      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section("case").title}</h2>
        <DeskRuleViz />
        <Body id="case">
          <NumericPath title={data.numericCase.title} steps={[...data.numericCase.steps]} />
        </Body>
      </section>

      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section("picture").title}</h2>
        <ShortExplainer spec={PH_GID_WORLD} />
        <Body id="picture" />
      </section>

      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section("need").title}</h2>
        <ShortExplainer spec={PH_GID_NEED} />
        <Body id="need" />
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section("names").title}</h2>
        <ShortExplainer spec={PH_GID_NAMES} />
        <Body id="names">
          <TermBreakdown title={data.terms.title} items={[...data.terms.items]} />
        </Body>
      </section>

      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section("mechanism").title}</h2>
        <ShortExplainer spec={PH_GID_MECHANISM} />
        <Body id="mechanism" />
      </section>

      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section("source").title}</h2>
        <ShortExplainer spec={PH_GID_SOURCE} />
        <Body id="source">
          <SourceApplication source={idealism.source} excerpt={idealism.excerpt} application={idealism.application} />
          <CitationBlock source={idealism.citation} citeKey={1} href={idealism.href}>{idealism.note}</CitationBlock>
        </Body>
      </section>

      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section("comparison").title}</h2>
        <ShortExplainer spec={PH_GID_COMPARE} />
        <Body id="comparison">
          <SourceApplication source={recognition.source} excerpt={recognition.excerpt} application={recognition.application} />
          <CitationBlock source={recognition.citation} citeKey={2} href={recognition.href}>{recognition.note}</CitationBlock>
        </Body>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section("limits").title}</h2>
        <ShortExplainer spec={PH_GID_LIMITS} />
        <Body id="limits">
          <ReviewPrompts questions={[...data.review]} />
        </Body>
      </section>
    </div>
  );
}
