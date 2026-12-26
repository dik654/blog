import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #license — 원 구현 저장소의 비상업 연구·평가용 조건, gsplat의 Apache License 2.0(둘 다 2026-12-24에 LICENSE 파일을 열어 확인).
 * 방법 자체의 특허나 상업 이용 가능성은 확인하지 못했다.
 */
const ORIG: ShortNode = { id: "orig", label: "원 구현", role: "연구·평가용", x: C[0], y: R[0], tone: "warn" };
const BIZ: ShortNode = { id: "biz", label: "상업 이용", role: "사전 동의 필요", x: C[1], y: R[1], tone: "warn" };
const NOCODE: ShortNode = { id: "nocode", label: "코드 안 실음", role: "장면 파일도", x: C[0], y: R[2], tone: "accent" };
const HAND: ShortNode = { id: "hand", label: "3D 그림", role: "손으로 정한 조각", x: C[1], y: R[2], tone: "accent" };
const GSPLAT: ShortNode = { id: "gsplat", label: "gsplat", role: "Apache 2.0", x: C[0], y: R[1], tone: "store" };
const PATENT: ShortNode = { id: "patent", label: "방법의 특허", role: "확인하지 못함", x: C[1], y: R[0], tone: "warn" };

export const GAUSSIAN_LICENSE_SHORT: ShortExplainerSpec = {
  id: "gaussian-license",
  tag: "가우시안 스플래팅",
  question: "이 글이 원 구현 코드를 싣지 않은 까닭은?",
  scenes: [
    {
      label: "조건",
      title: "원 구현은 연구와 평가에만 자유롭다",
      subtitle: "2026-12-24에 LICENSE 확인",
      diagram: { nodes: [ORIG, BIZ], edges: [{ from: "orig", to: "biz" }], highlight: ["orig", "biz"] },
      takeaway: "상업 이용에는 **사전 동의**가 필요하다",
      narration: "원 구현 저장소의 라이선스는 연구와 평가에는 자유롭지만 상업 이용에는 저작권자의 사전 동의를 요구한다.",
      mentions: ["원 구현", "상업 이용"],
    },
    {
      label: "선택",
      title: "코드와 학습된 장면 파일을 싣지 않았다",
      subtitle: "3D 그림은 값을 손으로 정했다",
      diagram: { nodes: [ORIG, BIZ, NOCODE, HAND], edges: [{ from: "nocode", to: "hand" }], highlight: ["nocode", "hand"] },
      takeaway: "코드를 복사하지 않고 **손으로 정한 조각**을 쓴다",
      narration: "그래서 이 글은 원 구현 코드를 복사하지 않았고 학습된 장면 파일도 싣지 않았다. 3D 그림은 손으로 값을 정한 조각 수십 개다.",
      mentions: ["3D 그림"],
    },
    {
      label: "대안",
      title: "재구현은 허용 라이선스인 것이 있고 특허는 확인하지 못했다",
      subtitle: "코드에 걸리는 것과 방법에 걸리는 것",
      diagram: { nodes: [ORIG, BIZ, NOCODE, HAND, GSPLAT, PATENT], highlight: ["gsplat", "patent"] },
      takeaway: "제품에는 **모델과 코드**의 라이선스를 각각 확인한다",
      narration: "같은 계산의 재구현인 gsplat은 Apache 2.0이지만 이 글은 그 코드도 옮겨 싣지 않았다. 방법 자체의 특허나 상업 이용 가능성은 확인하지 못했고, 라이선스가 코드에 걸리는 것과 방법에 걸리는 것은 다른 문제다.",
      mentions: ["gsplat"],
    },
  ],
};
