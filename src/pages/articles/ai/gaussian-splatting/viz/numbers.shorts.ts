import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #numbers — 원 논문 Mip-NeRF 360 데이터 표(3만 스텝 가우시안 27.21 · 41분 33초 · 134 FPS · 734MB,
 * Mip-NeRF 360 27.69 · 48시간 · 0.06 FPS · 8.6MB). 배율은 2,880 ÷ 41.55 ≈ 69, 134 ÷ 0.06 ≈ 2,200, 734 ÷ 8.6 ≈ 85. 저자들이 보고한 값이다.
 */
const TRAIN: ShortNode = { id: "train", label: "학습", role: "41분 33초", x: C[0], y: R[0], tone: "accent" };
const RENDER: ShortNode = { id: "render", label: "렌더", role: "134 FPS", x: C[1], y: R[1], tone: "accent" };
const BASE: ShortNode = { id: "base", label: "Mip-NeRF 360", role: "48시간, 0.06 FPS", x: C[0], y: R[2], tone: "muted" };
const GAIN: ShortNode = { id: "gain", label: "빨라진 정도", role: "약 69배, 2,200배", x: C[1], y: R[2], tone: "accent" };
const COST: ShortNode = { id: "cost", label: "저장", role: "734MB, 약 85배", x: C[0], y: R[3], tone: "warn" };

export const GAUSSIAN_NUMBERS_SHORT: ShortExplainerSpec = {
  id: "gaussian-numbers",
  tag: "가우시안 스플래팅",
  question: "논문 표의 세 숫자는 무엇과 견주어 읽을까?",
  scenes: [
    {
      label: "가우시안",
      title: "3만 스텝 가우시안은 41분 33초에 134 FPS다",
      subtitle: "GPU 한 장, PSNR 27.21",
      diagram: { nodes: [TRAIN, RENDER], highlight: ["train", "render"] },
      takeaway: "학습 **41분 33초**, 렌더 134 FPS다",
      narration: "원 논문 표에서 3만 스텝 가우시안은 PSNR 27.21, 학습 41분 33초, 렌더 134 FPS다. 표의 수치는 저자들이 보고한 값이다.",
      mentions: ["학습", "렌더"],
    },
    {
      label: "비교 대상",
      title: "가장 좋은 NeRF는 48시간에 0.06 FPS다",
      subtitle: "Mip-NeRF 360, PSNR 27.69",
      diagram: { nodes: [TRAIN, RENDER, BASE], highlight: ["base"] },
      takeaway: "같은 줄 안의 **Mip-NeRF 360**과만 조건이 같다",
      narration: "비교 대상은 학습 48시간, 렌더 0.06 FPS인 Mip-NeRF 360이다. 극단적으로 느리고 좋은 설정이라 Instant-NGP(Big)처럼 다른 줄과 견줄 때는 배율이 달라진다.",
      mentions: ["Mip-NeRF 360"],
    },
    {
      label: "배율",
      title: "학습은 약 69배, 렌더는 약 2,200배 빠르다",
      subtitle: "2,880 ÷ 41.55, 134 ÷ 0.06",
      diagram: { nodes: [TRAIN, RENDER, BASE, GAIN], edges: [{ from: "base", to: "gain" }], highlight: ["gain"] },
      takeaway: "**빨라진 정도**는 학습 약 69배, 렌더 약 2,200배다",
      narration: "48시간은 2,880분이라 2,880 ÷ 41.55로 약 69배이고, 134 ÷ 0.06으로 렌더는 약 2,200배다. 화질은 PSNR이 0.48 낮은 정도로 비슷하다.",
      mentions: ["빨라진 정도"],
    },
    {
      label: "대가",
      title: "저장은 734MB로 약 85배 크다",
      subtitle: "734 ÷ 8.6",
      diagram: { nodes: [TRAIN, RENDER, BASE, GAIN, COST], edges: [{ from: "gain", to: "cost" }], highlight: ["cost"] },
      takeaway: "빨라진 대신 **저장**이 약 85배 크다",
      narration: "조각 목록이 신경망 가중치(8.6MB)보다 훨씬 커서 734 ÷ 8.6, 약 85배다. 학습 중 GPU 메모리도 큰 장면에서 20GB를 넘을 수 있다고 논문이 적었다.",
      mentions: ["저장"],
    },
  ],
};
