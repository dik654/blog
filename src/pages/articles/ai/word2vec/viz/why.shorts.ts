import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #why — 번호표(같은 줄을 다시 읽음), 두 역할의 표(다른 수를 맡김), 가까운 범위(관찰 대상을 정함).
 * 숫자는 본문 3절의 가정: saw의 번호 3, 두 saw 위치 1과 3.
 */
export const W2V_WHY_SHORT: ShortExplainerSpec = {
  id: "w2v-why",
  tag: "Word2Vec · 세 가지 선택",
  question: "번호표, 두 표, 가까운 범위는 각각 왜 필요한가?",
  scenes: [
    {
      label: "번호표",
      title: "번호가 같으면 같은 줄을 다시 읽는다",
      subtitle: "saw의 두 위치가 번호 3을 공유",
      diagram: {
        nodes: [
          { id: "pos", label: "위치 1과 3", role: "saw가 두 번", x: C[0], y: R[0], tone: "base" },
          { id: "num", label: "번호 3", role: "한 줄의 주소", x: C[1], y: R[0], tone: "accent" },
          { id: "shared", label: "공유하는 줄", role: "경험이 한곳에 모임", x: C[1], y: R[1], tone: "store" },
        ],
        edges: [{ from: "pos", to: "num" }, { from: "num", to: "shared" }],
        highlight: ["num", "shared"],
      },
      takeaway: "두 위치가 **번호 3의 줄**을 함께 쓴다",
      narration: "saw의 두 위치마다 새 수를 따로 만들지 않고 번호 3의 줄을 함께 쓴다. 그래서 공유하는 줄에 여러 문장의 경험이 모인다.",
      mentions: ["번호 3", "공유하는 줄"],
    },
    {
      label: "두 역할",
      title: "입력과 대상에 다른 수를 맡긴다",
      subtitle: "두 표를 억지로 묶지 않는 설계",
      diagram: {
        nodes: [
          { id: "pos", label: "위치 1과 3", role: "saw가 두 번", x: C[0], y: R[0], tone: "muted" },
          { id: "num", label: "번호 3", role: "한 줄의 주소", x: C[1], y: R[0], tone: "muted" },
          { id: "shared", label: "공유하는 줄", role: "경험이 한곳에 모임", x: C[1], y: R[1], tone: "muted" },
          { id: "inrole", label: "입력 표", role: "입력일 때 읽음", x: C[0], y: R[2], tone: "accent" },
          { id: "outrole", label: "출력 표", role: "대상일 때 읽음", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "shared", to: "outrole" }],
        highlight: ["inrole", "outrole"],
      },
      takeaway: "표를 둘로 두면 **역할마다** 다른 수를 맡긴다",
      narration: "입력으로 쓰인 단어는 입력 표를, 맞힐 후보는 출력 표를 읽는다. 수학적으로 언제나 필수는 아니고, 이 모델이 고른 설계다.",
      mentions: ["입력 표", "출력 표"],
    },
    {
      label: "가까운 범위",
      title: "가까움이 무엇을 관찰할지 정한다",
      subtitle: "동의어의 증거가 아니라 단서",
      diagram: {
        nodes: [
          { id: "inrole", label: "입력 표", role: "입력일 때 읽음", x: C[0], y: R[0], tone: "muted" },
          { id: "outrole", label: "출력 표", role: "대상일 때 읽음", x: C[1], y: R[0], tone: "muted" },
          { id: "range", label: "가까운 범위", role: "바로 옆을 자주 봄", x: C[0], y: R[1], tone: "accent" },
          { id: "clue", label: "동의어 아님", role: "함께 쓰인 단서", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "range", to: "clue" }],
        highlight: ["range", "clue"],
      },
      takeaway: "가까움은 동의어 아님이고 **학습의 단서**다",
      narration: "가까운 범위는 계산 횟수와 관찰 대상을 함께 정한다. 같이 쓰이는 관계를 단서로 삼을 뿐 동의어 아님이어서, 범위를 바꾸면 배우는 관계도 달라질 수 있다.",
      mentions: ["가까운 범위", "동의어 아님"],
    },
  ],
};
