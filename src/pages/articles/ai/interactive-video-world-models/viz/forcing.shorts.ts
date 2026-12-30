import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: forcing(차례로 내는 것과 확산을 섞는 방법은 학습 때 보는 과거로 갈린다).
 * 표의 세 방식(교사 강제, 프레임별 잡음, 자기 강제)을 학습 때 과거와 쓸 때 과거의 틈으로 나란히 보인다. 수치는 없다.
 */
export const FORCING_SHORT: ShortExplainerSpec = {
  id: "interactive-video-forcing",
  tag: "영상 월드 모델 · 과거 쓰기",
  question: "학습 때 보는 과거와 쓸 때의 과거가 다르면 무슨 일이 생길까?",
  scenes: [
    {
      label: "쓸 때",
      title: "쓸 때의 과거는 모델이 만든 프레임이다",
      subtitle: "세 방식이 공통으로 맞닥뜨리는 상황",
      diagram: {
        nodes: [
          { id: "use", label: "쓸 때 과거", role: "모델이 만든 것", x: C[0], y: R[0], tone: "store" },
          { id: "model", label: "모델", role: "다음 프레임", x: C[1], y: R[0], tone: "base" },
          { id: "next", label: "다음 프레임", role: "다시 과거가 됨", x: C[0], y: R[1], w: 284, tone: "accent" },
        ],
        edges: [{ from: "use", to: "model" }, { from: "model", to: "next" }],
        pulses: [{ from: "use", to: "model", kind: "payload" }, { from: "model", to: "next", kind: "payload", delay: 0.6 }],
        highlight: ["use"],
      },
      takeaway: "학습 때 무엇을 봤느냐가 **갈림길**이다",
      narration: "모델을 쓸 때 과거 프레임은 앞서 직접 그린 화면이다. 지금 만드는 다음 프레임도 한 단계 뒤에는 과거가 된다. 학습할 때 과거 프레임으로 무엇을 보여 주는지에 따라 세 방식이 갈린다.",
      mentions: ["쓸 때 과거", "모델", "다음 프레임"],
    },
    {
      label: "교사 강제",
      title: "학습 때 깨끗한 진짜 프레임을 준다",
      subtitle: "쓸 때와 입력이 다르다",
      diagram: {
        nodes: [
          { id: "train", label: "학습 때 과거", role: "깨끗한 진짜", x: C[0], y: R[0], tone: "base" },
          { id: "use", label: "쓸 때 과거", role: "자기 프레임", x: C[1], y: R[0], tone: "warn" },
          { id: "res", label: "입력이 다름", role: "뒤로 갈수록 뭉개짐", x: C[0], y: R[1], w: 284, tone: "warn" },
        ],
        edges: [{ from: "train", to: "res" }, { from: "use", to: "res" }],
        pulses: [{ from: "use", to: "res", kind: "payload" }],
        highlight: ["train", "res"],
      },
      takeaway: "배운 입력과 쓰는 입력이 **어긋난다**",
      narration: "학습 때 과거 프레임으로 실제 영상을 준다. 쓸 때 과거 프레임은 앞에서 직접 그린 화면이다. 이렇게 입력이 다르면 뒤로 갈수록 화면이 뭉개질 수 있다.",
      mentions: ["학습 때 과거", "쓸 때 과거"],
    },
    {
      label: "프레임별 잡음",
      title: "프레임마다 다른 세기의 잡음을 끼운다",
      subtitle: "잡음이 섞인 과거 프레임도 보고 배운다",
      diagram: {
        nodes: [
          { id: "train", label: "학습 때 과거", role: "잡음 낀 진짜", x: C[0], y: R[0], tone: "accent" },
          { id: "use", label: "쓸 때 과거", role: "약한 잡음", x: C[1], y: R[0], tone: "base" },
          { id: "res", label: "남는 문제", role: "과거 자체는 여전히 진짜", x: C[0], y: R[1], w: 284, tone: "warn" },
        ],
        edges: [{ from: "train", to: "res" }, { from: "use", to: "res" }],
        pulses: [{ from: "train", to: "res", kind: "payload" }],
        highlight: ["train", "res"],
      },
      takeaway: "더 오래 버티지만 **진짜 과거**만 본 것이다",
      narration: "학습 때 과거 프레임마다 다른 잡음을 섞어 불완전한 입력에도 익숙해지게 한다. 그래도 남는 문제는 잡음을 섞기 전의 화면이 여전히 실제 영상이라는 점이다.",
      mentions: ["학습 때 과거", "남는 문제"],
    },
    {
      label: "자기 강제",
      title: "모델이 직접 이어 만든 프레임을 과거로 쓴다",
      subtitle: "학습이 쓸 때와 같은 과정이 된다",
      diagram: {
        nodes: [
          { id: "train", label: "학습 때 과거", role: "자기가 만든 것", x: C[0], y: R[0], tone: "store" },
          { id: "use", label: "쓸 때 과거", role: "자기 프레임", x: C[1], y: R[0], tone: "base" },
          { id: "loss", label: "손실", role: "영상 전체가 진짜 분포와 같게", x: C[0], y: R[1], w: 284, tone: "accent" },
        ],
        edges: [{ from: "train", to: "use" }, { from: "train", to: "loss" }],
        pulses: [{ from: "train", to: "loss", kind: "payload" }],
        highlight: ["train", "loss"],
      },
      takeaway: "자기 강제는 학습 때 과거가 **쓸 때와 같다**",
      narration: "자기 강제는 학습 중에도 프레임을 하나씩 만들어 이어 가고 그 자기 프레임을 학습 때 과거로 쓴다. 손실은 프레임별이 아니라 만든 영상 전체에 건다.",
      mentions: ["학습 때 과거", "손실"],
    },
    {
      label: "비용",
      title: "대가는 굴리며 배우는 학습 비용이다",
      subtitle: "차례로 해야 해서 병렬이 어렵다",
      diagram: {
        nodes: [
          { id: "seq", label: "차례로 학습", role: "프레임을 하나씩", x: C[0], y: R[0], tone: "warn" },
          { id: "cut", label: "비용 줄이기", role: "몇 스텝 확산 · 기울기 일부", x: C[0], y: R[1], w: 284, tone: "store" },
        ],
        edges: [{ from: "seq", to: "cut" }],
        pulses: [{ from: "seq", to: "cut", kind: "request" }],
        highlight: ["seq", "cut"],
      },
      takeaway: "입력이 맞는 학습의 값은 **더 느린 학습**이다",
      narration: "자기 강제는 매 학습 스텝에서 프레임을 차례로 학습해야 해서 병렬 학습보다 느리다. 논문은 몇 스텝만 쓰는 확산과 일부 기울기만 전하는 방법으로 비용 줄이기에 나선다.",
      mentions: ["차례로 학습", "비용 줄이기"],
    },
  ],
};
