import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #paper-word2vec-original — 첫 논문 §3.2·그림 1(현재 단어→주변 R개)과 후속 논문 §2 식 (2)(입력·출력 벡터 분리)에 같은 cat을 넣는다.
 * 숫자: R=1이면 위치 2곳, R=2이면 4곳, 점수 (0,1,2)·(1,2,0)=2.
 */
export const W2V_PAPER_SHORT: ShortExplainerSpec = {
  id: "w2v-paper",
  tag: "Word2Vec · 원 논문",
  question: "논문의 그림과 식에 같은 cat을 넣으면?",
  scenes: [
    {
      label: "첫 논문",
      title: "현재 단어를 입력에, 주변을 출력에 놓는다",
      subtitle: "§3.2와 5쪽 그림 1",
      diagram: {
        nodes: [
          { id: "now", label: "현재 단어", role: "cat", x: C[0], y: R[0], tone: "accent" },
          { id: "around", label: "주변 R개", role: "과거와 미래 양쪽", x: C[1], y: R[1], tone: "base" },
        ],
        edges: [{ from: "now", to: "around" }],
        pulses: [{ from: "now", to: "around", kind: "payload" }],
        highlight: ["around"],
      },
      takeaway: "현재 단어에서 **주변 R개**를 맞힌다",
      narration: "첫 논문은 현재 단어를 입력에 놓고 과거와 미래 양쪽의 주변 R개를 출력에 놓는다.",
      mentions: ["현재 단어", "주변 R개"],
    },
    {
      label: "R에 넣기",
      title: "R=1이면 두 곳, R=2이면 네 곳이다",
      subtitle: "문장 끝에서는 가능한 이웃만 남는다",
      diagram: {
        nodes: [
          { id: "now", label: "현재 단어", role: "cat", x: C[0], y: R[0], tone: "muted" },
          { id: "around", label: "주변 R개", role: "과거와 미래 양쪽", x: C[1], y: R[1], tone: "muted" },
          { id: "r1", label: "R = 1", role: "saw 두 위치", x: C[0], y: R[2], tone: "accent" },
          { id: "r2", label: "R = 2", role: "네 위치", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "around", to: "r2" }, { from: "now", to: "r1" }],
        highlight: ["r1", "r2"],
      },
      takeaway: "언제나 2R개는 아니고 **가능한 이웃**만 남는다",
      narration: "cat에 R=1을 넣으면 좌우 saw 두 위치, R=2를 넣으면 red와 dog까지 네 위치다. 문장 끝에서는 가능한 이웃만 남는다.",
      mentions: ["R = 1", "R = 2"],
    },
    {
      label: "식 (2)",
      title: "입력 벡터와 출력 벡터를 나눠 쓴다",
      subtitle: "후속 논문 §2, 3쪽",
      diagram: {
        nodes: [
          { id: "r1", label: "R = 1", role: "saw 두 위치", x: C[0], y: R[0], tone: "muted" },
          { id: "r2", label: "R = 2", role: "네 위치", x: C[1], y: R[0], tone: "muted" },
          { id: "vin", label: "입력 벡터", role: "cat (1, 2, 0)", x: C[0], y: R[1], tone: "base" },
          { id: "vout", label: "출력 벡터", role: "saw (0, 1, 2)", x: C[0], y: R[2], tone: "base" },
        ],
        edges: [{ from: "vin", to: "vout", dir: "both", label: "점수 2" }],
        highlight: ["vin", "vout"],
      },
      takeaway: "식 (2)에 넣으면 **점수 2**가 나온다",
      narration: "입력 단어 cat의 입력 벡터와 출력 단어 saw의 출력 벡터를 내적하면 (0,1,2)·(1,2,0)=2다. 이 점수를 확률로 바꾸는 일은 다음 글에서 다룬다.",
      mentions: ["입력 벡터", "출력 벡터", "점수 2"],
    },
  ],
};
