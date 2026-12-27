// 장면 1 overview, 장면 2 fake-quant, 장면 3 ste, 장면 4 release
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/quantization-aware-training. 28장 곁가지(더 읽기)로 "양자화 기초" 칸에서 갈라진다.
 * 구체물은 가중치 x = 0.8이다. s = 0.5, z = 0, code −4…3, upstream gradient 0.5는 본문 그림의 설명용 가정이다.
 */
const ZOOM = { path: ["모델 경량화", "양자화 기초", "QAT"], origin: { x: 66, y: 22 } } as const;
type Box = readonly [label: string, role: string, x: number, y: number];
const BOXES: readonly Box[] = [
  ["가짜 양자화", "복원 1.0", C[0], R[1]],
  ["대리 기울기", "STE로 0.5", C[0], R[2]],
  ["변환 검증", "실제 kernel", C[0], R[3]],
];

/** 원본 가중치에서 시작해 절마다 상자 하나를 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(count: number) {
  const nodes: ShortNode[] = [{ id: "w", label: "원본 가중치", role: "float 0.8", x: C[0], y: R[0], tone: count ? "base" : "accent" }];
  BOXES.slice(0, count).forEach(([label, role, x, y], i) => nodes.push({ id: `s${i + 1}`, label, role, x, y, tone: i === count - 1 ? "accent" : "base" }));
  // 첫 장면은 다음 칸을 흐리게 미리 보인다
  if (!count) nodes.push({ id: "s1", label: BOXES[0][0], role: BOXES[0][1], x: BOXES[0][2], y: BOXES[0][3], tone: "muted" });
  const edges = BOXES.slice(0, count).map((_, i) => ({ from: i === 0 ? "w" : `s${i}`, to: `s${i + 1}` }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "payload" as const }] : [], zoom: ZOOM, highlight: [count ? `s${count}` : "w"] };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-qat",
  tag: "28장 더 읽기",
  question: "오차를 배울 수 있나?",
  scenes: [
    {
      label: "개요",
      title: "원본은 float로 두고 오차만 먼저 겪는다",
      subtitle: "1절 · 학습 중의 양자화",
      diagram: scene(0),
      takeaway: "**원본 가중치**는 float 그대로 갱신한다",
      narration: "원본 가중치 0.8은 float로 남아 optimizer가 갱신하고, 저장용 code를 직접 고치지는 않는다.",
      mentions: ["원본 가중치"],
    },
    {
      label: "forward",
      title: "0.8은 code 2를 거쳐 1.0이 된다",
      subtitle: "2절 · s=0.5 예시",
      diagram: scene(1),
      takeaway: "**가짜 양자화**가 오차 0.2를 드러낸다",
      narration: "가짜 양자화는 0.8을 0.5로 나눠 반올림한 code 2를 만들고 곧바로 1.0으로 되돌려, 다음 연산이 오차를 보게 한다.",
      mentions: ["가짜 양자화"],
    },
    {
      label: "backward",
      title: "round 대신 range gate로 gradient를 보낸다",
      subtitle: "3절 · 가정 0.5",
      diagram: scene(2),
      takeaway: "**대리 기울기**는 range 안에서 1이다",
      narration: "대리 기울기는 range 안의 0.8에 뒤에서 온 0.5를 그대로 넘기고, 범위 밖이면 0으로 막는다.",
      mentions: ["대리 기울기"],
    },
    {
      label: "release",
      title: "학습 graph의 점수는 끝이 아니다",
      subtitle: "4절 · 변환 뒤 재검증",
      diagram: scene(3),
      takeaway: "**변환 검증**까지 통과해야 배포한다",
      narration: "변환 검증에서는 실제 operator와 packing으로 바꾼 artifact를 실제 kernel 경로에서 다시 잰다.",
      mentions: ["변환 검증", "kernel"],
    },
  ],
};
