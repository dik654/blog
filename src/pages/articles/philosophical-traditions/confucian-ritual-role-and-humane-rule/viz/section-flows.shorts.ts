/**
 * 본문 대응: 절 전체를 보이는 기존 그림이 없는 절(overview·black-box·case·need·names·source·limits)의 머리 흐름.
 * picture·mechanism·comparison 절은 TwoMeetingsViz·HollowFormViz·ScarcityBoundaryViz가 절 머리를 맡는다.
 * 곡물 배분은 글의 가정 사례다.
 */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

/** 상자를 앞에서부터 count개 보이고, 마지막으로 더한 상자까지 분홍 원이 간다. */
function steps(nodes: readonly ShortNode[], links: readonly (readonly [string, string])[]) {
  return (count: number) => {
    const shown = nodes.slice(0, count);
    const ids = new Set(shown.map((node) => node.id));
    const edges = links.filter(([from, to]) => ids.has(from) && ids.has(to)).map(([from, to]) => ({ from, to }));
    const last = edges[edges.length - 1];
    return {
      nodes: shown,
      edges,
      pulses: last ? [{ ...last, kind: "request" as const }] : [],
      highlight: [shown[shown.length - 1].id],
    };
  };
}

const overview = steps(
  [N("grain", "남은 곡물", "100자루", 0, 0, "store"), N("ask", "먼저 묻기", "누구에게?", 1, 0), N("split", "몫 나누기", "씨앗과 식량", 1, 1), N("boss", "결정한 사람", "얼마 가져가나", 0, 1), N("li", "예(禮)", "반복된 형식", 0, 2, "accent"), N("next", "인과 덕치", "어떻게 잇나", 1, 2)],
  [["grain", "ask"], ["ask", "split"], ["split", "boss"], ["boss", "li"], ["li", "next"]],
);

export const CF_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "ph-cf-over",
  tag: "곡물 회의",
  question: "예는 절하는 법일까?",
  scenes: [
    { label: "곡물", title: "남은 곡물 앞의 물음", subtitle: "(가정) 홍수 뒤 마을", diagram: overview(3), takeaway: "**남은 곡물**은 **먼저 묻기**와 **몫 나누기**를 부른다", narration: "홍수 뒤 남은 곡물을 두고 먼저 묻기의 상대를 정하고, 씨앗과 당장 먹을 것을 가르는 몫 나누기를 해야 한다.", mentions: ["남은 곡물", "먼저 묻기", "몫 나누기"] },
    { label: "예", title: "결정한 사람의 몫과 예", subtitle: "다음 행동을 바꾸는 것", diagram: overview(5), takeaway: "**결정한 사람**의 몫과 **예(禮)**가 다음 행동에 닿는다", narration: "결정한 사람이 얼마를 가져가는지도 공동체의 다음 행동을 바꾼다. 예(禮)는 욕망을 바로 밀어붙이지 않고 다른 사람과 역할을 의식하게 하는 반복된 형식이다.", mentions: ["결정한 사람", "예(禮)"] },
    { label: "길", title: "인과 덕치로", subtitle: "이 글이 따라갈 길", diagram: overview(6), takeaway: "**예(禮)**가 **인과 덕치**에 이어지는 길을 본다", narration: "이 형식이 인과 덕치에 어떻게 이어지는지 따라간다.", mentions: ["인과 덕치"] },
  ],
};

const blackBox = steps(
  [N("want", "욕망", "더 받고 싶다", 0, 0), N("role", "역할", "관계마다 다름", 1, 0), N("li", "예의 반복", "말·양보·책임", 1, 1, "accent"), N("virtue", "덕", "자리 잡은 태도", 0, 1, "store"), N("rule", "덕치", "모범과 절차", 0, 2), N("penalty", "형벌", "사라지지 않음", 1, 2, "warn")],
  [["want", "role"], ["role", "li"], ["li", "virtue"], ["virtue", "rule"], ["rule", "penalty"]],
);

