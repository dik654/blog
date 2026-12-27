import type { ReactNode } from "react";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import FourRecordsSortViz from "./classical-india-pramana-self-and-liberation/viz/FourRecordsSortViz";
import IndependenceCheckViz from "./classical-india-pramana-self-and-liberation/viz/IndependenceCheckViz";
import TextTransmissionViz from "./classical-india-pramana-self-and-liberation/viz/TextTransmissionViz";
import {
  BLACK_BOX_SPEC,
  COMPARISON_SPEC,
  LIMITS_SPEC,
  NEED_SPEC,
  OVERVIEW_SPEC,
  PICTURE_SPEC,
  SOURCE_SPEC,
} from "./classical-india-pramana-self-and-liberation/viz/sections.shorts";
import { classicalIndiaData as data } from "./philosophy-history-data";

const sectionOf = (id: string) => data.sections.find((item) => item.id === id)!;

/** 절 머리: 제목 바로 아래에 그 절의 그림이 온다. */
function SectionHead({ id, figure }: { id: string; figure: ReactNode }) {
  return (
    <>
      <h2 className="mb-6 text-2xl font-bold">{sectionOf(id).title}</h2>
      {figure}
    </>
  );
}

/** 설명 → 비교·참조 자료 → 다음 절로 넘기는 한 문장. */
function SectionBody({ id, children }: { id: string; children?: ReactNode }) {
  const section = sectionOf(id);
  return (
    <>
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

export default function ClassicalIndiaPramanaSelfAndLiberation() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <SectionHead id="overview" figure={<ShortExplainer spec={OVERVIEW_SPEC} />} />
        <SectionBody id="overview" />
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <SectionHead id="black-box" figure={<ShortExplainer spec={BLACK_BOX_SPEC} />} />
        <SectionBody id="black-box">
          <FlowRail title={data.overviewFlow.title} steps={[...data.overviewFlow.steps]} />
        </SectionBody>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <SectionHead id="case" figure={<FourRecordsSortViz />} />
        <SectionBody id="case">
          <NumericPath title={data.numericCase.title} steps={[...data.numericCase.steps]} />
        </SectionBody>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <SectionHead id="picture" figure={<ShortExplainer spec={PICTURE_SPEC} />} />
        <SectionBody id="picture" />
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <SectionHead id="need" figure={<ShortExplainer spec={NEED_SPEC} />} />
        <SectionBody id="need" />
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <SectionHead id="names" figure={<TextTransmissionViz />} />
        <SectionBody id="names">
          <TermBreakdown title={data.terms.title} items={[...data.terms.items]} />
        </SectionBody>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <SectionHead id="mechanism" figure={<IndependenceCheckViz />} />
        <SectionBody id="mechanism" />
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <SectionHead id="source" figure={<ShortExplainer spec={SOURCE_SPEC} />} />
        <SectionBody id="source">
          <Source index={0} />
        </SectionBody>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <SectionHead id="comparison" figure={<ShortExplainer spec={COMPARISON_SPEC} />} />
        <SectionBody id="comparison">
          <Source index={1} />
        </SectionBody>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <SectionHead id="limits" figure={<ShortExplainer spec={LIMITS_SPEC} />} />
        <SectionBody id="limits">
          <ReviewPrompts questions={[...data.review]} />
        </SectionBody>
      </section>
    </div>
  );
}
