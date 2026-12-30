// 장면 1 overview, 장면 2 task-head, 장면 3 token-span, 장면 4 retrieval.
// 11장 인코더 흐름(chapter-encoder-bert)의 "BERT" 칸에서 갈라지는 곁가지 글이다.
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-bert-heads",
  tag: "태스크 헤드",
  question: "답은 어느 줄에서 읽나?",
  scenes: [
    {
      label: "곁가지",
      title: "BERT 칸에서 답의 모양이 갈라진다",
      subtitle: "1절 · 네 가지 답",
      diagram: {
        nodes: [
          { id: "n0", label: "BERT", role: "본 흐름", x: C[0], y: R[0], tone: "muted" },
          { id: "n1", label: "태스크 헤드", role: "곁가지 글", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "답의 축", role: "문장·토큰·구간", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1", dashed: true }, { from: "n1", to: "n2" }],
        highlight: ["n2"],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
        zoom: { path: ["1권 이론", "트랜스포머", "인코더와 BERT"], origin: { x: 222, y: 25 } },
      },
      takeaway: "**태스크 헤드**는 답의 축을 고르는 층이다",
      narration: "11장 인코더의 BERT 칸에서 갈라지는 곁가지다. 태스크 헤드와 답의 축을 본다.",
      mentions: ["BERT", "태스크 헤드", "답의 축"],
    },
    {
      label: "문장 답",
      title: "CLS 한 줄을 class로 바꾼다",
      subtitle: "2절 · [B,H]",
      diagram: {
        nodes: [
          { id: "n0", label: "인코더 출력", role: "[B,L,H]", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "CLS 줄", role: "[B,H]", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "class 확률", role: "[B,3]", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        highlight: ["n2"],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
        zoom: { path: ["1권 이론", "트랜스포머", "인코더와 BERT"], origin: { x: 222, y: 25 } },
      },
      takeaway: "**CLS 줄**이 문장 답을 만든다",
      narration: "인코더 출력에서 CLS 줄을 꺼내 class 확률을 만든다.",
      mentions: ["인코더 출력", "CLS 줄", "class 확률"],
    },
    {
      label: "자리별 답",
      title: "길이 축을 남긴다",
      subtitle: "3절 · 토큰과 구간",
      diagram: {
        nodes: [
          { id: "n0", label: "모든 줄", role: "[B,L,H]", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "토큰 점수", role: "[B,L,C]", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "start·end", role: "[B,L] 둘", x: C[0], y: R[1], tone: "base" },
          { id: "n3", label: "loss 제외", role: "PAD·특수", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n0", to: "n2" }, { from: "n1", to: "n3" }, { from: "n2", to: "n3" }],
        highlight: ["n3"],
        pulses: [{ from: "n1", to: "n3", kind: "payload" }, { from: "n2", to: "n3", kind: "payload" }],
        zoom: { path: ["1권 이론", "트랜스포머", "인코더와 BERT"], origin: { x: 222, y: 25 } },
      },
      takeaway: "**start·end**는 [B,L] 두 개다",
      narration: "인코더의 모든 줄에서 토큰 분류 헤드는 토큰 점수 [B,L,C]를, 구간 예측 헤드는 start·end 점수 [B,L] 두 개를 만든다. 이 예에서는 PAD와 특수 토큰을 손실에서 제외한다.",
      mentions: ["모든 줄", "토큰 점수", "start·end", "PAD"],
    },
    {
      label: "검색",
      title: "함께 읽을지 따로 저장할지 고른다",
      subtitle: "4절 · 비용 비교",
      diagram: {
        nodes: [
          { id: "n0", label: "문서 100만 개", role: "벡터 미리 저장", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "bi", role: "질의 계산 1회", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "ANN 후보", role: "상위 100개", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "재정렬", role: "cross 100회", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n2" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        highlight: ["n3"],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
        zoom: { path: ["1권 이론", "트랜스포머", "인코더와 BERT"], origin: { x: 222, y: 25 } },
      },
      takeaway: "**cross**는 pair마다 다시 계산한다",
      narration: "문서 100만 개를 모두 cross로 읽으면 질의마다 100만 쌍을 계산한다. 두 단계로 나누면 bi 방식으로 문서 벡터를 미리 저장하고 질의를 한 번 계산한다. ANN 후보 100개만 cross로 재정렬하면 질의당 인코더를 총 101번 실행한다.",
      mentions: ["cross", "bi", "ANN 후보", "재정렬"],
    },
  ],
};
