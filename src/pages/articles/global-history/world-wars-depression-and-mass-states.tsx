import type { ReactNode } from "react";
import LessonSection from "@/components/articles/lesson-section";
import TermBreakdown from "@/components/articles/term-breakdown";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CitationBlock } from "@/components/ui/citation";
import FlowRail from "../world-systems/FlowRail";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import type { WorldHistoryArticleData } from "./WorldHistoryArticle";
import CarryoverTimelineViz from "./world-wars-depression-and-mass-states/viz/CarryoverTimelineViz";
import CovenantTwoRulesViz from "./world-wars-depression-and-mass-states/viz/CovenantTwoRulesViz";
import DemandBranchViz from "./world-wars-depression-and-mass-states/viz/DemandBranchViz";
import HouseholdLedgerViz from "./world-wars-depression-and-mass-states/viz/HouseholdLedgerViz";
import { COMPARE_SPEC, LIMITS_SPEC, NAMES_SPEC, OVERVIEW_SPEC, PLACE_SPEC, SYSTEM_SPEC } from "./world-wars-depression-and-mass-states/viz/sections.shorts";

const data: WorldHistoryArticleData = {
  sections: [
    { id: "overview", level: "S", title: "1. 두 전쟁과 그 사이를 한 시기로 읽는 까닭", bridge: "전쟁·불황·혁명·식민 지배는 서로를 바꿔 놓았기에 한 시기로 묶어 본다. 그러려면 먼저 한 가구의 일상이 국가 장부에 들어가는 길부터 열어야 한다.", paragraphs: [
      "1차 세계대전은 유럽에서 시작됐지만, 병력·식량·원료는 물론 전장까지 식민지와 대양으로 이어진 세계 규모의 충돌이었다. 전쟁 뒤에는 제국이 무너지고 새 국경이 생겼는데, 한편으로 식민 지배와 인종의 위계는 국제연맹의 위임통치라는 이름 아래 다시 짜이기도 했다.",
      "1929년 시작된 대공황이 무역·신용·고용을 함께 줄이자 여러 국가는 관세·통제·복지·재무장을 저마다 다른 방식으로 늘렸다. 여기에 일본의 만주 침략, 이탈리아의 에티오피아 침공, 나치 독일의 팽창과 아시아·태평양 전쟁이 이어지면서 이 시기는 2차 세계대전으로 밀려 들어갔다.",
    ] },
    { id: "black-box", level: "B", title: "2. 병력·생산·부채·선전·식민지를 묶은 한 동원 체계", bridge: "전선의 병사만으로는 전쟁이 이어지지 않았다. 그렇다면 국가는 100가구의 시간과 물자를 어떻게 다시 배치했을까?", paragraphs: [
      "정부는 사람을 징집하고 공장에 군수품을 주문하면서, 그 비용은 세금과 국채로 마련했다. 식량과 연료는 배급했고 우편·신문·방송은 검열하거나 선전에 썼다. 식민지에서는 병사와 운반 노동, 곡물·고무·금속을 끌어왔다.",
      "이 체계의 힘은 한 부문이 다른 부문을 밀어 준다는 데 있었다. 당장 모자라는 세금은 국채가 메우고, 배급이 군대와 공장의 몫을 먼저 확보하며, 선전은 희생을 정당화하는 식이다. 그러나 물가 상승·부채·부상·돌봄 부담과 강제 이주가 가계와 식민지에 고르게 나뉜 것은 아니었다.",
    ] },
    { id: "case", level: "0", title: "3. 가구 100곳의 노동과 식량을 전시 장부로", bridge: "총력전이라는 큰말이 가구 100곳의 서로 다른 자리로 나뉘었다. 다만 여기 숫자는 실제 나라의 통계가 아니라 배분 구조를 보려고 세운 예다.", paragraphs: [
      "어느 전시 사회에 100가구가 있다고 가정해 보자. 징집이나 군수 공장에 직접 묶인 집이 25가구, 식량·연료·운송의 할당을 받으며 생산을 이어 가는 집이 35가구다. 돌봄과 필수 서비스를 떠맡는 집은 25가구이고, 남은 15가구는 피란·추방·사망이나 생계 붕괴를 겪는다.",
      "네 수를 더하면 100이 되지만 현실의 한 가구는 여러 칸에 겹칠 수 있다. 군수 공장에서 일하면서 배급을 받고 가족까지 돌보는 집이 있을 수 있기 때문이다. 그러니 이 예는 사람을 정확히 분류하는 통계가 아니라, 전쟁 비용이 전선·후방·가족·식민지에 어떤 모습으로 나타나는지 묻는 도구다.",
    ] },
    { id: "picture", level: "1", title: "4. 전선과 후방, 본국과 식민지가 치른 다른 비용", bridge: "100가구 장부에서는 보이지 않던 차이, 곧 같은 전쟁이 서 있는 자리에 따라 전혀 다른 계약으로 작동한 모습이 드러났다.", paragraphs: [
      "본국의 시민은 징집과 배급을 겪으면서도 연금·투표권 확대·전후 주택 같은 보상을 요구할 수 있었다. 식민지 주민은 사정이 달랐는데, 같은 군복을 입거나 같은 물자를 내고도 정치적 대표와 전후 보상을 똑같이 받지 못했다.",
      "군수 생산과 행정을 떠받친 것 가운데에는 여성의 유급 노동이 있었지만, 전쟁이 끝나자 여성이 일자리에서 밀려나기도 했다. 반대로 전쟁 경험은 여성 참정권, 노동권, 식민지 독립 요구의 근거가 됐다. 동원이 국가 권한을 넓히면서, 그 권한에 책임을 묻는 언어도 함께 넓어진 것이다.",
    ] },
    { id: "need", level: "2", title: "5. 총력전이 민간 생산과 일상까지 군사 목표에 묶은 까닭", bridge: "전선과 일상의 경계가 왜 흐려졌는지는 확인했다. 그런데 전쟁이 끝난 뒤, 불황과 국제 질서 속에서 이 동원 장치는 무엇을 남겼을까?", paragraphs: [
      "대량 생산된 무기와 긴 전선은 군대만으로 유지할 수 없었다. 석탄·철강·화학·철도·해운·농업과 가계 소비를 함께 조절해야 했고, 그 과정에서 국가는 기업·노동조합·지방정부와 협상하거나 명령했다. 민간 공장과 항구가 군사 목표가 되면서 민간인 피해도 커졌다.",
      "전쟁이 끝났다고 이 조직이 모두 사라지지는 않았다. 식량 관리, 실업 통계, 사회보험과 중앙은행의 위기 대응은 불황과 재무장 속에서 오히려 확대됐다. 다만 복지국가·독재국가·식민 국가는 같은 행정 수단을 서로 다른 권리와 강제 아래 썼다.",
    ] },
    { id: "names", level: "3", title: "6. 총력전 동원·전간기 불황·위임통치라는 이름", bridge: "비슷해 보이는 국가 확대도 목적과 권리 구조에 따라 갈린다. 이제 세 개념을 한 가구와 한 식민지의 경로에 대입해 볼 차례다.", paragraphs: [
      "총력전 동원이란 병사뿐 아니라 생산·금융·정보와 일상생활까지 전쟁 목표에 맞추는 과정이다. 전간기 불황은 1918년과 1939년 사이에 무역·신용·고용이 불안정해지고, 1929년 뒤로는 세계적 수축이 깊어진 상태를 가리킨다.",
      "위임통치는 패전국이 잃은 식민지와 영토를 국제연맹의 감독 아래 승전국이 맡는 제도였다. 규약은 주민의 복지를 내세우면서도 사회를 발전 단계로 줄 세우고 외부 통치를 계속 허용했다. 독립 약속과 제국 지배가 같은 문서 안에 공존한 셈이다.",
    ] },
    { id: "mechanism", level: "4", title: "7. 동원과 전후 약속은 어떻게 정치 요구가 됐나", bridge: "사람의 이동과 약속을 따라가 보면 세 개념을 따로 외울 필요가 없다. 남은 것은 국제연맹 규약이 전쟁 방지와 식민 통치를 어떻게 함께 적었는지 확인하는 일이다.", paragraphs: [
      "25가구의 병사와 군수 노동자는 전후 연금·고용·대표를 요구하고, 배급을 견딘 35가구는 물가 안정과 생활 보장을 요구한다. 피란과 상실을 겪은 가구가 바라는 것은 귀환·국적·재산 회복인데, 새 국경과 소수자 규칙이 이를 막을 수 있다. 돌봄·필수 서비스를 맡은 25가구의 요구는 이 절에서 따로 따라가지 않는다.",
      "식민지 병사와 노동자도 희생을 근거로 자치와 독립을 요구했다. 제국은 전쟁 때에는 동등한 충성을 요청하면서 평화 때에는 정치적 동등성을 미뤘고, 이 약속과 대우의 차이가 파업·봉기·독립운동의 자원이 됐다.",
    ] },
    { id: "source", level: "5", title: "8. 국제연맹 규약 속 평화 약속과 위임통치", bridge: "전후 약속이 식민지에서 다른 뜻을 가진 까닭은 원문의 구조에서 드러난다. 불황과 국가 확대는 이와 따로, 미국 자료를 통해 한 지역의 경로로 살핀다.", paragraphs: [
      "국제연맹 규약 10조와 11조는 회원국의 영토 보전과 전쟁 위험에 대한 공동 대응을 약속했다. 그러나 22조는 옛 독일·오스만 영토의 주민을 아직 스스로 설 수 없는 사람들로 표현하고 승전국의 위임통치를 정당화했다.",
      "따라서 규약을 최초의 세계 평화 기구라는 성과로만 읽으면 식민지의 주권이 빠진다. 거꾸로 위임통치만 보면 국제적 보고와 청원이라는 새 통로가 생긴 점을 놓친다. 평화 규칙과 위계 규칙이 같은 문서에 있으니 함께 읽어야 한다.",
    ] },
    { id: "comparison", level: "6", title: "9. 미국 자료가 보여 주는 한 지역의 국가 확대", bridge: "국제 규약의 세계적 약속에는 제국적 경계가 있었다. 여기에 미국의 행정 자료를 견주되, 한 나라의 자료가 세계 전체를 대표하지 않는다는 조건을 붙인다.", paragraphs: [
      "미국 국립문서기록관리청의 1929~1945년 자료 묶음은 실업·뉴딜 사업·농촌 전력화·진주만과 전시 생산을 문서와 사진으로 연결한다. 불황 대응 기관과 전시 동원을 거치며 연방정부가 사람들의 일과 생활에 더 깊게 들어간 경로를 여기서 확인할 수 있다.",
      "하지만 미국의 뉴딜 경로를 독일·소련·일본·중국·인도·아프리카에 같은 모형으로 일반화할 수는 없다. 통화 제도, 정권, 전쟁 피해와 식민 지위가 달랐기 때문이다. 이 자료는 비교의 한 축일 뿐이며, 다른 지역의 자료와 맞춰 보아야 세계사가 된다.",
    ] },
    { id: "limits", level: "7", title: "10. 유럽 전선과 미국 정책만으로는 모자란 세계성", bridge: "한 문서와 한 나라 사례가 어디까지 말해 주는지는 갈랐다. 아래 질문을 풀며 전선 밖의 노동·식량·주권까지 다시 이어 보자.", paragraphs: [
      "두 전쟁의 주요 외교와 전투를 유럽 지도만으로 배우면 중국의 장기 전쟁, 일본 제국의 점령, 북아프리카·동아프리카 전선, 중동의 국경 재편, 인도와 아프리카의 병력·물자 동원이 빠진다. 홀로코스트와 함께 아시아의 학살·강제 노동과 민간인 폭격도 지역별 사료로 확인해야 한다.",
      "사망자 수 하나도 군인·민간인, 직접 전투·기아·질병, 현재 국경·당시 제국 경계 가운데 무엇을 기준으로 하느냐에 따라 달라진다. 큰 숫자를 그대로 비교하기 전에 누가 언제 어떤 기록으로 셌는지부터 확인해야 한다. 세계성이란 지역 차이를 지우는 말이 아니라 연결된 비용을 함께 묻는 방식이다.",
    ] },
  ],
  overviewFlow: { title: "100가구를 전쟁에 묶는 세 흐름", steps: [
    { actor: "국가와 군대", movement: "징집·주문·배급과 정보 통제를 정한다.", receives: "병력·군수품·정치적 복종" },
    { actor: "가구와 일터", movement: "노동·식량·돌봄과 세금을 낸다.", receives: "임금·배급·연금 약속과 손실" },
    { actor: "식민지와 점령지", movement: "병력·운송 노동·원료를 제공한다.", receives: "차등 보상·통제와 독립 요구의 근거" },
  ] },
  numericCase: { title: "전시 사회 100가구의 겹치는 부담", steps: [
    { label: "직접 동원", value: "25가구", detail: "징집·군수 공장" },
    { label: "할당 생산", value: "35가구", detail: "식량·연료·운송" },
    { label: "돌봄·필수 서비스", value: "25가구", detail: "가족·의료·생활 유지" },
    { label: "피란·상실", value: "15가구", detail: "추방·사망·생계 붕괴" },
  ] },
  terms: { title: "1914~1945년을 연결하는 세 개념", items: [
    { term: "총력전 동원", description: "병력뿐 아니라 생산·금융·정보와 민간의 일상까지 전쟁 목표에 맞추는 과정이다.", example: "100가구의 노동과 식량을 징집·군수품·배급 장부로 옮긴다.", boundary: "모든 주민이 같은 정도로 동원되거나 같은 보상을 받았다는 뜻은 아니다." },
    { term: "전간기 불황", description: "두 세계대전 사이의 금융 불안과 1929년 뒤 무역·생산·고용의 세계적 수축을 함께 보는 말이다.", example: "은행 실패와 실업이 관세·복지·통제·재무장 선택을 바꾼다.", boundary: "모든 나라가 같은 해에 같은 깊이로 불황을 겪은 것은 아니다." },
    { term: "위임통치", description: "국제연맹의 감독을 내세워 승전국이 패전국의 옛 식민지와 영토를 통치한 제도다.", example: "독립 약속을 말하면서 외부 행정과 영토 통제를 계속한다.", boundary: "후견이라는 공식 표현이 주민의 동의나 실제 자치를 보장하지 않았다." },
  ] },
  sources: [
    { source: "United Nations · Covenant of the League of Nations", excerpt: "a sacred trust of civilisation", application: "10·11조의 평화 약속과 22조의 위임통치 위계를 같은 문서 안에서 대조한다.", citation: "United Nations, Covenant of the League of Nations", href: "https://www.un.org/unispal/document/auto-insert-199451/", note: "국제연맹의 집단 안보 조항과 위임통치 조항을 함께 확인할 수 있는 규약 원문이다." },
    { source: "U.S. National Archives · Great Depression and World War II", excerpt: "1929–1945", application: "뉴딜·실업·전시 생산 자료를 미국이라는 한 비교 사례로 제한하고 다른 지역의 정권·식민 조건과 나눈다.", citation: "U.S. National Archives, The Great Depression and World War II", href: "https://www.archives.gov/education/lessons/depression-wwii.html", note: "불황과 2차대전기의 미국 1차 자료를 수업용으로 묶은 기록이다. 세계 전체의 대표 자료로는 쓰지 않는다." },
  ],
  review: [
    "100가구 사례에서 전선의 병사만 세면 빠지는 노동과 비용은 무엇일까? (답: 3·4절)",
    "국제연맹 규약에서 평화 약속과 식민지의 위계가 함께 존재한 조항은 어떻게 다를까? (답: 8절)",
    "미국의 뉴딜·전시 자료를 세계 전체의 표준 경로로 쓸 수 없는 이유는 무엇일까? (답: 9·10절)",
  ],
};

