import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: syndrome(값이 아니라 같은지만 재기).
 * 데이터 큐비트 셋(D1~D3)과 이웃 쌍의 패리티를 재는 보조 둘(A1, A2). 2번이 뒤집혔을 때 신드롬은 (다름, 다름).
 * 값 자체는 한 번도 읽지 않는다는 점이 핵심이다.
 */
const D = (id: string, label: string, y: number, role: string, tone: ShortNode["tone"] = "store"): ShortNode => ({ id, label, role, x: C[0], y, tone });

export const QEC_SYNDROME_SHORT: ShortExplainerSpec = {
  id: "qec-syndrome-repetition",
  tag: "양자 오류 정정",
  question: "값을 읽지 않고 어떻게 틀린 큐비트를 찾을까?",
  scenes: [
    {
      label: "데이터",
      title: "정보를 데이터 큐비트 셋에 퍼뜨립니다",
      subtitle: "000과 111의 중첩",
      diagram: {
        nodes: [D("d1", "데이터1", R[0], "복사 아닌 얽힘"), D("d2", "데이터2", R[1], "복사 아닌 얽힘"), D("d3", "데이터3", R[2], "복사 아닌 얽힘")],
        edges: [{ from: "d1", to: "d2", dir: "none" }, { from: "d2", to: "d3", dir: "none" }],
        highlight: ["d1", "d2", "d3"],
      },
      takeaway: "**데이터1**·데이터2·데이터3은 얽혀 있고 복사본은 없습니다",
      narration: "0은 000, 1은 111로 보내고 중첩은 두 덩어리의 합으로 보냅니다. 데이터1, 데이터2, 데이터3이 얽혀 있을 뿐 같은 값을 셋에 복사한 것이 아닙니다.",
      mentions: ["데이터1", "데이터2", "데이터3"],
    },
    {
      label: "보조",
      title: "사이에 보조 큐비트 둘을 둡니다",
      subtitle: "이웃 둘이 같은지만 모읍니다",
      diagram: {
        nodes: [
          D("d1", "데이터1", R[0], "복사 아닌 얽힘"), D("d2", "데이터2", R[1], "복사 아닌 얽힘"), D("d3", "데이터3", R[2], "복사 아닌 얽힘"),
          { id: "a1", label: "보조1", role: "1·2가 같은가", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "d1", to: "a1", dir: "none" }, { from: "d2", to: "a1", dir: "none" }],
        highlight: ["a1"],
      },
      takeaway: "**보조**가 이웃 둘의 패리티만 모읍니다",
      narration: "보조1이 데이터1과 데이터2가 같은지를 모읍니다. 보조가 받는 것은 값이 아니라 같음과 다름뿐이라 정보가 새지 않습니다.",
      mentions: ["보조1", "데이터1", "데이터2"],
    },
    {
      label: "둘째",
      title: "둘째 보조는 2번과 3번을 맡습니다",
      subtitle: "겹쳐 맡아야 위치가 정해집니다",
      diagram: {
        nodes: [
          D("d1", "데이터1", R[0], "복사 아닌 얽힘"), D("d2", "데이터2", R[1], "복사 아닌 얽힘"), D("d3", "데이터3", R[2], "복사 아닌 얽힘"),
          { id: "a1", label: "보조1", role: "1·2가 같은가", x: C[1], y: R[0] },
          { id: "a2", label: "보조2", role: "2·3이 같은가", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "d1", to: "a1", dir: "none" }, { from: "d2", to: "a1", dir: "none" }, { from: "d2", to: "a2", dir: "none" }, { from: "d3", to: "a2", dir: "none" }],
        highlight: ["a2"],
      },
      takeaway: "**보조2**가 겹쳐 맡으면 틀린 자리가 좁혀집니다",
      narration: "보조2가 데이터2와 데이터3이 같은지를 모읍니다. 데이터2를 두 보조가 함께 맡으므로 어느 쪽이 틀렸는지 좁힐 수 있습니다.",
      mentions: ["보조2", "데이터2", "데이터3"],
    },
    {
      label: "뒤집힘",
      title: "가운데 큐비트가 뒤집힙니다",
      subtitle: "작은 잡음 하나",
      diagram: {
        nodes: [
          D("d1", "데이터1", R[0], "복사 아닌 얽힘", "muted"), D("d2", "데이터2", R[1], "뒤집힘", "warn"), D("d3", "데이터3", R[2], "복사 아닌 얽힘", "muted"),
          { id: "a1", label: "보조1", role: "1·2가 같은가", x: C[1], y: R[0] },
          { id: "a2", label: "보조2", role: "2·3이 같은가", x: C[1], y: R[2] },
        ],
        edges: [{ from: "d1", to: "a1", dir: "none" }, { from: "d2", to: "a1", dir: "none" }, { from: "d2", to: "a2", dir: "none" }, { from: "d3", to: "a2", dir: "none" }],
        highlight: ["d2"],
      },
      takeaway: "**데이터2**가 뒤집혔지만 아직 아무도 모릅니다",
      narration: "데이터2가 뒤집힙니다. 값을 직접 읽지 않는 구조라 이 시점에는 어느 큐비트가 틀렸는지 아무도 모릅니다.",
      mentions: ["데이터2"],
    },
    {
      label: "신드롬",
      title: "보조 둘이 모두 다름이라고 답합니다",
      subtitle: "신드롬 (다름, 다름)",
      diagram: {
        nodes: [
          D("d1", "데이터1", R[0], "복사 아닌 얽힘", "muted"), D("d2", "데이터2", R[1], "뒤집힘", "warn"), D("d3", "데이터3", R[2], "복사 아닌 얽힘", "muted"),
          { id: "a1", label: "보조1", role: "다름", x: C[1], y: R[0], tone: "warn" },
          { id: "a2", label: "보조2", role: "다름", x: C[1], y: R[2], tone: "warn" },
        ],
        edges: [{ from: "d2", to: "a1", dir: "none" }, { from: "d2", to: "a2", dir: "none" }],
        pulses: [{ from: "d2", to: "a1", kind: "request" }, { from: "d2", to: "a2", kind: "request", delay: 0.6 }],
        highlight: ["a1", "a2"],
      },
      takeaway: "둘 다 **다름**이면 범인은 가운데입니다",
      narration: "보조1과 보조2가 모두 다름이라고 답합니다. 두 검사가 공통으로 맡은 데이터2가 뒤집혔다는 뜻이고, 이 두 비트가 신드롬입니다.",
      mentions: ["보조1", "보조2", "데이터2"],
    },
    {
      label: "고침",
      title: "신드롬만 보고 2번을 되돌립니다",
      subtitle: "값은 한 번도 읽지 않았습니다",
      diagram: {
        nodes: [
          D("d1", "데이터1", R[0], "복사 아닌 얽힘", "muted"), D("d2", "데이터2", R[1], "되돌림", "accent"), D("d3", "데이터3", R[2], "복사 아닌 얽힘", "muted"),
          { id: "a1", label: "보조1", role: "다름", x: C[1], y: R[0], tone: "muted" },
          { id: "a2", label: "보조2", role: "다름", x: C[1], y: R[2], tone: "muted" },
          { id: "fix", label: "보정", role: "뒤집기 한 번", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a1", to: "fix", dir: "none" }, { from: "a2", to: "fix", dir: "none" }, { from: "fix", to: "d2" }],
        pulses: [{ from: "fix", to: "d2", kind: "request" }],
        highlight: ["fix"],
      },
      takeaway: "**보정**은 신드롬으로만 정하고 값은 안 봅니다",
      narration: "신드롬이 다름과 다름이면 보정이 데이터2를 한 번 되돌립니다. 데이터가 들고 있는 값은 끝까지 읽지 않았습니다.",
      mentions: ["보정", "데이터2"],
    },
  ],
};
