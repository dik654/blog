// 장면 1 overview, 장면 2 state-mismatch, 장면 3 teacher-feedback, 장면 4 multi-teacher, 장면 5 motif-mopd-case, 장면 6 release-gate
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/on-policy-distillation(4권 7부 28장 곁가지). 구체물은 student가 만든 prefix A→X이며 설명용 예다. */
const ZOOM = { path: ["줄이고 짜기", "모델 경량화", "지식 증류", "On-policy"], origin: { x: 66, y: 250 } } as const;
type Box = readonly [label: string, role: string, x: number, y: number];
const BOXES: readonly Box[] = [
  ["student 생성", "A 다음 X", C[0], R[1]],
  ["낯선 상태", "A→X", C[0], R[2]],
  ["teacher 채점", "같은 prefix", C[0], R[3]],
  ["teacher 고르기", "domain별", C[1], R[3]],
  ["Motif 3", "값 하나", C[1], R[2]],
  ["승인", "domain별 품질", C[1], R[1]],
];

/** "지식 증류" 칸(C0·R0)에서 갈라져 절마다 상자 하나를 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(count: number) {
  const nodes: ShortNode[] = [{ id: "kd", label: "지식 증류", role: "갈라지는 칸", x: C[0], y: R[0], tone: "muted" }];
  BOXES.slice(0, count).forEach(([label, role, x, y], i) => nodes.push({ id: `s${i + 1}`, label, role, x, y, tone: i === count - 1 ? "accent" : "base" }));
  const edges = BOXES.slice(0, count).map((_, i) => ({ from: i === 0 ? "kd" : `s${i}`, to: `s${i + 1}` }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "payload" as const }] : [], zoom: ZOOM, highlight: [`s${count}`] };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-onpol",
  tag: "28.7 더 읽기",
  question: "누구의 글 뒤를 배우나?",
  scenes: [
    {
      label: "생성",
      title: "student가 직접 만든 글 위에서 다시 배운다",
      subtitle: "자기 token이 입력",
      diagram: scene(1),
      takeaway: "**student 생성**이 학습 입력이 된다",
      narration: "지식 증류에서 갈라진 길이다. student 생성 결과를 teacher에게 다시 보여 주고 target을 받는다.",
      mentions: ["지식 증류", "student 생성"],
    },
    {
      label: "상태",
      title: "고정 답안에 없는 상태가 생긴다",
      subtitle: "01절 · A→B와 A→X",
      diagram: scene(2),
      takeaway: "**낯선 상태**는 고정 데이터에 답이 없다",
      narration: "A 뒤에 X를 내면 다음 입력은 A→X다. 고정 답안만 배우면 이 낯선 상태의 답을 본 적이 없다.",
      mentions: ["낯선 상태"],
    },
    {
      label: "채점",
      title: "teacher가 같은 prefix의 분포를 알려 준다",
      subtitle: "02절 · 분포 전체를 비교",
      diagram: scene(3),
      takeaway: "**teacher 채점**은 위치마다 온다",
      narration: "teacher 채점은 A→X 뒤에 올 token 분포 전체를 주고, student만 그 분포 쪽으로 고친다.",
      mentions: ["teacher 채점"],
    },
    {
      label: "선택",
      title: "과목마다 다른 teacher가 채점한다",
      subtitle: "03절 · weight는 안 섞음",
      diagram: scene(4),
      takeaway: "**teacher 고르기**는 prompt domain이 정한다",
      narration: "math, instruction, SWE처럼 domain에 따라 teacher 고르기를 하고 student는 하나로 둔다.",
      mentions: ["teacher 고르기"],
    },
    {
      label: "사례",
      title: "Motif 3는 뽑힌 token의 값 하나를 썼다",
      subtitle: "04절 · 일곱 specialist",
      diagram: scene(5),
      takeaway: "**Motif 3**는 log probability 하나를 받는다",
      narration: "Motif 3의 MOPD에서는 sample된 token마다 골라진 specialist가 scalar 하나를 준다.",
      mentions: ["Motif 3"],
    },
    {
      label: "승인",
      title: "비용과 분야별 결과를 함께 보고 정한다",
      subtitle: "05절 · 따로 평가",
      diagram: scene(6),
      takeaway: "**승인**은 domain별 품질까지 본다",
      narration: "λ와 sampler, 비용을 남기고 평균뿐 아니라 domain별 품질을 확인한 뒤 승인한다.",
      mentions: ["승인"],
    },
  ],
};
