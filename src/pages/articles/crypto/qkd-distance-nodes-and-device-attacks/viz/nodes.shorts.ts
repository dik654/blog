import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: trusted(신뢰 노드가 보는 것) → satellite-repeater(양자 중계기).
 * 종단 키 K를 A가 정해 B에 전하는 상황. K1은 A-노드 구간 키, K2는 노드-B 구간 키(모두 설명용 이름).
 */

const A = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "a", label: "A 끝", role, x: C[0], y: R[0], tone });
const N = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "n", label: "중간 노드", role, x: C[0], y: R[1], tone });
const B = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "b", label: "B 끝", role, x: C[0], y: R[2], tone });
const EVE: ShortNode = { id: "eve", label: "침입자", role: "노드를 장악", x: C[1], y: R[1], tone: "warn" };
const REP: ShortNode = { id: "rep", label: "양자 중계기", role: "얽힘만 이음", x: C[1], y: R[1], tone: "store" };

export const QKD_TRUSTED_NODE_SHORT: ShortExplainerSpec = {
  id: "qkd-trusted-node-chain",
  tag: "신뢰 노드와 양자 중계기",
  question: "먼 두 끝의 키를 이으면 가운데는 무엇을 보게 될까?",
  scenes: [
    {
      label: "구간",
      title: "먼 거리를 짧은 구간 둘로 나눕니다",
      subtitle: "구간마다 QKD 장비 한 쌍",
      diagram: {
        nodes: [A("구간 1의 끝"), N("두 구간의 경계"), B("구간 2의 끝")],
        edges: [{ from: "a", to: "n", label: "구간 1" }, { from: "n", to: "b", label: "구간 2" }],
        highlight: ["n"],
      },
      takeaway: "A와 B 사이에 **중간 노드**를 둡니다",
      narration: "A와 B가 너무 멀어 직접 키를 만들 수 없으면 가운데에 중간 노드를 두고 구간 1과 구간 2를 따로 잇습니다.",
      mentions: ["중간 노드", "구간 1", "구간 2"],
    },
    {
      label: "구간 키",
      title: "구간마다 다른 키가 생깁니다",
      subtitle: "K1은 A와 노드, K2는 노드와 B",
      diagram: {
        nodes: [A("K1 보유"), N("K1·K2 보유"), B("K2 보유")],
        edges: [{ from: "a", to: "n", label: "K1" }, { from: "n", to: "b", label: "K2" }],
        pulses: [{ from: "a", to: "n", kind: "payload" }, { from: "n", to: "b", kind: "payload", delay: 0.8 }],
        highlight: ["a", "b"],
      },
      takeaway: "구간 키 **K1과 K2**는 서로 다릅니다",
      narration: "구간 1에서 A와 중간 노드가 K1을, 구간 2에서 중간 노드와 B가 K2를 만듭니다. A와 B는 아직 공통 키가 없습니다.",
      mentions: ["K1", "K2", "중간 노드"],
    },
    {
      label: "다시 쌈",
      title: "노드가 풀어서 다시 쌉니다",
      subtitle: "종단 키 K를 K1으로 싸고 K2로 다시 쌈",
      diagram: {
        nodes: [A("K를 K1로 쌈"), N("풀고 K2로 쌈"), B("K를 K2로 받음")],
        edges: [{ from: "a", to: "n", label: "K" }, { from: "n", to: "b", label: "K" }],
        pulses: [{ from: "a", to: "n", kind: "payload" }, { from: "n", to: "b", kind: "payload", delay: 0.8 }],
        highlight: ["n"],
      },
      takeaway: "중간 노드가 **풀었다가 다시 싸서** 넘깁니다",
      narration: "A가 종단 키 K를 K1로 싸서 보내면 중간 노드는 K1로 풀어 K를 꺼낸 뒤 K2로 다시 싸서 B에 보냅니다. 이제 A와 B가 같은 K를 갖습니다.",
      mentions: ["중간 노드"],
    },
    {
      label: "노출",
      title: "노드는 K를 평문으로 봅니다",
      subtitle: "보안은 노드의 운영 보안에 달림",
      diagram: {
        nodes: [A("K를 K1로 쌈"), N("K를 평문으로 봄", "warn"), B("K를 K2로 받음"), EVE],
        edges: [{ from: "a", to: "n" }, { from: "n", to: "b" }, { from: "eve", to: "n", dir: "forward" }],
        pulses: [{ from: "eve", to: "n", kind: "request" }],
        highlight: ["eve"],
      },
      takeaway: "침입자가 노드를 장악하면 **K가 그대로 샙니다**",
      narration: "풀었다가 다시 싸는 순간 중간 노드의 메모리에는 K가 평문으로 있어, 침입자가 노드를 장악하면 K가 샙니다. 물리 법칙이 아니라 노드의 운영 보안이 종단 보안의 한계입니다.",
      mentions: ["중간 노드", "침입자"],
    },
    {
      label: "중계기",
      title: "양자 중계기라면 노드가 열쇠를 갖지 않습니다",
      subtitle: "아직 실용 속도의 장치는 없음",
      diagram: {
        nodes: [A("K를 K1로 쌈", "muted"), N("K를 평문으로 봄", "muted"), B("K를 K2로 받음", "muted"), REP],
        edges: [{ from: "n", to: "rep", dashed: true }],
        pulses: [{ from: "n", to: "rep", kind: "payload" }],
        highlight: ["rep"],
      },
      takeaway: "**양자 중계기**는 얽힘만 이어 키를 보지 않습니다",
      narration: "양자 중계기는 구간마다 얽힌 쌍을 만들어 메모리에 두고 측정으로 이어 끝과 끝의 얽힘을 만듭니다. 중간 노드와 달리 키를 알 필요가 없지만 실용 키 속도의 장치는 아직 없습니다.",
      mentions: ["양자 중계기", "중간 노드"],
    },
  ],
};
