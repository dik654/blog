// 장면 1 overview, 장면 2 identity, 장면 3 baseline, 장면 4 release
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/image-classification-pipeline(4권 9장 9.1). 장 층의 "데이터 경계" 칸(C1·R0)을 확대한 그림이다.
 * 주인공 ‘상품 사진’(분홍 원 점, C0·R0)은 같은 상품 product-17의 원본과 crop 파일이다. 상품 하나가 평가 단위다.
 */
const ZOOM = { path: ["4권 만들기", "이미지 분류", "데이터 경계"], origin: { x: 222, y: 22 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-imgdata",
  tag: "9.1 데이터 경계",
  question: "평가 단위는 무엇인가?",
  scenes: [
    {
      label: "상품",
      title: "파일 넷이 상품 하나일 수 있다",
      subtitle: "원본과 crop 세 장",
      diagram: { nodes: [N("req", "상품 사진", "파일 네 장", C[0], R[0], "accent"), N("unit", "평가 단위", "product-17", C[1], R[1], "accent")], edges: [{ from: "req", to: "unit" }], pulses: [{ from: "req", to: "unit", kind: "payload" }], zoom: ZOOM, highlight: ["unit"] },
      takeaway: "같은 **상품 사진**에서 나온 파일은 하나의 **평가 단위**로 묶는다",
      narration: "상품 사진 네 장에는 product-17의 원본과 그 일부를 잘라 낸 crop 파일이 섞여 있다. 새 상품을 분류한다면 평가 단위는 파일이 아니라 상품이다.",
      mentions: ["상품 사진", "평가 단위"],
    },
    {
      label: "겹침",
      title: "같은 상품이 양쪽 분할에 남지 않게 한다",
      subtitle: "train ∩ validation = ∅",
      diagram: { nodes: [N("req", "상품 사진", "파일 네 장", C[0], R[0], "accent"), N("unit", "평가 단위", "product-17", C[1], R[1]), N("gate", "겹침 0", "교집합 검사", C[0], R[2], "accent")], edges: [{ from: "unit", to: "gate" }], pulses: [{ from: "unit", to: "gate", kind: "request" }], zoom: ZOOM, highlight: ["gate"] },
      takeaway: "**겹침 0**이어야 암기를 일반화로 착각하지 않는다",
      narration: "학습과 검증의 상품 집합을 만들어 교집합을 본다. 겹침 0이 아니면 그 상품을 외워도 점수가 높게 나온다.",
      mentions: ["겹침 0"],
    },
    {
      label: "기록",
      title: "기준선과 후보를 같은 기록 위에서 견준다",
      subtitle: "짝지은 차이의 평균",
      diagram: { nodes: [N("req", "상품 사진", "파일 네 장", C[0], R[0], "muted"), N("unit", "평가 단위", "product-17", C[1], R[1], "muted"), N("gate", "겹침 0", "교집합 검사", C[0], R[2]), N("rec", "비교 기록", "seed·지연 한도", C[1], R[2], "accent")], edges: [{ from: "gate", to: "rec" }], pulses: [{ from: "gate", to: "rec", kind: "request" }], zoom: ZOOM, highlight: ["rec"] },
      takeaway: "**비교 기록**이 같아야 개선을 말할 수 있다",
      narration: "비교 기록에는 데이터·입력·모델·평가 조건을 남긴다. 같은 seed의 차이를 평균하고 p95 지연 한도까지 통과해야 내보낸다.",
      mentions: ["비교 기록"],
    },
    {
      label: "통과",
      title: "재현할 수 있어야 백본 실험을 시작한다",
      subtitle: "실패하면 되돌린다",
      diagram: { nodes: [N("req", "상품 사진", "파일 네 장", C[0], R[0], "muted"), N("unit", "평가 단위", "product-17", C[1], R[1], "muted"), N("gate", "겹침 0", "교집합 검사", C[0], R[2], "muted"), N("rec", "비교 기록", "seed·지연 한도", C[1], R[2]), N("pass", "통과 관문", "재현 일치", C[0], R[3], "accent")], edges: [{ from: "rec", to: "pass" }], pulses: [{ from: "rec", to: "pass", kind: "request" }], zoom: ZOOM, highlight: ["pass"] },
      takeaway: "**통과 관문**을 지나야 다음 실험이 같은 출발점이다",
      narration: "겹친 group 0, 출처 없는 파일 0, class 대응과 전처리 재생 일치를 확인한다. 통과 관문을 넘지 못하면 data 생성부터 다시 한다.",
      mentions: ["통과 관문"],
    },
  ],
};
