// 장면 1 overview, 장면 2 action-cost, 장면 3 reducer, 장면 4 map
// 글 머리 큰 그림: ai/evaluation-metrics(4권 1부 4장 1편). 장 그림의 "행동 비용" 칸을 확대한다. 숫자는 모두 글의 가정 값이다.
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["4권 만들기", "자료에서 모델", "평가 지표", "행동 비용"], origin: { x: 222, y: 25 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Box = readonly [label: string, role: string];

/** 주인공(req)에서 시작해 이번 절에서 생기는 두 상자로 이어진다. */
function scene(label: string, title: string, subtitle: string, reqRole: string, first: Box, second: Box, takeaway: string, narration: string) {
  const nodes: ShortNode[] = [
    { id: "req", label: "자료 한 행", role: reqRole, x: C[0], y: R[0], tone: "accent" },
    { id: "s1", label: first[0], role: first[1], x: C[1], y: R[0], tone: "base" },
    { id: "s2", label: second[0], role: second[1], x: C[1], y: R[1], tone: "accent" },
  ];
  const text = norm(takeaway + narration);
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }],
      pulses: [{ from: "s1", to: "s2", kind: "payload" as const }],
      zoom: ZOOM,
      highlight: ["s2"],
    },
    takeaway,
    narration,
    mentions: nodes.map((node) => node.label).filter((name) => text.includes(norm(name))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-eval-metric",
  tag: "4.1 평가 지표",
  question: "점수는 언제 지표가 되나?",
  scenes: [
    scene("개요", "점수 0.73은 아직 업무의 결과가 아니다", "1절 · 연체 심사 예시", "점수 0.73", ["심사 정책", "0.70 이상"], ["행동", "수동 심사"], "**심사 정책**이 점수를 **행동**으로 바꾼다", "자료 한 행의 점수 0.73은 심사 정책 0.70을 넘어 수동 심사라는 행동이 된다."),
    scene("비용", "행동을 실제 결과와 견줘 비용을 낸다", "2절 · 20 대 1", "행동 받은 행", ["실제 결과", "연체 여부"], ["평균 비용", "놓침 20"], "**실제 결과**와 견줘야 **평균 비용**이 나온다", "자료 한 행의 행동을 실제 결과와 견준다. 놓친 연체는 20, 잘못 심사는 1이며 평균 비용을 낸다."),
    scene("집계", "같은 고객의 여러 행은 먼저 하나로 줄인다", "3절 · .98과 .33", "반복된 행", ["행 평균", "100/102"], ["환자 평균", "(1+0+0)/3"], "**행 평균** .98과 **환자 평균** .33", "자료 한 행을 그대로 세면 행 평균 .98, 환자 안에서 줄인 뒤 세면 환자 평균 .33이다. 영상 예의 값이다."),
    scene("갈림", "품질을 재는 일과 출시를 고르는 일은 다르다", "4절 · 다음에 읽을 갈래", "채점할 행", ["출력별 평가", "회귀·분류·검색"], ["출시 선택", "정책 고정"], "**출력별 평가** 다음에 **출시 선택**이 온다", "자료 한 행의 채점 방법은 출력별 평가에서, 정책을 고르는 일은 출시 선택에서 다룬다."),
  ],
};