/** 절 id별로 h2 바로 아래, 본문 문단보다 앞에 놓는 그 절의 흐름 그림입니다. */
const SECTION_FIGURE: Partial<Record<string, ReactNode>> = {
  overview: <ShortExplainer spec={OVERVIEW_SPEC} />,
  "black-box": <ShortExplainer spec={SYSTEM_SPEC} />,
  case: <HouseholdLedgerViz />,
  picture: <ShortExplainer spec={PLACE_SPEC} />,
  need: <CarryoverTimelineViz />,
  names: <ShortExplainer spec={NAMES_SPEC} />,
  mechanism: <DemandBranchViz />,
  source: <CovenantTwoRulesViz />,
  comparison: <ShortExplainer spec={COMPARE_SPEC} />,
  limits: <ShortExplainer spec={LIMITS_SPEC} />,
};

/** 공용 WorldHistoryArticle과 같은 순서로 그리되, 절마다 이 글의 흐름 그림을 앞에 둡니다. */
export default function WorldWarsDepressionAndMassStatesArticle() {
  return (
    <div className="space-y-16">
      {data.sections.map((section) => (
        <LessonSection key={section.id} id={section.id} level={section.level} title={section.title} bridge={section.bridge}>
          {SECTION_FIGURE[section.id]}
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            {section.paragraphs.map((paragraph) => <p key={paragraph} className={section.id === "overview" ? "text-lg leading-8" : "leading-8"}>{paragraph}</p>)}
          </div>
          {section.id === "black-box" ? <FlowRail title={data.overviewFlow.title} steps={[...data.overviewFlow.steps]} /> : null}
          {/* #case의 네 칸은 겹칠 수 있는 병렬 칸이라, 화살표로 잇는 공용 NumericPath 대신 위 HouseholdLedgerViz만 둡니다. */}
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