export const CF_BLACKBOX_SHORT: ShortExplainerSpec = {
  id: "ph-cf-box",
  tag: "네 흐름",
  question: "덕은 어떻게 생길까?",
  scenes: [
    { label: "반복", title: "욕망과 역할, 그리고 반복", subtitle: "출발 조건", diagram: blackBox(3), takeaway: "**욕망**과 **역할** 사이에서 **예의 반복**이 일한다", narration: "사람에게는 당장 더 받고 싶은 욕망과 서로 다른 역할이 있다. 예의 반복은 누가 먼저 말하고 양보하며 책임질지를 익히게 한다.", mentions: ["욕망", "역할", "예의 반복"] },
    { label: "덕", title: "몸으로 익히면 태도가 된다", subtitle: "예에서 덕으로", diagram: blackBox(4), takeaway: "**덕**은 판단과 태도가 자리 잡은 상태다", narration: "덕은 규칙을 한 번 지킨 점수가 아니라 반복이 쌓여 판단과 태도가 자리 잡은 상태다.", mentions: ["덕"] },
    { label: "정치", title: "덕치와 남는 형벌", subtitle: "질서의 주된 동력", diagram: blackBox(6), takeaway: "**덕치**라고 해서 **형벌**이 사라진다는 뜻은 아니다", narration: "덕치는 지도자가 자기 행실과 공적인 절차로 따를 기준을 보이는 정치다. 형벌은 남고, 질서의 주된 동력을 어디에 두는지가 다르다.", mentions: ["덕치", "형벌"] },
  ],
};

const grain = steps(
  [N("all", "회의의 장부", "100자루", 0, 0, "store"), N("food", "공통 식량", "50자루", 1, 0), N("care", "추가 돌봄", "20자루", 1, 1), N("seed", "다음 씨앗", "20자루", 0, 1), N("ops", "운영 몫", "10자루", 0, 2), N("check", "과정 검사", "합계만으론 부족", 1, 2, "accent")],
  [["all", "food"], ["food", "care"], ["care", "seed"], ["seed", "ops"], ["ops", "check"]],
);

export const CF_CASE_SHORT: ShortExplainerSpec = {
  id: "ph-cf-case",
  tag: "곡물 장부",
  question: "합이 맞으면 끝일까?",
  scenes: [
    { label: "먹을 몫", title: "먼저 당장 먹을 몫", subtitle: "(가정) 마을 회의의 결정", diagram: grain(3), takeaway: "**공통 식량** 50과 **추가 돌봄** 20을 정한다", narration: "마을 회의가 곡물 100자루 가운데 공통 식량으로 50, 노인·환자·어린이를 위한 추가 돌봄으로 20을 정했다고 하자.", mentions: ["공통 식량", "추가 돌봄"] },
    { label: "남은 몫", title: "씨앗과 운영 몫", subtitle: "합계 100자루", diagram: grain(5), takeaway: "**다음 씨앗** 20과 **운영 몫** 10까지 합이 100이다", narration: "다음 씨앗은 20자루, 운송·보관 담당자의 운영 몫은 10자루다.", mentions: ["다음 씨앗", "운영 몫"] },
    { label: "과정", title: "합계 다음에 볼 것", subtitle: "예가 검사하는 것", diagram: grain(6), takeaway: "**과정 검사**는 누가 먼저 떼고 누가 말했는지 본다", narration: "과정 검사는 관리가 10을 먼저 떼었는지, 취약한 사람의 말을 들었는지, 씨앗을 남길 이유를 설명했는지를 묻는다.", mentions: ["과정 검사"] },
  ],
};

const need = steps(
  [N("law", "법과 형벌", "최소선을 긋다", 0, 0), N("stop", "빠른 정지", "할 수 있는 것", 1, 0, "store"), N("blind", "안 잡힐 때", "왜 지키나?", 1, 1, "warn"), N("li", "예의 반복", "욕망을 늦춤", 0, 1, "accent"), N("hide", "굳은 형식", "부당함을 가림", 0, 2, "warn"), N("ren", "인의 확인", "계속 판단", 1, 2)],
  [["law", "stop"], ["stop", "blind"], ["blind", "li"], ["li", "hide"], ["hide", "ren"]],
);

