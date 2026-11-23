import { Fragment, type ReactNode } from "react";
import LessonSection from "@/components/articles/lesson-section";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import type { TraditionArticleData } from "./TraditionArticle";
import FourLayersViz from "./islamic-causation-reason-and-revelation/viz/FourLayersViz";
import GhazaliRoutesViz from "./islamic-causation-reason-and-revelation/viz/GhazaliRoutesViz";
import SeenVsNecessaryViz from "./islamic-causation-reason-and-revelation/viz/SeenVsNecessaryViz";
import TwoModelsViz from "./islamic-causation-reason-and-revelation/viz/TwoModelsViz";

const data: TraditionArticleData = {
  sections: [
    { id: "overview", level: "S", title: "1. 불이 솜을 태운 열 번의 관찰에서 무엇을 말할 수 있는지 묻습니다", bridge: "중세 이슬람 철학을 종교와 과학의 싸움으로 시작하지 않습니다. 되풀이한 관찰이 어디까지 말해 주는지부터 묻습니다.", paragraphs: [
      "같은 마른 솜에 불씨를 열 번 갖다 댔고 열 번 모두 탔다고 하겠습니다. 우리는 불이 솜을 태운다고 말하고, 다음에도 탈 것으로 예상해 조심합니다. 이 예측은 생활과 자연 탐구에 필요합니다.",
      "그러나 열 번의 관찰이 불과 연소 사이의 연결은 다른 방식으로 일어날 수 없다는 논리적 필연까지 보여 주는지는 별도 문제입니다. 고전기 아랍어권의 칼람 신학자와 팔사파 철학자는 자연의 힘, 신의 행위와 인간이 원인을 아는 방식을 서로 다르게 배치했습니다.",
    ] },
    { id: "black-box", level: "B", title: "2. 반복·자연 원인·필연성·신의 행위를 나눕니다", bridge: "관찰한 규칙과 필연이라는 해석을 갈랐습니다. 불에서 연소까지 네 층을 나눠 봅니다.", paragraphs: [
      "관찰 층에는 불씨와 솜이 만날 때 연소가 되풀이됐다는 기록이 있습니다. 자연 인과 층에는 불의 열과 솜의 성질이 연소를 만들어 낸다는 설명이 있습니다. 필연성 층에는 필요한 조건이 모두 같다면 연소하지 않는 일이 불가능하다는 주장이 있습니다.",
      "신의 행위 층에서는 자연 사물의 힘이 신의 창조와 어떻게 함께 가능한지 묻습니다. 팔사파 내부에서도 근접 원인과 궁극 원인을 함께 인정하는 방식이 달랐고, 칼람 내부에서도 신의 전능과 인간 책임을 조정하는 답이 같지 않았습니다.",
    ] },
    { id: "case", level: "0", title: "3. 10번 모두 탄 관찰과 11번째도 반드시 탄다는 주장을 구분합니다", bridge: "네 층을 실제 추론 장부에 놓습니다. 10회의 결과에서 11회에 대해 어떤 문장을 만들 수 있는지 봅니다.", paragraphs: [
      "관찰표에는 성공 10, 실패 0이 적혀 있습니다. 이 자료는 같은 조건에서 연소를 강하게 예상할 이유를 줍니다. 그러나 ‘11번째도 탈 가능성이 높다’, ‘불과 솜의 성질로 연소를 설명한다’, ‘11번째가 타지 않는 것은 형이상학적으로 불가능하다’는 서로 다른 세 주장입니다.",
      "실제로는 습도·산소·온도·솜의 처리처럼 보이지 않은 조건부터 확인해야 합니다. 모든 조건을 같게 했다는 전제 뒤에도 자연 사물에 필연적 인과력이 있는지, 규칙적인 연속을 신이 매번 창조하는지는 관찰 횟수만으로 결정되지 않습니다.",
    ] },
    { id: "picture", level: "1", title: "4. 규칙적인 함께 일어남과 논리적 필연을 다른 선에 놓습니다", bridge: "예측·자연 설명·형이상학적 필연을 나눴습니다. 알가잘리가 공격한 지점을 더 정확히 찾습니다.", paragraphs: [
      "알가잘리는 불과 솜이 보통 함께 놓이면 타는 규칙을 관찰한다는 사실 자체를 부정하지 않습니다. 우리가 직접 본 것은 두 사건의 결합이며, 그 결합이 불 자체의 본성 때문에 반드시 일어난다는 필연은 관찰로 보지 못했다고 주장합니다.",
      "그래서 신이 평소의 질서를 유지하므로 예측과 기술이 가능하다고 보면서도, 신에게 다른 결과를 만들 능력이 없다고 제한하지 않습니다. 기적의 가능성과 일상의 규칙성을 같은 설명 안에 두려는 시도입니다.",
    ] },
    { id: "need", level: "2", title: "5. 자연과 신의 행위를 함께 설명하려는 두 지적 전통을 봅니다", bridge: "규칙성을 인정하면서 필연성은 묻는 입장을 봤습니다. 논쟁에 참여한 전통을 두 진영의 구호보다 자세히 나눕니다.", paragraphs: [
      "팔사파는 그리스 철학, 특히 아리스토텔레스의 원인론을 받아들이고 고쳐 쓰며 자연 사물의 원인을 아는 일을 학문의 핵심으로 삼았습니다. 이븐 시나는 자연적 원인과 신이라는 궁극 원인을 한 인과 질서 안에서 설명하려 했습니다.",
      "칼람은 계시된 신학 명제를 이성적 논증으로 다루며 신의 전능, 정의와 인간 책임을 논했습니다. 무타질라와 아슈아리 전통도 행위 능력을 다르게 설명했습니다. 따라서 ‘철학자는 이성을, 신학자는 믿음만 택했다’는 선으로 나눌 수 없습니다.",
    ] },
    { id: "names", level: "3", title: "6. 팔사파·칼람·필연적 연결 논쟁에 이름을 붙입니다", bridge: "두 전통 모두 논증을 사용했지만 원인의 힘을 다르게 배치했습니다. 세 이름을 불과 솜 사례에 붙입니다.", paragraphs: [
      "팔사파는 그리스 철학을 아랍어로 번역·변형하며 논증과 자연 원인을 탐구한 철학 전통입니다. 칼람은 신·세계·인간 행위를 합리적으로 논증한 사변 신학 전통입니다. 필연적 연결 논쟁은 원인과 결과의 결합이 사물의 힘 때문에 달리 될 수 없는지 묻습니다.",
      "팔사파와 칼람은 사람이나 종교 집단의 고정 이름이 아니라 논쟁 방법과 전통을 가리킵니다. 한 사상가가 다른 전통의 개념을 받아 비판하기도 했고, 시대가 지나며 경계도 바뀌었습니다.",
    ] },
    { id: "mechanism", level: "4", title: "7. 불·솜·연소 조건·신의 행위에 인과 권한을 어떻게 나누는지 봅니다", bridge: "전통의 이름을 붙였으니 같은 사건을 서로 다른 모형으로 그립니다. 어느 모형도 실험 절차를 자동으로 정하지는 않습니다.", paragraphs: [
      "자연 인과 모형에서는 불의 열과 솜의 가연성이 적절한 조건에서 연소를 일으키는 가까운 원인입니다. 그 조건을 산소로 적는 것은 오늘날의 설명으로 든 예이고, 중세 논쟁의 용어는 아닙니다. 신은 이 질서와 존재의 궁극 원인이 될 수 있습니다. 이 모형은 만들어진 사물에도 실제 인과 능력을 둡니다.",
      "우인론적 모형에서는 불과 솜의 접촉이 연소를 스스로 필연적으로 만들지 않고, 신이 접촉과 연소 두 사건을 함께 창조합니다. 두 모형 모두 젖은 솜이 왜 안 타는지 조건을 조사할 수 있지만, 자연의 힘과 기적 가능성을 설명하는 형이상학은 다릅니다.",
    ] },
    { id: "source", level: "5", title: "8. 알가잘리의 『철학자들의 모순』이 겨냥한 연결을 확인합니다", bridge: "두 인과 모형이 같은 관찰과 다른 형이상학을 가질 수 있음을 봤습니다. 『철학자들의 모순』 20개 논의 가운데 인과를 다룬 열일곱 번째 논의가 부정한 범위를 확인합니다.", paragraphs: [
      "알가잘리는 원인으로 믿는 것과 결과로 믿는 것 사이의 연결이 자기 안에서 필연적인 것은 아니라고 논합니다. 불과 솜, 음식과 포만, 목 베임과 죽음 같은 짝을 들며 신이 함께 일어나는 두 사건을 창조한다고 설명합니다.",
      "이 주장은 경험에서 원인을 찾는 모든 작업이 무의미하다는 문장이 아닙니다. 알가잘리도 평소의 질서와 인간의 예측을 설명해야 했습니다. 정확한 쟁점은 관찰된 동반을 자연물의 독립적이고 필연적인 힘으로 확정할 수 있는가입니다.",
      "그래서 열일곱 번째 논의를 우인론 한 모형으로만 읽으면 안 됩니다. Stanford 철학백과의 알가잘리 항목(§7, 2026-10-09 확인)은 그가 신이 결과를 직접 창조하는 길과, 신이 만든 자연 사물을 거쳐 결과를 내는 2차 원인(secondary causality)의 길을 모두 열어 두고 적어도 두 가지 일관된 응답을 내놓는다고 정리합니다. 7절의 두 모형은 알가잘리 바깥의 두 진영이 아니라 알가잘리 안에서도 함께 검토된 선택지이고, 그가 끝까지 거부한 것은 그 연결이 자기 안에서 필연적이라는 주장입니다.",
    ] },
    { id: "comparison", level: "6", title: "9. 이븐 시나와 이븐 루시드의 자연 인과 옹호를 같은 질문에 놓습니다", bridge: "알가잘리가 부정한 것이 규칙성 전체가 아니라 필연적 연결임을 확인했습니다. 반대편의 답도 하나로 합치지 않습니다.", paragraphs: [
      "이븐 시나는 자연 사물이 가까운 원인으로 작용하면서 존재와 인과 질서는 궁극 원인에 의존한다고 설명했습니다. 원인을 아는 것은 사물을 아는 일이며, 경험과 논증은 자연적 힘을 파악하는 데 필요했습니다.",
      "이븐 루시드는 자연 사물의 고유 작용을 지우면 지식과 정의 가능한 본성도 무너진다고 알가잘리를 비판했습니다. 그렇다고 두 철학자가 신을 자연 설명에서 배제한 것은 아닙니다. 자연 원인과 신적 원인을 경쟁하는 한 자리의 원인으로 볼지부터 달랐습니다.",
    ] },
    { id: "limits", level: "7", title: "10. 이 논쟁을 종교 대 과학이나 이슬람 세계의 쇠퇴라는 한 줄로 만들지 않습니다", bridge: "칼람과 팔사파 안팎의 여러 인과 모형을 봤습니다. 역사 전체를 한 책의 승패로 설명하는 오류를 막습니다.", paragraphs: [
      "알가잘리 이후에도 천문학·의학·수학·철학과 신학의 연구는 여러 지역과 제도에서 계속됐습니다. 특정 시기의 과학 활동 변화에는 후원, 학교, 정치, 전쟁, 교역과 문헌 이동 같은 조건을 별도 자료로 살펴야 합니다.",
      "‘이슬람은 인과를 부정했다’거나 ‘한 철학자가 과학을 끝냈다’는 문장은 내부 논쟁과 후대 역사를 지웁니다. 이 글은 9~12세기 중심의 아랍어권 인과 논쟁을 여는 입구이며, 페르시아·오스만·남아시아의 후대 전개를 대신하지 않습니다.",
    ] },
  ],
  overviewFlow: { title: "관찰에서 형이상학으로 가는 세 흐름", steps: [
    { actor: "관찰자", movement: "불과 솜의 결합과 연소를 반복해 기록합니다.", receives: "10회 성공이라는 규칙성" },
    { actor: "자연 철학", movement: "열·가연성 같은 사물의 힘을 가까운 원인으로 설명합니다.", receives: "예측과 자연 지식" },
    { actor: "인과 논쟁", movement: "자연의 힘과 신의 행위, 필연성의 관계를 묻습니다.", receives: "서로 다른 형이상학적 모형" },
  ] },
  numericCase: { title: "불과 솜의 10번 관찰과 11번째 예측", steps: [
    { label: "관찰", value: "10회", detail: "같은 듯한 조건에서 모두 연소" },
    { label: "실패", value: "0회", detail: "기록된 반례 없음" },
    { label: "예측", value: "11번째", detail: "탈 가능성이 높다고 기대" },
    { label: "남은 질문", value: "필연?", detail: "다른 결과가 불가능한지는 별도 주장" },
  ] },
  terms: { title: "아랍어권 인과 논쟁을 읽는 세 개념", items: [
    { term: "팔사파", description: "그리스 철학을 아랍어권에서 번역·비판·변형하며 논증과 자연 원인을 탐구한 철학 전통입니다.", example: "불의 열과 솜의 성질을 가까운 원인으로 설명합니다.", boundary: "계시를 모두 부정한 세속 과학자 집단을 뜻하지 않습니다." },
    { term: "칼람", description: "신·세계·인간 행위에 관한 교리를 이성적 논증으로 다룬 사변 신학 전통입니다.", example: "신의 전능과 자연의 규칙, 인간 책임을 함께 설명하려 합니다.", boundary: "아슈아리·무타질라를 포함한 여러 입장을 하나의 우인론으로 묶을 수 없습니다." },
    { term: "필연적 연결 논쟁", description: "원인과 결과의 결합이 사물 자체의 힘 때문에 달리 될 수 없는지 묻는 논쟁입니다.", example: "열 번 탄 솜이 11번째에도 타리라는 예측과 타지 않을 수 없다는 주장을 나눕니다.", boundary: "관찰된 규칙이나 일상적 인과 표현을 모두 부정하는 질문과 같지 않습니다." },
  ] },
  sources: [
    { source: "Library of Congress · The Incoherence of Philosophers", excerpt: "The Incoherence of Philosophers", application: "알가잘리 저작이 20개 논의로 짜여 있음을 확인하고, 불과 솜의 예가 그 가운데 인과를 다룬 열일곱 번째 논의에 속한다는 문헌 위치를 잡습니다.", citation: "al-Ghazālī, Tahāfut al-falāsifah, Egypt, [1884–1885] printed edition, 92 pp., Library of Congress", href: "https://www.loc.gov/item/2021666178/", note: "1884~85년 이집트에서 찍은 아랍어 인쇄본(92쪽, Bibliotheca Alexandrina 소장본을 World Digital Library가 디지털화)의 이미지와 서지를 제공하는 미국 의회도서관 레코드입니다. 필사본이나 비판 교정본이 아니라 참고 판본입니다. 라이브 페이지는 봇 차단으로 자동 조회 불가라 2026-02-07 Wayback 사본으로 서지를 2차 확인했습니다(2026-10-09)." },
    { source: "Stanford Encyclopedia of Philosophy · Causation in Arabic and Islamic Thought", excerpt: "no necessary connections", application: "칼람 내부의 차이, 이븐 시나의 자연 인과, 알가잘리와 이븐 루시드의 반론을 한 승패 이야기로 만들지 않고 비교합니다.", citation: "Stanford Encyclopedia of Philosophy, Causation in Arabic and Islamic Thought, revised 2025", href: "https://plato.stanford.edu/entries/arabic-islamic-causation/", note: "9~12세기 칼람과 팔사파의 인과·행위자성 논쟁을 1차 문헌과 현대 연구에 따라 검토한 동료 검토 개관입니다." },
  ],
  review: [
    "10번 모두 탄 기록에서 11번째에 대해 구분해야 할 예측·자연 설명·필연성 주장은 무엇인가요? (답: 3절)",
    "알가잘리가 관찰의 규칙성 전체를 부정했다고 볼 수 없는 이유는 무엇인가요? (답: 4·8절)",
    "팔사파와 칼람을 이성 대 믿음으로 나누면 빠지는 내부 차이는 무엇인가요? (답: 5·10절)",
  ],
};

