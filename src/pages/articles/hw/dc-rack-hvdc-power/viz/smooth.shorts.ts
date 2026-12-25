import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: smoothing. 엔비디아 GB300 NVL72 전력 평활 글(2025-07-28)의 세 장치(상한 상승, 에너지 저장, 일부러 태움)와 GPU당 65J, 피크 최대 30% 감소.
 * 30%는 엔비디아가 단일 랙, 같은 작업 비교에서 밝힌 값이며 독립 검증이 아니다.
 */
export const POWER_SMOOTHING_SHORT: ShortExplainerSpec = {
  id: "dc-smooth",
  tag: "랙 직류 배전",
  question: "GPU 부하가 출렁일 때 랙 안에서 어떻게 받아 낼까?",
  scenes: [
    {
      label: "출렁임",
      title: "학습 중 GPU 전력이 오르내립니다",
      subtitle: "계산과 통신이 번갈아 나타나기 때문",
      diagram: {
        nodes: [
          { id: "gpu", label: "GPU", role: "전력 출렁임", x: C[0], y: R[0], tone: "accent" },
          { id: "grid", label: "계통", role: "받는 전력", x: C[1], y: R[0] },
        ],
        edges: [{ from: "gpu", to: "grid" }],
        pulses: [{ from: "grid", to: "gpu", kind: "payload" }],
        marks: [{ x: 144, y: 104, text: "출렁임이 계통에 전달됨", anchor: "middle", tone: "muted" }],
        highlight: ["gpu"],
      },
      takeaway: "**GPU**의 출렁임이 그대로 **계통**에 닿습니다",
      narration: "동기 학습에서는 계산과 통신이 번갈아 오가며 GPU 전력이 오르내리고, 아무 대책이 없으면 그 출렁임이 계통까지 전달됩니다.",
      mentions: ["GPU", "계통"],
    },
    {
      label: "시작",
      title: "시작할 때는 전력 상한을 천천히 올립니다",
      subtitle: "계통이 견디는 변화 속도에 맞춥니다",
      diagram: {
        nodes: [
          { id: "gpu", label: "GPU", role: "전력 출렁임", x: C[0], y: R[0], tone: "muted" },
          { id: "cap", label: "전력 상한", role: "단계 상승", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "cap", to: "gpu" }],
        pulses: [{ from: "cap", to: "gpu", kind: "payload" }],
        marks: [{ x: 144, y: 104, text: "계통이 견디는 속도에 맞춤", anchor: "middle" }],
        highlight: ["cap"],
      },
      takeaway: "**전력 상한**을 단계적으로 올려 급상승을 막습니다",
      narration: "작업이 시작될 때 GPU에 허용하는 최대 전력을 한 번에 풀지 않고 단계적으로 올립니다. 계통이 견디는 변화 속도에 맞춘다고 엔비디아가 설명합니다.",
      mentions: ["전력 상한"],
    },
    {
      label: "중간",
      title: "중간의 오르내림은 전해 커패시터가 받습니다",
      subtitle: "전력 선반 안의 에너지 저장",
      diagram: {
        nodes: [
          { id: "cap", label: "전력 상한", role: "단계 상승", x: C[0], y: R[0], tone: "muted" },
          { id: "store", label: "커패시터", role: "GPU당 65J", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "store", to: "cap", dir: "none" }],
        pulses: [{ from: "store", to: "cap", kind: "payload" }],
        marks: [{ x: 144, y: 72, text: "낮을 때 충전, 높을 때 방전", anchor: "middle" }, { x: 144, y: 96, text: "전원 장치 남는 부피에", anchor: "middle", tone: "muted" }],
        highlight: ["store"],
      },
      takeaway: "**커패시터**가 GPU당 **65J**를 저장해 완충합니다",
      narration: "전력 선반의 전해 커패시터가 GPU 수요가 낮을 때 충전하고 높을 때 방전해 짧은 출렁임을 흡수합니다. 엔비디아는 GPU당 65J의 저장을 넣었다고 밝힙니다.",
      mentions: ["커패시터", "65J"],
    },
    {
      label: "끝",
      title: "끝날 때는 일부러 전력을 태우며 내립니다",
      subtitle: "갑자기 줄어드는 것도 계통에는 충격",
      diagram: {
        nodes: [
          { id: "store", label: "커패시터", role: "GPU당 65J", x: C[0], y: R[0], tone: "muted" },
          { id: "burn", label: "번 모드", role: "일부러 태움", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "store", to: "burn", dir: "none" }],
        marks: [{ x: 144, y: 72, text: "끝나도 한동안 전력 소비", anchor: "middle" }, { x: 144, y: 96, text: "서서히 내려 급감을 막음", anchor: "middle", tone: "muted" }],
        highlight: ["burn"],
      },
      takeaway: "**번 모드**로 전력이 서서히 내려가게 합니다",
      narration: "작업이 갑자기 끝나도 GPU를 특별한 번 모드로 돌려 전력을 서서히 줄입니다. 쓰지 않을 전기를 일부러 태우는 대가로 급감을 피하는 방식입니다.",
      mentions: ["번 모드"],
    },
    {
      label: "결과",
      title: "계통이 보는 피크가 줄었다고 합니다",
      subtitle: "엔비디아의 단일 랙 비교",
      diagram: {
        nodes: [
          { id: "peak", label: "계통 피크", role: "최대 30%↓", x: C[0], y: R[0], tone: "accent" },
          { id: "cond", label: "측정 조건", role: "단일 랙", x: C[1], y: R[0], tone: "muted" },
        ],
        edges: [{ from: "peak", to: "cond", dir: "none" }],
        marks: [{ x: 144, y: 72, text: "같은 랙, 저장 유무만 비교", anchor: "middle" }, { x: 144, y: 96, text: "반복·편차는 글에 없음", anchor: "middle", tone: "muted" }],
        highlight: ["peak"],
      },
      takeaway: "**계통 피크**가 최대 30% 줄었다는 것은 **단일 랙** 비교입니다",
      narration: "엔비디아는 Megatron 학습에서 계통이 보는 피크 전력이 최대 30% 줄었다고 밝히지만, 같은 랙에서 저장 유무만 바꿔 비교한 한 번의 결과입니다. 반복 횟수와 편차는 글에 없습니다.",
      mentions: ["계통 피크", "30%", "단일 랙"],
    },
  ],
};
