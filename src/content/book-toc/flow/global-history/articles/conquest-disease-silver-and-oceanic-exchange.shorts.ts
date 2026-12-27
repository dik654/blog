// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode, ShortPulse } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: global-history/conquest-disease-silver-and-oceanic-exchange.
 * 장 그림(정복과 시민권)의 "은의 행선지" 칸을 확대한다. 주인공은 장 층과 같은 "기록 한 줄"(C0·R0)이다.
 * 은의 양은 글의 설명용 가정이고 연대는 본문이 소개한 값 그대로다.
 */
const ZOOM = { path: ["2권 세계사", "정복과 시민권", "유럽 장부에 잡힌 은이 다시 바다를 건넌다"], origin: { x: 222, y: 25 } };

const PLACE = {
  record: ["기록 한 줄", C[0], R[0]],
  ship: ["대양의 배", C[1], R[0]],
  mine: ["포토시 광산", C[0], R[1]],
  europe: ["유럽 장부", C[1], R[1]],
  crown: ["결제 수요", C[0], R[2]],
  asia: ["아시아 시장", C[1], R[2]],
  off: ["장부 밖", C[0], R[3]],
  old: ["이전 교역망", C[1], R[3]],
} as const;
type Id = keyof typeof PLACE;

const EDGES: readonly ShortEdge[] = [
  { from: "mine", to: "europe" },
  { from: "europe", to: "asia" },
  { from: "ship", to: "europe", dir: "none" },
  { from: "crown", to: "mine" },
];

function draw(roles: Partial<Record<Id, string>>, highlight: readonly Id[], pulse?: ShortPulse) {
  const ids = Object.keys(roles) as Id[];
  const nodes: ShortNode[] = ids.map((id) => {
    const [label, x, y] = PLACE[id];
    return { id, label, role: roles[id], x, y, tone: id === "off" ? "warn" : id === "record" || highlight.includes(id) ? "accent" : "base" };
  });
  return {
    zoom: ZOOM,
    nodes,
    edges: EDGES.filter((edge) => ids.includes(edge.from as Id) && ids.includes(edge.to as Id)),
    highlight,
    ...(pulse ? { pulses: [pulse] } : {}),
  };
}

