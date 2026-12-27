import type { ReactNode } from "react";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import TwoBranchesViz from "./islamic-philosophy-translation-illumination-and-being/viz/TwoBranchesViz";
import {
  BLACK_BOX_SPEC,
  CASE_SPEC,
  COMPARISON_SPEC,
  LIMITS_SPEC,
  MECHANISM_SPEC,
  NAMES_SPEC,
  NEED_SPEC,
  OVERVIEW_SPEC,
  SOURCE_SPEC,
} from "./islamic-philosophy-translation-illumination-and-being/viz/sections.shorts";
import { islamicPhilosophyDevelopmentData as data } from "./philosophy-history-data";

/** 절 하나: 제목 → 절 머리 그림 → 설명 → 비교·참조 자료 → 다음 절로 넘기는 한 문장. */
function Body({ id, head, children }: { id: string; head: ReactNode; children?: ReactNode }) {
  const section = data.sections.find((item) => item.id === id)!;
  return (
    <>
      <h2 className="mb-6 text-2xl font-bold">{section.title}</h2>
      {head}
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        {section.paragraphs.map((paragraph) => (
          <p key={paragraph} className={id === "overview" ? "text-lg leading-8" : "leading-8"}>
            {paragraph}
          </p>
        ))}
      </div>
      {children}
      <p data-stage-bridge={id} className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
        {section.bridge}
      </p>
    </>
  );
}

function Source({ index }: { index: 0 | 1 }) {
  const source = data.sources[index];
  return (
    <>
      <SourceApplication source={source.source} excerpt={source.excerpt} application={source.application} />
      <CitationBlock source={source.citation} citeKey={index + 1} href={source.href}>
        {source.note}
      </CitationBlock>
    </>
  );
}

export default function IslamicPhilosophyTranslationIlluminationAndBeing() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <Body id="overview" head={<ShortExplainer spec={OVERVIEW_SPEC} />} />
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <Body id="black-box" head={<ShortExplainer spec={BLACK_BOX_SPEC} />}>
          <FlowRail title={data.overviewFlow.title} steps={[...data.overviewFlow.steps]} />
        </Body>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <Body id="case" head={<ShortExplainer spec={CASE_SPEC} />}>
          <NumericPath title={data.numericCase.title} steps={[...data.numericCase.steps]} />
        </Body>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <Body id="picture" head={<TwoBranchesViz />} />
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <Body id="need" head={<ShortExplainer spec={NEED_SPEC} />} />
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <Body id="names" head={<ShortExplainer spec={NAMES_SPEC} />}>
          <TermBreakdown title={data.terms.title} items={[...data.terms.items]} />
        </Body>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <Body id="mechanism" head={<ShortExplainer spec={MECHANISM_SPEC} />} />
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <Body id="source" head={<ShortExplainer spec={SOURCE_SPEC} />}>
          <Source index={0} />
        </Body>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <Body id="comparison" head={<ShortExplainer spec={COMPARISON_SPEC} />}>
          <Source index={1} />
        </Body>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <Body id="limits" head={<ShortExplainer spec={LIMITS_SPEC} />}>
          <ReviewPrompts questions={[...data.review]} />
        </Body>
      </section>
    </div>
  );
}
