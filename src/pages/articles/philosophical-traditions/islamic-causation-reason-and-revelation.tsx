import { Fragment, type ReactNode } from "react";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import type { TraditionArticleData } from "./TraditionArticle";
import FourLayersViz from "./islamic-causation-reason-and-revelation/viz/FourLayersViz";
import GhazaliRoutesViz from "./islamic-causation-reason-and-revelation/viz/GhazaliRoutesViz";
import SeenVsNecessaryViz from "./islamic-causation-reason-and-revelation/viz/SeenVsNecessaryViz";
import TwoModelsViz from "./islamic-causation-reason-and-revelation/viz/TwoModelsViz";
import {
  IC_CASE_SHORT,
  IC_COMPARISON_SHORT,
  IC_LIMITS_SHORT,
  IC_NAMES_SHORT,
  IC_NEED_SHORT,
  IC_OVERVIEW_SHORT,
  IC_SOURCE_SHORT,
} from "./islamic-causation-reason-and-revelation/viz/section-flows.shorts";

const data: TraditionArticleData = {
  sections: [
    { id: "overview", level: "S", title: "1. 열 번 탄 솜을 보고 무엇까지 말할 수 있을까", bridge: "중세 이슬람 철학은 종교와 과학의 싸움에서 출발하지 않아도 읽을 수 있다. 되풀이한 관찰이 어디까지 말해 주는지를 먼저 묻는다.", paragraphs: [
      "같은 마른 솜에 불씨를 열 번 갖다 댔는데 열 번 모두 탔다고 해 보자. 우리는 불이 솜을 태운다고 말하고, 다음에도 탈 것이라 예상해 조심한다. 이런 예측 없이는 생활도 자연 탐구도 어렵다.",
      "그런데 열 번의 관찰이 불과 연소의 연결은 달리 일어날 수 없다는 논리적 필연까지 보여 줄까? 이것은 따로 따져야 할 문제다. 고전기 아랍어권의 칼람 신학자와 팔사파 철학자는 자연의 힘, 신의 행위, 인간이 원인을 아는 방식을 저마다 다르게 배치했다.",
    ] },
    { id: "black-box", level: "B", title: "2. 반복, 자연 원인, 필연성, 신의 행위", bridge: "관찰한 규칙과 필연이라는 해석이 갈렸으니, 불에서 연소까지 이어지는 말을 네 층으로 나눠 볼 차례다.", paragraphs: [
      "관찰 층에 남는 것은 불씨와 솜이 만날 때 연소가 되풀이됐다는 기록이다. 자연 인과 층은 불의 열과 솜의 성질이 연소를 만들어 낸다고 설명하고, 필연성 층은 한 걸음 더 나아가 필요한 조건이 모두 같다면 연소하지 않는 일이 불가능하다고 주장한다.",
      "신의 행위 층의 물음은 자연 사물의 힘이 신의 창조와 어떻게 함께 가능하냐는 것이다. 팔사파 안에서도 근접 원인과 궁극 원인을 함께 인정하는 방식이 달랐고, 칼람 안에서도 신의 전능과 인간 책임을 맞추는 답은 하나가 아니었다.",
    ] },
    { id: "case", level: "0", title: "3. 10번 탔다고 11번째도 반드시 탈까", bridge: "네 층을 실제 추론 장부에 올려 놓으면, 10회의 결과로 11회째에 관해 어떤 문장까지 만들 수 있는지가 보인다.", paragraphs: [
      "관찰표에는 성공 10, 실패 0이 적혀 있다. 같은 조건이라면 다음에도 연소할 것이라고 강하게 예상할 만한 자료다. 하지만 ‘11번째도 탈 가능성이 높다’, ‘불과 솜의 성질로 연소를 설명한다’, ‘11번째가 타지 않는 것은 형이상학적으로 불가능하다’는 서로 다른 세 주장이다.",
      "실제라면 습도·산소·온도·솜의 처리처럼 눈에 띄지 않은 조건부터 확인해야 한다. 모든 조건을 같게 했다고 전제하더라도, 자연 사물에 필연적인 인과력이 있는지 아니면 규칙적인 연속을 신이 매번 창조하는지는 관찰 횟수만으로 정해지지 않는다.",
    ] },
    { id: "picture", level: "1", title: "4. 함께 일어나는 규칙과 논리적 필연", bridge: "예측, 자연 설명, 형이상학적 필연을 나눴으니 알가잘리가 정확히 어디를 공격했는지 짚을 수 있다.", paragraphs: [
      "알가잘리는 불과 솜이 함께 놓이면 보통 탄다는 규칙을 관찰한다는 사실까지 부정하지는 않는다. 다만 우리가 직접 본 것은 두 사건의 결합이고, 그 결합이 불 자체의 본성 때문에 반드시 일어난다는 필연은 관찰로 보지 못했다고 주장한다.",
      "그는 신이 평소의 질서를 유지하기 때문에 예측과 기술이 가능하다고 보면서도 신에게 다른 결과를 만들 능력이 없다고 제한하지 않는다. 일상의 규칙성과 기적의 가능성을 한 설명 안에 두려는 시도인 셈이다.",
    ] },
    { id: "need", level: "2", title: "5. 자연과 신의 행위를 함께 설명한 두 전통", bridge: "규칙성은 인정하되 필연성은 따져 묻는 입장까지 왔다. 이제 논쟁에 뛰어든 전통을 두 진영의 구호보다 자세히 나눠 보자.", paragraphs: [
      "팔사파는 그리스 철학, 특히 아리스토텔레스의 원인론을 받아들여 고쳐 쓰면서 자연 사물의 원인을 아는 일을 학문의 핵심으로 삼았다. 이븐 시나는 자연적 원인과 신이라는 궁극 원인을 하나의 인과 질서 안에서 설명하려 했다.",
      "계시된 신학 명제를 이성적 논증으로 다룬 쪽이 칼람인데, 여기서는 신의 전능과 정의, 인간 책임을 논했다. 행위 능력을 설명하는 방식은 무타질라와 아슈아리 전통끼리도 달랐다. 그러니 ‘철학자는 이성을, 신학자는 믿음만 택했다’는 선으로는 나눌 수 없다.",
    ] },
    { id: "names", level: "3", title: "6. 팔사파·칼람·필연적 연결 논쟁이라는 이름", bridge: "두 전통 모두 논증을 썼지만 원인의 힘을 둔 자리는 달랐다. 세 이름을 불과 솜 사례에 붙여 본다.", paragraphs: [
      "팔사파는 그리스 철학을 아랍어로 번역하고 변형하며 논증과 자연 원인을 탐구한 철학 전통이고, 칼람은 신·세계·인간 행위를 합리적으로 논증한 사변 신학 전통이다. 필연적 연결 논쟁은 원인과 결과의 결합이 사물의 힘 때문에 달리 될 수 없는 것인지를 묻는다.",
      "팔사파와 칼람이라는 말은 특정한 사람이나 종교 집단에 붙은 고정된 이름이 아니라 논쟁 방법과 전통을 가리킨다. 한 사상가가 다른 전통의 개념을 가져다 비판하는 일도 있었고, 시대가 흐르며 경계도 바뀌었다.",
    ] },
    { id: "mechanism", level: "4", title: "7. 인과의 힘을 어디에 둘까: 불, 솜, 조건, 신", bridge: "전통에 이름을 붙였으니 같은 사건을 서로 다른 모형으로 그려 볼 수 있다. 다만 어느 모형도 실험 절차까지 저절로 정해 주지는 않는다.", paragraphs: [
      "자연 인과 모형에서는 불의 열과 솜의 가연성이 알맞은 조건에서 연소를 일으키는 가까운 원인이다. 그 조건을 산소라고 적은 것은 오늘날의 설명을 빌린 예이지 중세 논쟁의 용어가 아니다. 신은 이 질서와 존재의 궁극 원인이 될 수 있으며, 만들어진 사물에도 실제 인과 능력이 있다고 본다.",
      "우인론적 모형은 불과 솜의 접촉이 연소를 스스로 필연적으로 만들지 않고 신이 접촉과 연소 두 사건을 함께 창조한다고 본다. 젖은 솜이 왜 안 타는지는 두 모형 모두 조건을 조사할 수 있지만, 자연의 힘과 기적 가능성을 설명하는 형이상학은 서로 다르다.",
    ] },
    { id: "source", level: "5", title: "8. 『철학자들의 모순』이 겨냥한 연결", bridge: "같은 관찰 위에 다른 형이상학이 설 수 있다. 『철학자들의 모순』의 20개 논의 가운데 인과를 다룬 열일곱 번째 논의가 무엇을 어디까지 부정하는지 확인해 보자.", paragraphs: [
      "알가잘리는 원인이라 믿는 것과 결과라 믿는 것의 연결이 자기 안에서 필연적인 것은 아니라고 논한다. 불과 솜, 음식과 포만, 목 베임과 죽음 같은 짝을 들며, 함께 일어나는 두 사건은 신이 창조한다고 설명한다.",
      "그렇다고 경험에서 원인을 찾는 작업이 모두 무의미하다는 말은 아니다. 알가잘리도 평소의 질서와 인간의 예측을 설명해야 했다. 정확한 쟁점은 눈에 보인 동반을 자연물의 독립적이고 필연적인 힘이라고 확정할 수 있느냐에 있다.",
      "그래서 열일곱 번째 논의를 우인론 한 모형으로만 읽어서는 안 된다. Stanford 철학백과의 알가잘리 항목(§7, 2026-10-09 확인)은 그가 신이 결과를 직접 창조하는 길과 신이 만든 자연 사물을 거쳐 결과를 내는 2차 원인(secondary causality)의 길을 모두 열어 두었고, 적어도 두 가지 일관된 응답을 내놓는다고 정리한다. 7절의 두 모형은 알가잘리 바깥에서 맞선 두 진영이 아니라 그의 안에서도 함께 검토된 선택지이며, 그가 끝까지 거부한 것은 그 연결이 자기 안에서 필연적이라는 주장이다.",
    ] },
    { id: "comparison", level: "6", title: "9. 이븐 시나와 이븐 루시드의 자연 인과 옹호", bridge: "알가잘리가 부정한 대상은 규칙성 전체가 아니라 필연적 연결이었다. 반대편의 답도 하나로 뭉치지 않는다.", paragraphs: [
      "이븐 시나의 설명에서 자연 사물은 가까운 원인으로 작용하고, 존재와 인과 질서는 궁극 원인에 기댄다. 원인을 아는 일이 곧 사물을 아는 일이어서, 자연적 힘을 파악하려면 경험과 논증이 필요했다.",
      "이븐 루시드는 자연 사물의 고유 작용을 지워 버리면 지식도, 정의할 수 있는 본성도 무너진다며 알가잘리를 비판했다. 두 철학자가 그렇다고 신을 자연 설명에서 뺀 것은 아니다. 자연 원인과 신적 원인이 한 자리를 놓고 다투는 원인인지부터 생각이 달랐다.",
    ] },
    { id: "limits", level: "7", title: "10. 종교 대 과학, 쇠퇴라는 한 줄로 만들지 않기", bridge: "칼람과 팔사파의 안팎에는 여러 인과 모형이 있었다. 그러니 책 한 권의 승패로 역사 전체를 설명해서는 안 된다.", paragraphs: [
      "알가잘리 이후에도 천문학·의학·수학·철학·신학 연구는 여러 지역과 제도에서 이어졌다. 어느 시기에 과학 활동이 왜 달라졌는지 말하려면 후원, 학교, 정치, 전쟁, 교역, 문헌 이동 같은 조건을 별도 자료로 살펴야 한다.",
      "‘이슬람은 인과를 부정했다’거나 ‘한 철학자가 과학을 끝냈다’는 문장은 내부 논쟁과 후대 역사를 함께 지워 버린다. 여기서 다룬 것은 9~12세기를 중심으로 한 아랍어권 인과 논쟁의 입구일 뿐이며, 페르시아·오스만·남아시아의 후대 전개를 대신하지 않는다.",
    ] },
  ],
  overviewFlow: { title: "관찰에서 형이상학으로 가는 세 흐름", steps: [
    { actor: "관찰자", movement: "불과 솜의 결합과 연소를 되풀이해 기록한다.", receives: "10회 성공이라는 규칙성" },
    { actor: "자연 철학", movement: "열·가연성 같은 사물의 힘을 가까운 원인으로 설명한다.", receives: "예측과 자연 지식" },
    { actor: "인과 논쟁", movement: "자연의 힘과 신의 행위, 필연성이 어떤 관계인지 묻는다.", receives: "서로 다른 형이상학적 모형" },
  ] },
  numericCase: { title: "불과 솜의 10번 관찰과 11번째 예측", steps: [
    { label: "관찰", value: "10회", detail: "같은 듯한 조건에서 모두 연소" },
    { label: "실패", value: "0회", detail: "기록된 반례 없음" },
    { label: "예측", value: "11번째", detail: "탈 가능성이 높다고 기대" },
    { label: "남은 질문", value: "필연?", detail: "다른 결과가 불가능한지는 별도 주장" },
  ] },
  terms: { title: "아랍어권 인과 논쟁을 읽는 세 개념", items: [
    { term: "팔사파", description: "그리스 철학을 아랍어권에서 번역·비판·변형하며 논증과 자연 원인을 탐구한 철학 전통이다.", example: "불의 열과 솜의 성질을 가까운 원인으로 설명한다.", boundary: "계시를 모두 부정한 세속 과학자 집단을 뜻하지 않는다." },
    { term: "칼람", description: "신·세계·인간 행위에 관한 교리를 이성적 논증으로 다룬 사변 신학 전통이다.", example: "신의 전능과 자연의 규칙, 인간 책임을 함께 설명하려 한다.", boundary: "아슈아리·무타질라를 포함한 여러 입장을 하나의 우인론으로 묶을 수 없다." },
    { term: "필연적 연결 논쟁", description: "원인과 결과의 결합이 사물 자체의 힘 때문에 달리 될 수 없는지 묻는 논쟁이다.", example: "열 번 탄 솜이 11번째에도 타리라는 예측과 타지 않을 수 없다는 주장을 나눈다.", boundary: "관찰된 규칙이나 일상의 인과 표현을 모두 부정하자는 물음과는 다르다." },
  ] },
  sources: [
    { source: "Library of Congress · The Incoherence of Philosophers", excerpt: "The Incoherence of Philosophers", application: "알가잘리의 저작이 20개 논의로 짜여 있음을 확인하고, 불과 솜의 예가 그중 인과를 다룬 열일곱 번째 논의에 속한다는 문헌 위치를 잡을 수 있다.", citation: "al-Ghazālī, Tahāfut al-falāsifah, Egypt, [1884–1885] printed edition, 92 pp., Library of Congress", href: "https://www.loc.gov/item/2021666178/", note: "1884~85년 이집트에서 찍은 아랍어 인쇄본(92쪽, Bibliotheca Alexandrina 소장본을 World Digital Library가 디지털화)의 이미지와 서지를 제공하는 미국 의회도서관 레코드다. 필사본이나 비판 교정본이 아니라 참고 판본이다. 라이브 페이지는 봇 차단으로 자동 조회가 되지 않아 2026-02-07 Wayback 사본으로 서지를 2차 확인했다(2026-10-09)." },
    { source: "Stanford Encyclopedia of Philosophy · Causation in Arabic and Islamic Thought", excerpt: "no necessary connections", application: "칼람 내부의 차이, 이븐 시나의 자연 인과, 알가잘리와 이븐 루시드의 반론을 하나의 승패 이야기로 만들지 않고 비교할 수 있다.", citation: "Stanford Encyclopedia of Philosophy, Causation in Arabic and Islamic Thought, revised 2025", href: "https://plato.stanford.edu/entries/arabic-islamic-causation/", note: "9~12세기 칼람과 팔사파의 인과·행위자성 논쟁을 1차 문헌과 현대 연구에 따라 검토한 동료 검토 개관이다." },
  ],
  review: [
    "10번 모두 탄 기록을 놓고 11번째에 대해 나눠야 할 예측·자연 설명·필연성 주장은 각각 무엇일까? (답: 3절)",
    "알가잘리가 관찰의 규칙성 전체를 부정했다고 볼 수 없는 까닭은 무엇일까? (답: 4·8절)",
    "팔사파와 칼람을 이성 대 믿음으로 나누면 어떤 내부 차이가 빠질까? (답: 5·10절)",
  ],
};

