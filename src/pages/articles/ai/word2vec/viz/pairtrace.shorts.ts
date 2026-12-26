import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #pair-trace — 중심 위치 t=2, 실제 반경 r=1에서 위치 1·3을 순회하고 자기 위치 2는 건너뛰어 쌍 두 건을 기록한다.
 * 숫자: ids=[1,3,2,3,4], 쌍 (입력 2, 출력 3) 두 건, 중복을 지우면 한 건.
 */
export const W2V_PAIRTRACE_SHORT: ShortExplainerSpec = {
  id: "w2v-pairtrace",
  tag: "Word2Vec · 쌍 만들기",
  question: "위치 2에서 반경 1이면 쌍이 몇 건 생기나?",
  scenes: [
    {
      label: "중심과 반경",
      title: "중심 위치 2와 반경 1에서 시작한다",
      subtitle: "범위는 1번부터 3번 자리까지",
      diagram: {
        nodes: [
          { id: "center", label: "중심 위치", role: "t = 2, 번호 2", x: C[0], y: R[0], tone: "accent" },
          { id: "radius", label: "실제 반경", role: "r = 1", x: C[1], y: R[1], tone: "base" },
        ],
        edges: [{ from: "center", to: "radius", dir: "none" }],
        highlight: ["center", "radius"],
      },
      takeaway: "중심 위치와 **반경**이 훑을 범위를 정한다",
      narration: "중심 위치 t=2에 실제 반경 r=1을 두면 1번부터 3번 자리까지 훑는다. 번호열은 [1, 3, 2, 3, 4]다.",
      mentions: ["중심 위치", "실제 반경"],
    },
    {
      label: "이웃 기록",
      title: "위치 1과 3을 쌍으로 기록한다",
      subtitle: "입력 2 → 출력 3",
      diagram: {
        nodes: [
          { id: "center", label: "중심 위치", role: "t = 2, 번호 2", x: C[0], y: R[0], tone: "muted" },
          { id: "radius", label: "실제 반경", role: "r = 1", x: C[1], y: R[1], tone: "muted" },
          { id: "left", label: "위치 1", role: "saw, 번호 3", x: C[0], y: R[1], tone: "accent" },
          { id: "right", label: "위치 3", role: "saw, 번호 3", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "center", to: "left" }, { from: "radius", to: "right" }],
        pulses: [{ from: "center", to: "left", kind: "payload" }, { from: "radius", to: "right", kind: "payload" }],
        highlight: ["left", "right"],
      },
      takeaway: "같은 번호 3이어도 **위치마다** 한 건씩 남긴다",
      narration: "위치 1과 위치 3은 모두 saw이고 번호가 3이다. 위치가 다르므로 별도의 건으로 기록한다.",
      mentions: ["위치 1", "위치 3"],
    },
    {
      label: "자기 건너뛰기",
      title: "위치 2 자신은 건너뛴다",
      subtitle: "쌍 두 건이 남는다",
      diagram: {
        nodes: [
          { id: "left", label: "위치 1", role: "saw, 번호 3", x: C[0], y: R[0], tone: "muted" },
          { id: "right", label: "위치 3", role: "saw, 번호 3", x: C[1], y: R[0], tone: "muted" },
          { id: "self", label: "위치 2", role: "자기 자신, 건너뜀", x: C[0], y: R[1], tone: "warn" },
          { id: "pairs", label: "쌍 2건", role: "(2, 3) 두 번", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "left", to: "self", dir: "none" }, { from: "right", to: "pairs" }],
        highlight: ["self", "pairs"],
      },
      takeaway: "자기 위치는 빼고 **쌍 2건**이 남는다",
      narration: "j가 t와 같은 위치 2는 자기 이웃으로 삼지 않는다. 남은 위치 1과 3에서 쌍 2건이 나온다.",
      mentions: ["위치 2", "쌍 2건"],
    },
    {
      label: "중복 지우기",
      title: "중복을 지우면 관찰 횟수가 바뀐다",
      subtitle: "2건이 1건으로",
      diagram: {
        nodes: [
          { id: "self", label: "위치 2", role: "자기 자신, 건너뜀", x: C[0], y: R[0], tone: "muted" },
          { id: "pairs", label: "쌍 2건", role: "(2, 3) 두 번", x: C[1], y: R[0], tone: "base" },
          { id: "dedup", label: "중복 지우기", role: "2건에서 1건으로", x: C[0], y: R[1], w: 284, tone: "warn" },
        ],
        edges: [{ from: "pairs", to: "dedup" }],
        highlight: ["dedup"],
      },
      takeaway: "중복을 지우면 **실제 관찰 횟수**까지 바뀐다",
      narration: "쌍 2건에서 중복 지우기를 하면 문장에서 실제로 관찰한 횟수가 2에서 1로 줄어든다. 반경 2에서는 red와 dog가 더해져 네 쌍이 된다.",
      mentions: ["쌍 2건", "중복 지우기"],
    },
  ],
};
