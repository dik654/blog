import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #limits — 행을 읽었다고 뜻을 이해한 것이 아니다. 가까움은 동의어의 정답이 아니고, 단어당 한 행은 문맥을 반영하지 못하며, 목록 밖 단어는 조회할 수 없다.
 */
export const W2V_LIMITS_SHORT: ShortExplainerSpec = {
  id: "w2v-limits",
  tag: "Word2Vec · 한계",
  question: "행을 읽었다는 것은 무엇을 보장하나?",
  scenes: [
    {
      label: "읽은 것",
      title: "번호가 가리킨 한 줄을 읽었을 뿐이다",
      subtitle: "표의 값은 직접 고른 가정",
      diagram: {
        nodes: [
          { id: "read", label: "행 읽기", role: "번호 2 → [1,2,0]", x: C[0], y: R[0], tone: "base" },
          { id: "near", label: "가까운 이웃", role: "같이 나온 단어", x: C[1], y: R[1], tone: "base" },
        ],
        edges: [{ from: "read", to: "near", dir: "none" }],
        highlight: ["read", "near"],
      },
      takeaway: "가정한 값으로는 **뜻의 좋고 나쁨**을 평가할 수 없다",
      narration: "행 읽기는 가정한 표의 값을 읽을 뿐이고, 값은 직접 골랐으므로 의미를 평가할 근거가 없다. 가까운 이웃이 표를 어떻게 바꾸는지는 많은 문장에서 확인해야 한다.",
      mentions: ["행 읽기", "가까운 이웃"],
    },
    {
      label: "동의어 아님",
      title: "가까이 나왔다고 같은 뜻은 아니다",
      subtitle: "고정된 행 하나의 한계",
      diagram: {
        nodes: [
          { id: "read", label: "행 읽기", role: "번호 2 → [1,2,0]", x: C[0], y: R[0], tone: "muted" },
          { id: "near", label: "가까운 이웃", role: "같이 나온 단어", x: C[1], y: R[1], tone: "muted" },
          { id: "syn", label: "동의어 정답", role: "관찰이 보장 못함", x: C[1], y: R[2], tone: "warn" },
          { id: "one", label: "단어당 한 행", role: "문맥 반영 못함", x: C[0], y: R[2], tone: "warn" },
        ],
        edges: [{ from: "near", to: "syn" }, { from: "read", to: "one" }],
        highlight: ["syn", "one"],
      },
      takeaway: "같은 단어의 **다른 용법**은 한 행에 섞인다",
      narration: "가까이 등장한다는 관찰은 동의어 정답이 아니다. 단어당 한 행은 그 순간의 문맥에 맞춰 새 벡터를 만들지 못한다.",
      mentions: ["동의어 정답", "단어당 한 행"],
    },
    {
      label: "목록 밖과 다음",
      title: "목록에 없는 단어는 조회할 수 없다",
      subtitle: "다음 글로 이어 읽기",
      diagram: {
        nodes: [
          { id: "syn", label: "동의어 정답", role: "관찰이 보장 못함", x: C[1], y: R[0], tone: "muted" },
          { id: "one", label: "단어당 한 행", role: "문맥 반영 못함", x: C[0], y: R[0], tone: "muted" },
          { id: "outside", label: "목록 밖 단어", role: "그대로는 못 읽음", x: C[0], y: R[1], tone: "warn" },
          { id: "next", label: "이어 읽기", role: "다음 글로", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "outside", to: "next", dir: "none" }],
        highlight: ["outside", "next"],
      },
      takeaway: "**목록 밖 단어**는 조각으로 나누는 방법이 다룬다",
      narration: "목록 밖 단어는 그대로는 조회할 수 없다. 더 작은 조각으로 나누는 방법이 이 경계를 다르게 다루고, 예측 목적과 음의 표본 글로 이어 읽기를 권한다.",
      mentions: ["목록 밖 단어", "이어 읽기"],
    },
  ],
};