/** 절 h2 바로 아래에 두는 그림. 절 전체를 보이는 기존 Viz가 있으면 그것이 머리입니다. */
const SECTION_HEADS: Record<string, ReactNode> = {
  overview: <ShortExplainer spec={IC_OVERVIEW_SHORT} />,
  "black-box": <FourLayersViz />,
  case: <ShortExplainer spec={IC_CASE_SHORT} />,
  picture: <SeenVsNecessaryViz />,
  need: <ShortExplainer spec={IC_NEED_SHORT} />,
  names: <ShortExplainer spec={IC_NAMES_SHORT} />,
  mechanism: <TwoModelsViz />,
  source: <ShortExplainer spec={IC_SOURCE_SHORT} />,
  comparison: <ShortExplainer spec={IC_COMPARISON_SHORT} />,
  limits: <ShortExplainer spec={IC_LIMITS_SHORT} />,
};

/** 절 id → 그 절의 몇 번째 문단 바로 앞에 Viz를 둘지. TraditionArticle은 문자열 문단만 그려서 이 글의 본문 틀을 여기 둡니다. */
const VIZ_BEFORE: Partial<Record<string, Record<number, ReactNode>>> = {
  source: { 2: <GhazaliRoutesViz /> },
};

function SectionProse({ id, paragraphs }: { id: string; paragraphs: readonly string[] }) {
  const slots = VIZ_BEFORE[id] ?? {};
  const cuts = [0, ...Object.keys(slots).map(Number).filter((index) => index > 0), paragraphs.length];
  const className = id === "overview" ? "text-lg leading-8" : "leading-8";
  return (
    <>
      {cuts.slice(0, -1).map((start, index) => (
        <Fragment key={start}>
          {slots[start]}
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            {paragraphs.slice(start, cuts[index + 1]).map((paragraph) => <p key={paragraph} className={className}>{paragraph}</p>)}
          </div>
        </Fragment>
      ))}
    </>
  );
}

