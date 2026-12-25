import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 4×4 격자의 한 칸(n은 1~16, 가로 4칸씩). 폭 64로 네 칸이 288 안에 들어간다. */
const X = [2, 74, 146, 218] as const;
const cell = (n: number, tone?: ShortTone): ShortNode => ({ id: `n${n}`, label: `${n}번`, x: X[(n - 1) % 4], y: R[Math.floor((n - 1) / 4)], w: 64, ...(tone ? { tone } : {}) });
const grid = (tone: (n: number) => ShortTone | undefined): ShortNode[] => Array.from({ length: 16 }, (_, i) => cell(i + 1, tone(i + 1)));

/**
 * 본문 대응: fast-isolation(끝내 모를 때: 두 번 묶어 교차합니다). 노드 16대를 4×4로 두고 범인이 7번 하나라는 설명용 가정이다.
 * 가로 줄 시험 4번 + 세로 줄 시험 4번 = 8번. 논문의 실제 재현 방식(TP·PP 고정, DP 크기만 변경)과 같지 않고 교차 원리만 보인다.
 */
export const GPU_NODE_CROSS_SHORT: ShortExplainerSpec = {
  id: "gpu-node-cross-test",
  tag: "GPU 노드 고장 · 재현 시험",
  question: "신호가 없는 고장 노드 한 대를 16대 중에서 시험 몇 번으로 찾을까?",
  scenes: [
    {
      label: "16대",
      title: "범인은 이 16대 가운데 한 대입니다",
      subtitle: "어디서도 신호가 없습니다",
      diagram: { nodes: grid(() => undefined), highlight: [] },
      takeaway: "**16대**를 하나씩 돌리면 시험이 16번입니다",
      narration: "오류도 로그도 없는 고장은 노드 16대 가운데 어느 것인지 알 수 없어, 하나씩 시험하면 16번이 듭니다.",
      mentions: ["16번"],
    },
    {
      label: "가로 줄",
      title: "가로 줄 넷을 따로 돌리면 한 줄만 실패합니다",
      subtitle: "범인이 든 줄만 실패합니다",
      diagram: {
        nodes: grid((n) => (n >= 5 && n <= 8 ? "warn" : undefined)),
        marks: [{ x: 144, y: 57, text: "가로 줄 4개를 시험", tone: "muted", anchor: "middle" }],
        highlight: ["n5", "n6", "n7", "n8"],
      },
      takeaway: "후보가 **5번~8번** 네 대로 줄어듭니다",
      narration: "가로 줄 네 개를 따로 돌렸더니 둘째 줄만 실패해서 후보가 5번부터 8번까지 네 대로 줄었습니다.",
      mentions: ["5번", "8번"],
    },
    {
      label: "후보 4대",
      title: "남은 열두 대는 정상으로 둡니다",
      subtitle: "시험 4번을 썼습니다",
      diagram: {
        nodes: grid((n) => (n >= 5 && n <= 8 ? "accent" : "muted")),
        marks: [{ x: 144, y: 131, text: "후보 4대, 시험 4번 사용", tone: "accent", anchor: "middle" }],
        highlight: [],
      },
      takeaway: "후보는 줄었지만 **한 대**까지는 못 좁혔습니다",
      narration: "둘째 줄의 5번부터 8번까지 네 대가 후보이고 나머지는 정상으로 둡니다. 같은 줄을 한 대씩 돌리면 시험이 네 번 더 듭니다.",
      mentions: ["5번"],
    },
    {
      label: "세로 줄",
      title: "이번엔 세로 줄 넷을 따로 돌립니다",
      subtitle: "줄마다 다른 가로 줄의 한 대씩 모은 묶음",
      diagram: {
        nodes: grid((n) => (n % 4 === 3 ? "warn" : n >= 5 && n <= 8 ? "accent" : "muted")),
        marks: [{ x: 144, y: 57, text: "세로 줄 4개를 시험", tone: "muted", anchor: "middle" }],
        highlight: ["n3", "n7", "n11", "n15"],
      },
      takeaway: "셋째 세로 줄이 실패하고 **7번**이 겹칩니다",
      narration: "세로 줄 네 개를 따로 돌렸더니 셋째 줄만 실패했습니다. 이 줄과 후보인 둘째 가로 줄이 겹치는 칸은 7번 하나입니다.",
      mentions: ["7번"],
    },
    {
      label: "교차",
      title: "두 줄이 겹치는 한 칸이 범인입니다",
      subtitle: "가로 4번 + 세로 4번 = 시험 8번",
      diagram: {
        nodes: grid((n) => (n === 7 ? "warn" : "muted")),
        marks: [{ x: 144, y: 131, text: "시험 8번에 한 대로 좁힘", tone: "accent", anchor: "middle" }],
        highlight: ["n7"],
      },
      takeaway: "**7번**을 시험 8번 만에 찾았습니다",
      narration: "가로 줄 시험 4번과 세로 줄 시험 4번이 겹치는 곳이 7번이라 시험 8번으로 범인을 골랐습니다. 노드를 하나씩 도는 16번보다 적습니다.",
      mentions: ["7번"],
    },
  ],
};
