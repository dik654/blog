// 장면 1 overview, 장면 2 resolution-cost, 장면 3 compound-scaling, 장면 4 budget-comparison
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/image-backbone-scaling(4권 9장 9.2). 장 층의 "백본 비용" 칸(C1·R1)을 확대한 그림이다.
 * 주인공 ‘입력 사진’(분홍 원 점, C0·R0)은 224px 사진 한 장이다.
 */
const ZOOM = { path: ["4권 만들기", "이미지 분류", "백본 비용"], origin: { x: 66, y: 80 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-imgcost",
  tag: "9.2 백본 비용",
  question: "사진이 커지면 얼마나?",
  scenes: [
    {
      label: "두 길",
      title: "같은 사진이 두 가지 계산을 만든다",
      subtitle: "CNN과 ViT",
      diagram: { nodes: [N("req", "입력 사진", "224px 사진", C[0], R[0], "accent"), N("body", "백본", "표현을 만듦", C[1], R[1], "accent")], edges: [{ from: "req", to: "body" }], pulses: [{ from: "req", to: "body", kind: "payload" }], zoom: ZOOM, highlight: ["body"] },
      takeaway: "**입력 사진**을 처리하는 비용은 **백본** 이름만으로 알 수 없다",
      narration: "입력 사진의 한 변은 224px이다. 백본이 픽셀을 표현으로 바꾸며, CNN과 ViT는 공간 정보를 다르게 섞는다.",
      mentions: ["입력 사진", "백본"],
    },
    {
      label: "해상도",
      title: "한 변 두 배면 위치 4배, 짝 16배",
      subtitle: "r을 두 배로",
      diagram: { nodes: [N("req", "입력 사진", "224px 사진", C[0], R[0], "accent"), N("body", "백본", "표현을 만듦", C[1], R[1]), N("res", "해상도", "4배·16배", C[0], R[2], "accent")], edges: [{ from: "req", to: "body" }, { from: "req", to: "res" }], pulses: [{ from: "req", to: "res", kind: "payload" }], zoom: ZOOM, highlight: ["res"] },
      takeaway: "**해상도** 한 변 두 배는 비싼 선택이다",
      narration: "해상도의 한 변을 두 배로 키우면 CNN의 공간 위치는 4배, 전역 attention의 점수 항목은 16배다.",
      mentions: ["해상도"],
    },
    {
      label: "세 축",
      title: "깊이·폭·해상도를 함께 키운다",
      subtitle: "한 단계 약 2배",
      diagram: { nodes: [N("req", "입력 사진", "224px 사진", C[0], R[0], "muted"), N("body", "백본", "표현을 만듦", C[1], R[1]), N("res", "해상도", "4배·16배", C[0], R[2], "muted"), N("mix", "세 축 확대", "1.2·1.1·1.15", C[1], R[2], "accent")], edges: [{ from: "body", to: "mix" }], pulses: [{ from: "body", to: "mix", kind: "payload" }], zoom: ZOOM, highlight: ["mix"] },
      takeaway: "**세 축 확대**는 후보를 만드는 규칙이다",
      narration: "세 축 확대는 깊이 1.2배, 폭 1.1배, 해상도 1.15배를 한 단계로 묶어 compute를 약 2배로 만든다. 최적을 증명하지는 않는다.",
      mentions: ["세 축 확대"],
    },
    {
      label: "실측",
      title: "마지막 선택은 재 본 값으로 한다",
      subtitle: "품질·p95·메모리",
      diagram: { nodes: [N("req", "입력 사진", "224px 사진", C[0], R[0], "muted"), N("body", "백본", "표현을 만듦", C[1], R[1], "muted"), N("res", "해상도", "4배·16배", C[0], R[2], "muted"), N("mix", "세 축 확대", "1.2·1.1·1.15", C[1], R[2]), N("meas", "실측 비교", "같은 조건", C[0], R[3], "accent")], edges: [{ from: "mix", to: "meas" }], pulses: [{ from: "mix", to: "meas", kind: "request" }], zoom: ZOOM, highlight: ["meas"] },
      takeaway: "**실측 비교**가 후보를 버리고 남긴다",
      narration: "실측 비교는 같은 split과 입력, 장비에서 품질과 p95 지연, 처리량, 메모리를 함께 재고 지배당한 후보를 뺀다.",
      mentions: ["실측 비교"],
    },
  ],
};
