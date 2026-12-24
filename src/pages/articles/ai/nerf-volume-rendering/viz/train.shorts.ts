import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: training(학습 한 스텝). 숫자: 한 스텝의 광선 4096개, 학습 10만~30만 스텝 1~2일(V100 한 장)은 NeRF 논문이 보고한 값(저자 평가).
 */
export const NERF_TRAIN_SHORT: ShortExplainerSpec = {
  id: "nerf-training-step",
  tag: "NeRF · 학습",
  question: "NeRF는 한 장면을 어떻게 학습하나?",
  scenes: [
    {
      label: "사진",
      title: "재료는 이 장면의 사진과 포즈뿐입니다",
      subtitle: "포즈가 알려진 사진 수십~수백 장",
      diagram: {
        nodes: [
          { id: "photos", label: "사진들", role: "포즈가 알려짐", x: C[0], y: R[0], tone: "store" },
          { id: "scene", label: "한 장면", role: "다른 장면은 안 씀", x: C[1], y: R[0], tone: "muted" },
          { id: "pose", label: "카메라 포즈", role: "사진마다 하나", x: C[0], y: R[1], tone: "base" },
        ],
        edges: [{ from: "pose", to: "photos" }],
        highlight: ["photos"],
      },
      takeaway: "사진들이 **이 장면**의 데이터셋 전부입니다",
      narration: "포즈가 알려진 사진들 수십에서 수백 장이 재료입니다. 다른 장면의 데이터는 쓰지 않습니다.",
      mentions: ["사진들"],
    },
    {
      label: "광선",
      title: "한 스텝에 픽셀 4096개를 무작위로 뽑습니다",
      subtitle: "논문 설정",
      diagram: {
        nodes: [
          { id: "photos", label: "사진들", x: C[0], y: R[0], tone: "base" },
          { id: "rays", label: "광선 4096개", role: "무작위 픽셀", x: C[1], y: R[0], tone: "accent" },
          { id: "pose", label: "카메라 포즈", x: C[0], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "photos", to: "rays" }, { from: "pose", to: "rays" }],
        pulses: [{ from: "photos", to: "rays", kind: "request" }],
        highlight: ["rays"],
      },
      takeaway: "사진 전체가 아니라 **광선 4096개**로 배웁니다",
      narration: "학습 사진들에서 픽셀 4096개를 무작위로 뽑고, 픽셀마다 그 픽셀을 지나는 광선 4096개를 만듭니다.",
      mentions: ["사진들", "광선 4096개"],
    },
    {
      label: "렌더",
      title: "지금의 망으로 그 광선들의 색을 그립니다",
      subtitle: "표본마다 망에 묻고 가중치로 합성",
      diagram: {
        nodes: [
          { id: "photos", label: "사진들", x: C[0], y: R[0], tone: "base" },
          { id: "rays", label: "광선 4096개", x: C[1], y: R[0], tone: "base" },
          { id: "render", label: "렌더한 색", role: "망 + 합성", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "photos", to: "rays" }, { from: "rays", to: "render" }],
        pulses: [{ from: "rays", to: "render", kind: "payload" }],
        highlight: ["render"],
      },
      takeaway: "렌더 과정이 전부 **미분 가능**합니다",
      narration: "광선 4096개마다 표본 위치를 망에 묻고 앞 글의 합성식으로 섞어 렌더한 색을 얻습니다. 이 계산이 모두 미분 가능해야 학습이 됩니다.",
      mentions: ["광선 4096개", "렌더한 색"],
    },
    {
      label: "비교",
      title: "실제 픽셀과의 제곱 오차가 손실입니다",
      subtitle: "렌더한 색 ↔ 사진의 색",
      diagram: {
        nodes: [
          { id: "photos", label: "사진들", x: C[0], y: R[0], tone: "base" },
          { id: "rays", label: "광선 4096개", x: C[1], y: R[0], tone: "base" },
          { id: "render", label: "렌더한 색", x: C[1], y: R[1], tone: "base" },
          { id: "real", label: "실제 색", role: "사진의 픽셀", x: C[0], y: R[1], tone: "store" },
          { id: "loss", label: "제곱 오차", role: "손실", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "photos", to: "rays" }, { from: "rays", to: "render" }, { from: "render", to: "loss" }, { from: "real", to: "loss" }],
        pulses: [{ from: "real", to: "loss", kind: "payload" }],
        highlight: ["real", "loss"],
      },
      takeaway: "정답은 **사진의 픽셀**, 손실은 제곱 오차입니다",
      narration: "렌더한 색과 사진의 실제 색의 차이인 제곱 오차를 손실로 삼습니다. 정답이 사진 자체라서 별도의 3D 정답이 필요 없습니다.",
      mentions: ["렌더한 색", "실제 색", "제곱 오차"],
    },
    {
      label: "갱신",
      title: "오차를 역전파해 망의 가중치를 고칩니다",
      subtitle: "10만~30만 번 반복, 1~2일",
      diagram: {
        nodes: [
          { id: "render", label: "렌더한 색", x: C[1], y: R[1], tone: "base" },
          { id: "loss", label: "제곱 오차", x: C[0], y: R[2], tone: "base" },
          { id: "upd", label: "가중치 갱신", role: "역전파 + Adam", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "render", to: "loss" }, { from: "loss", to: "upd", dashed: true }],
        pulses: [{ from: "loss", to: "upd", kind: "request" }],
        highlight: ["upd"],
      },
      takeaway: "학습이 끝난 망은 **그 장면만** 압니다",
      narration: "제곱 오차를 거꾸로 전달해 가중치 갱신으로 망을 고치는 과정을 10만에서 30만 번 반복합니다. 논문은 V100 한 장으로 1에서 2일이 걸렸다고 보고했습니다.",
      mentions: ["제곱 오차", "가중치 갱신"],
    },
  ],
};
