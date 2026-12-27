import ShortExplainer from "@/components/viz/ShortExplainer";
import HerdYearViz from "./pastoral-mobility-steppe-empires-and-settled-frontiers/viz/HerdYearViz";
import SeasonalRouteViz from "./pastoral-mobility-steppe-empires-and-settled-frontiers/viz/SeasonalRouteViz";
import TributeCycleViz from "./pastoral-mobility-steppe-empires-and-settled-frontiers/viz/TributeCycleViz";
import { COMPARE_SPEC, LIMITS_SPEC, NAMES_SPEC, NEED_SPEC, OVERVIEW_SPEC, PATH_SPEC, SOURCE_SPEC } from "./pastoral-mobility-steppe-empires-and-settled-frontiers/viz/sections.shorts";
import WorldHistoryArticle, { type WorldHistoryArticleData } from "./WorldHistoryArticle";

const data: WorldHistoryArticleData = {
  figures: {
    overview: { 0: <ShortExplainer spec={OVERVIEW_SPEC} /> },
    "black-box": { 0: <ShortExplainer spec={PATH_SPEC} /> },
    case: { 0: <HerdYearViz /> },
    picture: { 0: <SeasonalRouteViz /> },
    need: { 0: <ShortExplainer spec={NEED_SPEC} /> },
    names: { 0: <ShortExplainer spec={NAMES_SPEC} /> },
    mechanism: { 0: <TributeCycleViz /> },
    source: { 0: <ShortExplainer spec={SOURCE_SPEC} /> },
    comparison: { 0: <ShortExplainer spec={COMPARE_SPEC} /> },
    limits: { 0: <ShortExplainer spec={LIMITS_SPEC} /> },
  },
  sections: [
    { id: "overview", level: "S", title: "1. 도시 밖은 빈 공간이 아니었다", bridge: "정착 도시만 역사의 한가운데 두지 말고, 풀과 가축, 가구와 시장, 국가가 움직인 길을 따라가 보자.", paragraphs: [
      "초원이나 산지, 건조지에서는 가축을 한곳에 오래 두면 풀과 물이 빠르게 줄어든다. 그래서 목축 가구는 계절마다 목초지를 옮겨 다니며 말·양·염소·소·낙타를 돌봤고, 농경지와 오아시스 도시에서는 곡물·차·직물·금속을 맞바꿨다.",
      "가축 100마리가 겨울에 줄고 봄에 새끼를 낳은 뒤 교역과 공납으로 나가는 장부 하나를 붙들어 보자. (가정) 어느 시대나 지역의 실제 가축 장부가 아니다. 이동한다고 국가가 없었다고 보지 않고, 초원의 군사·행정 중심과 정착 도시가 서로 기대며 제국을 만든 방식을 살핀다.",
    ] },
    { id: "black-box", level: "B", title: "2. 목초지·가축·시장·행정, 함께 움직인 것들", bridge: "움직이는 가구와 붙박인 중심은 서로 반대편이 아니었다. 그렇다면 가축 100마리의 한 해는 어땠을까?", paragraphs: [
      "여름에는 높은 풀밭을, 겨울에는 바람을 피할 낮은 목초지를 쓰는 식으로 계절 경로가 정해진다. 가축은 음식이자 옷이고 운송수단인 동시에 다른 물건과 바꾸는 자산이어서, 도시와 변경 시장에서 가축·말·가죽이 곡물과 공예품이 되었다.",
      "연합과 제국은 친족과 충성, 군사 단위를 엮고 전령이 말을 갈아타는 역참을 두었으며 공납과 전리품을 거둬 나눴다. 행정 중심과 수도를 세운 뒤에도 다수의 가구는 계속 이동할 수 있었다. 이동과 도시는 한 정치 구조 안에서 일을 나눠 맡은 셈이다.",
    ] },
    { id: "case", level: "0", title: "3. 가축 100마리가 겨울과 교역을 지나 90마리로", bridge: "마지막 마릿수만 보면 그 사이에 오간 가축과 그 쓰임을 놓친다. 목초지에 닿는 권리가 왜 경계선보다 길과 협상에 달렸는지 이어서 보자.", paragraphs: [
      "한 가구 연합이 가축 100마리로 겨울을 시작한다고 해 보자. (가정) 추위와 먹이 부족으로 15마리를 잃으면 85마리가 남고, 봄에 새끼 25마리가 태어나 110마리가 된다. 여기서 곡물·세금·의례에 20마리를 내보내면 90마리다.",
      "연말의 90만 보면 10마리가 준 것뿐이지만, 그 사이에 20마리가 식량과 의무를 해결했다. 겨울 목초지를 잘못 고르면 손실 15가 더 커지고 다음 출산까지 줄 수 있다. 이 숫자들은 실제 몽골 가구의 값도, 어느 시대의 평균도 아니다.",
    ] },
    { id: "picture", level: "1", title: "4. 목초지 권리, 땅 한 장일까 오가는 길일까?", bridge: "가축 수는 풀과 물, 그리고 옮겨 갈 수 있느냐와 함께 봐야 한다. 이 교환망을 넓은 권력으로 묶는 힘은 어디서 나왔을까?", paragraphs: [
      "계절 목초지를 누가 언제 쓸지는 가구·씨족·정치 연합의 관습과 협상으로 나눌 수 있었다. 한 사람이 모든 계절에 혼자 쓰는 현대식 토지 소유권과는 다르다. 그래서 가뭄이나 전쟁이 길을 막으면 가축 수가 같아도 살아남을 가능성이 달라진다.",
      "이동 목축민은 곡물과 금속을 얻으려고 도시와 거래했고, 정착 국가 쪽에서는 말과 가축, 변경의 정보, 실어 나를 힘이 필요했다. 두 사회 사이에는 전쟁만 있었던 것이 아니라 시장과 혼인, 외교와 공납도 오갔다.",
    ] },
    { id: "need", level: "2", title: "5. 넓은 초원의 권력은 어디에서 나왔을까?", bridge: "땅에 묶인 세금 장부와는 다른 권력 자원이 보인다. 이 세 가지에 이름을 붙여 보자.", paragraphs: [
      "가축과 말, 말 타는 솜씨 덕분에 먼 거리를 빠르게 이을 수 있었지만 싸움을 잘하는 것만으로 제국이 버티지는 못했다. 여러 집단의 지도자와 그 충성을 조정해야 했고, 전령·역참·통역을 두며 다른 종교와 상인을 보호하는 규칙도 있어야 했다.",
      "정복한 도시의 서기관과 기술자, 상인, 세금 체계를 받아들이기도 했다. 그러니 이동 제국을 약탈하고 사라지는 군대로만 보면, 이들이 행정과 교역, 종교 중심을 함께 만들어 간 역사가 빠진다.",
    ] },
    { id: "names", level: "3", title: "6. 계절 이동목축·상호 의존·제국 행정", bridge: "환경에 맞추는 일과 교역, 나라를 꾸리는 일을 갈라 놓았다. 이제 100마리의 장부가 제국의 세입과 시장에 닿는 길을 따라가자.", paragraphs: [
      "계절 이동목축은 풀과 물이 철마다 달라지는 데 맞춰 가축과 거처를 정해진 길로 옮기는 생활이다. 이동 가구와 정착 지역이 목초·곡물·가축·통행을 주고받으며 기대는 관계는 목초지와 도시의 상호 의존이라고 부른다.",
      "움직이는 군사·가구와 도시의 서기관·세금·역참을 함께 조직하는 통치가 이동 사회의 제국 행정이다. 세 이름은 중앙아시아라는 한 지역을 이해하는 도구일 뿐이어서, 사헬·아라비아·동아프리카·북극권의 이동 생활에 같은 가축과 경로, 정치 구조를 그대로 씌우지 않는다.",
    ] },
    { id: "mechanism", level: "4", title: "7. 가축 20마리가 곡물·공납·역참으로 바뀌는 길", bridge: "가축이 줄었다고 모두 가난해지거나 잃은 것은 아니었다. 이런 도시와 목축의 흔적이 실제로 남은 곳이 오르혼 계곡이다.", paragraphs: [
      "봄이 지난 110마리 가운데 일부는 시장으로 몰고 가 곡물과 직물을 사고, 일부는 정치 연합의 공납과 의례에 낸다. 행정 중심은 모인 가축과 물자를 전령·군대·장인에게 나누며, 역참은 다음 이동과 통치를 돕는다.",
      "이 순환은 목초지가 되살아나고 길이 안전하며 시장의 교환비와 정치 연합에 대한 신뢰가 받쳐 줄 때 이어진다. 가뭄으로 여러 지역의 가축이 한꺼번에 줄면 시장 가격과 세입, 군사 동원까지 함께 흔들린다.",
    ] },
    { id: "source", level: "5", title: "8. 오르혼 계곡, 목축과 수도가 함께 남은 곳", bridge: "이동 생활과 행정 중심이 한 풍경에 있었다는 흔적을 보았다. 이번에는 시간 폭이 훨씬 긴 암각화와 견줘 보자.", paragraphs: [
      "UNESCO는 오르혼 계곡의 목초지와 튀르크 기념물, 위구르 수도, 몽골 제국의 카라코룸, 불교 수도원을 한데 묶어 설명한다. 이 유적들에서는 이동 목축 사회와 행정·종교 중심이 서로 맺은 관계가 드러난다.",
      "그렇다고 수도 유적이 있으니 주민 다수가 눌러살았다고 바꿔 읽을 수는 없고, 오늘의 목축 관행이 중세와 똑같다고 볼 수도 없다. 층마다의 연대와 물질, 후대의 복원과 지금의 사용을 나눠 봐야 한다.",
    ] },
    { id: "comparison", level: "6", title: "9. 몽골 알타이 암각화에 쌓인 사냥·목축·말 이동", bridge: "한 제국의 성공담보다 긴 생활 변화의 흔적을 보았다. 유라시아 초원을 모든 이동 사회의 표준으로 삼을 수 없다는 한계를 마저 짚자.", paragraphs: [
      "UNESCO는 몽골 알타이 암각화에서 숲의 큰 동물을 사냥하던 모습, 목축으로 옮겨 간 모습, 기원전 1000년 무렵 말에 기대어 이동하던 모습을 구분한다. 같은 곳에 오래 쌓인 흔적을 보면 이동 생활도 굳어 있는 전통이 아니라 기술과 환경에 따라 달라졌다.",
      "다만 그림이 나타난 순서만으로 모든 가구가 같은 때에 생활을 바꿨다고 말할 수는 없다. 누가 왜 새겼는지, 실제 살림에서 비중이 얼마였는지는 다른 정착지와 동물 뼈, 환경 자료를 함께 놓고 판단할 일이다.",
    ] },
    { id: "limits", level: "7", title: "10. 자유로운 방랑자도 파괴적 침입자도 아닌", bridge: "생태와 가구, 시장과 국가가 함께 움직인 구조를 읽었다. 아래 질문을 들고 다른 이동 사회도 견줘 보자.", paragraphs: [
      "이동은 선택지를 넓혀 주기도 하지만 국경·광산·사유화·전쟁이 길을 막는 순간 큰 약점이 된다. 정치 연합 안에서도 부유한 가축 소유자와 가난한 목동, 여성과 포로가 가진 권리와 맡은 노동은 저마다 달랐다.",
      "정착 국가가 남긴 문서는 이동 집단을 적이나 조공자로 부풀려 적었을 수 있고, 후대의 민족 서사는 옛 제국을 한 국민의 직계 조상으로 만들 수 있다. 그래서 여러 언어의 문서를 고고학·환경 자료와 함께 읽어야 한다.",
    ] },
  ],
  overviewFlow: { title: "초원과 도시를 잇는 세 흐름", steps: [
    { actor: "목초지와 가축", movement: "계절마다 풀·물과 가축 상태가 바뀐다.", receives: "휴식과 관리" },
    { actor: "이동 가구와 연합", movement: "거처·무리·충성과 공납을 조직한다.", receives: "식량·보호·통행" },
    { actor: "도시·시장·역참", movement: "곡물·직물·정보·세금을 연결한다.", receives: "가축·말·운송" },
  ] },
  numericCase: { title: "가축 100마리의 한 해 (가정)", steps: [
    { label: "겨울 뒤", value: "100 − 15 = 85", detail: "추위와 먹이 부족 손실" },
    { label: "봄 출산 뒤", value: "85 + 25 = 110", detail: "새끼가 태어난 뒤 총수" },
    { label: "교역·공납 뒤", value: "110 − 20 = 90", detail: "곡물·세금·의례로 전환" },
  ] },
  terms: { title: "생태·교환·통치의 세 이름", items: [
    { term: "계절 이동목축", description: "풀과 물의 계절 변화에 맞춰 가축과 거처를 정해진 경로로 옮기는 생활이다.", example: "겨울 저지대와 여름 고지대를 오간다.", boundary: "목적지 없는 방랑이나 모든 재산을 들고 다니는 생활과 같지 않다." },
    { term: "목초지와 도시의 상호 의존", description: "이동 가구와 정착 지역이 목초·곡물·가축·통행을 주고받으며 서로 기대는 관계다.", example: "가축 20을 곡물과 정치 의무로 바꾼다.", boundary: "교환이 언제나 평화롭거나 힘이 대등하다는 뜻은 아니다." },
    { term: "이동 사회의 제국 행정", description: "움직이는 군사·가구와 도시의 서기관·세금·역참을 함께 조직하는 통치다.", example: "공납 가축을 역참과 군대의 물자로 배분한다.", boundary: "전투 능력만으로 제국이 유지됐다는 설명과 다르다." },
  ] },
  sources: [
    { source: "UNESCO · Orkhon Valley Cultural Landscape", excerpt: "symbiotic links between nomadic, pastoral societies and their administrative and religious centres", application: "목축과 수도를 맞서는 생활로 놓지 않고, 같은 정치·교역 풍경 속에서 일을 나눠 맡은 관계로 읽는다.", citation: "UNESCO World Heritage Centre, Orkhon Valley Cultural Landscape", href: "https://whc.unesco.org/en/list/1081", note: "오르혼 계곡의 장기 목축 전통과 튀르크·위구르·몽골의 행정·종교 중심을 설명한다." },
    { source: "UNESCO · Petroglyphic Complexes of the Mongolian Altai", excerpt: "transition to a horse-dependent nomadic lifestyle", application: "이동 목축을 변하지 않는 전통으로 보지 않고 환경·가축·말 기술과 함께 달라진 긴 과정으로 읽는다.", citation: "UNESCO World Heritage Centre, Petroglyphic Complexes of the Mongolian Altai", href: "https://whc.unesco.org/en/list/1382", note: "약 1만2천 년의 암각화에서 사냥·목축·말 중심 이동 생활의 변화를 구분한다." },
  ],
  review: [
    "가축 100마리가 연말에 90마리가 되는 동안 20마리는 무슨 일을 했을까? (답: 3·7절)",
    "이동 목축과 도시가 맞서기만 하지 않고 서로 기댈 수 있는 까닭은 무엇일까? (답: 4·8절)",
    "오르혼과 알타이 자료를 모든 이동 사회에 그대로 씌울 수 없는 이유는 무엇일까? (답: 6·10절)",
  ],
};

export default function PastoralMobilitySteppeEmpiresAndSettledFrontiersArticle() {
  return <WorldHistoryArticle data={data} />;
}
