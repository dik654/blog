import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: hierarchical(빈 곳에 표본을 낭비하지 않도록 두 번 묻습니다).
 * 숫자는 본문 그대로: coarse 64곳, 추가 128곳, fine 망 192곳, 픽셀당 질의 64 + 192 = 256번.
 */
export const NERF_HIERARCHICAL_SHORT: ShortExplainerSpec = {
  id: "nerf-hierarchical",
  tag: "NeRF · 표본 뽑기",
  question: "광선 위 대부분이 빈 공간인데 표본을 어떻게 아껴 쓸까?",
  scenes: [
    {
      label: "고르게",
      title: "먼저 광선 위 64곳을 고르게 묻습니다",
      subtitle: "coarse 망",
      diagram: {
        nodes: [
          { id: "ray", label: "광선 하나", role: "픽셀 하나", x: C[0], y: R[0], tone: "base" },
          { id: "net", label: "coarse 망", role: "64곳 질의", x: C[1], y: R[0], tone: "accent" },
          { id: "pts", label: "고른 표본 64곳", role: "대부분 빈 공간", x: C[0], y: R[1], w: 284, tone: "store" },
        ],
        edges: [{ from: "ray", to: "net" }, { from: "net", to: "pts" }],
        pulses: [{ from: "ray", to: "net", kind: "request" }, { from: "net", to: "pts", kind: "payload", delay: 0.8 }],
        highlight: ["net", "pts"],
      },
      takeaway: "처음엔 **어디가 비었는지** 모릅니다",
      narration: "광선 하나 위에 간격을 고르게 해서 coarse 망에 64곳을 묻습니다. 고른 표본 64곳의 대부분은 빈 공간에 떨어집니다.",
      mentions: ["광선 하나", "coarse 망", "고른 표본 64곳"],
    },
    {
      label: "가중치",
      title: "답의 가중치가 표면 근처에서만 큽니다",
      subtitle: "대략의 분포",
      diagram: {
        nodes: [
          { id: "pts", label: "고른 표본 64곳", x: C[0], y: R[0], w: 284, tone: "muted" },
          { id: "empty", label: "빈 곳", role: "가중치 거의 0", x: C[0], y: R[1], tone: "warn" },
          { id: "near", label: "표면 근처", role: "가중치 큼", x: C[1], y: R[1], tone: "store" },
        ],
        edges: [{ from: "pts", to: "empty" }, { from: "pts", to: "near" }],
        pulses: [{ from: "pts", to: "near", kind: "payload" }],
        highlight: ["empty", "near"],
      },
      takeaway: "**어디에 물체가 있는지**가 대략 드러납니다",
      narration: "고른 표본 64곳의 답으로 가중치를 보면 빈 곳은 거의 0이고 표면 근처만 큽니다.",
      mentions: ["고른 표본 64곳", "빈 곳", "표면 근처"],
    },
    {
      label: "더 뽑기",
      title: "가중치가 큰 곳 근처에서 128곳을 더 뽑습니다",
      subtitle: "분포에 따라 뽑기",
      diagram: {
        nodes: [
          { id: "near", label: "표면 근처", role: "가중치 큼", x: C[0], y: R[0], tone: "muted" },
          { id: "more", label: "새 표본 128곳", role: "표면 근처에 몰림", x: C[1], y: R[0], tone: "accent" },
          { id: "dense", label: "표면 근처가 촘촘해짐", role: "빈 곳은 그대로 성김", x: C[0], y: R[1], w: 284, tone: "store" },
        ],
        edges: [{ from: "near", to: "more" }, { from: "more", to: "dense" }],
        pulses: [{ from: "near", to: "more", kind: "payload" }],
        highlight: ["more"],
      },
      takeaway: "새 표본은 **표면 쪽**에 몰립니다",
      narration: "가중치가 큰 표면 근처를 확률처럼 써서 새 표본 128곳을 더 뽑으면 그 근처가 촘촘해집니다.",
      mentions: ["표면 근처", "새 표본 128곳"],
    },
    {
      label: "fine 망",
      title: "처음 64곳과 새 128곳을 합쳐 192곳을 묻습니다",
      subtitle: "fine 망",
      diagram: {
        nodes: [
          { id: "pts", label: "처음 64곳", x: C[0], y: R[0], tone: "muted" },
          { id: "more", label: "새 128곳", x: C[1], y: R[0], tone: "muted" },
          { id: "fine", label: "fine 망", role: "192곳 질의", x: C[0], y: R[1], w: 284, tone: "accent" },
        ],
        edges: [{ from: "pts", to: "fine" }, { from: "more", to: "fine" }],
        pulses: [{ from: "pts", to: "fine", kind: "payload" }, { from: "more", to: "fine", kind: "payload", delay: 0.6 }],
        marks: [{ x: 144, y: 160, text: "64 + 128 = 192", tone: "accent", anchor: "middle" }],
        highlight: ["fine"],
      },
      takeaway: "이 192곳으로 **최종 색**을 만듭니다",
      narration: "fine 망은 처음 64곳과 새 128곳을 합친 192곳을 받아 최종 색을 계산합니다.",
      mentions: ["처음 64곳", "새 128곳", "fine 망"],
    },
    {
      label: "합계",
      title: "픽셀 하나에 망을 256번 돌립니다",
      subtitle: "64 + 192",
      diagram: {
        nodes: [
          { id: "pts", label: "coarse 64번", x: C[0], y: R[0], tone: "base" },
          { id: "more", label: "fine 192번", x: C[1], y: R[0], tone: "base" },
          { id: "fine", label: "픽셀 하나", role: "망 질의 256번", x: C[0], y: R[1], w: 284, tone: "warn" },
        ],
        edges: [{ from: "pts", to: "fine" }, { from: "more", to: "fine" }],
        pulses: [{ from: "pts", to: "fine", kind: "payload" }, { from: "more", to: "fine", kind: "payload", delay: 0.6 }],
        marks: [{ x: 144, y: 160, text: "같은 256번이면 표면 근처가 더 촘촘", tone: "accent", anchor: "middle" }],
        highlight: ["fine"],
      },
      takeaway: "정확해진 만큼 **픽셀당 256번**이 느린 이유로 남습니다",
      narration: "픽셀 하나에 coarse 64번과 fine 192번, 모두 256번의 망 질의가 듭니다. 같은 256번을 고르게 쓸 때보다 표면 근처가 촘촘하지만 질의 횟수는 줄지 않습니다.",
      mentions: ["coarse 64번", "fine 192번", "픽셀 하나"],
    },
  ],
};
