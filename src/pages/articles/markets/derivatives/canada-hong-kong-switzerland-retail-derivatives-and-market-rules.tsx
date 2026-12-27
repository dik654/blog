import ShortExplainer from "@/components/viz/ShortExplainer";
import { LAW_OVERVI, LAW_BLACK, LAW_CASE, LAW_NEED, LAW_NAMES, LAW_MECHAN, LAW_SOURCE, LAW_COMPAR, LAW_LIMITS } from "./canada-hong-kong-switzerland-retail-derivatives-and-market-rules/viz/sectionHeads.shorts";
import LessonSection from "@/components/articles/lesson-section";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import FlowRail from "../../world-systems/FlowRail";
import NumericPath from "../../world-systems/NumericPath";
import ReviewPrompts from "../../world-systems/ReviewPrompts";
import SourceApplication from "../../world-systems/SourceApplication";
import JurisdictionBranchViz from "./canada-hong-kong-switzerland-retail-derivatives-and-market-rules/viz/JurisdictionBranchViz";
import { canadaHongKongSwitzerlandData } from "./derivative-operations-and-governance-data";

const SECTION_HEADS = {
  "overview": <ShortExplainer spec={LAW_OVERVI} />,
  "black-box": <ShortExplainer spec={LAW_BLACK} />,
  "case": <ShortExplainer spec={LAW_CASE} />,
  "picture": <JurisdictionBranchViz />,
  "need": <ShortExplainer spec={LAW_NEED} />,
  "names": <ShortExplainer spec={LAW_NAMES} />,
  "mechanism": <ShortExplainer spec={LAW_MECHAN} />,
  "source": <ShortExplainer spec={LAW_SOURCE} />,
  "comparison": <ShortExplainer spec={LAW_COMPAR} />,
  "limits": <ShortExplainer spec={LAW_LIMITS} />,
} as const;

function JurisdictionSources({
  data,
  section,
}: {
  data: typeof canadaHongKongSwitzerlandData;
  section: "source" | "comparison";
}) {
  const first = section === "source" ? 0 : 1;
  const sources = section === "source" ? data.sources.slice(0, 1) : data.sources.slice(1);
  return (
    <>
      {sources.map((source, index) => (
        <div key={source.href} className={index > 0 ? "mt-8" : undefined}>
          <SourceApplication source={source.source} excerpt={source.excerpt} application={source.application} />
          <CitationBlock source={source.citation} citeKey={first + index + 1} href={source.href}>{source.note}</CitationBlock>
        </div>
      ))}
    </>
  );
}

export default function CanadaHongKongSwitzerlandDerivativesArticle() {
  const { overviewFlow, numericCase, terms, review } = canadaHongKongSwitzerlandData;
  return (
    <div className="space-y-16">
      {canadaHongKongSwitzerlandData.sections.map((section) => (
        <LessonSection key={section.id} id={section.id} level={section.level} title={section.title} bridge={section.bridge}>
          {SECTION_HEADS[section.id]}
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className={section.id === "overview" ? "text-lg leading-8" : "leading-8"}>{paragraph}</p>
            ))}
          </div>
          {section.id === "black-box" ? <FlowRail title={overviewFlow.title} steps={[...overviewFlow.steps]} /> : null}
          {section.id === "case" ? <NumericPath title={numericCase.title} steps={[...numericCase.steps]} /> : null}
          {section.id === "names" ? <TermBreakdown title={terms.title} items={[...terms.items]} /> : null}
          {section.id === "source" || section.id === "comparison" ? (
            <JurisdictionSources data={canadaHongKongSwitzerlandData} section={section.id} />
          ) : null}
          {section.id === "limits" ? <ReviewPrompts questions={[...review]} /> : null}
        </LessonSection>
      ))}
    </div>
  );
}