export const CF_NEED_SHORT: ShortExplainerSpec = {
  id: "ph-cf-need",
  tag: "벌과 부끄러움",
  question: "벌만으로 될까?",
  scenes: [
    { label: "벌", title: "법과 형벌이 하는 일과 빈틈", subtitle: "최소선", diagram: need(3), takeaway: "**법과 형벌**은 **빠른 정지**에 힘이 있다", narration: "법과 형벌은 최소선을 정하고 빠른 정지를 시킬 수 있다. 그러나 안 잡힐 때 왜 약속을 지키는지까지 자동으로 가르치지는 않는다.", mentions: ["법과 형벌", "빠른 정지", "안 잡힐 때"] },
    { label: "훈련", title: "벌이 닿지 않는 곳", subtitle: "예의 반복", diagram: need(4), takeaway: "**안 잡힐 때**의 판단은 **예의 반복**이 겨냥한다", narration: "예의 반복은 욕망을 늦추고 다른 사람의 자리를 먼저 보게 하는 훈련이다.", mentions: ["예의 반복"] },
    { label: "주의", title: "형식도 어긋날 수 있다", subtitle: "예가 인을 드러내는가", diagram: need(6), takeaway: "**굳은 형식**을 막으려면 **인의 확인**이 필요하다", narration: "굳은 형식은 권력자의 편의를 위해 부당함을 가릴 수 있다. 그래서 인의 확인, 곧 예가 인을 실제로 드러내는지 계속 판단해야 한다.", mentions: ["굳은 형식", "인의 확인"] },
  ],
};

const names = steps(
  [N("ren", "인(仁)", "도덕적 방향", 0, 0), N("li", "예(禮)", "반복의 형식", 1, 0), N("rule", "덕치", "정치 원리", 1, 1, "accent"), N("near", "인만 있으면", "가까운 편만", 0, 1, "warn"), N("empty", "예만 있으면", "빈 형식", 0, 2, "warn"), N("check", "덕만 말하면", "견제가 남음", 1, 2, "warn")],
  [["ren", "li"], ["li", "rule"], ["rule", "near"], ["near", "empty"], ["empty", "check"]],
);

export const CF_NAMES_SHORT: ShortExplainerSpec = {
  id: "ph-cf-names",
  tag: "세 이름",
  question: "셋은 같은 말일까?",
  scenes: [
    { label: "세 말", title: "방향·형식·정치", subtitle: "인·예·덕치", diagram: names(3), takeaway: "**인(仁)**은 방향, **예(禮)**는 형식, **덕치**는 정치다", narration: "인(仁)은 사람을 사람답게 대하려는 도덕적 방향이고 예(禮)는 그것을 옮긴 반복의 형식이다. 덕치는 지도자의 모범이 처벌보다 먼저 이끈다는 정치 원리다.", mentions: ["인(仁)", "예(禮)", "덕치"] },
    { label: "인만", title: "마음만으로 모자란다", subtitle: "바꿔 쓸 수 없는 이유", diagram: names(4), takeaway: "**인만 있으면** 가까운 사람만 챙길 수 있다", narration: "마음이 따뜻해도 공정한 절차가 없으면, 곧 인만 있으면 가까운 사람만 챙길 수 있다.", mentions: ["인만 있으면"] },
    { label: "예·덕", title: "형식과 지도자만으로도", subtitle: "남는 문제", diagram: names(6), takeaway: "**예만 있으면** 빈 형식, **덕만 말하면** 견제가 남는다", narration: "예만 있으면 빈 형식이 되고, 덕만 말하면 견제와 제도의 문제가 따로 남는다.", mentions: ["예만 있으면", "덕만 말하면"] },
  ],
};

const source = steps(
  [N("law", "정령·형벌", "이끄는 방법", 0, 0), N("avoid", "벌을 피함", "부끄러움 없이", 1, 0, "warn"), N("li", "덕과 예", "이끄는 방법", 0, 1), N("shame", "부끄러움 앎", "스스로 바로잡음", 1, 1, "accent"), N("star", "북극성 비유", "별이 향한다", 0, 2, "store"), N("scope", "규범적 비교", "폐지 지침 아님", 1, 2)],
  [["law", "avoid"], ["law", "li"], ["li", "shame"], ["li", "star"], ["star", "scope"]],
);

