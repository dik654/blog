import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #case — 같은 saw가 두 위치에 있고, 같은 cat 번호 2가 두 표에서 다른 줄을 읽고, 같은 점수 2가 두 번 관찰된다.
 * 숫자: ids=[1,3,2,3,4], W[2]=[1,2,0], U[2]=[2,0,1], 점수 2가 위치 1과 위치 3에서 한 번씩.
 */
export const W2V_CASE_SHORT: ShortExplainerSpec = {
  id: "w2v-case",
  tag: "Word2Vec · 다섯 단어",
  question: "같은 saw는 몇 번 읽히나?",
  scenes: [
    {
      label: "다섯 위치",
      title: "같은 글자가 두 위치에 있다",
      subtitle: "번호는 둘 다 3",
      diagram: {
        nodes: [
          { id: "sent", label: "문장", role: "다섯 단어", x: C[0], y: R[0], tone: "base" },
          { id: "ids", label: "번호열", role: "[1, 3, 2, 3, 4]", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "sent", to: "ids" }],
        highlight: ["ids"],
      },
      takeaway: "위치 1과 3의 saw는 **같은 번호 3**이다",
      narration: "문장의 다섯 단어에는 위치 0부터 4까지가 붙는다. saw가 위치 1과 3에 있어도 번호열에서는 둘 다 3이다.",
      mentions: ["문장", "번호열"],
    },
    {
      label: "두 표의 줄",
      title: "cat의 번호 2는 표마다 다른 줄을 읽는다",
      subtitle: "입력 [1, 2, 0], 출력 [2, 0, 1]",
      diagram: {
        nodes: [
          { id: "sent", label: "문장", role: "다섯 단어", x: C[0], y: R[0], tone: "muted" },
          { id: "ids", label: "번호열", role: "[1, 3, 2, 3, 4]", x: C[1], y: R[1], tone: "muted" },
          { id: "inrow", label: "입력 줄", role: "W[2] = [1, 2, 0]", x: C[0], y: R[1], tone: "accent" },
          { id: "outrow", label: "출력 줄", role: "U[2] = [2, 0, 1]", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "sent", to: "inrow", label: "cat" }, { from: "ids", to: "outrow", label: "번호 2" }],
        highlight: ["inrow", "outrow"],
      },
      takeaway: "같은 번호도 어느 표를 여느냐에 따라 **값이 다르다**",
      narration: "cat의 번호 2로 입력 줄을 읽으면 [1, 2, 0], 출력 줄을 읽으면 [2, 0, 1]이다. 두 표의 값은 모두 가정이다.",
      mentions: ["입력 줄", "출력 줄", "번호 2"],
    },
    {
      label: "왼쪽 saw",
      title: "cat 왼쪽 saw에서 점수 2가 나온다",
      subtitle: "위치 1 · 1×0 + 2×1 + 0×2",
      diagram: {
        nodes: [
          { id: "inrow", label: "입력 줄", role: "W[2] = [1, 2, 0]", x: C[0], y: R[0], tone: "muted" },
          { id: "outrow", label: "출력 줄", role: "U[2] = [2, 0, 1]", x: C[1], y: R[0], tone: "muted" },
          { id: "left", label: "왼쪽 saw", role: "위치 1 · 점수 2", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "inrow", to: "left" }],
        pulses: [{ from: "inrow", to: "left", kind: "payload" }],
        highlight: ["left"],
      },
      takeaway: "cat의 오른쪽이 아닌 **왼쪽 saw**도 같은 계산이다",
      narration: "cat의 바로 왼쪽 saw는 위치 1이다. 입력 줄에 saw의 줄 [0, 1, 2]를 곱해 점수 2를 얻는다.",
      mentions: ["왼쪽 saw", "입력 줄"],
    },
    {
      label: "오른쪽 saw",
      title: "오른쪽 saw도 같은 점수지만 다른 관찰이다",
      subtitle: "위치 3 · 점수 2",
      diagram: {
        nodes: [
          { id: "inrow", label: "입력 줄", role: "W[2] = [1, 2, 0]", x: C[0], y: R[0], tone: "muted" },
          { id: "outrow", label: "출력 줄", role: "U[2] = [2, 0, 1]", x: C[1], y: R[0], tone: "muted" },
          { id: "left", label: "왼쪽 saw", role: "위치 1 · 점수 2", x: C[0], y: R[1], tone: "base" },
          { id: "right", label: "오른쪽 saw", role: "위치 3 · 점수 2", x: C[1], y: R[1], tone: "accent" },
          { id: "cases", label: "학습 사례 2건", role: "값은 같고 위치가 다름", x: C[0], y: R[2], w: 284, tone: "warn" },
        ],
        edges: [{ from: "left", to: "cases" }, { from: "right", to: "cases" }],
        highlight: ["right", "cases"],
      },
      takeaway: "점수가 같아도 위치가 다르면 **두 번의 사례**다",
      narration: "왼쪽 saw와 오른쪽 saw는 점수가 똑같이 2다. 값은 같아도 관찰한 위치가 달라 학습 사례 2건으로 센다.",
      mentions: ["왼쪽 saw", "오른쪽 saw", "학습 사례 2건"],
    },
  ],
};
