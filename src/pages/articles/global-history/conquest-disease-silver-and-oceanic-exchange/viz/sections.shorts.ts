import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. case·need·mechanism 절은 SilverSplitViz·DemandPressureViz·TwoLedgersViz가 맡는다. */
type Box = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortNode["tone"]];

/** boxes의 앞에서부터 count개를 그린다. 선은 양 끝 상자가 모두 나온 장면부터 보인다. */
function stage(boxes: readonly Box[], edges: readonly ShortEdge[]) {
  return (count: number, ...highlight: string[]) => {
    const shown = boxes.slice(0, count);
    const ids = shown.map((box) => box[0]);
    return {
      nodes: shown.map(([id, label, role, col, row, tone]): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone: tone ?? (highlight.includes(id) ? "accent" : "base") })),
      edges: edges.filter((edge) => ids.includes(edge.from) && ids.includes(edge.to)),
      highlight,
    };
  };
}

const over = stage(
  [
    ["net", "대양의 망", "15세기 말 뒤", 0, 0],
    ["move", "건너간 것", "사람·작물·은", 1, 1],
    ["clash", "한 체계", "정복·이주·수요", 1, 2],
    ["name", "신항로 개척", "이 말만으론 부족", 0, 2, "warn"],
    ["ex", "은 100단위", "포토시 (가정)", 0, 3, "store"],
  ],
  [
    { from: "net", to: "move" },
    { from: "move", to: "clash" },
    { from: "name", to: "clash", dashed: true, dir: "none" },
  ],
);

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-si-over",
  tag: "1492년 뒤",
  question: "상품만 건너갔을까?",
  scenes: [
    { label: "이동", title: "기존의 망이 더 직접 이어졌다", subtitle: "대서양·태평양·인도양", diagram: over(2, "move"), takeaway: "**건너간 것**에는 병원체도 있었다", narration: "15세기 말 뒤 대양의 망이 더 직접 이어지며 사람·작물·동물·병원체·귀금속이 건너가는 일이 크게 늘었다.", mentions: ["건너간 것", "대양의 망"] },
    { label: "만남", title: "여러 일이 한 체계에서 만났다", subtitle: "정복·붕괴·이주·은", diagram: over(3, "clash"), takeaway: "**한 체계** 안에서 정복과 수요가 만났다", narration: "유럽 제국의 정복, 원주민 사회의 붕괴, 아프리카인의 강제 이주, 아시아의 은 수요가 한 체계에서 만났다.", mentions: ["한 체계"] },
    { label: "이름", title: "한 낱말이 지우는 것", subtitle: "이미 있던 사회와 강제", diagram: over(4, "name"), takeaway: "**신항로 개척**만으로는 강제가 지워진다", narration: "신항로 개척이라고만 부르면 이미 있던 아메리카·아프리카·아시아의 사회와 강제가 지워진다.", mentions: ["신항로 개척"] },
    { label: "사례", title: "은 한 덩이를 붙들고 간다", subtitle: "설명용 가정", diagram: over(5, "ex"), takeaway: "**은 100단위**로 노동과 결제를 따라간다", narration: "(가정) 포토시의 은 100단위를 붙들고 생태 변화와 노동, 세금, 세계 결제를 따라간다.", mentions: ["은 100단위", "포토시"] },
  ],
};

const links = stage(
  [
    ["state", "식민 정부", "토지·노동 재편", 0, 0],
    ["mine", "광산", "은 생산", 1, 1],
    ["ship", "배", "은·작물·병원체", 1, 2],
    ["market", "시장", "유럽·아시아", 1, 3],
    ["book", "시장 장부", "은의 가격", 0, 3, "store"],
    ["off", "장부 밖", "이주·질병·오염", 0, 2, "warn"],
  ],
  [
    { from: "state", to: "mine" },
    { from: "mine", to: "ship" },
    { from: "ship", to: "market" },
    { from: "market", to: "book" },
    { from: "off", to: "book", dashed: true, dir: "none" },
  ],
);