/** 절 id → 그 절의 몇 번째 문단 바로 앞에 Viz를 둘지. TraditionArticle은 문자열 문단만 그려서 이 글의 본문 틀을 여기 둡니다. */
const VIZ_BEFORE: Partial<Record<string, Record<number, ReactNode>>> = {
  "black-box": { 0: <FourLayersViz /> },
  picture: { 0: <SeenVsNecessaryViz /> },
  mechanism: { 0: <TwoModelsViz /> },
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

export default function IslamicCausationReasonAndRevelationArticle() {
  return (
    <div className="space-y-16">
      {data.sections.map((section) => (
        <LessonSection key={section.id} id={section.id} level={section.level} title={section.title} bridge={section.bridge}>
          <SectionProse id={section.id} paragraphs={section.paragraphs} />
          {section.id === "black-box" ? <FlowRail title={data.overviewFlow.title} steps={[...data.overviewFlow.steps]} /> : null}
          {section.id === "case" ? <NumericPath title={data.numericCase.title} steps={[...data.numericCase.steps]} /> : null}
          {section.id === "names" ? <TermBreakdown title={data.terms.title} items={[...data.terms.items]} /> : null}
          {section.id === "source" ? (
            <>
              <SourceApplication source={data.sources[0].source} excerpt={data.sources[0].excerpt} application={data.sources[0].application} />
              <CitationBlock source={data.sources[0].citation} citeKey={1} href={data.sources[0].href}>{data.sources[0].note}</CitationBlock>
            </>
          ) : null}
          {section.id === "comparison" ? (
            <>
              <SourceApplication source={data.sources[1].source} excerpt={data.sources[1].excerpt} application={data.sources[1].application} />
              <CitationBlock source={data.sources[1].citation} citeKey={2} href={data.sources[1].href}>{data.sources[1].note}</CitationBlock>
            </>
          ) : null}
          {section.id === "limits" ? <ReviewPrompts questions={[...data.review]} /> : null}
        </LessonSection>
      ))}
    </div>
  );
}
