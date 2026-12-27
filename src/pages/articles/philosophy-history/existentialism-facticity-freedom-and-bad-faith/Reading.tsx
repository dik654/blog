import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ReviewPrompts from "../../world-systems/ReviewPrompts";
import SourceApplication from "../../world-systems/SourceApplication";
import { data } from "./data";
import { Bridge, Prose } from "./parts";
import BadFaithViz from "./viz/BadFaithViz";
import ChangeRouteViz from "./viz/ChangeRouteViz";
import { PH_EXI_COMPARISON, PH_EXI_LIMITS, PH_EXI_SOURCE } from "./viz/sections.shorts";

const section = (id: string) => data.sections.find((item) => item.id === id)!;

export default function Reading() {
  return (
    <>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section("names").title}</h2>
        <BadFaithViz />
        <Prose paragraphs={section("names").paragraphs} />
        <TermBreakdown title={data.terms.title} items={[...data.terms.items]} />
        <Bridge id="names">{section("names").bridge}</Bridge>
      </section>

      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section("mechanism").title}</h2>
        <ChangeRouteViz />
        <Prose paragraphs={section("mechanism").paragraphs} />
        <Bridge id="mechanism">{section("mechanism").bridge}</Bridge>
      </section>

      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section("source").title}</h2>
        <ShortExplainer spec={PH_EXI_SOURCE} />
        <Prose paragraphs={section("source").paragraphs} />
        <SourceApplication source={data.sources[0].source} excerpt={data.sources[0].excerpt} application={data.sources[0].application} />
        <CitationBlock source={data.sources[0].citation} citeKey={1} href={data.sources[0].href}>{data.sources[0].note}</CitationBlock>
        <Bridge id="source">{section("source").bridge}</Bridge>
      </section>

      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section("comparison").title}</h2>
        <ShortExplainer spec={PH_EXI_COMPARISON} />
        <Prose paragraphs={section("comparison").paragraphs} />
        <SourceApplication source={data.sources[1].source} excerpt={data.sources[1].excerpt} application={data.sources[1].application} />
        <CitationBlock source={data.sources[1].citation} citeKey={2} href={data.sources[1].href}>{data.sources[1].note}</CitationBlock>
        <Bridge id="comparison">{section("comparison").bridge}</Bridge>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section("limits").title}</h2>
        <ShortExplainer spec={PH_EXI_LIMITS} />
        <Prose paragraphs={section("limits").paragraphs} />
        <ReviewPrompts questions={[...data.review]} />
        <Bridge id="limits">{section("limits").bridge}</Bridge>
      </section>
    </>
  );
}
