import ShortExplainer from "@/components/viz/ShortExplainer";
import FourFlowsViz from "./empires-roads-taxes-and-law/viz/FourFlowsViz";
import GrainSplitViz from "./empires-roads-taxes-and-law/viz/GrainSplitViz";
import LawOverlapViz from "./empires-roads-taxes-and-law/viz/LawOverlapViz";
import LedgerVsGrainViz from "./empires-roads-taxes-and-law/viz/LedgerVsGrainViz";
import { COMPARE_SPEC, LIMITS_SPEC, NAMES_SPEC, NEED_SPEC, OVERVIEW_SPEC, PATH_SPEC, PILLAR_SPEC, ROAD_SPEC } from "./empires-roads-taxes-and-law/viz/sections.shorts";
import WorldHistoryArticle, { type WorldHistoryArticleData } from "./WorldHistoryArticle";

const data: WorldHistoryArticleData = {
  figures: {
    overview: { 0: <ShortExplainer spec={OVERVIEW_SPEC} /> },
    "black-box": { 0: <FourFlowsViz /> },
    case: { 0: <GrainSplitViz /> },
    picture: { 0: <ShortExplainer spec={ROAD_SPEC} /> },
    need: { 0: <ShortExplainer spec={NEED_SPEC} />, 1: <LawOverlapViz /> },
    names: { 0: <ShortExplainer spec={NAMES_SPEC} /> },
    mechanism: { 0: <ShortExplainer spec={PATH_SPEC} />, 1: <LedgerVsGrainViz /> },
    source: { 0: <ShortExplainer spec={PILLAR_SPEC} /> },
    comparison: { 0: <ShortExplainer spec={COMPARE_SPEC} /> },
    limits: { 0: <ShortExplainer spec={LIMITS_SPEC} /> },
  },
  sections: [
    { id: "overview", level: "S", title: "1. 지도에서 한 색인 제국, 안쪽은 하나가 아니었다", bridge: "제국을 한 사람의 명령이 곧바로 닿는 공간으로 보지 않기로 했으니, 그 안을 실제로 오간 네 흐름부터 나눠 보자.", paragraphs: [
      "기원전 수세기부터 서기 수세기 사이에 페르시아·마우리아·한·로마 같은 큰 정치체는 언어와 관습이 서로 다른 지역을 묶었다. 지도에는 한 색으로 칠해지지만, 수도의 관리가 모든 마을을 직접 다스린 것은 아니다.",
      "명령과 세금이 오가는 길목에는 지방 관리와 도시 엘리트, 사원, 군대, 촌락 공동체가 끼어 있었다. 곡물 100자루를 걷어 쓰는 작은 장부 하나를 붙들고, 도로·조세·현지 법이 어떻게 제국을 지탱했고 어디서 힘이 달렸는지 따라가 보자.",
    ] },
    { id: "black-box", level: "B", title: "2. 명령·세금·병력·정보, 따로 움직인 네 흐름", bridge: "수도와 지방 사이에서 움직이는 것이 하나가 아니라면, 그중 곡물 100자루는 어디에 쓰일까?", paragraphs: [
      "수도에서는 법과 임명장이 내려가고 지방에서는 곡물·동전·노동이 올라간다. 병력은 변경과 도로를 지키며 움직이는데, 수확량이나 반란, 재판에 관한 정보는 보고서와 사절에 실려 늦게야 돌아온다.",
      "네 흐름의 속도는 같지 않다. 도로가 끊기거나 현지 관리가 숫자를 바꾸면 수도의 명령이 그대로 남아 있어도 실제 세입과 통제는 달라진다. 그러니 제국 행정을 떠받친 것은 명령문보다 그것을 전달하고 번역하는 사슬이었다.",
    ] },
    { id: "case", level: "0", title: "3. 곡물 100자루를 지방과 변경에 나누면", bridge: "걷은 양과 실제로 쓸 수 있는 양이 다르다는 점을 확인했다. 이 몫들을 실어 나르는 도로는 또 누구를 위한 길이었을까?", paragraphs: [
      "한 지방이 곡물 100자루를 공납한다고 가정해 보자. 30자루는 지방 창고와 관리 급료에, 25자루는 변경 수비대에, 20자루는 도로·역참·운송에, 15자루는 흉년 구휼에 배정하고 나머지 10자루는 운송 중 손실과 부패로 사라진다.",
      "특정 제국의 평균이 아니라 행정 기능을 갈라 보려고 세운 가정이다. 장부에 100이 적혀도 중앙 금고가 마음대로 쓸 수 있는 100은 아니어서, 군대와 기반 시설을 유지하는 비용이 세입 안에서 먼저 빠진다.",
    ] },
    { id: "picture", level: "1", title: "4. 도로는 시장과 군대를 함께 움직였다", bridge: "100자루 가운데 20자루는 길과 전달 체계를 유지하는 비용이었다. 그런데 길만 있으면 먼 마을이 명령대로 움직일까?", paragraphs: [
      "제국의 도로는 상인에게도 이동 경로가 되었지만, 처음 목적은 군대와 관리, 우편인 경우가 많았다. 같은 길로 세금과 상품이 오가면서 시장이 커질 수 있었고, 징발과 감시도 그만큼 빨라졌다.",
      "길이 놓였다고 누구나 똑같이 쓸 수 있었던 것은 아니다. 역참의 말과 숙소는 공문을 든 사절에게 먼저 돌아갈 수 있었고, 민간인이 이동하는 비용은 통행세와 치안, 계절에 따라 크게 달랐다.",
    ] },
    { id: "need", level: "2", title: "5. 먼 지방에는 왜 현지 권력과 번역이 필요했을까", bridge: "도로만으로는 명령이 행동으로 바뀌지 않는다. 길과 장부, 겹친 규칙이 맡은 일에 이제 이름을 붙여 보자.", paragraphs: [
      "수도가 마을마다의 토지와 가족 관계, 관습법까지 알 수는 없다. 그래서 현지 귀족과 사제, 서기관을 세금 징수와 재판에 끌어들이고, 기존 제도를 일부 남겨 두는 대신 충성을 요구했다.",
      "이 타협은 통치 비용을 줄이는 한편 지방 권력자의 착취와 정보 독점을 키울 수 있다. 중앙의 법, 지방의 관습, 종교 공동체의 규칙이 겹치는 곳에서는 어느 법정과 어느 신분이 우선하느냐부터가 정치 문제다.",
    ] },
    { id: "names", level: "3", title: "6. 제국 물류·재정 가시성·법의 중첩", bridge: "길과 숫자와 규칙이 맡는 일을 갈라 놓았으니, 곡물 100자루가 실제 권력으로 바뀌는 경로를 처음부터 따라가 보자.", paragraphs: [
      "제국의 힘은 땅이 넓다는 사실보다, 멀리 있는 사람과 자원을 얼마나 자주 들여다보고 움직일 수 있느냐에 달려 있다. 물류와 장부, 법정은 저마다 다른 방식으로 그 능력을 만든다.",
      "세 장치를 다 갖춰도 통제가 완성되지는 않는다. 운송 손실이나 거짓 보고, 현지 저항, 계승 분쟁이 생기면 같은 제도도 갑자기 느슨해질 수 있다.",
    ] },
    { id: "mechanism", level: "4", title: "7. 100자루가 세금·급료·구휼로 바뀌는 길", bridge: "한 숫자가 여러 기능과 권리로 갈라지는 과정을 따라왔다. 그렇다면 돌기둥에 새긴 실제 명령은 누구를 향했을까?", paragraphs: [
      "촌락이 100자루를 내면 지방 서기관이 양과 납부자를 적는다. 창고 관리자가 30자루를 남기고 수송대가 25자루를 변경으로 옮기며, 20자루는 길과 역참을 돌보는 사람에게, 15자루는 흉년의 배급에 돌아간다. 남은 10자루는 운송 중 손실과 부패로 사라진다.",
      "단계마다 담당자가 장부와 실물을 함께 쥐고 있으면 누락을 숨길 수 있다. 계량·운송·감사를 서로 다른 사람에게 맡기면 중앙의 눈은 밝아지지만 행정 비용과 문서도 늘어난다. 결국 제국의 힘은 총세입과 실제 전달률 사이에서 정해진다.",
    ] },
    { id: "source", level: "5", title: "8. 아소카 칙령의 돌기둥은 누구에게 말을 걸까", bridge: "명령을 오래 남겨 여러 곳에서 읽히게 하는 매체를 보았다. 이제 다른 제국들의 길과 나란히 놓아 보자.", paragraphs: [
      "대영박물관이 소장한 사암 기둥 조각에는 기원전 3세기 마우리아 왕 아소카의 주요 기둥 칙령 6호 일부가 새겨져 있다. 돌기둥은 왕의 규범과 행정 메시지를 정해진 장소에 내걸고 거듭 읽히게 하는 매체였다.",
      "이 조각으로 칙령이 실제로 있었고 넓은 지역에 세워졌다는 것은 알 수 있다. 그러나 주민 모두가 글을 직접 읽었거나 그대로 따랐다는 것까지 증명되지는 않아서, 언어와 문자, 낭독자, 지역 집행자를 함께 확인해야 한다.",
    ] },
    { id: "comparison", level: "6", title: "9. 페르시아·한·로마의 도로, 같은 기능과 다른 제도", bridge: "한 제국의 칙령은 넓은 비교를 시작하는 발판으로만 썼다. 도로 길이를 곧장 통제력으로 바꿔 읽으면 무엇을 놓칠까?", paragraphs: [
      "유네스코 자료는 페르시아의 왕도, 중국의 도로와 운하, 로마의 도로를 행정·군사 전달망으로 나란히 놓고 본다. 상업도 이 기반을 이용했지만 세 제국은 세금 단위와 지방 통치, 시민 신분, 군사 조직이 같지 않았다.",
      "그러니 ‘도로가 긴 제국이 더 강하다’는 결론은 나오지 않는다. 길을 얼마나 자주 손봤는지, 역참은 누가 쓸 수 있었는지, 항구나 강과는 이어졌는지, 현지의 협력과 반란 때의 동원 속도는 어땠는지가 함께 작용한다.",
    ] },
    { id: "limits", level: "7", title: "10. 도로 길이와 제국의 통제력은 같은 숫자가 아니다", bridge: "제국을 명령·자원·사람·정보가 불완전하게 도는 순환으로 읽었다. 아래 질문을 들고 다른 제국에도 적용해 보자.", paragraphs: [
      "아메리카의 잉카 도로와 서아프리카의 사헬 국가, 아케메네스·마우리아·한·로마를 한 줄의 발전 단계에 세울 수는 없다. 바퀴와 가축, 지형, 기록 매체, 정치적 의무가 서로 달랐기 때문이다.",
      "남은 기록에는 왕실과 관리의 시선이 많이 담겨 있고, 세금을 피한 사람이나 계절 노동, 여성의 생산, 변경 공동체의 협상은 장부 밖에 남기 쉽다. 제국의 역사는 중앙의 문서와 지방의 물질 흔적을 함께 놓고 읽어야 한다.",
    ] },
  ],
  overviewFlow: { title: "제국을 유지하는 세 주체", steps: [
    { actor: "수도와 왕실", movement: "법·임명·외교 명령을 보낸다.", receives: "세입과 지방 보고" },
    { actor: "지방 관리와 공동체", movement: "세금·노동·통역을 조직한다.", receives: "보호·직위·재분배" },
    { actor: "도로·창고·수비대", movement: "사람·곡물·정보를 옮기고 보관한다.", receives: "급료와 유지 자원" },
  ] },
  numericCase: { title: "곡물 100자루의 가정 장부", steps: [
    { label: "지방 행정", value: "30자루", detail: "창고와 관리 급료" },
    { label: "군사·도로·구휼", value: "60자루", detail: "25 + 20 + 15" },
    { label: "손실", value: "10자루", detail: "운송 중 손실·부패" },
  ] },
  terms: { title: "넓은 영토를 묶는 세 장치", items: [
    { term: "제국 물류", description: "명령·병력·세금·물자를 먼 거리에서 정한 시간 안에 옮기는 능력이다.", example: "곡물 25자루를 변경 수비대로 보낸다.", boundary: "도로가 있다는 사실만으로는 실제 전달 속도를 알 수 없다." },
    { term: "재정 가시성", description: "통치자가 어느 지역에서 무엇을 얼마나 걷을 수 있는지 장부로 보는 능력이다.", example: "촌락이 낸 100자루와 그 배분을 기록한다.", boundary: "장부 숫자가 숨은 생산과 누락까지 모두 보여 주지는 않는다." },
    { term: "법의 중첩", description: "중앙 법·지방 관습·종교 규칙·신분별 법정이 같은 공간에서 함께 작동하는 상태다.", example: "세금은 왕의 규칙으로, 혼인과 상속은 현지 관습으로 다룬다.", boundary: "여러 법이 공존한다고 해서 권력이 대등하다는 뜻은 아니다." },
  ] },
  sources: [
    { source: "British Museum · Aśoka pillar edict fragment", excerpt: "part of Major Pillar Edict VI", application: "돌에 새긴 왕의 명령은 제국 전체에서 그대로 집행됐다는 증거가 아니라, 명령을 공개해 전달한 장치의 물증으로 읽힌다.", citation: "British Museum, pillar 1880.21", href: "https://www.britishmuseum.org/collection/object/A_1880-21", note: "기원전 3세기 아소카 주요 기둥 칙령 6호 조각의 재질·크기·출토 맥락을 알려 주는 소장품 기록이다." },
    { source: "UNESCO · The Maintenance of Empire", excerpt: "military and administrative highways", application: "페르시아·중국·로마의 길은 상업이라는 한 가지 기능에 그치지 않고 군사·행정 전달망과 함께 견줘 볼 대상이 된다.", citation: "UNESCO Silk and Spice Routes, The Maintenance of Empire", href: "https://web.archive.org/web/20241002144309id_/https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/the%20maintenance%20of%20empire.pdf", note: "여러 제국의 도로·운하·역참을 행정과 군사 유지의 관점에서 비교한 교육 자료다. 원 UNESCO 주소는 2026-10-09 현재 실크로드 홈으로 리다이렉트되어 2024-10-02 Wayback 사본을 연결한다." },
  ],
  review: [
    "곡물 100자루가 중앙이 자유롭게 쓰는 100자루가 아닌 이유는 무엇일까? (답: 3·7절)",
    "도로가 상업과 강제력을 함께 늘릴 수 있는 까닭은 무엇일까? (답: 4절)",
    "아소카의 칙령 조각만으로 주민이 실제로 복종했다는 것까지 증명할 수 없는 이유는 무엇일까? (답: 8·10절)",
  ],
};

export default function EmpiresRoadsTaxesAndLawArticle() {
  return <WorldHistoryArticle data={data} />;
}
