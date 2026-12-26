import { chain } from "../../../../../content/book-toc/flow/ai/articles/branch-chain.ts";

/** 절 머리 그림: retrieval-evidence(6절). 다른 절은 각 절의 장면형 그림이 맡는다. */
export const MMR_EVIDENCE_SHORT = {
  id: "mmr-evidence",
  ...chain({
    tag: "원문 근거", question: "어느 논문이 무엇을?",
    nodes: [["clip", "CLIP", "후보 순위"], ["pali", "ColPali", "문서 검색"], ["kos", "Kosmos-2", "위치 토큰"], ["scope", "읽는 범위", "자기보고"]],
    scenes: [
      { label: "순위", title: "같은 공간에서 순위를 매기는 근거", subtitle: "ICML 2021", show: 3, on: ["clip"], takeaway: "**CLIP**이 후보 순위의 바탕이다", narration: "CLIP은 image와 text를 따로 encoding해 대조학습한다. ColPali는 다음 근거다.", mentions: ["CLIP", "ColPali"] },
      { label: "문서", title: "페이지 이미지를 그대로 검색하는 근거", subtitle: "ICLR 2025", show: 3, on: ["pali", "kos"], takeaway: "**ColPali**는 문서, **Kosmos-2**는 위치다", narration: "ColPali는 문서 페이지를 여러 벡터로 검색하고, Kosmos-2는 위치를 token으로 낸다.", mentions: ["ColPali", "Kosmos-2"] },
      { label: "범위", title: "수치는 각 논문의 조건 안에서 읽는다", subtitle: "저자 자기보고", show: 4, on: ["scope"], takeaway: "**읽는 범위**는 논문의 실험 조건까지다", narration: "세 논문의 수치는 저자 자기보고라 읽는 범위를 그 조건 안에 둔다.", mentions: ["읽는 범위"] },
    ],
  }),
};