function SourceBlock({ index }: { index: 0 | 1 }) {
  const source = data.sources[index];
  return (
    <>
      <SourceApplication source={source.source} excerpt={source.excerpt} application={source.application} />
      <CitationBlock source={source.citation} citeKey={index + 1} href={source.href}>{source.note}</CitationBlock>
    </>
  );
}

/** 절 제목 아래에 머리 그림, 본문, 보조 자료, 다음 절로 잇는 말을 차례로 놓습니다. */
function SectionBody({ id, children }: { id: string; children?: ReactNode }) {
  const found = data.sections.find((item) => item.id === id);
  if (!found) return null;
  return (
    <>
      {SECTION_HEADS[id]}
      <SectionProse id={id} paragraphs={found.paragraphs} />
      {children}
      <p data-stage-bridge={id} className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
        {found.bridge}
      </p>
    </>
  );
}

export default function IslamicCausationReasonAndRevelationArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{data.sections[0].title}</h2>
        <SectionBody id="overview" />
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{data.sections[1].title}</h2>
        <SectionBody id="black-box">
          <FlowRail title={data.overviewFlow.title} steps={[...data.overviewFlow.steps]} />
        </SectionBody>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{data.sections[2].title}</h2>
        <SectionBody id="case">
          <NumericPath title={data.numericCase.title} steps={[...data.numericCase.steps]} />
        </SectionBody>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{data.sections[3].title}</h2>
        <SectionBody id="picture" />
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{data.sections[4].title}</h2>
        <SectionBody id="need" />
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{data.sections[5].title}</h2>
        <SectionBody id="names">
          <TermBreakdown title={data.terms.title} items={[...data.terms.items]} />
        </SectionBody>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{data.sections[6].title}</h2>
        <SectionBody id="mechanism" />
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{data.sections[7].title}</h2>
        <SectionBody id="source">
          <SourceBlock index={0} />
        </SectionBody>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{data.sections[8].title}</h2>
        <SectionBody id="comparison">
          <SourceBlock index={1} />
        </SectionBody>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">{data.sections[9].title}</h2>
        <SectionBody id="limits">
          <ReviewPrompts questions={[...data.review]} />
        </SectionBody>
      </section>
    </div>
  );
}
