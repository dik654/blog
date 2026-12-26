import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #black-box — 문장 → 번호 → 이웃 위치 고르기 → 두 표에서 줄 읽기 → 점수.
 * 숫자는 본문 3절의 가정: ids=[1,3,2,3,4], W[2]=[1,2,0], U[3]=[0,1,2], 점수 2.
 */
export const W2V_BLACKBOX_SHORT: ShortExplainerSpec = {
  id: "w2v-blackbox",
  tag: "Word2Vec · 입력과 출력",
  question: "문장에서 두 줄의 수가 나오기까지 무엇을 고르나?",
  scenes: [
    {
      label: "번호 찾기",
      title: "문장을 단어로 나눠 번호를 찾는다",
      subtitle: "첫 번째 선택",
      diagram: {
        nodes: [
          { id: "sent", label: "문장", role: "다섯 단어", x: C[0], y: R[0], tone: "base" },
          { id: "ids", label: "번호열", role: "[1, 3, 2, 3, 4]", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "sent", to: "ids" }],
        pulses: [{ from: "sent", to: "ids", kind: "payload" }],
        highlight: ["ids"],
      },
      takeaway: "먼저 단어마다 **번호**를 붙인다",
      narration: "문장을 단어로 나누고 단어마다 번호를 찾아 번호열을 만든다. saw가 두 곳에 있어도 번호는 둘 다 3이다.",
      mentions: ["문장", "번호열"],
    },
    {
      label: "이웃 고르기",
      title: "지금 위치에서 가까운 이웃을 고른다",
      subtitle: "두 번째 선택",
      diagram: {
        nodes: [
          { id: "sent", label: "문장", role: "다섯 단어", x: C[0], y: R[0], tone: "muted" },
          { id: "ids", label: "번호열", role: "[1, 3, 2, 3, 4]", x: C[1], y: R[1], tone: "muted" },
          { id: "center", label: "중심 위치", role: "cat, 위치 2", x: C[0], y: R[1], tone: "base" },
          { id: "near", label: "이웃 위치", role: "saw, 위치 1과 3", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "sent", to: "center" }, { from: "ids", to: "near" }],
        highlight: ["center", "near"],
      },
      takeaway: "가까운 이웃이 두 곳이면 **선택도 두 번**이다",
      narration: "중심 위치 2의 cat에서 반경 1을 보면 이웃 위치는 1과 3이다. 위치가 이웃을 고르므로 같은 saw라도 두 번 고른다.",
      mentions: ["중심 위치", "이웃 위치"],
    },
    {
      label: "표에서 읽기",
      title: "두 역할의 표에서 한 줄씩 읽는다",
      subtitle: "세 번째 선택",
      diagram: {
        nodes: [
          { id: "sent", label: "문장", role: "다섯 단어", x: C[0], y: R[0], tone: "muted" },
          { id: "ids", label: "번호열", role: "[1, 3, 2, 3, 4]", x: C[1], y: R[1], tone: "muted" },
          { id: "center", label: "중심 위치", role: "cat, 위치 2", x: C[0], y: R[1], tone: "muted" },
          { id: "near", label: "이웃 위치", role: "saw, 위치 1과 3", x: C[1], y: R[2], tone: "muted" },
          { id: "inrow", label: "입력 줄", role: "W[2] = [1, 2, 0]", x: C[0], y: R[2], tone: "accent" },
          { id: "outrow", label: "출력 줄", role: "U[3] = [0, 1, 2]", x: C[1], y: R[3], tone: "accent" },
        ],
        edges: [{ from: "center", to: "inrow" }, { from: "near", to: "outrow" }],
        pulses: [{ from: "center", to: "inrow", kind: "payload" }, { from: "near", to: "outrow", kind: "payload" }],
        highlight: ["inrow", "outrow"],
      },
      takeaway: "한 단어는 입력 표, 다른 단어는 **출력 표**에서 읽는다",
      narration: "입력 역할의 cat은 입력 표에서 입력 줄 [1, 2, 0]을, 맞힐 대상 saw는 출력 표에서 출력 줄 [0, 1, 2]를 읽는다.",
      mentions: ["입력 줄", "출력 줄"],
    },
    {
      label: "점수",
      title: "같은 자리끼리 곱해 더한다",
      subtitle: "1×0 + 2×1 + 0×2",
      diagram: {
        nodes: [
          { id: "center", label: "중심 위치", role: "cat, 위치 2", x: C[0], y: R[0], tone: "muted" },
          { id: "near", label: "이웃 위치", role: "saw, 위치 1과 3", x: C[1], y: R[0], tone: "muted" },
          { id: "inrow", label: "입력 줄", role: "W[2] = [1, 2, 0]", x: C[0], y: R[1], tone: "base" },
          { id: "outrow", label: "출력 줄", role: "U[3] = [0, 1, 2]", x: C[1], y: R[1], tone: "base" },
          { id: "score", label: "점수 2", role: "표는 아직 고정", x: C[0], y: R[2], w: 284, tone: "accent" },
        ],
        edges: [{ from: "center", to: "inrow" }, { from: "near", to: "outrow" }, { from: "inrow", to: "score" }, { from: "outrow", to: "score" }],
        pulses: [{ from: "inrow", to: "score", kind: "payload" }, { from: "outrow", to: "score", kind: "payload" }],
        highlight: ["score"],
      },
      takeaway: "두 줄에서 나온 **점수 2**로 쌍을 평가한다",
      narration: "입력 줄과 출력 줄을 곱해 더한 점수 2로 두 단어의 조합을 평가한다. 이 글에서는 표를 고정하고 값의 출처만 따라간다.",
      mentions: ["입력 줄", "출력 줄", "점수 2"],
    },
  ],
};