const s1 = { record: "은 100 (가정)", ship: "1492년 뒤", mine: "은을 캔다" } as const;
const s2 = { ...s1, ship: "은·작물·병원체", mine: "광산 노동", europe: "세금·결제", off: "이주·질병·수은" } as const;
const s3 = { ...s2, record: "15는 현지에", mine: "정련한 은 100", europe: "60이 도착", asia: "그중 40" } as const;
const s4 = { ...s3, ship: "병원체는 미기재", off: "면역·전쟁·기근" } as const;
const s5 = { ...s4, record: "압력은 거꾸로", mine: "미타와 결합", europe: "결제 수단 필요", asia: "은 수요 높음", crown: "세입·노동력" } as const;
const s6 = { ...s5, record: "세 구조의 이름", ship: "생물 교환", mine: "강제 광산 노동", europe: "은 회로" } as const;
const s7 = { ...s6, record: "두 장부", off: "모르면 빈칸" } as const;
const s8 = { ...s7, record: "서지 1573~1700", mine: "미타", off: "인원·빈도 확인" } as const;
const s9 = { ...s8, record: "두 가지 결과", ship: "감자·천연두", off: "지역별 충격" } as const;
const s10 = { ...s9, record: "첫 연결 아님", ship: "강제로 묶음", old: "1492년 전" } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-si-art",
  tag: "은의 행선지",
  question: "은은 어디로 갔나?",
  scenes: [
    { label: "세 흐름", title: "1492년 뒤, 상품만 움직인 것은 아니다", subtitle: "(가정) 포토시 은 100", diagram: draw(s1, ["ship", "mine"]), takeaway: "**포토시 광산**의 은 100을 따라가 본다", narration: "(가정) 포토시 광산에서 캔 은 100단위를 기록 한 줄로 적는다. 대양의 배가 잇기 시작한 것은 상품만이 아니었다.", mentions: ["포토시 광산", "은 100", "기록 한 줄", "대양의 배"] },
    { label: "네 가닥", title: "배는 병원체도 함께 실었다", subtitle: "정복·생물·노동·결제", diagram: draw(s2, ["ship", "europe", "off"], { from: "mine", to: "europe", kind: "payload" }), takeaway: "**장부 밖** 손실은 가격표에 다 잡히지 않는다", narration: "광산의 은은 유럽 장부의 세금·결제로 잡힌다. 강제 이주와 질병, 수은 오염은 장부 밖에 남기 쉽다.", mentions: ["유럽 장부", "장부 밖", "세금·결제"] },
    { label: "갈래", title: "100 가운데 40이 아시아로 간다", subtitle: "15 · 25 · 60 (가정)", diagram: draw(s3, ["asia", "europe"], { from: "europe", to: "asia", kind: "payload" }), takeaway: "**아시아 시장**의 40은 60 안의 몫이다", narration: "(가정) 15는 현지에 남고 25는 세금·운송·손실로 빠진다. 60이 도착하고 그중 40이 아시아 시장으로 이어진다.", mentions: ["아시아 시장", "60이 도착", "그중 40", "15는 현지에"] },
    { label: "다른 비용", title: "화물 목록에 없는 것이 있다", subtitle: "은과 병원체", diagram: draw(s4, ["ship", "off"]), takeaway: "**대양의 배**의 병원체는 미기재였다", narration: "은은 세입으로 보이지만 병원체는 미기재였다. 감염 충격은 면역·전쟁·기근에 따라 지역마다 달랐다.", mentions: ["대양의 배", "병원체는 미기재", "면역·전쟁·기근"] },
    { label: "수요", title: "압력은 은과 반대로 흐른다", subtitle: "시장에서 광산으로", diagram: draw(s5, ["crown"], { from: "crown", to: "mine", kind: "request" }), takeaway: "**결제 수요**가 미타와 결합했다", narration: "아시아의 은 수요 높음, 유럽의 결제 수단 필요에 왕실과 사업자의 세입·노동력 요구가 겹쳤다. 결제 수요는 미타와 결합했지만 저절로 만든 것은 아니다.", mentions: ["결제 수요", "미타와 결합", "세입·노동력"] },
    { label: "이름", title: "세 구조에 이름을 붙인다", subtitle: "생태·결제·권력", diagram: draw(s6, ["ship", "europe", "mine"]), takeaway: "**생물 교환**·**은 회로**·**강제 광산 노동**", narration: "작물과 병원체의 이동은 생물 교환, 은의 지급 길은 은 회로, 동원 제도는 강제 광산 노동이다.", mentions: ["생물 교환", "은 회로", "강제 광산 노동"] },
    { label: "두 장부", title: "모르는 손실은 0이 아니다", subtitle: "같은 길 옆의 장부", diagram: draw(s7, ["off"]), takeaway: "**장부 밖**을 모르면 빈칸으로 둔다", narration: "노동일수와 사망·부상, 일손 부족, 수은 오염을 장부 밖에 적는다. 수치를 모르면 빈칸이지 0이 아닌 두 장부다.", mentions: ["장부 밖", "모르면 빈칸", "두 장부"] },
    { label: "미타", title: "이름만으로 부담은 모른다", subtitle: "서지의 범위 1573~1700", diagram: draw(s8, ["mine"]), takeaway: "**미타**의 인원·빈도는 지역 기록으로 확인한다", narration: "스미스소니언 서지는 1573~1700년 미타 연구를 가리킨다. 누가 몇 명을 얼마나 자주 보냈는지는 더 확인해야 한다.", mentions: ["미타"] },
    { label: "교환", title: "작물도 죽음도 건너갔다", subtitle: "콜럼버스 교환", diagram: draw(s9, ["ship", "off"]), takeaway: "**감자·천연두**를 함께 읽어야 한다", narration: "콜럼버스 교환은 감자 같은 작물과 천연두 같은 감염병의 이동을 함께 가리킨다. 지역별 충격은 서로 달랐다.", mentions: ["감자·천연두", "지역별 충격"] },
    { label: "한계", title: "첫 번째 연결은 아니었다", subtitle: "그 전의 장거리 교역", diagram: draw(s10, ["old", "ship"]), takeaway: "**이전 교역망**을 정복이 강제로 묶었다", narration: "1492년 전에도 인도양·사하라·유라시아·태평양과 아메리카 안에 이전 교역망이 있었다. 새로운 것은 강제로 묶음과 그 규모였다.", mentions: ["이전 교역망", "강제로 묶음", "1492년 전"] },
  ],
};