export const LINKS_SPEC: ShortExplainerSpec = {
  id: "hi-si-box",
  tag: "네 가닥",
  question: "무엇이 함께 움직였나?",
  scenes: [
    { label: "정복", title: "토지와 노동 의무가 바뀐다", subtitle: "정복군과 식민 정부", diagram: links(2, "state"), takeaway: "**식민 정부**가 노동 의무를 새로 짰다", narration: "정복군과 식민 정부는 토지와 노동 의무를 새로 짰고, 광산에서 은이 나왔다.", mentions: ["식민 정부", "광산"] },
    { label: "운송", title: "한 배에 실린 것들", subtitle: "천연두·홍역도 함께", diagram: links(3, "ship"), takeaway: "**배**는 병원체도 함께 옮겼다", narration: "배는 은과 작물뿐 아니라 천연두·홍역 같은 병원체도 옮겼다.", mentions: ["배"] },
    { label: "결제", title: "세금과 결제를 거쳐 흐른다", subtitle: "유럽과 아시아로", diagram: links(5, "market", "book"), takeaway: "**시장 장부**에는 은의 가격이 남는다", narration: "은은 왕실 세금과 상인 결제를 거쳐 유럽·아시아 시장으로 흐르고 시장 장부에 값이 남는다.", mentions: ["시장 장부", "시장"] },
    { label: "손실", title: "같은 비용표에 안 잡힌다", subtitle: "사람과 환경의 손실", diagram: links(6, "off"), takeaway: "**장부 밖** 손실은 따로 적어야 한다", narration: "강제 이주와 질병, 광산 먼지와 수은 오염은 장부 밖에 남기 쉬워 지급 흐름과 따로 기록해야 한다.", mentions: ["장부 밖"] },
  ],
};

const picture = stage(
  [
    ["silver", "은", "장부에 기록", 0, 0, "store"],
    ["germ", "병원체", "화물 목록 밖", 1, 0, "warn"],
    ["income", "세입·대금", "은이 보이는 곳", 0, 1],
    ["local", "지역 조건", "밀도·면역·전쟁", 1, 1],
    ["people", "강제된 사람", "아프리카·원주민", 1, 2],
    ["map", "목적지 지도", "경험은 안 보임", 0, 2],
  ],
  [
    { from: "silver", to: "income" },
    { from: "germ", to: "local" },
    { from: "people", to: "map", dashed: true, dir: "none" },
  ],
);

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "hi-si-pict",
  tag: "남은 기록",
  question: "같은 배, 같은 기록일까?",
  scenes: [
    { label: "기록", title: "은은 적히고 병원체는 빠졌다", subtitle: "장부와 화물 목록", diagram: picture(3, "income"), takeaway: "**병원체**는 화물 목록 밖이었다", narration: "은은 장부에서 세입·대금으로 보이지만 병원체는 화물 목록에 적히지 않았다.", mentions: ["병원체", "세입·대금", "화물 목록 밖"] },
    { label: "지역", title: "충격은 곳마다 달랐다", subtitle: "한 숫자로는 못 설명", diagram: picture(4, "local"), takeaway: "**지역 조건**에 따라 충격이 달랐다", narration: "인구 밀도와 기존 면역, 전쟁과 기근 같은 지역 조건에 따라 감염 충격이 달랐다.", mentions: ["지역 조건"] },
    { label: "사람", title: "목적지 지도에 없는 경험", subtitle: "이익은 고르지 않다", diagram: picture(6, "people", "map"), takeaway: "**강제된 사람**의 경험은 은의 지도와 다르다", narration: "강제로 옮겨진 아프리카인과 노동을 맡은 원주민, 이렇게 강제된 사람의 경험은 목적지 지도에 보이지 않는다.", mentions: ["강제된 사람", "목적지 지도"] },
  ],
};

