import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: telecom(통신 인입 이중 경로). 통신사 A·B → 맨홀 1·2 → 인입실 1·2 → MMR(고객 랙과 연결).
 * 마지막 두 장면은 굴착 사고 하나가 두 경로를 함께 끊는 경우(같은 관로)와 서로 다른 방향의 관로일 때를 견준다.
 */
export const TELECOM_ENTRY_SHORT: ShortExplainerSpec = {
  id: "dc-telecom-entry",
  tag: "통신 인입",
  question: "회선 두 줄이 건물까지 오는 길이 어떻게 갈라져야 할까?",
  scenes: [
    {
      label: "통신사",
      title: "회선은 통신사 둘에서 옵니다",
      subtitle: "서로 다른 회사의 회선",
      diagram: {
        nodes: [
          { id: "a", label: "통신사 A", role: "회선 1", x: C[0], y: R[0], tone: "accent" },
          { id: "b", label: "통신사 B", role: "회선 2", x: C[1], y: R[0], tone: "accent" },
        ],
        marks: [{ x: 144, y: 110, text: "한 회사가 끊겨도 다른 회사가 남음", anchor: "middle", tone: "muted" }],
        highlight: ["a", "b"],
      },
      takeaway: "회선은 **통신사 둘**에서 받습니다",
      narration: "서로 다른 통신사 A와 통신사 B의 회선 두 줄이 건물로 들어온다고 둡니다.",
      mentions: ["통신사 A", "통신사 B"],
    },
    {
      label: "맨홀",
      title: "부지 경계의 맨홀도 둘로 나눕니다",
      subtitle: "서로 다른 방향의 도로에서",
      diagram: {
        nodes: [
          { id: "a", label: "통신사 A", role: "회선 1", x: C[0], y: R[0], tone: "muted" },
          { id: "b", label: "통신사 B", role: "회선 2", x: C[1], y: R[0], tone: "muted" },
          { id: "m1", label: "맨홀 1", role: "북쪽 도로", x: C[0], y: R[1], tone: "accent" },
          { id: "m2", label: "맨홀 2", role: "남쪽 도로", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "m1" }, { from: "b", to: "m2" }],
        pulses: [{ from: "a", to: "m1", kind: "payload" }, { from: "b", to: "m2", kind: "payload" }],
        highlight: ["m1", "m2"],
      },
      takeaway: "관로는 **다른 방향**의 맨홀로 들어옵니다",
      narration: "부지 경계에 맨홀 1과 맨홀 2처럼 인입 맨홀을 둘 이상 만들고 서로 다른 방향의 도로에서 관로를 끌어옵니다.",
      mentions: ["맨홀 1", "맨홀 2"],
    },
    {
      label: "인입실",
      title: "건물 안에서도 인입실이 둘입니다",
      subtitle: "관로가 각각 다른 방으로",
      diagram: {
        nodes: [
          { id: "m1", label: "맨홀 1", role: "북쪽 도로", x: C[0], y: R[0], tone: "muted" },
          { id: "m2", label: "맨홀 2", role: "남쪽 도로", x: C[1], y: R[0], tone: "muted" },
          { id: "e1", label: "인입실 1", role: "건물 북쪽", x: C[0], y: R[1], tone: "accent" },
          { id: "e2", label: "인입실 2", role: "건물 남쪽", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "m1", to: "e1" }, { from: "m2", to: "e2" }],
        pulses: [{ from: "m1", to: "e1", kind: "payload" }, { from: "m2", to: "e2", kind: "payload" }],
        highlight: ["e1", "e2"],
      },
      takeaway: "인입실도 **둘**이면 방 하나의 사고에서 벗어납니다",
      narration: "관로를 받는 인입실 1과 인입실 2를 건물의 서로 다른 곳에 두면 방 하나의 화재나 침수에도 다른 한 줄이 남습니다.",
      mentions: ["인입실 1", "인입실 2"],
    },
    {
      label: "MMR",
      title: "두 인입실의 회선이 MMR에서 고객 랙과 만납니다",
      subtitle: "통신사 중립이면 고르고 바꿀 수 있음",
      diagram: {
        nodes: [
          { id: "e1", label: "인입실 1", role: "건물 북쪽", x: C[0], y: R[0], tone: "muted" },
          { id: "e2", label: "인입실 2", role: "건물 남쪽", x: C[1], y: R[0], tone: "muted" },
          { id: "mmr", label: "MMR", role: "고객 랙과 연결", x: C[0], y: R[1], w: 284, tone: "accent" },
        ],
        edges: [{ from: "e1", to: "mmr" }, { from: "e2", to: "mmr" }],
        pulses: [{ from: "e1", to: "mmr", kind: "payload" }, { from: "e2", to: "mmr", kind: "payload" }],
        highlight: ["mmr"],
      },
      takeaway: "**MMR**에서 크로스커넥트로 고객 랙과 이어집니다",
      narration: "여러 통신사의 회선이 만나는 방 MMR에서 입주사는 크로스커넥트 한 가닥으로 통신사나 다른 입주사와 이어지고, 이 연결이 고객 랙까지 닿습니다.",
      mentions: ["MMR", "고객 랙"],
    },
    {
      label: "끊김",
      title: "굴착 사고 하나로 한 경로가 끊겨도 한 줄이 남습니다",
      subtitle: "관로가 따로 묻혀 있을 때",
      diagram: {
        nodes: [
          { id: "m1", label: "맨홀 1", role: "굴착 사고", x: C[0], y: R[0], tone: "warn" },
          { id: "m2", label: "맨홀 2", role: "정상", x: C[1], y: R[0], tone: "accent" },
          { id: "mmr", label: "MMR", role: "회선 한 줄 남음", x: C[0], y: R[1], w: 284, tone: "muted" },
        ],
        edges: [{ from: "m1", to: "mmr", dashed: true }, { from: "m2", to: "mmr" }],
        pulses: [{ from: "m2", to: "mmr", kind: "payload" }],
        highlight: ["m1"],
      },
      takeaway: "관로가 따로면 사고 하나가 **한 줄**만 끊습니다",
      narration: "맨홀 1 쪽에서 굴착 사고로 관로가 끊겨도 맨홀 2의 관로는 다른 도로에 묻혀 있어 MMR에는 한 줄 남음입니다.",
      mentions: ["굴착 사고", "한 줄 남음"],
    },
    {
      label: "같은 관로",
      title: "두 회선이 한 관로를 같이 쓰면 둘이 함께 끊깁니다",
      subtitle: "건물 안 이중화로는 막을 수 없음",
      diagram: {
        nodes: [
          { id: "duct", label: "공동 관로", role: "한 도랑", x: C[0], y: R[0], tone: "warn" },
          { id: "cut", label: "굴착 사고", role: "한 번", x: C[1], y: R[0], tone: "warn" },
          { id: "mmr", label: "MMR", role: "회선 0줄", x: C[0], y: R[1], w: 284, tone: "muted" },
        ],
        edges: [{ from: "cut", to: "duct" }, { from: "duct", to: "mmr", dashed: true }],
        marks: [{ x: 144, y: 190, text: "둘 다 끊김", anchor: "middle", tone: "warn" }],
        highlight: ["duct", "cut"],
      },
      takeaway: "**같은 관로**면 회선이 둘이어도 한 번에 끊깁니다",
      narration: "통신사가 둘이어도 두 회선이 같은 공동 관로에 묻혀 있으면 굴착 사고 한 번에 둘 다 끊겨 MMR에는 회선이 한 줄도 남지 않습니다.",
      mentions: ["공동 관로", "굴착 사고"],
    },
  ],
};
