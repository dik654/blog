import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import { songMingConfucianismData as data } from "./philosophy-history-expansion-data";
import SampleBagsViz from "./song-ming-confucianism-pattern-heartmind-and-action/viz/SampleBagsViz";
import {
  SM_OVERVIEW_SHORT,
  SM_BLACKBOX_SHORT,
  SM_PICTURE_SHORT,
  SM_NEED_SHORT,
  SM_NAMES_SHORT,
  SM_MECHANISM_SHORT,
  SM_SOURCE_SHORT,
  SM_COMPARE_SHORT,
  SM_LIMITS_SHORT,
} from "./song-ming-confucianism-pattern-heartmind-and-action/viz/sections.shorts";

type Section = (typeof data.sections)[number];

function Prose({ section }: { section: Section }) {
  return (
    <div className="prose prose-neutral max-w-none dark:prose-invert">
      {section.paragraphs.map((paragraph) => (
        <p key={paragraph} className={section.id === "overview" ? "text-lg leading-8" : "leading-8"}>
          {paragraph}
        </p>
      ))}
    </div>
  );
}

function Bridge({ section }: { section: Section }) {
  return (
    <p data-stage-bridge={section.id} className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
      {section.bridge}
    </p>
  );
}

function SourceNote({ index }: { index: 0 | 1 }) {
  const item = data.sources[index];
  return (
    <>
      <SourceApplication source={item.source} excerpt={item.excerpt} application={item.application} />
      <CitationBlock source={item.citation} citeKey={index + 1} href={item.href}>
        {item.note}
      </CitationBlock>
    </>
  );
}

/** 절마다 h2 바로 아래에 그 절의 흐름 그림을 둔다. 본문 문장은 데이터 파일에 있다. */
export default function SongMingConfucianismPatternHeartmindAndAction() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level={data.sections[0].level} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{data.sections[0].title}</h2>
        <ShortExplainer spec={SM_OVERVIEW_SHORT} />
        <Prose section={data.sections[0]} />
        <Bridge section={data.sections[0]} />
      </section>
      <section id="black-box" data-teach-level={data.sections[1].level} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{data.sections[1].title}</h2>
        <ShortExplainer spec={SM_BLACKBOX_SHORT} />
        <Prose section={data.sections[1]} />
        <FlowRail title={data.overviewFlow.title} steps={[...data.overviewFlow.steps]} />
        <Bridge section={data.sections[1]} />
      </section>
      <section id="case" data-teach-level={data.sections[2].level} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{data.sections[2].title}</h2>
        <SampleBagsViz />
        <Prose section={data.sections[2]} />
        <NumericPath title={data.numericCase.title} steps={[...data.numericCase.steps]} />
        <Bridge section={data.sections[2]} />
      </section>
      <section id="picture" data-teach-level={data.sections[3].level} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{data.sections[3].title}</h2>
        <ShortExplainer spec={SM_PICTURE_SHORT} />
        <Prose section={data.sections[3]} />
        <Bridge section={data.sections[3]} />
      </section>
      <section id="need" data-teach-level={data.sections[4].level} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{data.sections[4].title}</h2>
        <ShortExplainer spec={SM_NEED_SHORT} />
        <Prose section={data.sections[4]} />
        <Bridge section={data.sections[4]} />
      </section>
      <section id="names" data-teach-level={data.sections[5].level} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{data.sections[5].title}</h2>
        <ShortExplainer spec={SM_NAMES_SHORT} />
        <Prose section={data.sections[5]} />
        <TermBreakdown title={data.terms.title} items={[...data.terms.items]} />
        <Bridge section={data.sections[5]} />
      </section>
      <section id="mechanism" data-teach-level={data.sections[6].level} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{data.sections[6].title}</h2>
        <ShortExplainer spec={SM_MECHANISM_SHORT} />
        <Prose section={data.sections[6]} />
        <Bridge section={data.sections[6]} />
      </section>
      <section id="source" data-teach-level={data.sections[7].level} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{data.sections[7].title}</h2>
        <ShortExplainer spec={SM_SOURCE_SHORT} />
        <Prose section={data.sections[7]} />
        <SourceNote index={0} />
        <Bridge section={data.sections[7]} />
      </section>
      <section id="comparison" data-teach-level={data.sections[8].level} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{data.sections[8].title}</h2>
        <ShortExplainer spec={SM_COMPARE_SHORT} />
        <Prose section={data.sections[8]} />
        <SourceNote index={1} />
        <Bridge section={data.sections[8]} />
      </section>
      <section id="limits" data-teach-level={data.sections[9].level} className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{data.sections[9].title}</h2>
        <ShortExplainer spec={SM_LIMITS_SHORT} />
        <Prose section={data.sections[9]} />
        <ReviewPrompts questions={[...data.review]} />
        <Bridge section={data.sections[9]} />
      </section>
    </div>
  );
}
