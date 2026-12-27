import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import { numericCase, overviewFlow, review, sections, sources, terms } from "./early-modern-india-new-nyaya-analysis-and-language/data";
import MarkerMismatchViz from "./early-modern-india-new-nyaya-analysis-and-language/viz/MarkerMismatchViz";
import PlotNarrowingViz from "./early-modern-india-new-nyaya-analysis-and-language/viz/PlotNarrowingViz";
import {
  PH_NYAYA_BOX,
  PH_NYAYA_COMPARE,
  PH_NYAYA_LIMITS,
  PH_NYAYA_MECHANISM,
  PH_NYAYA_NAMES,
  PH_NYAYA_NEED,
  PH_NYAYA_OVERVIEW,
  PH_NYAYA_SCHOOL,
  PH_NYAYA_SOURCE,
} from "./early-modern-india-new-nyaya-analysis-and-language/viz/sections.shorts";

function Prose({ paragraphs, lead = false }: { paragraphs: readonly string[]; lead?: boolean }) {
  return (
    <div className="prose prose-neutral max-w-none dark:prose-invert">
      {paragraphs.map((paragraph) => <p key={paragraph} className={lead ? "text-lg leading-8" : "leading-8"}>{paragraph}</p>)}
    </div>
  );
}

function Bridge({ id, children }: { id: string; children: string }) {
  return <p data-stage-bridge={id} className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">{children}</p>;
}

export default function EarlyModernIndiaNewNyayaAnalysisAndLanguage() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{sections.overview.title}</h2>
        <ShortExplainer spec={PH_NYAYA_OVERVIEW} />
        <Prose paragraphs={sections.overview.paragraphs} lead />
        <Bridge id="overview">{sections.overview.bridge}</Bridge>
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{sections.blackBox.title}</h2>
        <ShortExplainer spec={PH_NYAYA_BOX} />
        <Prose paragraphs={sections.blackBox.paragraphs} />
        <FlowRail title={overviewFlow.title} steps={overviewFlow.steps} />
        <Bridge id="black-box">{sections.blackBox.bridge}</Bridge>
      </section>

      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{sections.case.title}</h2>
        <PlotNarrowingViz />
        <Prose paragraphs={sections.case.paragraphs} />
        <NumericPath title={numericCase.title} steps={numericCase.steps} />
        <Bridge id="case">{sections.case.bridge}</Bridge>
      </section>

      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{sections.picture.title}</h2>
        <ShortExplainer spec={PH_NYAYA_SCHOOL} />
        <Prose paragraphs={sections.picture.paragraphs} />
        <Bridge id="picture">{sections.picture.bridge}</Bridge>
      </section>

      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{sections.need.title}</h2>
        <ShortExplainer spec={PH_NYAYA_NEED} />
        <Prose paragraphs={sections.need.paragraphs} />
        <Bridge id="need">{sections.need.bridge}</Bridge>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{sections.names.title}</h2>
        <ShortExplainer spec={PH_NYAYA_NAMES} />
        <Prose paragraphs={sections.names.paragraphs} />
        <TermBreakdown title={terms.title} items={terms.items} />
        <Bridge id="names">{sections.names.bridge}</Bridge>
      </section>

      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{sections.mechanism.title}</h2>
        <ShortExplainer spec={PH_NYAYA_MECHANISM} />
        <Prose paragraphs={sections.mechanism.paragraphs.slice(0, 1)} />
        <MarkerMismatchViz />
        <Prose paragraphs={sections.mechanism.paragraphs.slice(1)} />
        <Bridge id="mechanism">{sections.mechanism.bridge}</Bridge>
      </section>

      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{sections.source.title}</h2>
        <ShortExplainer spec={PH_NYAYA_SOURCE} />
        <Prose paragraphs={sections.source.paragraphs} />
        <SourceApplication source={sources[0].source} excerpt={sources[0].excerpt} application={sources[0].application} />
        <CitationBlock source={sources[0].citation} citeKey={1} href={sources[0].href}>{sources[0].note}</CitationBlock>
        <Bridge id="source">{sections.source.bridge}</Bridge>
      </section>

      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{sections.comparison.title}</h2>
        <ShortExplainer spec={PH_NYAYA_COMPARE} />
        <Prose paragraphs={sections.comparison.paragraphs} />
        <SourceApplication source={sources[1].source} excerpt={sources[1].excerpt} application={sources[1].application} />
        <CitationBlock source={sources[1].citation} citeKey={2} href={sources[1].href}>{sources[1].note}</CitationBlock>
        <Bridge id="comparison">{sections.comparison.bridge}</Bridge>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{sections.limits.title}</h2>
        <ShortExplainer spec={PH_NYAYA_LIMITS} />
        <Prose paragraphs={sections.limits.paragraphs} />
        <ReviewPrompts questions={review} />
        <Bridge id="limits">{sections.limits.bridge}</Bridge>
      </section>
    </div>
  );
}
