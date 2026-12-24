import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: one-ray(광선 하나의 색) → depth-read. 숫자는 ../../nerf-volume-rendering.tsx 머리 주석의 표본 4개 손계산(설명용 가정).
 * 표본 중심 2.25/2.75/3.25/3.75m, σ = 0/0.4/3.0/5.0, δ = 0.5m → α = 0, 0.181, 0.777, 0.918, 도달 비율 T = 1, 1, 0.819, 0.183,
 * 가중치 T·α = 0, 0.181, 0.636, 0.168 → 픽셀 색 (0.63, 0.25, 0.23).
 */
export const NERF_RAY_SHORT: ShortExplainerSpec = {
  id: "nerf-ray-to-color",
  tag: "NeRF · 광선 하나",
  question: "광선 하나는 어떻게 픽셀 색 하나가 되나?",
  scenes: [
    {
      label: "광선",
      title: "픽셀 하나는 광선 하나가 됩니다",
      subtitle: "카메라 중심에서 그 픽셀을 지나는 직선",
      diagram: {
        nodes: [
          { id: "px", label: "픽셀", role: "그릴 자리", x: C[0], y: R[0], tone: "base" },
          { id: "ray", label: "광선", role: "방향이 정해짐", x: C[1], y: R[0], tone: "accent" },
          { id: "cam", label: "카메라 중심", role: "광선의 출발점", x: C[0], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "px", to: "ray" }, { from: "cam", to: "ray" }],
        pulses: [{ from: "px", to: "ray", kind: "request" }],
        highlight: ["ray"],
      },
      takeaway: "먼저 픽셀을 지나는 **광선**을 만듭니다",
      narration: "그리려는 픽셀마다 카메라 중심에서 그 픽셀을 지나는 광선을 만들고, 이 광선 위에서 색을 읽어 오는 것이 NeRF의 렌더입니다.",
      mentions: ["픽셀", "광선"],
    },
    {
      label: "표본",
      title: "광선 위에서 네 곳을 골라 묻습니다",
      subtitle: "2.0~4.0m를 0.5m씩",
      diagram: {
        nodes: [
          { id: "px", label: "픽셀", x: C[0], y: R[0], tone: "base" },
          { id: "ray", label: "광선", x: C[1], y: R[0], tone: "base" },
          { id: "samp", label: "표본 4개", role: "0.5m 간격", x: C[1], y: R[1], tone: "accent" },
          { id: "cam", label: "카메라 중심", x: C[0], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "px", to: "ray" }, { from: "ray", to: "samp" }],
        pulses: [{ from: "ray", to: "samp", kind: "payload" }],
        highlight: ["samp"],
      },
      takeaway: "광선을 **표본 4개**로 쪼갭니다",
      narration: "광선의 2.0미터에서 4.0미터 구간을 0.5미터씩 네 칸으로 나누어 각 칸의 가운데를 표본 4개로 삼습니다.",
      mentions: ["광선", "표본 4개"],
    },
    {
      label: "망에 묻기",
      title: "망이 표본마다 밀도와 색을 답합니다",
      subtitle: "입력은 위치와 보는 방향",
      diagram: {
        nodes: [
          { id: "px", label: "픽셀", x: C[0], y: R[0], tone: "base" },
          { id: "ray", label: "광선", x: C[1], y: R[0], tone: "base" },
          { id: "samp", label: "표본 4개", x: C[1], y: R[1], tone: "base" },
          { id: "mlp", label: "망", role: "위치 + 방향", x: C[0], y: R[1], tone: "accent" },
          { id: "sig", label: "밀도·색 ×4", role: "σ 0·0.4·3·5", x: C[0], y: R[2], tone: "store" },
        ],
        edges: [{ from: "px", to: "ray" }, { from: "ray", to: "samp" }, { from: "samp", to: "mlp" }, { from: "mlp", to: "sig" }],
        pulses: [{ from: "samp", to: "mlp", kind: "request" }, { from: "mlp", to: "sig", kind: "payload", delay: 0.7 }],
        highlight: ["mlp", "sig"],
      },
      takeaway: "표본마다 **밀도 σ와 색 c**를 받습니다(밀도·색 ×4)",
      narration: "표본 4개의 위치와 보는 방향을 망에 물으면 밀도·색 ×4가 돌아옵니다. 가정한 밀도 σ는 표본 순서대로 0, 0.4, 3, 5입니다.",
      mentions: ["표본 4개", "망", "밀도·색 ×4"],
    },
    {
      label: "가중치",
      title: "앞에서 막힌 만큼 뒤의 몫이 줄어듭니다",
      subtitle: "가중치 = 도달 비율 T × 불투명도 α",
      diagram: {
        nodes: [
          { id: "mlp", label: "망", x: C[0], y: R[1], tone: "base" },
          { id: "samp", label: "표본 4개", x: C[1], y: R[1], tone: "base" },
          { id: "sig", label: "밀도·색 ×4", x: C[0], y: R[2], tone: "base" },
          { id: "w", label: "가중치", role: "0·0.18·0.64·0.17", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "samp", to: "mlp" }, { from: "mlp", to: "sig" }, { from: "sig", to: "w" }],
        pulses: [{ from: "sig", to: "w", kind: "payload" }],
        highlight: ["w"],
      },
      takeaway: "밀도가 가장 높아도 **가려지면** 가중치가 작습니다",
      narration: "밀도·색 ×4 중 넷째 표본은 밀도가 가장 높은데도 앞의 벽이 빛을 82퍼센트 막아서 가중치가 0.17뿐입니다. 가려짐이 곱셈 하나로 처리됩니다.",
      mentions: ["가중치", "밀도·색 ×4"],
    },
    {
      label: "색",
      title: "가중치로 색을 섞으면 픽셀 색이 나옵니다",
      subtitle: "C = Σ T·α·c",
      diagram: {
        nodes: [
          { id: "sig", label: "밀도·색 ×4", x: C[0], y: R[2], tone: "base" },
          { id: "w", label: "가중치", x: C[1], y: R[2], tone: "base" },
          { id: "col", label: "픽셀 색", role: "(0.63, 0.25, 0.23)", x: C[1], y: R[3], tone: "store" },
        ],
        edges: [{ from: "sig", to: "w" }, { from: "w", to: "col" }],
        pulses: [{ from: "w", to: "col", kind: "payload" }],
        highlight: ["col"],
      },
      takeaway: "빨간 벽이 지배하고 앞의 안개가 **조금** 섞입니다",
      narration: "가중치 0.18, 0.64, 0.17로 안개의 파랑, 벽의 빨강, 뒤의 초록을 섞으면 빨간 기운이 센 픽셀 색 (0.63, 0.25, 0.23)이 나옵니다.",
      mentions: ["가중치", "픽셀 색"],
    },
    {
      label: "비교",
      title: "실제 사진의 픽셀과 비교해 망을 고칩니다",
      subtitle: "이 비교가 학습의 전부입니다",
      diagram: {
        nodes: [
          { id: "sig", label: "밀도·색 ×4", x: C[0], y: R[2], tone: "base" },
          { id: "w", label: "가중치", x: C[1], y: R[2], tone: "base" },
          { id: "col", label: "픽셀 색", role: "렌더한 값", x: C[1], y: R[3], tone: "base" },
          { id: "real", label: "실제 색", role: "사진의 픽셀", x: C[0], y: R[3], tone: "accent" },
        ],
        edges: [{ from: "sig", to: "w" }, { from: "w", to: "col" }, { from: "real", to: "col", dir: "both", label: "차이" }, { from: "col", to: "sig", dashed: true }],
        pulses: [{ from: "col", to: "sig", kind: "request" }],
        highlight: ["real"],
      },
      takeaway: "렌더한 색과 **실제 색**의 차이가 망으로 돌아갑니다",
      narration: "렌더한 픽셀 색과 사진의 실제 색의 차이를 계산해 거꾸로 전달하면 밀도·색 ×4를 내는 망의 가중치가 고쳐집니다.",
      mentions: ["픽셀 색", "실제 색", "밀도·색 ×4"],
    },
  ],
};
