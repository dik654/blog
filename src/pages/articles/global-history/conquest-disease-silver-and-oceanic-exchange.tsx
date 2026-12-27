import ShortExplainer from "@/components/viz/ShortExplainer";
import WorldHistoryArticle, { type WorldHistoryArticleData } from "./WorldHistoryArticle";
import DemandPressureViz from "./conquest-disease-silver-and-oceanic-exchange/viz/DemandPressureViz";
import SilverSplitViz from "./conquest-disease-silver-and-oceanic-exchange/viz/SilverSplitViz";
import TwoLedgersViz from "./conquest-disease-silver-and-oceanic-exchange/viz/TwoLedgersViz";
import { COMPARE_SPEC, LIMITS_SPEC, LINKS_SPEC, MITA_SPEC, NAMES_SPEC, OVERVIEW_SPEC, PICTURE_SPEC } from "./conquest-disease-silver-and-oceanic-exchange/viz/sections.shorts";

const data: WorldHistoryArticleData = {
  figures: {
    overview: { 0: <ShortExplainer spec={OVERVIEW_SPEC} /> },
    "black-box": { 0: <ShortExplainer spec={LINKS_SPEC} /> },
    case: { 0: <SilverSplitViz /> },
    picture: { 0: <ShortExplainer spec={PICTURE_SPEC} /> },
    need: { 0: <DemandPressureViz /> },
    names: { 0: <ShortExplainer spec={NAMES_SPEC} /> },
    mechanism: { 0: <TwoLedgersViz /> },
    source: { 0: <ShortExplainer spec={MITA_SPEC} /> },
    comparison: { 0: <ShortExplainer spec={COMPARE_SPEC} /> },
    limits: { 0: <ShortExplainer spec={LIMITS_SPEC} /> },
  },
  sections: [
    { id: "overview", level: "S", title: "1. 1492년 뒤의 연결, 상품 교환만으로는 설명되지 않는다", bridge: "대양 연결을 배와 상품의 성공담으로 좁히지 않기로 했으니, 함께 움직인 흐름을 나눠 보자.", paragraphs: [
      "15세기 말 뒤로 대서양·태평양·인도양의 기존 망이 더 직접 이어지면서 사람과 작물, 동물, 병원체, 귀금속이 대륙 사이를 크게 움직였다. 유럽 제국의 정복과 아메리카 원주민 사회의 붕괴, 아프리카인의 강제 이주, 아시아의 은 수요가 한 체계 안에서 만난 것이다.",
      "이를 ‘신항로 개척’이라고만 부르면 이미 있던 아메리카·아프리카·아시아의 사회와 강제가 지워진다. 그래서 포토시에서 은 100단위를 캐내는 가정 사례를 붙들고, 생태 변화와 노동, 세금, 세계 결제가 어떻게 이어졌는지 따라가 보자.",
    ] },
    { id: "black-box", level: "B", title: "2. 정복·생물 이동·광산 노동·은 결제, 한데 묶인 흐름", bridge: "대양 연결의 수익과 손실은 서로 다른 장부에 적혔다. 그렇다면 은 100단위는 실제로 어느 길을 갈까?", paragraphs: [
      "정복군과 식민 정부는 토지와 노동 의무를 새로 짰다. 배는 은과 작물만 옮긴 것이 아니라 천연두·홍역 같은 병원체도 함께 실어 날랐고, 광산의 은은 왕실 세금과 상인 결제를 거쳐 유럽과 아시아 시장으로 흘렀다.",
      "은의 가격은 시장 장부에 남는데, 강제 이주와 질병, 광산 먼지와 수은 오염은 같은 비용표에 충분히 잡히지 않는다. 세계 교역을 읽으려면 지급 흐름과 사람·환경의 손실을 같은 지도에서 따로 적어야 하는 까닭이다.",
    ] },
    { id: "case", level: "0", title: "3. 포토시 은 100단위는 어디까지 갈까", bridge: "가정한 은의 양은 구간마다 줄고 다른 청구권으로 바뀌었다. 이때 이동의 비용은 양쪽에 고르게 남았을까?", paragraphs: [
      "포토시에서 정련한 은 100단위를 가정해 보자. 15는 현지 지급과 거래에 남고 세금·운송·손실로 25를 거치면, 60이 대서양 건너 유럽 장부에 잡힌다. 그중 40은 상품 결제와 재수출을 통해 아시아 시장으로 이어진다고 놓는다.",
      "이 비율은 역사 평균이 아니라 흐름을 쪼개 보려는 예시다. 눈여겨볼 것은 한 번 캐낸 은이 지역마다 다른 가격과 세금, 환율을 만나며 여러 경제의 지급 수단이 되는 동안, 생산지의 노동 비용과 최종 결제지는 멀리 떨어진다는 점이다.",
    ] },
    { id: "picture", level: "1", title: "4. 은과 질병, 다르게 남은 비용", bridge: "같은 배와 길이 가치와 위험을 반대 방향으로 옮길 수도 있다. 그러면 결제 수요는 강제 노동과 어떻게 맞닿았을까?", paragraphs: [
      "은은 장부에서 세입과 무역 대금으로 보이지만 병원체는 화물 목록에 적히지 않았다. 감염병의 충격도 지역의 인구 밀도와 기존 면역, 전쟁과 기근에 따라 달라서, 질병 숫자 하나로 전체 붕괴를 설명할 수는 없다.",
      "강제로 옮겨진 아프리카인과 광산·농장 노동을 맡은 원주민이 겪은 일 역시 은의 목적지 지도와는 다르다. 흐름이 세계적이었다고 해서 이익과 선택권까지 세계에 고르게 퍼진 것은 아니다.",
    ] },
    { id: "need", level: "2", title: "5. 결제 수요가 광산 생산과 강제력을 밀어 올렸다", bridge: "멀리 있는 은 수요가 생산지의 노동 제도를 압박할 수 있다는 것을 보았다. 이제 얽힌 구조들에 이름을 붙여 보자.", paragraphs: [
      "유럽 상인에게는 아시아 상품을 살 결제 수단이 필요했고, 아시아의 여러 시장에서 은은 수요가 높았다. 여기에 세입을 원하는 왕실과 안정된 노동력을 원하는 광산 사업자가 있었고, 이 수요가 안데스의 미타 같은 강제 노동 동원과 결합했다.",
      "그렇다고 은 수요 하나가 정복과 노동 제도를 저절로 만들었다고 볼 수는 없다. 식민 법과 현지 권력자, 기술, 수은 공급, 운송로, 저항이 함께 생산량과 사람의 부담을 정했다.",
    ] },
    { id: "names", level: "3", title: "6. 생물 교환, 은 회로, 강제 광산 노동", bridge: "생태·결제·권력의 흐름을 갈라 놓았으니, 은 100단위와 장부 밖 손실을 함께 뒤따라가 보자.", paragraphs: [
      "대양 연결은 성격이 다른 이동들을 한데 묶었다. 작물과 병원체는 생태를 바꾸고 은은 떨어진 시장의 가격과 세금을 이었으며, 식민 권력은 생산지에서 노동을 강제했다.",
      "세 구조가 같은 속도로 변하는 것은 아니다. 은 생산이 줄어도 옮겨 심은 작물은 남을 수 있고, 독립 뒤에도 광산 도시의 환경과 토지 관계는 이어질 수 있다.",
    ] },
    { id: "mechanism", level: "4", title: "7. 은 100단위의 길 옆에 적을 기록 밖 손실", bridge: "시장에 기록된 이동과 기록되기 어려운 손실을 두 장부로 나눴다. 그 노동 제도는 실제 자료에서 어떻게 확인될까?", paragraphs: [
      "광산에서 은 100이 나오려면 채굴·운반·정련·주조가 이어져야 한다. 현지에 15가 남고 25가 세금·운송·손실로 빠진 뒤 60이 대서양을 건너며, 유럽 상인은 그중 40을 아시아 상품 대금으로 다시 보낼 수 있다.",
      "같은 경로 옆에 노동일수, 사망과 부상, 농촌의 일손 부족, 수은 오염을 적으면 이익표가 달라진다. 정확한 수치를 모를 때는 0으로 놓지 말고 자료의 빈칸으로 표시해야 한다.",
    ] },
    { id: "source", level: "5", title: "8. 포토시의 미타, 이름 너머에서 확인할 것", bridge: "은 산출량 뒤에는 노동을 동원하는 규칙이 있었다. 생물 교환이 남긴 충격도 지역마다 달랐을까?", paragraphs: [
      "스미스소니언 서지는 1573~1700년의 미타를 다룬 연구를 안내한다. 이 연도는 그 책이 다루는 범위이고, 미타는 1812년에야 공식 폐지됐다.",
      "‘미타’라는 이름만으로는 실제 부담을 알 수 없다. 어느 공동체에서 몇 명을 얼마나 자주 보냈는지, 임금과 부채, 이동·질병·도망·저항은 어땠는지를 지역 기록으로 더 확인해야 한다.",
    ] },
    { id: "comparison", level: "6", title: "9. 콜럼버스 교환: 작물의 이동과 대규모 죽음", bridge: "생태 교환의 이익과 죽음을 한 단어 아래 감추지 않고 읽었다. 그렇다면 1492년 전의 세계는 끊겨 있었을까?", paragraphs: [
      "콜럼버스 교환은 감자·옥수수·말 같은 생물의 이동과 천연두·홍역 등 감염병의 확산을 함께 가리키는 말이다. 연구는 아메리카에서도 지역마다 인구 밀도와 반복 감염의 양상이 달랐다는 점을 강조한다.",
      "질병만으로 정복의 결과를 모두 설명할 수도 없어서, 전쟁과 강제 노동, 식량 생산의 붕괴, 정치 동맹이 감염 충격과 결합했다. 한편 아메리카 작물은 유라시아와 아프리카의 식량 체계와 인구를 오랜 기간에 걸쳐 바꿨다.",
    ] },
    { id: "limits", level: "7", title: "10. 세계 연결은 유럽의 항해에서 처음 시작되지 않았다", bridge: "대양 정복 뒤에 생긴 새 규모와 그 전부터 있던 연결을 함께 보았다. 아래 질문을 들고 다른 상품망도 읽어 보자.", paragraphs: [
      "1492년 전에도 인도양·사하라·유라시아·태평양과 아메리카 내부에는 장거리 교역망이 있었다. 새로웠던 것은 ‘연결의 발명’이라기보다, 대서양 정복과 식민 국가가 기존 망을 강제로 묶고 이동의 규모와 방향을 바꿨다는 데 있다.",
      "은이 세계를 하나로 만들었다는 말도 지역별 화폐·신용·현물 거래를 지워 버릴 수 있다. 어느 시장에서 은이 어떤 단위로 쓰였고 누가 손에 넣을 수 있었는지는 다른 결제 수단과 함께 살펴야 한다.",
    ] },
  ],
  overviewFlow: { title: "대양 정복 뒤의 세 흐름", steps: [
    { actor: "식민 권력과 광산", movement: "토지·노동을 새로 짜서 은과 상품을 생산한다.", receives: "세입과 통제" },
    { actor: "대서양 항구와 상인", movement: "은·사람·작물·병원체를 옮긴다.", receives: "운송료와 무역 청구권" },
    { actor: "유럽·아시아 시장", movement: "은으로 상품과 세금을 결제한다.", receives: "귀금속과 먼 생산지의 상품" },
  ] },
  numericCase: { title: "은 100단위의 가정 경로", steps: [
    { label: "안데스 생산", value: "100", detail: "정련된 은" },
    { label: "유럽 도착", value: "60", detail: "현지 15·세금/운송/손실 25 제외" },
    { label: "아시아 결제", value: "40", detail: "상품 결제와 재수출" },
  ] },
  terms: { title: "새 대양 연결을 읽는 세 구조", items: [
    { term: "생물 교환", description: "작물·가축·사람·병원체가 대륙 사이를 오가며 생태와 생활을 바꾸는 과정이다.", example: "감자와 옥수수의 확산 옆에 천연두 감염을 함께 적는다.", boundary: "모든 이동이 자발적이었거나 서로에게 같은 이익을 준 것은 아니다." },
    { term: "은 회로", description: "광산의 은이 세금·운송·무역 결제를 거치며 여러 대륙의 시장을 잇는 지급 경로다.", example: "은 100 중 60이 유럽으로 가고, 그 60 가운데 40이 아시아 결제로 이어진다.", boundary: "가정한 비율을 실제 역사 평균으로 쓸 수는 없다." },
    { term: "강제 광산 노동", description: "식민 권력이 공동체마다 인원과 기간을 할당해 광산 노동을 내놓게 하는 제도다.", example: "포토시 미타가 농촌의 노동자를 광산으로 끌어낸다.", boundary: "노예제·부역·채무 노동은 법적 형태도 겪는 일도 서로 다르다." },
  ] },
  sources: [
    { source: "Smithsonian · The Potosí mita, 1573–1700", excerpt: "compulsory Indian labor in the Andes", application: "은 100의 생산을 자연 자원의 발견이 아니라 사람을 동원한 식민 노동 제도의 결과로 읽게 된다.", citation: "Jeffrey A. Cole, The Potosí Mita, 1573–1700: Compulsory Indian Labor in the Andes, Stanford University Press, 1985 (Smithsonian Libraries 서지 기록; 2026-10-09 자동 조회는 403이라 브라우저로 확인)", href: "https://www.si.edu/object/potosi-mita-1573-1700-compulsory-indian-labor-andes-jeffrey-cole%3Asiris_sil_707155", note: "포토시 미타의 시기와 강제 노동이라는 연구 범위를 확인할 수 있는 스미스소니언 서지 기록이다." },
    { source: "Journal of Economic History · Plague and Lethal Epidemics", excerpt: "did not affect all American regions", application: "감염병 충격을 아메리카 전체의 사망률 하나로 놓지 않고 지역별 밀도·반복 감염·다른 충격과 나눠 보게 된다.", citation: "Guido Alfani & Tommy E. Murphy (2017), Plague and Lethal Epidemics in the Pre-Industrial World, Journal of Economic History 77(1), doi:10.1017/S0022050717000092", href: "https://www.cambridge.org/core/journals/journal-of-economic-history/article/plague-and-lethal-epidemics-in-the-preindustrial-world/1D2D564AD8560ABACAF9D81A65F27CED", note: "전근대 유행병과, 콜럼버스 교환 뒤 아메리카에서 지역마다 달랐던 감염 양상을 검토한 연구다." },
  ],
  review: [
    "은 100단위의 세계 이동과 생산지의 노동 비용은 왜 서로 다른 장부에 남을까? (답: 3·7절)",
    "콜럼버스 교환을 작물의 확산만으로 설명하면 무엇을 놓칠까? (답: 4·9절)",
    "1492년을 세계 연결의 첫 시작이라고 할 수 없는 이유는 무엇일까? (답: 10절)",
  ],
};

export default function ConquestDiseaseSilverAndOceanicExchangeArticle() {
  return <WorldHistoryArticle data={data} />;
}
