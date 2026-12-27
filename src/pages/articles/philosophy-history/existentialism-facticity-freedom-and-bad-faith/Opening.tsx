import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../../world-systems/FlowRail";
import NumericPath from "../../world-systems/NumericPath";
import { data } from "./data";
import { Bridge, Prose } from "./parts";
import DayLedgerViz from "./viz/DayLedgerViz";
import { PH_EXI_BOX, PH_EXI_NEED, PH_EXI_OVERVIEW, PH_EXI_PICTURE } from "./viz/sections.shorts";

const section = (id: string) => data.sections.find((item) => item.id === id)!;

export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section("overview").title}</h2>
        <ShortExplainer spec={PH_EXI_OVERVIEW} />
        <Prose paragraphs={section("overview").paragraphs} lead />
        <Bridge id="overview">{section("overview").bridge}</Bridge>
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section("black-box").title}</h2>
        <ShortExplainer spec={PH_EXI_BOX} />
        <Prose paragraphs={section("black-box").paragraphs} />
        <FlowRail title={data.overviewFlow.title} steps={[...data.overviewFlow.steps]} />
        <Bridge id="black-box">{section("black-box").bridge}</Bridge>
      </section>

      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section("case").title}</h2>
        <DayLedgerViz />
        <Prose paragraphs={section("case").paragraphs} />
        <NumericPath title={data.numericCase.title} steps={[...data.numericCase.steps]} />
        <Bridge id="case">{section("case").bridge}</Bridge>
      </section>

      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section("picture").title}</h2>
        <ShortExplainer spec={PH_EXI_PICTURE} />
        <Prose paragraphs={section("picture").paragraphs} />
        <Bridge id="picture">{section("picture").bridge}</Bridge>
      </section>

      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{section("need").title}</h2>
        <ShortExplainer spec={PH_EXI_NEED} />
        <Prose paragraphs={section("need").paragraphs} />
        <Bridge id="need">{section("need").bridge}</Bridge>
      </section>
    </>
  );
}
