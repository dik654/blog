// 장면 1 overview, 장면 2 soft-target, 장면 3 hard-soft-loss, 장면 4 feature-alignment, 장면 5 distillation-scope, 장면 6 release-gate, 장면 7 review
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/knowledge-distillation(4권 7부 28장). 장 그림의 "지식 증류" 칸(C1·R3)을 확대한 그림이다.
 * 주인공 "가중치"는 학습을 통해 새로 정해지는 student의 값이다. 수치는 글의 가정과 논문에서 옮긴 값이다.
 */
const ZOOM = { path: ["줄이고 짜기", "모델 경량화", "지식 증류"], origin: { x: 222, y: 247 } } as const;
type Box = readonly [label: string, role: string, x: number, y: number, tone?: ShortNode["tone"]];
const BOXES: readonly Box[] = [
  ["teacher 신호", "logit·feature", C[0], R[1]],
  ["soft target", "odds 54.6→7.4", C[0], R[2]],
  ["합친 loss", "(1−α)·α·T²", C[0], R[3]],
  ["feature 다리", "384→1024", C[1], R[3]],
  ["옮길 범위", "task 하나·여럿", C[1], R[2]],
  ["승인", "단독 결과", C[1], R[1], "store"],
  ["다시 풀기", "세 문제", C[1], R[0]],
];

/** 가중치 상자(C0·R0)에서 시작해 절마다 상자 하나를 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(count: number, role: string) {
  const nodes: ShortNode[] = [{ id: "w", label: "가중치", role, x: C[0], y: R[0], tone: "accent" }];
  BOXES.slice(0, count).forEach(([label, sub, x, y, tone], i) => nodes.push({ id: `s${i + 1}`, label, role: sub, x, y, tone: tone ?? (i === count - 1 ? "accent" : "base") }));
  const edges = BOXES.slice(0, count).map((_, i) => ({ from: i === 0 ? "w" : `s${i}`, to: `s${i + 1}` }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "payload" as const }] : [], zoom: ZOOM, highlight: [count ? `s${count}` : "w"] };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-kd",
  tag: "지식 증류",
  question: "무엇을 옮겨 가르치나?",
  scenes: [
    {
      label: "개요",
      title: "큰 모델의 신호를 작은 모델의 목표로 바꾼다",
      subtitle: "개요 · 두 모델의 역할",
      diagram: scene(1, "student의 값"),
      takeaway: "**teacher 신호**를 student의 학습 목표로 바꾼다",
      narration: "student의 가중치는 teacher 신호를 목표로 새로 정해진다. teacher는 고정하고, 전달할 class 순서와 layer 대응부터 정한다.",
      mentions: ["가중치", "teacher 신호"],
    },
    {
      label: "온도",
      title: "온도를 올려 작은 class의 신호를 드러낸다",
      subtitle: "1절 · logit 차이 4",
      diagram: scene(2, "온도 T"),
      takeaway: "**soft target**은 순서를 지키고 차이만 줄인다",
      narration: "logit 차이 4인 두 class의 odds는 T=1에서 약 54.6, T=2에서 약 7.4다. 순서는 같지만 작은 class의 soft target 신호가 더 남는다.",
      mentions: ["soft target"],
    },
    {
      label: "두 기준",
      title: "정답과 teacher를 함께 기준으로 삼는다",
      subtitle: "2절 · 비중 α",
      diagram: scene(3, "두 답 섞기"),
      takeaway: "**합친 loss**로 student만 갱신한다",
      narration: "hard 항은 정답을, soft 항은 teacher의 관계를 붙든다. 두 항을 α로 섞은 합친 loss를 쓰고 soft 쪽은 T의 제곱으로 보정한다.",
      mentions: ["합친 loss"],
    },
    {
      label: "중간 층",
      title: "모양이 다른 중간 값은 다리를 놓아 비교한다",
      subtitle: "3절 · 384와 1024",
      diagram: scene(4, "중간 값 맞춤"),
      takeaway: "**feature 다리**는 뺄셈을 가능하게 할 뿐이다",
      narration: "student의 384 channel은 teacher의 1024 channel과 바로 뺄 수 없다. 학습되는 feature 다리를 두지만 뜻까지 같아지지는 않는다.",
      mentions: ["feature 다리"],
    },
    {
      label: "범위",
      title: "task 하나인지 여러 task인지 먼저 고른다",
      subtitle: "4절 · 목표 범위",
      diagram: scene(5, "목표 고름"),
      takeaway: "**옮길 범위**가 평가 기준을 정한다",
      narration: "배포할 task 하나만 좁게 맞출지 여러 task의 일반 능력을 옮길지에 따라 옮길 범위와 데이터, 평가가 달라진다.",
      mentions: ["옮길 범위"],
    },
    {
      label: "승인",
      title: "teacher를 떼고 student 혼자 평가한다",
      subtitle: "5절 · 같은 data와 seed",
      diagram: scene(6, "student 단독"),
      takeaway: "**승인**은 student 단독 결과로 한다",
      narration: "같은 data와 seed의 baseline과 비교하고 품질, 보정, 나쁜 slice, 실제 runtime을 따로 적은 뒤 승인 여부를 정한다.",
      mentions: ["승인"],
    },
    {
      label: "확인",
      title: "계산 세 가지를 다시 해 본다",
      subtitle: "확인 · 7.4와 T²",
      diagram: scene(7, "다시 계산"),
      takeaway: "**다시 풀기**로 odds와 보정, 다리를 확인한다",
      narration: "T=2 odds가 약 7.4인 이유, T² 보정이 근사인 이유, 384와 1024의 다리에 품질 검사가 필요한 이유를 다시 풀기로 확인한다.",
      mentions: ["다시 풀기"],
    },
  ],
};