const names = stage(
  [
    ["bio", "생물 교환", "생태를 바꾼다", 0, 0],
    ["silver", "은 회로", "가격·세금 연결", 1, 1],
    ["force", "강제 노동", "생산지에서", 1, 2],
    ["crop", "옮긴 작물", "남을 수 있다", 0, 1],
    ["city", "광산 도시", "환경·토지 지속", 1, 3],
  ],
  [
    { from: "bio", to: "crop" },
    { from: "silver", to: "force", dir: "none" },
    { from: "force", to: "city" },
  ],
);

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-si-name",
  tag: "세 구조",
  question: "세 흐름을 뭐라 부를까?",
  scenes: [
    { label: "생태·결제", title: "생태를 바꾸고 시장을 잇는다", subtitle: "작물·병원체와 은", diagram: names(2, "bio", "silver"), takeaway: "**생물 교환**과 **은 회로**는 다른 이동이다", narration: "작물과 병원체가 생태를 바꾸는 것이 생물 교환이고, 은이 먼 시장을 잇는 길이 은 회로다.", mentions: ["생물 교환", "은 회로"] },
    { label: "권력", title: "생산지에서는 노동을 강제했다", subtitle: "식민 권력", diagram: names(3, "force"), takeaway: "**강제 노동**은 생산지에서 벌어졌다", narration: "식민 권력은 생산지에서 강제 노동을 부렸다.", mentions: ["강제 노동"] },
    { label: "속도", title: "한꺼번에 끝나지 않는다", subtitle: "남는 것들", diagram: names(5, "crop", "city"), takeaway: "**옮긴 작물**은 은이 줄어도 남을 수 있다", narration: "은 생산이 줄어도 옮긴 작물은 남을 수 있고, 독립 뒤에도 광산 도시의 환경과 토지 관계가 이어질 수 있다.", mentions: ["옮긴 작물", "광산 도시"] },
  ],
};

const mita = stage(
  [
    ["ref", "연구 서지", "1573~1700년", 0, 0, "store"],
    ["mita", "미타", "강제 광산 노동", 1, 1],
    ["who", "인원·빈도", "어느 공동체?", 1, 2],
    ["pay", "임금·부채", "지역 기록 필요", 0, 2],
    ["resist", "도망·저항", "이동·질병도", 1, 3],
  ],
  [
    { from: "ref", to: "mita" },
    { from: "mita", to: "who", dashed: true },
  ],
);

export const MITA_SPEC: ShortExplainerSpec = {
  id: "hi-si-mita",
  tag: "포토시 미타",
  question: "이름만 알면 충분할까?",
  scenes: [
    { label: "서지", title: "서지가 가리키는 제도", subtitle: "스미스소니언 소장 기록", diagram: mita(2, "mita"), takeaway: "**연구 서지**가 미타 연구를 가리킨다", narration: "연구 서지는 미타의 1573~1700년 시기를 다룬다.", mentions: ["연구 서지", "미타"] },
    { label: "규모", title: "누가 몇 번 갔을까", subtitle: "공동체별 확인", diagram: mita(3, "who"), takeaway: "**인원·빈도**는 이름만으로 모른다", narration: "어느 공동체에서 몇 명을 얼마나 자주 보냈는지, 인원·빈도를 더 확인해야 한다.", mentions: ["인원·빈도"] },
    { label: "삶", title: "부담은 기록을 더 봐야 안다", subtitle: "임금에서 저항까지", diagram: mita(5, "pay", "resist"), takeaway: "**임금·부채**와 **도망·저항**도 확인한다", narration: "임금·부채와 이동·질병, 도망·저항을 지역 기록으로 확인해야 실제 부담이 보인다.", mentions: ["임금·부채", "도망·저항"] },
  ],
};

