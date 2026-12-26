import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #overview — 글자 cat이 번호 2를 받고, 표의 한 줄 [1,2,0]을 읽고, 이웃 saw의 줄 [0,1,2]와 곱해져 점수 2가 된다.
 * 숫자는 본문 3절의 가정한 표: W[2]=[1,2,0], U[3]=[0,1,2], 1×0+2×1+0×2=2.
 */
export const W2V_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "w2v-overview",
  tag: "Word2Vec · 단어를 수로",
  question: "글자 cat은 어떻게 계산할 수 있는 수가 되나?",
  scenes: [
    {
      label: "번호 붙이기",
      title: "글자에는 번호만 붙는다",
      subtitle: "번호는 뜻이 아니라 자리 이름",
      diagram: {
        nodes: [
          { id: "word", label: "단어 cat", role: "글자 하나", x: C[0], y: R[0], tone: "base" },
          { id: "num", label: "번호 2", role: "자리 이름", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "word", to: "num" }],
        pulses: [{ from: "word", to: "num", kind: "payload" }],
        highlight: ["num"],
      },
      takeaway: "번호는 수를 찾는 **자리 이름**일 뿐이다",
      narration: "단어 cat에는 번호 2를 붙인다. 번호는 수가 저장된 자리를 찾는 이름이고, 2라고 해서 뜻이 2인 것은 아니다.",
      mentions: ["단어 cat", "번호 2"],
    },
    {
      label: "행 읽기",
      title: "번호가 표의 한 줄을 고른다",
      subtitle: "입력 표 W의 2번 줄",
      diagram: {
        nodes: [
          { id: "word", label: "단어 cat", role: "글자 하나", x: C[0], y: R[0], tone: "muted" },
          { id: "num", label: "번호 2", role: "자리 이름", x: C[1], y: R[1], tone: "base" },
          { id: "table", label: "입력 표 W", role: "5줄 × 3칸", x: C[1], y: R[2], tone: "store" },
          { id: "row", label: "cat의 줄", role: "[1, 2, 0]", x: C[1], y: R[3], tone: "accent" },
        ],
        edges: [{ from: "word", to: "num" }, { from: "num", to: "table" }, { from: "table", to: "row" }],
        pulses: [{ from: "table", to: "row", kind: "payload" }],
        highlight: ["table", "row"],
      },
      takeaway: "번호 2는 입력 표에서 **[1, 2, 0]**을 꺼낸다",
      narration: "번호 2로 입력 표 W를 열면 cat의 줄 [1, 2, 0]이 나온다. 이 세 수가 cat을 대신해 계산에 들어간다.",
      mentions: ["번호 2", "입력 표 W", "cat의 줄"],
    },
    {
      label: "이웃과 곱하기",
      title: "이웃 saw의 줄과 곱해 점수를 만든다",
      subtitle: "1×0 + 2×1 + 0×2 = 2",
      diagram: {
        nodes: [
          { id: "word", label: "단어 cat", role: "글자 하나", x: C[0], y: R[0], tone: "muted" },
          { id: "num", label: "번호 2", role: "자리 이름", x: C[1], y: R[1], tone: "muted" },
          { id: "table", label: "입력 표 W", role: "5줄 × 3칸", x: C[1], y: R[2], tone: "muted" },
          { id: "row", label: "cat의 줄", role: "[1, 2, 0]", x: C[1], y: R[3], tone: "base" },
          { id: "sawrow", label: "saw의 줄", role: "[0, 1, 2]", x: C[0], y: R[2], tone: "base" },
          { id: "score", label: "점수 2", role: "곱해 더한 값", x: C[0], y: R[3], tone: "accent" },
        ],
        edges: [{ from: "word", to: "num" }, { from: "num", to: "table" }, { from: "table", to: "row" }, { from: "word", to: "sawrow", label: "이웃 saw" }, { from: "row", to: "score" }, { from: "sawrow", to: "score" }],
        pulses: [{ from: "row", to: "score", kind: "payload" }, { from: "sawrow", to: "score", kind: "payload" }],
        highlight: ["sawrow", "score"],
      },
      takeaway: "두 줄을 곱해 더한 **점수 2**가 한 쌍의 값이다",
      narration: "이웃 saw의 줄 [0, 1, 2]를 같은 방식으로 읽어 cat의 줄과 같은 자리끼리 곱해 더하면 점수 2가 된다. 이 점수는 확률이나 동의어 판정이 아니다.",
      mentions: ["saw의 줄", "cat의 줄", "점수 2"],
    },
  ],
};
