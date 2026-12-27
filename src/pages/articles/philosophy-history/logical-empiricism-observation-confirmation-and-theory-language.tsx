import ShortExplainer from "@/components/viz/ShortExplainer";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import CalibrationLedgerViz from "./logical-empiricism-observation-confirmation-and-theory-language/viz/CalibrationLedgerViz";
import PremiseBundleViz from "./logical-empiricism-observation-confirmation-and-theory-language/viz/PremiseBundleViz";
import {
  LE_COMPARISON_SHORT,
  LE_LIMITS_SHORT,
  LE_MECHANISM_SHORT,
  LE_NAMES_SHORT,
  LE_NEED_SHORT,
  LE_OVERVIEW_SHORT,
  LE_PICTURE_SHORT,
  LE_SOURCE_SHORT,
} from "./logical-empiricism-observation-confirmation-and-theory-language/viz/sections.shorts";
import type { PhilosophyHistoryArticleData } from "./PhilosophyHistoryArticle";
import { logicalEmpiricismData as data } from "./philosophy-history-modern-expansion-data";

const section = (index: number) => data.sections[index];

function Prose({ paragraphs, large = false }: { paragraphs: readonly string[]; large?: boolean }) {
  return (
    <div className="prose prose-neutral max-w-none dark:prose-invert">
      {paragraphs.map((paragraph) => <p key={paragraph} className={large ? "text-lg leading-8" : "leading-8"}>{paragraph}</p>)}
    </div>
  );
}

function Bridge({ id, text }: { id: string; text: string }) {
  return <p data-stage-bridge={id} className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">{text}</p>;
}

function SourceBlock({ source, citeKey }: { source: PhilosophyHistoryArticleData["sources"][number]; citeKey: number }) {
  return (
    <>
      <SourceApplication source={source.source} excerpt={source.excerpt} application={source.application} />
      <CitationBlock source={source.citation} citeKey={citeKey} href={source.href}>{source.note}</CitationBlock>
    </>
  );
}

// 절은 글 머리 감사가 id를 읽을 수 있게 여기에서 직접 펼친다. 모양은 LessonSection과 같다.
export default function LogicalEmpiricismObservationConfirmationAndTheoryLanguage() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section(0).title}</h2>
        <ShortExplainer spec={LE_OVERVIEW_SHORT} />
        <Prose paragraphs={section(0).paragraphs} large />
        <Bridge id="overview" text={section(0).bridge} />
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section(1).title}</h2>
        <PremiseBundleViz />
        <Prose paragraphs={section(1).paragraphs} />
        <FlowRail title={data.overviewFlow.title} steps={[...data.overviewFlow.steps]} />
        <Bridge id="black-box" text={section(1).bridge} />
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section(2).title}</h2>
        <CalibrationLedgerViz />
        <Prose paragraphs={section(2).paragraphs} />
        <NumericPath title={data.numericCase.title} steps={[...data.numericCase.steps]} />
        <Bridge id="case" text={section(2).bridge} />
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section(3).title}</h2>
        <ShortExplainer spec={LE_PICTURE_SHORT} />
        <Prose paragraphs={section(3).paragraphs} />
        <Bridge id="picture" text={section(3).bridge} />
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section(4).title}</h2>
        <ShortExplainer spec={LE_NEED_SHORT} />
        <Prose paragraphs={section(4).paragraphs} />
        <Bridge id="need" text={section(4).bridge} />
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section(5).title}</h2>
        <ShortExplainer spec={LE_NAMES_SHORT} />
        <Prose paragraphs={section(5).paragraphs} />
        <TermBreakdown title={data.terms.title} items={[...data.terms.items]} />
        <Bridge id="names" text={section(5).bridge} />
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section(6).title}</h2>
        <ShortExplainer spec={LE_MECHANISM_SHORT} />
        <Prose paragraphs={section(6).paragraphs} />
        <Bridge id="mechanism" text={section(6).bridge} />
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section(7).title}</h2>
        <ShortExplainer spec={LE_SOURCE_SHORT} />
        <Prose paragraphs={section(7).paragraphs} />
        <SourceBlock source={data.sources[0]} citeKey={1} />
        <Bridge id="source" text={section(7).bridge} />
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section(8).title}</h2>
        <ShortExplainer spec={LE_COMPARISON_SHORT} />
        <Prose paragraphs={section(8).paragraphs} />
        <SourceBlock source={data.sources[1]} citeKey={2} />
        <Bridge id="comparison" text={section(8).bridge} />
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section(9).title}</h2>
        <ShortExplainer spec={LE_LIMITS_SHORT} />
        <Prose paragraphs={section(9).paragraphs} />
        <ReviewPrompts questions={[...data.review]} />
        <Bridge id="limits" text={section(9).bridge} />
      </section>
    </div>
  );
}