const compare = stage(
  [
    ["ex", "콜럼버스 교환", "생물이 건너감", 0, 0],
    ["crop", "작물·말", "감자·옥수수·말", 1, 0, "store"],
    ["germ", "감염병", "천연두·홍역", 0, 1, "warn"],
    ["mix", "겹친 충격", "전쟁·노동·식량", 0, 2],
    ["long", "장기 변화", "식량·인구", 1, 1],
  ],
  [
    { from: "ex", to: "crop" },
    { from: "ex", to: "germ" },
    { from: "germ", to: "mix" },
    { from: "crop", to: "long", dashed: true },
  ],
);

export const COMPARE_SPEC: ShortExplainerSpec = {
  id: "hi-si-comp",
  tag: "교환",
  question: "교환은 이익이었을까?",
  scenes: [
    { label: "두 이동", title: "한 이름이 가리키는 두 가지", subtitle: "작물과 감염병", diagram: compare(3, "crop", "germ"), takeaway: "**작물·말**과 **감염병**이 함께 건넜다", narration: "콜럼버스 교환은 작물·말의 이동과 감염병의 확산을 함께 가리킨다. 지역마다 감염 양상은 달랐다.", mentions: ["콜럼버스 교환", "작물·말", "감염병"] },
    { label: "결합", title: "질병 혼자서 정하지 않았다", subtitle: "전쟁·노동·식량·동맹", diagram: compare(4, "mix"), takeaway: "**겹친 충격**이 정복 결과를 갈랐다", narration: "전쟁과 강제 노동, 식량 생산의 붕괴, 정치 동맹이 감염과 겹친 충격을 만들었다.", mentions: ["겹친 충격"], textOnly: ["정치 동맹"] },
    { label: "장기", title: "다른 대륙의 식탁도 바뀌었다", subtitle: "유라시아와 아프리카", diagram: compare(5, "long"), takeaway: "아메리카 작물은 **장기 변화**를 낳았다", narration: "아메리카 작물은 유라시아와 아프리카의 식량 체계와 인구에 장기 변화를 일으켰다.", mentions: ["장기 변화"] },
  ],
};

const limits = stage(
  [
    ["old", "이전 교역망", "1492년 전", 0, 0],
    ["conq", "대서양 정복", "식민 국가", 1, 1],
    ["bind", "강제로 묶은 망", "규모·방향 변화", 0, 2],
    ["money", "다른 결제", "화폐·신용·현물", 1, 2, "store"],
    ["who", "접근한 사람", "누가 썼나?", 1, 3],
  ],
  [
    { from: "old", to: "bind" },
    { from: "conq", to: "bind" },
    { from: "money", to: "who", dir: "none" },
  ],
);

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-si-lim",
  tag: "한계",
  question: "은이 세계를 하나로 했나?",
  scenes: [
    { label: "이전", title: "연결은 전에도 있었다", subtitle: "인도양·사하라·태평양", diagram: limits(2, "old"), takeaway: "**이전 교역망**이 이미 있었다", narration: "1492년 전에도 인도양·사하라·유라시아·태평양과 아메리카 안에 이전 교역망이 있었다. 여기에 대서양 정복이 더해졌다.", mentions: ["이전 교역망", "대서양 정복"] },
    { label: "새것", title: "새로운 것은 강제와 규모", subtitle: "발명이 아니라 재편", diagram: limits(3, "bind"), takeaway: "기존 망을 **강제로 묶은** 점이 새로웠다", narration: "대서양 정복과 식민 국가가 기존 망을 강제로 묶어 이동의 규모와 방향을 바꿨다.", mentions: ["강제로 묶", "식민 국가"] },
    { label: "결제", title: "은만 돈은 아니었다", subtitle: "지역마다 다른 거래", diagram: limits(5, "money", "who"), takeaway: "**다른 결제**와 함께 은을 봐야 한다", narration: "지역별 화폐·신용·현물 같은 다른 결제가 있었다. 은에 접근한 사람이 누구인지도 따져야 한다.", mentions: ["다른 결제", "접근한 사람"] },
  ],
};
