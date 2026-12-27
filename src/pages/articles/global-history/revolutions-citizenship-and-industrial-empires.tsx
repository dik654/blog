import ShortExplainer from "@/components/viz/ShortExplainer";
import WorldHistoryArticle, { type WorldHistoryArticleData } from "./WorldHistoryArticle";
import DeclarationRosterViz from "./revolutions-citizenship-and-industrial-empires/viz/DeclarationRosterViz";
import FourFlowsViz from "./revolutions-citizenship-and-industrial-empires/viz/FourFlowsViz";
import RosterChangeViz from "./revolutions-citizenship-and-industrial-empires/viz/RosterChangeViz";
import { COMPARE_SPEC, LIMITS_SPEC, NAMES_SPEC, NEED_SPEC, OVERVIEW_SPEC, PICTURE_SPEC, SOURCE_SPEC } from "./revolutions-citizenship-and-industrial-empires/viz/sections.shorts";

const data: WorldHistoryArticleData = {
  figures: {
    overview: { 0: <ShortExplainer spec={OVERVIEW_SPEC} /> },
    "black-box": { 0: <FourFlowsViz /> },
    case: { 0: <DeclarationRosterViz /> },
    picture: { 0: <ShortExplainer spec={PICTURE_SPEC} /> },
    need: { 0: <ShortExplainer spec={NEED_SPEC} /> },
    names: { 0: <ShortExplainer spec={NAMES_SPEC} /> },
    mechanism: { 0: <RosterChangeViz /> },
    source: { 0: <ShortExplainer spec={SOURCE_SPEC} /> },
    comparison: { 0: <ShortExplainer spec={COMPARE_SPEC} /> },
    limits: { 0: <ShortExplainer spec={LIMITS_SPEC} /> },
  },
  sections: [
    { id: "overview", level: "S", title: "1. 권리를 선언한 사람과 실제 시민으로 센 사람은 같지 않았다", bridge: "그러니 혁명은 좋은 원칙을 발표한 일로만 읽을 수 없다. 주권 옆에 배제를, 동원 옆에 제국을 나란히 놓아 보자.", paragraphs: [
      "18세기 말부터 여러 혁명이 주권의 근원은 왕이 아니라 국민과 시민이라고 선언했다. 미국·프랑스·아이티·라틴아메리카의 혁명은 서로 영향을 주고받으면서도, 노예제와 재산, 성별, 인종에 따라 권리의 범위는 저마다 다르게 정했다.",
      "19세기 국가는 선거와 교육을 넓히면서 세금·징병·국경 통제도 함께 죄었고, 산업 생산과 군사력이 커지자 아시아·아프리카·태평양으로 제국 지배를 넓혔다. 이 충돌이 주민 100명의 시민 명부에는 어떻게 적힐까?",
    ] },
    { id: "black-box", level: "B", title: "2. 주권·시민권·동원·제국 팽창, 네 갈래 흐름", bridge: "국민국가의 안과 밖에서 권리와 의무는 다르게 나뉘었다. 이제 100명이 사는 작은 사례로 내려가 보자.", paragraphs: [
      "국민 주권이 바꾼 것은 정부 권한의 근거이고, 누가 투표·소유·이동·재판의 권리를 갖는지는 시민권이 정한다. 세금과 징병 쪽에서는 국가가 주민에게 요구하는 몫이 늘어나며, 제국 팽창은 식민지에 본국의 시민 규칙과는 다른 통치를 들이민다.",
      "네 흐름은 함께 움직였어도 방향까지 같지는 않았다. 본국 남성의 참정권이 넓어지는 동안 식민지 주민은 신민으로 남을 수 있었고, 독립국 안에서조차 여성·노예·토착민·무산자는 명부 밖에 놓였다.",
    ] },
    { id: "case", level: "0", title: "3. 주민 100명 중 30명만 정치에 참여하는 공화국", bridge: "보편 권리를 말하는 문장과 실제로 참여하는 사람 수가 따로 적혔다. 두 장부를 겹쳐 놓으면 무엇이 보일까?", paragraphs: [
      "자유롭고 평등한 시민을 선언한 공화국에 주민 100명이 산다고 가정해 보자. 재산·성별·신분 조건을 통과한 30명만 투표한다. 40명은 세금과 노동 의무를 지면서도 투표권이 없고, 나머지 30명은 노예·식민지 신민·비시민으로 분류된다.",
      "특정 나라의 실제 비율은 아니고 권리에 층이 있다는 것을 보이려는 예다. 선언문에 ‘모든 사람’이라고 적혀 있어도 선거법·노예법·국적법·식민 법령을 거치며 실제 참여자는 다시 좁아질 수 있다.",
    ] },
    { id: "picture", level: "1", title: "4. 보편 문장 한 장, 제한된 명부 한 장", bridge: "원칙과 제도 사이에는 거리가 있었다. 그런데 권리가 넓어질 때 국가가 요구하는 것은 왜 함께 늘었을까?", paragraphs: [
      "권리 선언은 기존 특권을 비판하는 데 그치지 않고 뒤에 올 운동이 요구를 꺼낼 때 쓸 말까지 마련해 준다. 그사이 행정은 선거 명부와 출생 등록, 여권, 징병 명부로 누가 시민인지를 못 박는다.",
      "명부 밖에 있던 사람들도 선언의 문장을 들어 모순을 드러냈다. 노예 반란과 여성 참정권 운동, 노동운동, 반식민 운동이 ‘보편’이라는 약속을 실제 제도에 대어 보며 그 범위를 넓혀 갔다.",
    ] },
    { id: "need", level: "2", title: "5. 국가는 권리를 약속하면서 세금과 병역도 더 넓게 요구했다", bridge: "시민권은 혜택을 늘어놓은 목록이라기보다 서로의 의무를 적은 장부였다. 여기까지 나온 세 구조에는 어떤 이름이 어울릴까?", paragraphs: [
      "큰 군대를 두고 학교와 철도, 복지 제도를 굴리려면 세입도 인구 정보도 더 넓게 필요했다. 그래서 국가는 주민의 수를 세고 표준 언어를 가르쳤으며, 병역과 납세를 시민의 의무로 묶었다.",
      "이렇게 공공 서비스가 늘 수 있는 한편으로, 같은 과정이 소수 언어와 지역 자치를 누르고 전쟁 동원을 쉽게 만들 수도 있다. 국적 없는 사람과 식민지 신민은 의무만 지고 같은 권리는 누리지 못할 수 있었다.",
    ] },
    { id: "names", level: "3", title: "6. 혁명적 주권, 시민 경계, 제국적 민족주의", bridge: "주권의 근거와 권리의 명부, 바깥을 지배하는 논리를 갈라 놓았다. 다음은 30명의 명부가 바뀌는 길이다.", paragraphs: [
      "‘왕조의 신민이 국민의 시민이 됐다’는 한 문장 안에는 갈림길이 여럿 있다. 누가 국민인지, 권리는 언제 얻는지, 다른 민족을 지배해도 된다고 보는지가 각각 다른 제도에서 정해진다.",
      "그렇다고 세 개념이 혁명에서 제국주의로 곧게 이어지는 단계인 것은 아니다. 아이티 혁명처럼 노예제가 만든 경계를 뒤집은 경우가 있고 제국 팽창에 맞서며 민족국가를 세운 경우도 있으니 함께 놓고 봐야 한다.",
    ] },
    { id: "mechanism", level: "4", title: "7. 30명의 명부는 어떻게 넓어지고, 식민지에서는 어떻게 닫힐까", bridge: "권리가 넓어지는 일도 사람이 밀려나는 일도 법과 행정, 운동을 거치며 바뀌었다. 이제 1789년 선언의 원문을 펼쳐 보자.", paragraphs: [
      "처음 투표권을 쥔 30명이 법을 만든다면 자기들의 재산과 신분을 기준 삼아 명부를 그대로 둘 수 있다. 거꾸로 명부 밖 40명이 납세와 병역을 근거로 권리를 요구하며 조직을 만들면 30이 50이나 70으로 늘 수 있다.",
      "노예·식민지 신민·비시민 30명의 처지는 다르다. 본국 의회에 대표를 두지 못한 채 자원과 노동을 내놓게 될 수 있다. 철도와 학교가 들어서도 예산과 토지를 마지막에 정하는 권한이 바깥에 있으면, 기반 시설이 있다고 해서 자치가 있다고 할 수는 없다.",
    ] },
    { id: "source", level: "5", title: "8. 1789년 선언의 보편 문장을 실제 정치 경계에 대어 보면", bridge: "선언이 내놓은 원칙과 당시 제도가 밀어낸 사람을 갈라 읽었다. 제국의 회의가 남긴 문서는 무엇을 말할까?", paragraphs: [
      "1789년 프랑스의 『인간과 시민의 권리 선언』은 사람이 자유롭고 권리에서 평등하게 태어난다고 적었고, 법을 일반 의지의 표현으로 놓았다. 신분 특권과 자의적 권력을 겨눌 때 강한 잣대가 된 문장들이다.",
      "하지만 이 문장만 읽어서는 당시 여성과 노예, 식민지 주민이 실제로 어떤 권리를 가졌는지 알 수 없다. 보편 원칙이 어디까지 적용됐는지는 선언 뒤의 헌법·선거법·식민 법령, 아이티 혁명 같은 반응을 함께 읽어야 드러난다.",
    ] },
    { id: "comparison", level: "6", title: "9. 1884~1885년 베를린 외교 문서, 콩고 분지를 누가 나눴나", bridge: "국민의 주권을 말하던 시대에 다른 대륙의 주권은 바깥의 회의에서 다뤄졌다. 그러면 지역마다 달랐던 길은 어떻게 읽어야 할까?", paragraphs: [
      "베를린 회의를 다룬 미국 외교 문서를 보면, 유럽 열강이 콩고와 무역·영토 주장을 논의했고 프랑스와 포르투갈이 기대보다 큰 영토를 확보했다고 보고한다. 회의의 공식 참가 구조 어디에도 아프리카 주민의 동등한 대표는 없었다.",
      "당시 외교관의 인종주의와 제국적 시선도 문서에 그대로 남아 있다. 그런 대목은 사실 묘사로 옮겨 적을 것이 아니라, 영토 취득을 어떤 말로 정당화했고 어느 당사자가 빠졌는지를 따지는 1차 사료로 읽어야 한다.",
    ] },
    { id: "limits", level: "7", title: "10. 한 혁명, 한 국민국가의 모형이 모든 지역의 순서는 아니다", bridge: "보편 권리와 실제 시민 경계, 본국과 식민지의 서로 다른 제도를 함께 살폈다. 아래 질문을 들고 다른 혁명도 견주어 보자.", paragraphs: [
      "미국·프랑스·아이티·스페인령 아메리카의 혁명은 노예제와 토지, 종교, 전쟁, 국제 인정의 조건부터 달랐다. 일본 메이지 국가와 오스만 개혁, 청 말 개혁, 아프리카의 국가 형성도 유럽의 순서를 베낀 것이 아니었다.",
      "제국이 있던 자리를 국민국가가 단번에 차지한 것도 아니어서, 다민족 제국과 정착민 식민지, 보호국, 비공식 경제 지배가 겹쳐 있었다. 연표를 짤 때는 정권 이름보다 실제 권리와 자원 결정권을 누가 쥐었는지부터 확인해야 한다.",
    ] },
  ],
  overviewFlow: { title: "권리와 제국이 함께 움직인 흐름", steps: [
    { actor: "혁명 의회", movement: "주권과 보편 권리의 원칙을 선언한다.", receives: "정치적 정당성과 헌법 권한" },
    { actor: "시민 명부와 국가", movement: "투표·세금·병역의 대상자를 분류한다.", receives: "세입·병력·행정 정보" },
    { actor: "식민 회사와 제국", movement: "외부 영토의 자원과 노동을 통제한다.", receives: "상품·시장·전략 거점" },
  ] },
  numericCase: { title: "주민 100명이 선거 명부로 좁혀지는 과정", steps: [
    { label: "선언이 말하는 주민", value: "100명", detail: "‘모든 사람’의 문장" },
    { label: "법적 비시민을 뺀 주민", value: "70명", detail: "노예·식민 신민·배제 집단 30명 제외" },
    { label: "선거 명부의 정치 시민", value: "30명", detail: "납세·노동 의무만 지는 40명 제외, 투표 참여" },
  ] },
  terms: { title: "혁명과 제국을 함께 읽는 세 개념", items: [
    { term: "혁명적 국민 주권", description: "정치 권력의 근원은 왕조나 신분이 아니라 국민이라는 주장이다.", example: "의회가 왕의 특권보다 국민의 일반 의지를 앞세운다.", boundary: "국민의 범위와 대표 방식은 선언만으로 정해지지 않는다." },
    { term: "시민권 경계", description: "투표·거주·소유·복지·병역의 권리와 의무를 누가 받을지, 법과 명부가 긋는 선이다.", example: "100명 중 30명만 선거 명부에 올린다.", boundary: "국적을 가졌다고 동등한 권리가 실제로 보장되는 것은 아닐 수 있다." },
    { term: "제국적 민족주의", description: "자국 국민의 결속과 우월성을 내세워 외부 영토 지배와 자원 확보의 근거로 잇는 정치다.", example: "본국의 대표 정부가 식민지에는 다른 법을 적용한다.", boundary: "모든 민족주의가 제국 팽창으로 이어지는 것은 아니다." },
  ] },
  sources: [
    { source: "Library of Congress · 1789 Declaration of Rights", excerpt: "Adopted by the National Assembly during its Sessions on August 20, 21, 25 and 26, 1789", application: "보편 문장을 100명 사례의 실제 선거 명부와 대조해 선언과 적용 범위를 구분한다.", citation: "Library of Congress, World Digital Library item 2021668069", href: "https://www.loc.gov/resource/gdcwdl.wdl_14430/", note: "1789년 권리 선언 초판 이미지와 채택 과정, 프랑스 혁명 맥락을 제공하는 의회도서관 기록이다." },
    { source: "U.S. Office of the Historian · Berlin Conference report", excerpt: "secured all that they wished for", application: "영토 협상에 참여한 국가와 문서에서 사라진 아프리카 당사자를 나눠 제국의 주권 배분을 읽는다.", citation: "Foreign Relations of the United States, 1885, document 228", href: "https://history.state.gov/historicaldocuments/frus1885/d228", note: "베를린 회의 뒤에 나온 1차 외교 문서로, 콩고·프랑스·포르투갈의 영토 주장과 당시 외교관의 제국적 시선이 담겨 있다." },
  ],
  review: [
    "보편 권리 선언과 시민 30명만 실린 명부는 어떻게 함께 있을 수 있을까? (답: 3·4절)",
    "국가가 시민권을 넓히면서 세금과 병역 요구까지 넓힌 경로는 무엇일까? (답: 5·7절)",
    "베를린 회의 문서를 읽을 때 그 안의 인종주의를 사실 묘사와 갈라 읽어야 하는 까닭은 무엇일까? (답: 9절)",
  ],
};

export default function RevolutionsCitizenshipAndIndustrialEmpiresArticle() {
  return <WorldHistoryArticle data={data} />;
}
