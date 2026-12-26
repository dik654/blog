// 장면 1 overview, 장면 2 distribution, 장면 3 correlation, 장면 4 missing, 장면 5 hypothesis
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/eda-workflow. 장 층의 '자료 살피기' 칸을 확대한다. 구체물은 배송 1,000건의 한 행이다. */
const ZOOM = { path: ["4권 만들기", "자료에서 모델", "입력 만들기", "자료 살피기"], origin: { x: 222, y: 25 } } as const;

type Box = readonly [label: string, role: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[1] },
  { id: "s2", x: C[0], y: R[1] },
  { id: "s3", x: C[0], y: R[2] },
  { id: "s4", x: C[1], y: R[2] },
  { id: "s5", x: C[1], y: R[3] },
  { id: "s6", x: C[0], y: R[3] },
] as const;

/** 자료 한 행에서 시작해 상자를 하나씩 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(label: string, title: string, subtitle: string, row: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[], zoom?: ShortZoom) {
  const nodes: ShortNode[] = [{ id: "row", label: "자료 한 행", role: row, x: C[0], y: R[0], tone: boxes.length ? "base" : "accent" }];
  boxes.forEach(([l, role], i) => {
    nodes.push({ id: SLOTS[i].id, label: l, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === boxes.length - 1 ? "accent" : "base" });
  });
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "row" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom, highlight: [last ? last.to : "row"] },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-eda",
  tag: "자료 살피기",
  question: "무엇을 확인할까?",
  scenes: [
    scene("가정", "전체 10%가 한 장비에서는 40%다", "1절 · 배송 1,000건", "주문 한 건", [["한 행의 뜻", "대상·시점·분모"]], "그래프보다 **한 행의 뜻**을 먼저 정한다", "배송 1,000건의 자료 한 행은 주문 한 건이다. 센서 값 100건이 비어 전체는 10%지만 특정 장비 200건 중 80건이면 40%다. 그래서 한 행의 뜻과 분모부터 정한다.", ["한 행의 뜻"], ZOOM),
    scene("분포", "긴 꼬리는 지우기 전에 확인한다", "2절 · IQR 검토 경계", "지연 시간", [["한 행의 뜻", "대상·시점·분모"], ["분포와 경계", "[−20, 60]"]], "**분포와 경계** 밖의 값은 검토 후보일 뿐이다", "Q1=10, Q3=30이면 IQR은 20이다. 분포와 경계를 함께 보면 −20에서 60 밖의 값은 원자료를 다시 볼 후보가 된다. 곧바로 지우지는 않는다.", ["분포와 경계"], ZOOM),
    scene("상관", "r이 1이어도 원인이라는 뜻은 아니다", "3절 · 선형과 단조", "두 값의 짝", [["한 행의 뜻", "대상·시점·분모"], ["분포와 경계", "[−20, 60]"], ["함께 움직임", "r=1, U자는 0"]], "**함께 움직임**은 원인의 증거가 아니다", "x가 1, 2, 3이고 y가 2, 4, 6이면 r=1이다. 그러나 함께 움직임만 본 값이라 U자 관계는 r이 0 근처로 보일 수 있고, 숨은 group이 둘을 바꿨을 수도 있다.", ["함께 움직임"], ZOOM),
    scene("결측", "빈 칸은 어디에 몰려 있는지부터 본다", "4절 · 분모를 바꿔 보기", "센서 값 빈칸", [["한 행의 뜻", "대상·시점·분모"], ["분포와 경계", "[−20, 60]"], ["함께 움직임", "r=1, U자는 0"], ["비어 있는 곳", "80/200 = 40%"]], "**비어 있는 곳**의 수집 과정을 조사한다", "비어 있는 곳을 장비별로 나누면 A는 80/200으로 40%이고 나머지 800건은 2.5%다. 이 차이는 수집 과정을 조사할 근거이지 MNAR의 증거는 아니다.", ["비어 있는 곳"], ZOOM),
    scene("가설", "차트의 인상을 검증할 문장으로 남긴다", "5절 · 1.5분 차이", "두 묶음 비교", [["한 행의 뜻", "대상·시점·분모"], ["분포와 경계", "[−20, 60]"], ["함께 움직임", "r=1, U자는 0"], ["비어 있는 곳", "80/200 = 40%"], ["검증할 가설", "1.5분 차이"]], "**검증할 가설**이 EDA의 결과물이다", "A 평균 12.0분과 B 평균 10.5분의 차이 1.5분을 검증할 가설로 적고, 불확실성과 holdout 재현까지 확인한 뒤에야 다음 실험의 후보로 올린다.", ["검증할 가설"], ZOOM),
  ],
};
