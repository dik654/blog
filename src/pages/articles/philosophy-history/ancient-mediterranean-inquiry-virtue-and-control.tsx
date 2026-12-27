import type { ReactNode } from "react";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import SocratesWitnessViz from "./ancient-mediterranean-inquiry-virtue-and-control/viz/SocratesWitnessViz";
import TenHourThreeToolsViz from "./ancient-mediterranean-inquiry-virtue-and-control/viz/TenHourThreeToolsViz";
import {
  CASE_SPEC,
  COMPARE_SPEC,
  LIMITS_SPEC,
  NAMES_SPEC,
  NEED_SPEC,
  OVERVIEW_SPEC,
  PICTURE_SPEC,
  SOURCE_SPEC,
  TOOLS_SPEC,
} from "./ancient-mediterranean-inquiry-virtue-and-control/viz/sections.shorts";
import { ancientMediterraneanData as data } from "./philosophy-history-data";

const [overview, blackBox, caseSection, picture, need, names, mechanism, source, comparison, limits] = data.sections;

function Prose({ paragraphs, large = false }: { paragraphs: readonly string[]; large?: boolean }) {
  return (
    <div className="prose prose-neutral max-w-none dark:prose-invert">
      {paragraphs.map((paragraph) => <p key={paragraph} className={large ? "text-lg leading-8" : "leading-8"}>{paragraph}</p>)}
    </div>
  );
}

function Bridge({ id, children }: { id: string; children: ReactNode }) {
  return <p data-stage-bridge={id} className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">{children}</p>;
}

function Source({ index }: { index: 0 | 1 }) {
  const item = data.sources[index];
  return (
    <>
      <SourceApplication source={item.source} excerpt={item.excerpt} application={item.application} />
      <CitationBlock source={item.citation} citeKey={index + 1} href={item.href}>{item.note}</CitationBlock>
    </>
  );
}

export default function AncientMediterraneanInquiryVirtueAndControl() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level={overview.level} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{overview.title}</h2>
        <ShortExplainer spec={OVERVIEW_SPEC} />
        <Prose paragraphs={overview.paragraphs} large />
        <Bridge id="overview">{overview.bridge}</Bridge>
      </section>

      <section id="black-box" data-teach-level={blackBox.level} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{blackBox.title}</h2>
        <ShortExplainer spec={TOOLS_SPEC} />
        <Prose paragraphs={blackBox.paragraphs} />
        <FlowRail title={data.overviewFlow.title} steps={[...data.overviewFlow.steps]} />
        <Bridge id="black-box">{blackBox.bridge}</Bridge>
      </section>

      <section id="case" data-teach-level={caseSection.level} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{caseSection.title}</h2>
        <ShortExplainer spec={CASE_SPEC} />
        <Prose paragraphs={caseSection.paragraphs} />
        <NumericPath title={data.numericCase.title} steps={[...data.numericCase.steps]} />
        <Bridge id="case">{caseSection.bridge}</Bridge>
      </section>

      <section id="picture" data-teach-level={picture.level} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{picture.title}</h2>
        <ShortExplainer spec={PICTURE_SPEC} />
        <Prose paragraphs={picture.paragraphs} />
        <Bridge id="picture">{picture.bridge}</Bridge>
      </section>

      <section id="need" data-teach-level={need.level} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{need.title}</h2>
        <ShortExplainer spec={NEED_SPEC} />
        <SocratesWitnessViz />
        <Prose paragraphs={need.paragraphs} />
        <Bridge id="need">{need.bridge}</Bridge>
      </section>

      <section id="names" data-teach-level={names.level} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{names.title}</h2>
        <ShortExplainer spec={NAMES_SPEC} />
        <Prose paragraphs={names.paragraphs} />
        <TermBreakdown title={data.terms.title} items={[...data.terms.items]} />
        <Bridge id="names">{names.bridge}</Bridge>
      </section>

      <section id="mechanism" data-teach-level={mechanism.level} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{mechanism.title}</h2>
        <TenHourThreeToolsViz />
        <Prose paragraphs={mechanism.paragraphs} />
        <Bridge id="mechanism">{mechanism.bridge}</Bridge>
      </section>

      <section id="source" data-teach-level={source.level} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{source.title}</h2>
        <ShortExplainer spec={SOURCE_SPEC} />
        <Prose paragraphs={source.paragraphs} />
        <Source index={0} />
        <Bridge id="source">{source.bridge}</Bridge>
      </section>

      <section id="comparison" data-teach-level={comparison.level} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{comparison.title}</h2>
        <ShortExplainer spec={COMPARE_SPEC} />
        <Prose paragraphs={comparison.paragraphs} />
        <Source index={1} />
        <Bridge id="comparison">{comparison.bridge}</Bridge>
      </section>

      <section id="limits" data-teach-level={limits.level} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{limits.title}</h2>
        <ShortExplainer spec={LIMITS_SPEC} />
        <Prose paragraphs={limits.paragraphs} />
        <ReviewPrompts questions={[...data.review]} />
        <Bridge id="limits">{limits.bridge}</Bridge>
      </section>
    </div>
  );
}