export const CF_SOURCE_SHORT: ShortExplainerSpec = {
  id: "ph-cf-source",
  tag: "『논어』 위정",
  question: "형벌을 없애라는 말?",
  scenes: [
    { label: "형벌", title: "두 가지 이끄는 방법", subtitle: "위정편의 대비", diagram: source(3), takeaway: "**벌을 피함**에 그치고 부끄러움은 없을 수 있다", narration: "위정편은 정령·형벌로 이끌면 사람들이 벌을 피함에 그치고 부끄러움을 갖지 않을 수 있다고 말하며, 덕과 예를 맞세운다.", mentions: ["정령·형벌", "벌을 피함", "덕과 예"] },
    { label: "덕과 예", title: "덕과 예로 이끌면", subtitle: "위정편의 다른 쪽", diagram: source(4), takeaway: "**덕과 예**는 **부끄러움 앎**으로 이어진다고 대비한다", narration: "덕과 예로 이끌면 부끄러움 앎이 생기고 스스로 바로잡는다고 대비한다.", mentions: ["덕과 예", "부끄러움 앎"] },
    { label: "범위", title: "북극성 비유와 읽는 범위", subtitle: "이 글의 사용법", diagram: source(6), takeaway: "이 글은 **규범적 비교**로만 가져다 쓴다", narration: "같은 편의 북극성 비유는 덕으로 다스리는 사람이 제자리에 있고 다른 별들이 그를 향한다고 말한다. 이 글은 이를 행정 지침이 아닌 규범적 비교로 읽는다.", mentions: ["북극성 비유", "규범적 비교"] },
  ],
};

const limits = steps(
  [N("old", "고대의 위계", "가족·성별·신분", 0, 0, "warn"), N("obey", "뒤의 국가", "복종의 근거로", 1, 0, "warn"), N("say", "누가 말하나", "오늘 다시 묻기", 0, 1, "accent"), N("cost", "누가 지나", "비용을 따짐", 1, 1, "accent"), N("many", "여러 유학", "시대·지역별", 0, 2), N("first", "이 글의 몫", "첫 구분만", 1, 2, "store")],
  [["old", "obey"], ["old", "say"], ["say", "cost"], ["say", "many"], ["many", "first"]],
);

export const CF_LIMITS_SHORT: ShortExplainerSpec = {
  id: "ph-cf-limits",
  tag: "읽는 한계",
  question: "옛 예를 그대로 쓸까?",
  scenes: [
    { label: "역사", title: "예가 담았던 위계", subtitle: "그대로 옮기지 않는 이유", diagram: limits(3), takeaway: "**고대의 위계**를 두고 **누가 말하나**를 다시 묻는다", narration: "유가 문헌은 고대의 위계를 담고 있고 뒤의 국가가 예를 복종의 근거로 쓰기도 했다. 그래서 오늘은 누가 말하나를 다시 묻는다.", mentions: ["고대의 위계", "뒤의 국가", "누가 말하나"] },
    { label: "비용", title: "비용은 누가 지나", subtitle: "말할 권리와 비용", diagram: limits(4), takeaway: "**누가 지나**, 곧 비용의 몫도 함께 묻는다", narration: "고대의 역할을 복제하는 대신 비용은 누가 지나를 함께 묻는다.", mentions: ["누가 지나"] },
    { label: "범위", title: "유학은 하나가 아니다", subtitle: "시대와 지역", diagram: limits(6), takeaway: "**여러 유학** 가운데 이 글은 첫 구분만 맡는다", narration: "고대 중국의 두 문헌, 송대 성리학, 여러 나라의 제도와 현대의 재해석처럼 여러 유학은 서로 다른 문제를 가졌다. 이 글의 몫은 인·예·덕치의 첫 구분이다.", mentions: ["여러 유학", "이 글의 몫"] },
  ],
};
