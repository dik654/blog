// 장면 1 overview, 장면 2 output-shapes, 장면 3 preservation, 장면 4 release
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/vision-task-spatial-contracts(1권 6부 27장 27.4절). 장 층(chapter:vision)의 "출력 좌표" 칸(C0·R2)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(4개, 순서 그대로): 위 주석의 목록과 같다.
 * 무대 틀: 주인공 "이미지 격자"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에 있고 이 글에서는 backbone이 만든 feature 텐서 F∈R^{B×C×H×W}이다.
 * 첫 장면은 장 층의 해당 장면 상태(출력 좌표 칸이 켜지고 role이 "답의 단위 정하기")와 이어진다.
 * 글에 구체 숫자가 없으므로 출력 축만 쓴다: 분류 B×C_cls, 탐지 B×K×(C_cls+4), 분할 B×C_cls×H_o×W_o.
 * 3절의 숫자는 글 안 그림에 있는 설명용 가정이다: 16×16 입력, 3×3 작은 물체(9 pixel), stride 4의 칸 두 개(19%·38%), stride 8의 한 칸 14%, skip path의 stride 2.
 * 질문 하나: 분류·탐지·분할은 같은 이미지에서 무엇을 하나의 답으로 볼까?
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "비전"], origin: { x: 66, y: 173 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 이미지 격자(req)에서 시작해 s1→s2→s3→s4로 이어지는 같은 길. 마지막 상자가 이번 장면의 새 요소다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
) {
  const nodes: ShortNode[] = [{ id: "req", label: "이미지 격자", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  const edges = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: [{ from: steps.length > 1 ? SLOTS[steps.length - 2].id : "req", to: last, kind: "request" as const }],
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-vision-task",
  tag: "출력 좌표",
  question: "무엇을 하나의 답으로 볼까?",
  scenes: [
    scene(
      "개요",
      "답의 단위를 먼저 정하면 남길 공간 축이 정해진다",
      "1절 · 이미지·물체·pixel",
      "feature 텐서",
      [["답의 단위", "먼저 정함", "muted"], ["분류", "이미지 하나에 이름"], ["탐지", "물체마다 상자"], ["분할", "pixel마다 이름"]],
      "**답의 단위**가 정해져야 backbone이 남길 공간 축이 정해진다",
      "backbone이 만든 feature 텐서 하나에서 분류는 이미지 하나에 이름 하나를 붙이고, 탐지는 물체마다 class와 상자를 내고, 분할은 pixel마다 class를 붙인다. 세 과제는 같은 feature를 요구하지 않으므로 답의 단위를 먼저 정하고 그 단위를 만들 수 있도록 output stride와 경계 정보를 고른다.",
      ["답의 단위", "분류", "탐지", "분할"],
    ),
    scene(
      "출력 축",
      "답의 단위가 정해지면 head의 출력 축이 정해진다",
      "2절 · B×C_cls, B×K×(C_cls+4), B×C_cls×H_o×W_o",
      "F: B×C×H×W",
      [["분류 출력", "공간축을 모음"], ["탐지 출력", "물체 K개마다"], ["분할 출력", "출력 격자 유지"], ["출력 격자", "H_o×W_o"]],
      "**분할 출력**만 H·W 격자를 끝까지 유지한다",
      "분류 출력은 공간 축을 모아 이미지마다 class score 하나를 남기는 B×C_cls이고, 탐지 출력은 후보 물체 K개마다 class와 상자 좌표 네 개를 붙인 B×K×(C_cls+4)이다. 분할 출력은 출력 격자를 유지해 pixel마다 class score를 내는 B×C_cls×H_o×W_o이다. 구현마다 anchor와 query, mask 표현은 다를 수 있다.",
      ["분류 출력", "탐지 출력", "분할 출력", "출력 격자"],
    ),
    scene(
      "보존",
      "downsampling이 지운 작은 물체는 head가 복원하지 못한다",
      "3절 · output stride와 skip path",
      "16×16 입력",
      [["stride 4", "칸당 16 pixel"], ["작은 물체", "9 pixel"], ["stride 8", "한 칸의 14%", "warn"], ["skip path", "stride 2"]],
      "지운 세부는 head가 아니라 **skip path**가 다시 가져온다",
      "16×16 입력(가정)에서 stride 4이면 칸 하나가 16 pixel이라 3×3 작은 물체 9 pixel이 두 칸에 나뉘어 각 칸의 19%와 38%만 차지한다. stride 8이면 한 칸의 14%뿐이다. 이 grid로는 모양을 구분하지 못하며, 세부는 지우기 전의 stride 2 feature를 skip path로 받아야 돌아온다.",
      ["stride 4", "작은 물체", "stride 8", "skip path"],
    ),
    scene(
      "채택",
      "분류 정확도 하나는 다른 공간 과제의 채택 근거가 아니다",
      "4절 · 과제별 지표와 같은 조건",
      "feature 텐서",
      [["분류 정확도", "한 과제의 증거", "muted"], ["공간 과제", "탐지·분할·복원"], ["과제별 지표", "AP·IoU·경계"], ["같은 조건", "해상도·지연"]],
      "**같은 조건**에서 과제별 지표를 잰 뒤에야 backbone을 채택한다",
      "분류 정확도가 높아도 탐지와 분할, 복원의 공간 품질은 보장되지 않는다. 탐지는 물체 크기별 AP와 상자 오차, 분할은 IoU와 경계 구간, 복원은 distortion과 perceptual metric, 실패한 이미지를 본다. input 해상도·latency·activation memory·pretraining·head budget을 맞춘 paired evaluation 뒤에 채택한다.",
      ["분류 정확도", "공간 과제", "과제별 지표", "같은 조건"],
    ),
  ],
};
