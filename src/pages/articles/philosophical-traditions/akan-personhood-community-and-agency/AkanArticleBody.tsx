import { CitationBlock } from "@/components/ui/citation";
import TermBreakdown from "@/components/articles/term-breakdown";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../../world-systems/FlowRail";
import NumericPath from "../../world-systems/NumericPath";
import ReviewPrompts from "../../world-systems/ReviewPrompts";
import SourceApplication from "../../world-systems/SourceApplication";
import type { TraditionArticleData } from "../TraditionArticle";
import HoursGridViz from "./viz/HoursGridViz";
import PersonhoodContrastViz from "./viz/PersonhoodContrastViz";
import TwoWayLoopViz from "./viz/TwoWayLoopViz";
import ZeroHoursBranchViz from "./viz/ZeroHoursBranchViz";
import { AKAN_OVERVIEW, AKAN_LAYERS, AKAN_NEED, AKAN_NAMES, AKAN_COMPARE, AKAN_LIMITS } from "./viz/sections.shorts";

function Paragraphs({ items, lead }: { items: readonly string[]; lead?: boolean }) {
  return (
    <div className="prose prose-neutral max-w-none dark:prose-invert">
      {items.map((paragraph) => <p key={paragraph} className={lead ? "text-lg leading-8" : "leading-8"}>{paragraph}</p>)}
    </div>
  );
}

function Bridge({ id, text }: { id: string; text: string }) {
  return <p data-stage-bridge={id} className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">{text}</p>;
}

/** 절마다 <section id>를 직접 펼치고 h2 바로 아래에 그 절의 흐름 그림을 둡니다. 모양은 LessonSection과 같습니다. */
export default function AkanArticleBody({ data }: { data: TraditionArticleData }) {
  const level = (i: number) => data.sections[i].level;
  const title = (i: number) => data.sections[i].title;
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level={level(0)} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{title(0)}</h2>
        <div className="my-6"><ShortExplainer spec={AKAN_OVERVIEW} /></div>
        <Paragraphs items={data.sections[0].paragraphs} lead />
        <Bridge id="overview" text={data.sections[0].bridge} />
      </section>
      <section id="black-box" data-teach-level={level(1)} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{title(1)}</h2>
        <div className="my-6"><ShortExplainer spec={AKAN_LAYERS} /></div>
        <Paragraphs items={data.sections[1].paragraphs} />
        <FlowRail title={data.overviewFlow.title} steps={[...data.overviewFlow.steps]} />
        <Bridge id="black-box" text={data.sections[1].bridge} />
      </section>
      <section id="case" data-teach-level={level(2)} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{title(2)}</h2>
        <HoursGridViz />
        <Paragraphs items={data.sections[2].paragraphs} />
        <NumericPath title={data.numericCase.title} steps={[...data.numericCase.steps]} />
        <Bridge id="case" text={data.sections[2].bridge} />
      </section>
      <section id="picture" data-teach-level={level(3)} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{title(3)}</h2>
        <TwoWayLoopViz />
        <Paragraphs items={data.sections[3].paragraphs} />
        <Bridge id="picture" text={data.sections[3].bridge} />
      </section>
      <section id="need" data-teach-level={level(4)} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{title(4)}</h2>
        <div className="my-6"><ShortExplainer spec={AKAN_NEED} /></div>
        <Paragraphs items={data.sections[4].paragraphs} />
        <Bridge id="need" text={data.sections[4].bridge} />
      </section>
      <section id="names" data-teach-level={level(5)} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{title(5)}</h2>
        <div className="my-6"><ShortExplainer spec={AKAN_NAMES} /></div>
        <Paragraphs items={data.sections[5].paragraphs} />
        <TermBreakdown title={data.terms.title} items={[...data.terms.items]} />
        <Bridge id="names" text={data.sections[5].bridge} />
      </section>
      <section id="mechanism" data-teach-level={level(6)} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{title(6)}</h2>
        <ZeroHoursBranchViz />
        <Paragraphs items={data.sections[6].paragraphs} />
        <Bridge id="mechanism" text={data.sections[6].bridge} />
      </section>
      <section id="source" data-teach-level={level(7)} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{title(7)}</h2>
        <PersonhoodContrastViz />
        <Paragraphs items={data.sections[7].paragraphs} />
        <SourceApplication source={data.sources[0].source} excerpt={data.sources[0].excerpt} application={data.sources[0].application} />
        <CitationBlock source={data.sources[0].citation} citeKey={1} href={data.sources[0].href}>{data.sources[0].note}</CitationBlock>
        <Bridge id="source" text={data.sections[7].bridge} />
      </section>
      <section id="comparison" data-teach-level={level(8)} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{title(8)}</h2>
        <div className="my-6"><ShortExplainer spec={AKAN_COMPARE} /></div>
        <Paragraphs items={data.sections[8].paragraphs} />
        <SourceApplication source={data.sources[1].source} excerpt={data.sources[1].excerpt} application={data.sources[1].application} />
        <CitationBlock source={data.sources[1].citation} citeKey={2} href={data.sources[1].href}>{data.sources[1].note}</CitationBlock>
        <Bridge id="comparison" text={data.sections[8].bridge} />
      </section>
      <section id="limits" data-teach-level={level(9)} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{title(9)}</h2>
        <div className="my-6"><ShortExplainer spec={AKAN_LIMITS} /></div>
        <Paragraphs items={data.sections[9].paragraphs} />
        <ReviewPrompts questions={[...data.review]} />
        <Bridge id="limits" text={data.sections[9].bridge} />
      </section>
    </div>
  );
}
