// 장면 1 overview, 장면 2 proper-score, 장면 3 threshold, 장면 4 report
// 글 머리 큰 그림: ai/classification-metrics(4권 1부 4장 2편). 장 그림의 "분류 채점" 칸을 확대한다. 숫자는 모두 글의 가정 값이다.
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["4권 만들기", "자료에서 모델", "평가 지표", "분류 채점"], origin: { x: 222, y: 99 } } as const;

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
  id: "flow-class-metric",
  tag: "4.2 분류 채점",
  question: "점수 .51을 믿어도 될까?",
  scenes: [
    scene("개요", "순서·확률·행동은 서로 다른 시험이다", "1절 · .51과 .49", "부도 .51", ["순서", "AUC 1.0"], ["확률", "51%는 별개"], "**순서**가 완벽해도 **확률**은 따로 본다", "자료 한 행의 점수 .51은 정상 .49보다 높아 순서는 맞다. 확률 51%라고 읽을 근거는 아직 없다."),
    scene("확률", "정직하게 보고할 때 기대 loss가 가장 작다", "2절 · Brier", "확률을 낸 행", ["보고값 q", "실제 p = .7"], ["추가 손실", ".04"], "**보고값 q**가 p와 다르면 **추가 손실**", "자료 한 행의 실제 p가 .7인데 보고값 q를 .9로 하면 추가 손실은 (.9−.7)²=.04다."),
    scene("행동", "문턱을 정해야 비용이 생긴다", "3절 · FN 20, FP 1", "문턱 만난 행", ["문턱 τ", "alert 결정"], ["평균 비용", "2.0 또는 0.9"], "**문턱 τ**에 따라 **평균 비용**이 바뀐다", "자료 한 행이 문턱 τ를 넘는지에 따라 행동이 갈린다. Model A의 평균 비용은 τ .52에서 2.0, .49에서 0.9다."),
    scene("보고", "세 층을 한 report에 따로 적는다", "4절 · 열 셋과 부분 집단", "보고되는 행", ["세 층 열", "순서·확률·행동"], ["부분 집단", "표본 수"], "**세 층 열**과 **부분 집단**을 남긴다", "자료 한 행은 세 층 열에 각각 다르게 반영된다. 부분 집단의 표본 수도 함께 적는다."),
  ],
};
