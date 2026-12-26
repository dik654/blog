import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/math-high-dimensional-geometry의 절 머리 그림 4개. 나머지 절은 기존 그림을 h2 바로 아래에 둔다.
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 → …)에 상자를 하나씩 더해 간다. 값은 모두 본문에 있는 것이다.
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
] as const;

type Item = readonly [label: string, role: string, tone?: ShortNode["tone"]];
/** [상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string, textOnly?: readonly string[]];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[]): Omit<ShortExplainerSpec, "id"> {
  let before = 0;
  return {
    tag,
    question,
    scenes: beats.map(([use, label, title, subtitle, takeaway, narration, textOnly]) => {
      const nodes: ShortNode[] = items.slice(0, use).map(([l, role, tone], i) => ({
        id: `n${i}`,
        label: l,
        role,
        x: SLOTS[i].x,
        y: SLOTS[i].y,
        tone: tone ?? (i === use - 1 ? "accent" : "base"),
      }));
      const diagram: ShortDiagram = {
        nodes,
        edges: nodes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` })),
        pulses: [{ from: `n${use - 2}`, to: `n${use - 1}`, kind: "payload" }],
        highlight: (nodes.length > before ? nodes.slice(before) : nodes.slice(-1)).map((n) => n.id),
      };
      before = use;
      const text = norm(takeaway + narration);
      return { label, title, subtitle, diagram, takeaway, narration, mentions: nodes.slice(use > 2 ? use - 2 : 0).map((n) => n.label).filter((l) => text.includes(norm(l))), ...(textOnly ? { textOnly: [...textOnly] } : {}) };
    }),
  };
}

export const BOX: ShortExplainerSpec = { id: "hd-head-box", ...head("입력과 출력", "무엇을 지켜야 할까?", [
  ["네 칸 점", "목록"],
  ["같은 규칙", "모든 점"],
  ["한 칸", "출력"],
  ["거리", "먼저 지킴"],
], [
  [3, "흐름", "점 목록에 같은 규칙 하나를 적용한다", "2절 · 입력과 출력", "**같은 규칙**으로 **한 칸** 목록을 만든다", "네 칸 점의 목록에 같은 규칙을 적용해 한 칸 목록을 만든다."],
  [4, "조건", "점의 순서와 점 사이 거리를 지킨다", "2절 · 먼저", "**거리**를 지키려면 **한 칸**의 배율이 같아야 한다", "한 칸으로 줄여도 점 순서와 거리를 지켜야 한다. 점마다 배율이 다르면 거리를 비교할 수 없다."],
  [4, "복원", "거리 보존과 좌표 복원은 다른 요구다", "2절 · 별도", "**거리** 말고 복원도 따로 확인한다", "원래 네 칸을 되찾는 일은 거리 보존과 별개다. 같은 규칙으로 두 점의 거리부터 잰다."],
]) };

export const PICTURE: ShortExplainerSpec = { id: "hd-head-picture", ...head("줄이는 방법", "무엇을 남기느냐가 갈린다", [
  ["네 점", "(t,t,t,t)"],
  ["합 ÷ 2", "거리 유지"],
  ["첫 칸만", "거리 절반"],
  ["1−2칸", "모두 0"],
], [
  [3, "좋음", "합을 2로 나누면 간격이 그대로다", "4절 · 첫 장면", "**네 점**의 간격이 **합 ÷ 2**에서 유지된다", "네 점에 합 ÷ 2를 쓰면 점 사이 거리가 그대로다."],
  [4, "손실", "첫 칸만 남기면 거리가 절반이 된다", "4절 · 둘째 장면", "**첫 칸만**은 순서만 지킨다", "첫 칸만 남기면 0,1,2,3이 되어 간격이 절반이다. 합 ÷ 2와 다르다."],
  [4, "붕괴", "두 칸의 차는 서로 다른 점을 겹친다", "4절 · 셋째 장면", "**1−2칸**은 모두 0으로 겹친다", "첫 칸에서 둘째 칸을 뺀 1−2칸은 모두 0이다. 첫 칸만 남긴 것보다도 나쁘다."],
]) };

export const NAMES: ShortExplainerSpec = { id: "hd-head-names", ...head("세 가지 수", "D, n, k는 무엇이 다른가?", [
  ["D=4", "주변 차원"],
  ["n=4", "점의 수"],
  ["k=1", "줄인 좌표"],
  ["내재 1", "직선의 성질"],
], [
  [3, "기호", "주변 차원 D, 점 수 n, 남긴 수 k", "6절 · 이름", "**D=4**와 **n=4**는 우연히 같을 뿐이다", "D=4는 주변 차원, n=4는 점의 수, k=1은 줄인 좌표 수다."],
  [4, "내재", "내재 차원 1은 직선의 성질이다", "6절 · 모양", "**내재 1**은 연속 직선에 대한 말이다", "k=1과 내재 1은 네 표본이 놓인 직선을 말한다. 유한 표본만으로 모양은 정해지지 않는다."],
  [4, "경계", "표본만 보고 모양을 확정하지 않는다", "6절 · 한계", "**내재 1**은 표본에서 증명되지 않는다", "k=1 저장은 약속에 기댄 것이고, 내재 1인 모양은 여럿일 수 있다."],
]) };

export const APPLY: ShortExplainerSpec = { id: "hd-head-apply", ...head("검증", "줄인 결과를 어떻게 확인?", [
  ["보존 거리", "점 집합"],
  ["검색", "이웃 순서"],
  ["복원", "안 쓴 입력"],
  ["기록", "단위·ε·확률"],
], [
  [3, "검색", "거리 비와 이웃 순서, 검색 성능을 본다", "14절 · 검색", "**보존 거리**를 정하고 **검색** 성능을 확인한다", "보존 거리와 점 집합을 먼저 정한 뒤 검색의 이웃 순서를 본다."],
  [4, "복원", "학습에 안 쓴 입력의 오차를 비교한다", "14절 · 복원", "**복원**은 **검색**과 다른 평가다", "검색 평가와 별도로, 학습에 쓰지 않은 입력의 복원 오차와 실패 사례를 비교한다."],
  [4, "기록", "설정을 적어야 비교할 수 있다", "14절 · 조건", "**기록**에 단위, ε, 확률 목표를 남긴다", "복원 비교와 함께 입력 분포, 좌표 단위, 배율, ε, 확률 목표를 기록한다."],
]) };
