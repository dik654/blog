import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 층(2권 4부 14장 운영 중 GPU가 죽을 때) 흐름. 4부 그림의 둘째 칸(C1·R1)을 확대한다. zoom.origin이 그 상자 가운데(222, 99)이고 경로가 "2권 추론 › 운영 › GPU 고장"이다.
 * 장면 i ↔ 본문 절: 14.1 gpu/gpu-node-failure-triage-and-ettr (맨 앞 도입과 맨 뒤 마무리 장면은 target null).
 * 주인공은 ‘학습 작업’(GPU 128장, 설명용 가정)이다. 근거 글이 학습 작업 기준이라 앞 장의 요청 하나를 억지로 끌어오지 않는다.
 * 숫자는 모두 해당 글에 있는 값이다. 16대·Xid 79, 손실 45분·10분과 ETTR 0.71·0.92는 글의 가정 또는 가정으로 계산한 값이고, 평균 고장 간격 1.8시간은 Meta의 외삽값이다.
 */
const ZOOM = { path: ["2권 추론", "운영", "GPU 고장"], origin: { x: 222, y: 99 } } as const;
type Tone = ShortNode["tone"];
const SLOTS = [
  { id: "job", label: "학습 작업", x: C[0], y: R[0] },
  { id: "fix", label: "고장 복구", x: C[1], y: R[0] },
  { id: "ettr", label: "진도 비율", x: C[1], y: R[1] },
  { id: "serve", label: "추론 서빙", x: C[0], y: R[1] },
] as const;
const ROLES = ["GPU 128장", "분류하고 격리", "ETTR로 잰다", "복제본을 뺀다"];

/** 14.1에서는 글을 여는 고장 복구 칸과 그 결과인 진도 비율을 함께 켠다. */
function scene(active: number, roles: Partial<Record<number, string>> = {}) {
  const nodes = SLOTS.map((slot, i): ShortNode => {
    const tone: Tone = i === active || (active === 2 && i === 1) ? "accent" : i < active ? "base" : "muted";
    return { ...slot, role: roles[i] ?? ROLES[i], tone };
  });
  const edges = active === 3
    ? [{ from: "fix", to: "job" }, { from: "fix", to: "ettr" }, { from: "fix", to: "serve" }]
    : SLOTS.slice(1, active + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom: ZOOM, highlight: active === 2 ? ["fix", "ettr"] : [SLOTS[active].id] };
}

export const NODE_FAILURES_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-node-fail",
  tag: "14장 GPU 고장",
  question: "GPU 한 장이 죽으면?",
  scenes: [
    {
      label: "멈춤",
      title: "학습 작업의 GPU 128장 가운데 한 장이 사라진다",
      subtitle: "한 장 탓에 모두 멈춘다",
      diagram: scene(0, { 0: "한 장이 Xid 79" }),
      takeaway: "**학습 작업**은 한 장이 빠져도 통째로 멈춘다",
      narration: "서버 16대로 도는 학습 작업에서 GPU 한 장이 로그에 Xid 79를 남기고 사라졌다고 하자(설명용 가정). 나머지 127장은 놀게 되므로, 누가 무엇을 해야 다시 도는지가 이 장의 물음이다.",
      mentions: ["학습 작업", "Xid 79"],
    },
    {
      label: "고장 복구",
      title: "원인을 밝히기 전에 노드를 빼고 이어 간다",
      subtitle: "14.1절 · 분류, 격리, ETTR",
      diagram: scene(2, { 0: "GPU 한 장 고장", 1: "노드 교체 후 재개", 2: "0.71 → 0.92" }),
      takeaway: "**고장 복구**가 빨라지면 **진도 비율**이 오른다",
      narration: "값싼 점검부터 써서 의심 노드를 먼저 빼고 예비 노드로 이어 간다. 평균 고장 간격이 1.8시간일 때 고장 한 번의 손실을 45분에서 10분으로 줄이면 진도 비율은 약 0.71에서 0.92로 오른다. 손실 시간은 설명용 가정이다.",
      mentions: ["고장 복구", "진도 비율", "0.71", "0.92"],
    },
    {
      label: "추론",
      title: "복제본이 독립적으로 돌면 고장 난 쪽을 빼고 나머지가 요청을 받는다",
      subtitle: "14.1절 끝 · 학습 근거의 한계",
      diagram: scene(3, { 0: "노드 교체 후 재개", 1: "GPU 한 장 고장", 2: "학습 0.71 → 0.92" }),
      takeaway: "**추론 서빙**에는 학습의 복구 순서를 그대로 옮기지 않는다",
      narration: "진도 비율 0.71과 0.92는 대규모 학습 작업을 가정한 값이다. 복제본이 따로 도는 추론 서빙은 한 GPU가 죽어도 나머지가 요청을 받으므로, 복구란 죽은 복제본을 빼고 요청을 돌리는 일이다.",
      mentions: ["추론 서빙", "복제본"],
    },
  ],
};
