import ShortExplainer from "@/components/viz/ShortExplainer";
import GoodsVsBookViz from "./trade-religion-and-translation-networks/viz/GoodsVsBookViz";
import MonsoonWindowViz from "./trade-religion-and-translation-networks/viz/MonsoonWindowViz";
import SilkRoadBundleViz from "./trade-religion-and-translation-networks/viz/SilkRoadBundleViz";
import WorldHistoryArticle, { type WorldHistoryArticleData } from "./WorldHistoryArticle";
import {
  CASE_SPEC,
  COMPARE_SPEC,
  LIMITS_SPEC,
  LINKS_SPEC,
  NAMES_SPEC,
  NEED_SPEC,
  OVERVIEW_SPEC,
  ROUTE_SPEC,
} from "./trade-religion-and-translation-networks/viz/sections.shorts";

const data: WorldHistoryArticleData = {
  // 절 첫 그림은 문단 0 앞(h2 바로 아래)에 둔다.
  figures: {
    overview: { 0: <ShortExplainer spec={OVERVIEW_SPEC} /> },
    "black-box": { 0: <ShortExplainer spec={LINKS_SPEC} />, 1: <MonsoonWindowViz /> },
    case: { 0: <ShortExplainer spec={CASE_SPEC} /> },
    picture: { 0: <ShortExplainer spec={ROUTE_SPEC} /> },
    need: { 0: <ShortExplainer spec={NEED_SPEC} /> },
    names: { 0: <ShortExplainer spec={NAMES_SPEC} /> },
    mechanism: { 0: <GoodsVsBookViz /> },
    source: { 0: <SilkRoadBundleViz /> },
    comparison: { 0: <ShortExplainer spec={COMPARE_SPEC} /> },
    limits: { 0: <ShortExplainer spec={LIMITS_SPEC} /> },
  },
  sections: [
    { id: "overview", level: "S", title: "1. 600~1500년의 세계는 멈춰 선 대륙들이 아니었다", bridge: "그러니 중세를 지역별 왕조 목록으로 끊어 읽지 않는다. 다음 물음은 이 연결을 실제로 만든 네 조건이 무엇이었느냐다.", paragraphs: [
      "600~1500년 사이 서아프리카의 금, 인도의 직물, 동남아시아의 향신료, 중국의 도자기와 비단은 육상·해상·사막 길을 여러 번 갈아탔고, 불교·이슬람·기독교와 수학·천문·의학 지식도 사람과 책을 따라 움직였다.",
      "그렇다고 한 문명이 다른 곳에 완성품을 건넨 것은 아니다. 항구와 수도, 사원과 학교, 상인 가족과 번역자가 저마다 받아들이고 고쳐 썼다. 물건과 생각은 왜 다른 속도로 퍼졌을까? 향신료 100묶음의 여행을 따라가며 그 과정을 본다.",
    ] },
    { id: "black-box", level: "B", title: "2. 바람·항구·상인 공동체·번역 기관의 연결", bridge: "연결망은 길만의 문제가 아니었다. 이제 100묶음의 수량이 어떻게 달라지는지 내려가 본다.", paragraphs: [
      "계절풍은 배가 떠날 수 있는 달을 정하고, 항구는 창고·세금·수리·환전을 제공한다. 타지에 자리 잡은 상인 공동체가 언어와 신용을 이어 주는 한편, 궁정·사원·학교의 번역자는 낯선 지식을 현지 개념으로 옮긴다.",
      "어느 하나만 빠져도 흐름은 느려진다. 바람을 놓치면 몇 달을 기다려야 하고, 항구에 전쟁이 나거나 통행세가 바뀌면 상인은 다른 길을 택한다. 책은 베끼고 가르치는 일이 따라붙어야 해서 상품보다 늦게 퍼지거나 전혀 다른 독자를 만난다.",
    ] },
    { id: "case", level: "0", title: "3. 향신료 100묶음이 계절풍을 타고 세 항구를 지난다", bridge: "구간마다 물량이 달라졌다. 그렇다면 생각도 배와 같은 길로 갔을지, 두 경로를 나눠 볼 차례다.", paragraphs: [
      "동남아시아 항구에서 향신료 100묶음이 떠난다고 가정하자. 현지 소비와 세금으로 20묶음이 빠지면 80묶음이 인도 항구로 가고, 거기서 다시 30묶음이 팔려 서아시아 항구까지 이어지는 것은 50묶음이다.",
      "이 숫자는 특정 항해를 실제로 잰 값이 아니라 구간별 중개를 보여 주려는 장부다. 처음 생산한 사람과 마지막에 쓰는 사람은 서로 만나지 않고, 각 항구의 상인·통치자·운송인이 위험과 이익을 나눠 가진다.",
    ] },
    { id: "picture", level: "1", title: "4. 겹치지만 같지 않은 배의 항로와 신앙·지식의 길", bridge: "물건과 생각이 같은 배를 타도 퍼지는 방식은 같지 않았다. 다음은 먼 항구에 신뢰와 통역의 장소가 왜 필요했는지다.", paragraphs: [
      "상인이 항구에 머문다고 해서 주민 모두가 그 종교를 받아들이지는 않는다. 혼인·후원·교육·정치 동맹이 쌓여 가면 특정 도시와 계층부터 신앙과 법 관습이 바뀔 수 있다.",
      "천문표나 의학서라면 번역자가 단어와 측정법부터 맞춰야 한다. 옮기는 동안 설명이 덧붙고 오류도 생기는데, 그렇게 새 독자의 물음에 맞춰 가다 보면 원문과는 다른 지식 전통으로 자란다.",
    ] },
    { id: "need", level: "2", title: "5. 낯선 곳의 거래에 필요했던 신뢰와 통역", bridge: "거래를 거듭하고 지식을 옮기는 일 밑에는 이런 사회적 기반이 있었다. 이제 세 장치에 이름을 붙인다.", paragraphs: [
      "먼 항구에서 누가 계약을 어겨도 고향의 법정은 바로 손을 쓰지 못한다. 그래서 친족·동향 상인·종교 공동체의 평판과 보증이 거래 상대를 찾고 분쟁을 푸는 장치가 됐다.",
      "이 공동체가 새로 온 이주자에게는 도움이 되어도 바깥 사람은 밀어낼 수 있었다. 통치자 역시 세금 수입과 외교를 바라고 상인 자치를 허용하는가 하면, 전쟁이나 종교 갈등이 닥치면 재산을 몰수하기도 했다.",
    ] },
    { id: "names", level: "3", title: "6. 계절풍 항해, 디아스포라, 번역 기관", bridge: "자연의 주기와 사람의 관계, 지식을 다시 짜는 일을 구분했다. 이어서 100묶음과 책 한 권을 함께 쫓아간다.", paragraphs: [
      "중세의 연결망은 기술 하나가 만들어 낸 것이 아니다. 바람을 읽는 항해 지식과 타지에 정착한 공동체, 문장을 다른 개념 체계로 옮기는 기관이 서로의 빈자리를 메웠다.",
      "다만 세 요소가 미친 영향은 지역마다 다르다. 인도양 항구, 사하라 대상로, 중앙아시아 오아시스, 동아시아의 육상·해상망은 계절도 정치 조건도 같지 않았다.",
    ] },
    { id: "mechanism", level: "4", title: "7. 100묶음과 책 한 권은 왜 다른 속도로 퍼질까", bridge: "같은 전달망 안에서 상품은 수량이 달라지고 지식은 해석이 달라졌다. 길이 정말 여러 갈래였는지는 자료로 확인한다.", paragraphs: [
      "향신료는 100에서 80, 다시 50묶음으로 줄어드는 동안 항구마다 가격이 붙는다. 항해 안내서 한 권은 선장 한 명에게 건너간 뒤 필사본 열 권이 될 수도 있지만, 번역되지 않으면 다른 언어권 선원에게는 쓸모가 없다.",
      "거꾸로 종교 이야기와 계산법은 물건이 사라진 뒤에도 사람의 기억과 학교에 남는다. 물질이 흐른 크기와 문화에 미친 영향의 크기를 같은 단위로 재지 않는 까닭이다.",
    ] },
    { id: "source", level: "5", title: "8. 실크로드는 한 줄이 아닌 여러 길의 묶음", bridge: "여러 구간과 운송 수단이 이어졌다는 설명을 확인했다. 그렇다면 여행기 한 권은 어디까지 증거가 될 수 있을까?", paragraphs: [
      "유네스코의 설명에서 실크로드는 동유럽·서아시아·중앙아시아·동아시아를 가로지르는 여러 육상 길과 중국·동남아시아·인도·아프리카를 잇는 해상로의 묶음이다. ‘실크로드’라는 이름부터가 후대에 생겼다.",
      "따라서 한 왕조가 길을 열거나 닫았다고 연결망 전체가 한꺼번에 켜지고 꺼진 것은 아니다. 전쟁으로 한 구간이 막히면 다른 산길·강·바닷길이 커질 수 있었고, 상품에 따라 유리한 경로도 달랐다.",
    ] },
    { id: "comparison", level: "6", title: "9. 마르코 폴로 필사본에 섞인 여행·전언·전설", bridge: "여행기는 지도나 통계처럼 그대로 가져다 쓸 수 없다. 남은 것은 교류를 한 방향의 선물로 그리지 않기 위한 한계 정리다.", paragraphs: [
      "미국 의회도서관이 소개하는 1350년 무렵의 『마르코 폴로의 여행』 필사본에는 중앙아시아와 동아시아에 관한 여행 보고, 전해 들은 말, 전설, 실용 정보가 한데 섞여 있다. 유럽 독자는 이런 글에서 넓은 세계의 한 모습을 얻었다.",
      "그러나 이 기록이 13세기 유라시아의 모든 지역을 같은 정확도로 그려 낸 것은 아니다. 저자와 구술 기록자, 필사자, 후대의 소장 과정이 겹겹이 쌓였으니 다른 지역 사료와 고고학 자료에 대 보아야 한다.",
    ] },
    { id: "limits", level: "7", title: "10. 평화로운 융합도 한 문명의 선물도 아닌 교류", bridge: "상품과 사람과 지식이 구간마다 다시 만들어지는 연결망을 세워 보았다. 아래 질문을 들고 다른 사례에도 대 보자.", paragraphs: [
      "교류망은 전염병과 노예 거래, 정복군과 약탈 정보도 실어 날랐다. 14세기 흑사병이 보여 주듯 연결이 커질수록 충격도 넓게 퍼질 수 있으니, 번영과 취약성은 같은 길에서 생긴 셈이다.",
      "‘이슬람이 지식을 보존해 유럽에 전달했다’거나 ‘중국 발명이 서쪽으로 갔다’는 한 문장도 중간의 번역자와 지역 학자, 고쳐 쓴 과정을 지워 버린다. 출발지와 도착지만 볼 것이 아니라 여러 재구성 지점을 봐야 한다.",
    ] },
  ],
  overviewFlow: { title: "중세 연결망의 네 조건", steps: [
    { actor: "계절풍과 항로", movement: "떠날 시기와 갈 수 있는 길을 정한다.", receives: "항해 지식과 선박 기술" },
    { actor: "항구", movement: "보관·수리·환전을 제공한다.", receives: "세금" },
    { actor: "상인 공동체", movement: "신용과 통역을 제공한다.", receives: "이윤·정착권" },
    { actor: "사원·궁정·학교", movement: "문헌을 번역하고 가르치며 다시 쓴다.", receives: "후원과 권위" },
  ] },
  numericCase: { title: "향신료 100묶음의 구간별 이동", steps: [
    { label: "출발 항구", value: "100묶음", detail: "생산지에서 선적" },
    { label: "인도 항구", value: "80묶음", detail: "20은 현지 소비와 세금" },
    { label: "서아시아 항구", value: "50묶음", detail: "30은 중간 시장 판매" },
  ] },
  terms: { title: "상품과 지식을 잇는 세 장치", items: [
    { term: "계절풍 항해", description: "인도양에서 계절에 따라 방향이 바뀌는 바람을 이용해 출항과 귀환 시기를 정하는 항해다.", example: "한 방향의 바람을 놓치면 그 방향의 바람이 다시 불 때까지 기다린다.", boundary: "바람만 안다고 안전한 항해가 보장되는 것은 아니다." },
    { term: "상인 디아스포라", description: "타지 항구에 정착해 고향과 현지를 신용·언어·친족 관계로 잇는 상인 공동체다.", example: "낯선 구매자의 평판과 보증을 확인한다.", boundary: "공동체 안의 신뢰는 바깥 사람의 배제로 이어질 수 있다." },
    { term: "번역 기관", description: "문헌과 지식을 다른 언어·개념·측정법으로 옮기고 가르치는 일을 꾸준히 이어 가는 장소와 조직이다.", example: "천문표의 용어와 숫자 체계를 새 독자에게 맞춘다.", boundary: "번역은 뜻을 그대로 복사하는 중립 과정이 아니다." },
  ] },
  sources: [
    { source: "UNESCO · About the Silk Roads", excerpt: "did not follow a single itinerary", application: "100묶음 사례는 육상 한 줄이 아니라 여러 지역과 해상로가 구간별로 이어진 망 위에 놓인다.", citation: "UNESCO Silk Roads Programme", href: "https://www.unesco.org/en/silk-roads/about-silk-roads?hub=196704", note: "실크로드라는 후대 명칭, 육상·해상 경로의 다양성과 상품·기술·종교 이동을 설명하는 공식 개관이다." },
    { source: "Library of Congress · The Travels of Marco Polo", excerpt: "travel report, legend, hearsay", application: "여행기 한 권이라도 문장을 직접 관찰·전언·전설로 나눠 다른 사료와 맞춰 봐야 하는 까닭이 드러난다.", citation: "Library of Congress, World Digital Library manuscript 14300", href: "https://www.loc.gov/resource/gdcwdl.wdl_14300/?st=gallery", note: "1350년 무렵 필사본의 제작·전승과 내용 성격을 설명하는 의회도서관 소장 기록이다." },
  ],
  review: [
    "향신료 100묶음이 한 상인의 직통 거래가 아닌 이유는 무엇일까? (답: 3·7절)",
    "상품과 종교·지식이 같은 길을 타고도 다른 속도로 퍼지는 이유는 무엇일까? (답: 4절)",
    "여행기를 실제 관찰의 완전한 기록으로 쓰면 안 되는 이유는 무엇일까? (답: 9절)",
  ],
};

export default function TradeReligionAndTranslationNetworksArticle() {
  return <WorldHistoryArticle data={data} />;
}
