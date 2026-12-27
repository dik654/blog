import ShortExplainer from "@/components/viz/ShortExplainer";
import { COMPARE_SPEC, FLOW_SPEC, NAMES_SPEC, NEED_SPEC, OVERVIEW_SPEC, SOURCE_SPEC } from "./cold-war-decolonization-and-globalization/viz/sections.shorts";
import AfterBipolarTimelineViz from "./cold-war-decolonization-and-globalization/viz/AfterBipolarTimelineViz";
import BudgetStringsViz from "./cold-war-decolonization-and-globalization/viz/BudgetStringsViz";
import PolicySpaceViz from "./cold-war-decolonization-and-globalization/viz/PolicySpaceViz";
import RailLayoutViz from "./cold-war-decolonization-and-globalization/viz/RailLayoutViz";
import TwoAxesViz from "./cold-war-decolonization-and-globalization/viz/TwoAxesViz";
import WorldHistoryArticle, { type WorldHistoryArticleData } from "./WorldHistoryArticle";

const data: WorldHistoryArticleData = {
  figures: {
    overview: { 0: <ShortExplainer spec={OVERVIEW_SPEC} /> },
    "black-box": { 0: <ShortExplainer spec={FLOW_SPEC} /> },
    case: { 0: <BudgetStringsViz /> },
    picture: { 0: <TwoAxesViz /> },
    need: { 0: <ShortExplainer spec={NEED_SPEC} />, 1: <RailLayoutViz /> },
    names: { 0: <ShortExplainer spec={NAMES_SPEC} /> },
    mechanism: { 0: <PolicySpaceViz /> },
    source: { 0: <ShortExplainer spec={SOURCE_SPEC} /> },
    comparison: { 0: <ShortExplainer spec={COMPARE_SPEC} /> },
    limits: { 0: <AfterBipolarTimelineViz /> },
  },
  sections: [
    { id: "overview", level: "S", title: "1. 1945년 뒤의 세계, 미국과 소련 두 칸으로는 모자란다", bridge: "냉전의 압력은 분명했지만 새로 독립한 국가들도 스스로 고르고 연대했다. 그렇다면 독립·안보·개발·무역 규칙을 한 예산 장부에 놓으면 어떻게 보일까?", paragraphs: [
      "2차 세계대전 뒤 미국과 소련은 군사 동맹과 원조, 기술, 선전을 통해 영향권을 넓혔다. 같은 시기에 아시아·아프리카·카리브해의 식민지들은 독립을 얻었고, 중국 혁명에 이어 한국전쟁·베트남전쟁·중동 전쟁처럼 냉전과 지역 갈등이 겹친 전쟁이 이어졌다.",
      "새 국가가 고른 것은 어느 진영에 설지만이 아니어서 국경과 언어, 토지와 기업, 학교와 보건, 수출과 통화를 모두 다시 정해야 했다. 1955년 반둥 회의의 참여국들은 식민주의를 비판하고 평화 공존과 경제 협력을 요구하며 양극 사이에 별도의 목소리를 만들었다.",
    ] },
    { id: "black-box", level: "B", title: "2. 안보 동맹·독립·개발·비동맹·다자 규칙 잇기", bridge: "국기와 정부가 생기는 순간보다 독립의 일은 훨씬 길다. 이제 신생 국가가 100짜리 예산으로 여러 목표를 감당하는 사례로 내려가 보자.", paragraphs: [
      "법적 독립은 외국 정부가 가졌던 공식 주권을 넘겨받는 일이다. 그러나 군 기지와 무기, 부채, 광산 소유, 수출 시장, 기술 인력에 얽힌 기존 관계는 오래 남는다. 개발 정책은 이런 제약 아래에서 식량·교육·산업·교통을 늘리려는 선택이다.",
      "비동맹은 아무 일에도 관여하지 않는 중립과 같지 않았다. 새 국가들은 반식민·인종 평등·군축·경제 협력을 공동 의제로 만들고 강대국의 원조를 두고 협상했다. 그 뒤로는 세계은행·IMF와 1995년 출범한 WTO 같은 다자 제도도 차관·환율·무역에서 고를 수 있는 범위를 바꿨다.",
    ] },
    { id: "case", level: "0", title: "3. 예산 100의 신생 국가, 안보와 개발을 어떻게 나눌까", bridge: "이렇게 독립을 지출 순서로 바꿔 보면 외부에서 온 돈이 예산을 채우면서 조건도 함께 가져올 수 있다. 그 압력과 새 국가의 선택은 한 줄에 놓아도 될까?", paragraphs: [
      "새로 독립한 국가가 쓸 수 있는 예산이 100이라고 가정해 보자. 식량·보건·교육에 30, 도로·전력·항만에 25, 국방과 국경 관리에 20, 외채 상환과 필수 수입에 15를 쓰고, 흉작과 유가 상승에 대비한 준비금으로 10을 둔다. 실제 국가의 평균은 아니고, 한 선택이 다른 선택을 줄이는 모습을 보려는 숫자다.",
      "군사 원조 10을 받으면 국방 예산의 짐이 가벼워질 수 있지만 특정 장비 구매나 기지, 외교 지지가 조건으로 붙을 수 있다. 개발 차관 20으로 발전소를 앞당겨 지어도 외화로 갚아야 한다면, 수출 가격이 떨어질 때 교육·보건 몫이 줄 수 있다. 그래서 지원은 액수와 정책 선택권을 함께 봐야 한다.",
    ] },
    { id: "picture", level: "1", title: "4. 강대국의 압력과 새 국가의 선택은 서로 다른 축이다", bridge: "강대국의 경쟁과 현지 정치의 움직임은 한 원인으로 뭉칠 수 없다. 그럼 법적으로 독립한 정부에게 외부의 지원은 왜 여전히 필요했을까?", paragraphs: [
      "미국과 소련은 군사 지원과 차관, 전문가, 유학, 대형 사업을 제안했고, 정부들은 이를 이용해 정권과 개발 계획을 강화했다. 한 진영에 가까이 간 정부가 있었는가 하면, 양쪽의 경쟁 원조를 받아 선택지를 늘리려 한 정부도 있었다.",
      "나라 안에서는 농민·노동자·기업·군부·지역 지도자가 저마다 토지와 임금, 언어와 자치, 수입 허가를 두고 다퉜다. 쿠데타나 내전을 강대국의 지시만으로 설명하면 국내 갈등이 지워지고, 국내 문제만으로 설명하면 무기와 자금, 제재의 힘을 놓친다.",
    ] },
    { id: "need", level: "2", title: "5. 법적 독립 뒤에도 남은 기술·자본·시장·군사의 빈자리", bridge: "새 국가는 강대국이 옮기는 말이 아니라 여러 부족을 한꺼번에 풀어야 하는 행위자였다. 무엇을 얻고 무엇을 내주는지는 어떤 이름으로 나눠 볼 수 있을까?", paragraphs: [
      "식민 정부는 철도와 항만을 광산·농장·수출항에 맞춰 놓은 경우가 많았다. 독립 정부는 국내 지역을 연결하고 수입품을 직접 만들며 학교와 병원을 넓히려 했지만 세입과 기술자, 외화가 모자랐다.",
      "원조와 해외투자는 이 부족을 메울 수 있는 대신 구매처와 금리, 이익 송금, 정책 변경 같은 조건을 달고 온다. 1970년대의 석유 충격과 1980년대의 부채 위기, 냉전이 끝난 뒤의 민영화와 무역 개방은 출발 조건이 다른 나라마다 전혀 다른 결과를 냈다.",
    ] },
    { id: "names", level: "3", title: "6. 양극 질서·반둥과 비동맹·탈식민 개발 질서", bridge: "외부 압력과 내부 선택, 돈과 조건을 갈라 놓고 이름까지 붙였다. 이제 이 힘들이 예산 100의 선택 범위를 어떻게 바꾸는지 따라가 보자.", paragraphs: [
      "양극 질서는 미국과 소련이 동맹과 군사력의 두 중심을 이룬 국제 구조다. 1955년 반둥 회의는 새 국가들이 식민주의 반대와 주권, 평화 공존, 경제 협력을 공동 의제로 만든 자리였고, 뒤에 비동맹운동의 토대가 되었다.",
      "탈식민 개발 질서는 법적 독립을 얻은 국가들이 기존 수출 구조와 국제 자금 규칙 속에서 산업·복지·자치를 넓히려 한 제도와 갈등을 가리킨다. 세 개념은 세계를 세 시대로 자르는 말이 아니라 같은 예산 결정에 겹쳐 작동한 힘이다.",
    ] },
    { id: "mechanism", level: "4", title: "7. 외부 지원 조건은 예산 100의 정책 공간을 어떻게 바꿀까", bridge: "지원 조건을 거절하거나 바꿀 힘은 여럿이 함께 움직일 때 생길 수 있다. 반둥에 모인 나라들은 어떤 말로 그 요구를 적었을까?", paragraphs: [
      "예산 100에 개발 차관 20이 더해지면 정부는 전력과 도로를 빨리 지을 수 있다. 그런데 사업이 수입 기계와 외국 기술자에 의존하면 외화 지출도 늘고, 수출 수입이 줄 때는 원금과 이자가 외채 상환과 필수 수입에 둔 예산 15의 칸을 넘어설 수 있다.",
      "거꾸로 여러 나라가 공동 구매나 지역 시장, 원자재 협정을 만들면 한 공급자와 한 수출 시장에 대한 의존을 낮출 수 있다. 협상력이 저절로 생기는 것은 아니지만 고를 수 있는 계약의 수는 늘어난다. 정책 공간은 주권 선언만이 아니라 재정·기술·시장의 대안으로 재야 한다.",
    ] },
    { id: "source", level: "5", title: "8. 1955년 반둥 최종 공동성명이 만든 제3의 언어", bridge: "반둥의 정치적 언어는 1990년대의 무역 규칙과 다루는 것이 다르다. 두 문서를 나란히 놓으면 무엇이 보일까?", paragraphs: [
      "반둥 최종 공동성명은 경제·문화 협력, 인권과 자결, 식민주의 비판, 평화와 협력의 원칙을 함께 적었다. 참가국들은 같은 정치 체제를 가진 동맹이 아니었지만, 식민 지배를 끝내고 국제기구에서 더 큰 대표를 얻자는 공동 요구를 만들었다.",
      "이 문서를 미국과 소련 사이의 등거리 선언으로만 읽으면 경제 협력과 인종주의 반대가 빠진다. 거꾸로 완성된 단일 노선으로 보면 참가국 사이의 국경 분쟁과 동맹 선택, 국내 정치의 차이가 지워진다. 공동 문장은 협상의 출발점이었다.",
    ] },
    { id: "comparison", level: "6", title: "9. 1994년 마라케시 협정, 넓어진 무역 규칙의 범위", bridge: "반둥이 주권과 협력의 요구를 모았다면 마라케시는 상품·서비스·지식재산의 다자 규칙을 한 기구에 묶었다. 그 뒤의 세계를 한 방향으로 모이는 이야기로 읽어도 될까?", paragraphs: [
      "마라케시 협정과 선언은 우루과이라운드 결과를 바탕으로 세계무역기구를 만들고, 상품에 더해 서비스·지식재산과 분쟁 해결까지 한 제도 안에 넣었다. 회원국은 예측 가능한 규칙과 시장 접근을 얻는 대신 국내 정책을 약속한 규범에 맞춰야 했다.",
      "규칙이 같아도 모든 나라의 부담이 같지는 않다. 산업 구조와 행정 역량, 기업의 기술과 자본이 다르면 개방에서 얻는 몫도 조정 비용도 달라지므로, 개발도상국 우대 조항이 있다는 사실과 실제 협상력의 차이를 함께 봐야 한다.",
    ] },
    { id: "limits", level: "7", title: "10. 냉전 종식과 세계화는 한 방향의 수렴이 아니다", bridge: "반둥의 정치적 요구와 WTO의 법적 규칙은 서로 다른 시기의 선택 구조였다. 아래 질문으로 독립·개발·세계화를 한 직선에서 풀어 보자.", paragraphs: [
      "1991년 소련이 해체되면서 양극 구조는 끝났지만 군사 동맹과 핵무기, 지역 전쟁, 냉전기에 만들어진 국경은 남았다. 중국의 성장과 유럽 통합, 지역 기구, 세계 생산망은 권력의 중심과 의존 관계를 다시 바꿨다.",
      "세계화도 관세가 내려가는 과정 하나가 아니어서 컨테이너, 통신, 금융 자유화, 이주 통제, 지식재산 규칙이 서로 다른 속도로 움직였다. 어느 나라가 개방했는지만 묻지 말고, 누가 공급망의 표준과 신용, 기술, 플랫폼을 통제했는지까지 봐야 한다.",
    ] },
  ],
  overviewFlow: { title: "독립 뒤 정책 공간을 정하는 세 흐름", steps: [
    { actor: "신생 국가", movement: "예산과 산업·복지, 안보의 순서를 정한다.", receives: "법적 주권과 국내 정치의 요구" },
    { actor: "강대국과 국제 금융", movement: "원조·무기·차관에 조건을 붙인다.", receives: "동맹·상환·시장과 정책 영향력" },
    { actor: "비동맹·다자 기구", movement: "공동 요구와 무역 규칙을 만든다.", receives: "협상 통로와 회원국의 약속" },
  ] },
  numericCase: { title: "가용 예산 100의 선택", steps: [
    { label: "생활 역량", value: "30", detail: "식량·보건·교육" },
    { label: "기반 시설", value: "25", detail: "도로·전력·항만" },
    { label: "안보", value: "20", detail: "국방·국경 관리" },
    { label: "대외 지급", value: "15", detail: "외채·필수 수입" },
    { label: "준비금", value: "10", detail: "흉작·유가 충격" },
  ] },
  terms: { title: "1945년 이후를 읽는 세 개념", items: [
    { term: "양극 질서", description: "미국과 소련이 군사 동맹·핵 억지·원조의 두 큰 중심을 이룬 국제 구조다.", example: "신생 국가에 군사 원조 10을 제안하면서 외교 조건을 붙인다.", boundary: "모든 지역 갈등이 두 강대국의 지시로 생겼다는 뜻은 아니다." },
    { term: "반둥과 비동맹", description: "아시아·아프리카 국가들이 식민주의 반대·주권·평화와 경제 협력을 공동 의제로 만든 흐름이다.", example: "한 진영에 들어가는 대신 여러 지원처를 찾고 국제기구에서 대표를 늘리자고 요구한다.", boundary: "참가국의 체제가 같았거나 모든 전쟁에서 같은 입장이었다는 뜻은 아니다." },
    { term: "탈식민 개발 질서", description: "독립국이 식민지기의 생산 구조와 국제 자금·무역 규칙 속에서 산업·복지와 자치를 넓히려 한 제도와 갈등이다.", example: "차관 20으로 발전소를 지으면서 외화 상환과 정책 조건을 함께 계산한다.", boundary: "국가 주도나 시장 개방 가운데 하나가 모든 나라에 같은 결과를 낸다는 모형이 아니다." },
  ] },
  sources: [
    { source: "United Nations · Yearbook on Human Rights for 1955 (Bandung 공동성명 발췌)", excerpt: "fullest economic, cultural and political co-operation", application: "비동맹을 소극적 중립으로 줄이지 않고, 경제·문화·정치 협력·자결·반식민 요구가 한데 묶인 문서로 읽는다.", citation: "Final Communiqué of the Asian-African Conference, Bandung, 18–24 April 1955 (Extracts), in Yearbook on Human Rights for 1955, United Nations, 1957, p. 339", href: "https://digitallibrary.un.org/record/860963/files/1955-E.pdf", note: "29개 아시아·아프리카 국가가 합의한 경제·문화 협력, 인권, 자결, 평화 원칙을 UN 인권연감이 발췌해 실은 판본이다. 원문 전체가 아니라 발췌이며, 이 PDF는 34MB짜리 연감 전체라서 339쪽을 찾아야 한다." },
    { source: "World Trade Organization · Marrakesh Agreement 전문", excerpt: "more viable and durable multilateral trading system", application: "무역 규칙의 확대가 시장 접근과 국내 정책 약속을 함께 가져온다는 점을 개발 조건별로 비교한다.", citation: "Marrakesh Agreement Establishing the World Trade Organization, 15 April 1994, Preamble", href: "https://www.wto.org/english/docs_e/legal_e/04-wto_e.htm", note: "GATT를 잇는 통합된 다자 무역 체제를 세운다는 WTO 설립 협정의 전문이다. 같은 날 채택된 마라케시 선언에는 이 구절이 없어 출처를 설립 협정으로 바꿨다." },
  ],
  review: [
    "예산 100에 원조나 차관이 더해져도 정책 선택권이 줄 수 있는 까닭은 무엇일까? (답: 3·7절)",
    "반둥과 비동맹을 어느 진영에도 관여하지 않는 중립으로만 볼 수 없는 근거는 무엇일까? (답: 6·8절)",
    "WTO의 같은 규칙이 나라마다 다른 비용과 이익을 만들 수 있는 까닭은 무엇일까? (답: 9·10절)",
  ],
};

export default function ColdWarDecolonizationAndGlobalizationArticle() {
  return <WorldHistoryArticle data={data} />;
}
