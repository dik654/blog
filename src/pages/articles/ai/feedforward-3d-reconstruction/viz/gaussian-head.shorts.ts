import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #gaussians — 픽셀 하나가 가우시안 하나를 내고, 정답 3D 없이 다른 시점의 사진으로 학습하는 흐름.
 * 숫자(이 글의 가정): 사진 8장 × 512 × 512 = 2,097,152개 가우시안. 깊이 d의 픽셀 (u, v)는 X = (u − cx)·d/f 로 위치가 정해진다.
 */
const PIX: ShortNode = { id: "pix", label: "픽셀", role: "(u, v)", x: C[0], y: R[0], tone: "store" };
const RAY: ShortNode = { id: "ray", label: "광선", role: "카메라에서 픽셀로", x: C[1], y: R[0], tone: "accent" };
const DEPTH: ShortNode = { id: "depth", label: "깊이 분포", role: "후보마다 확률", x: C[1], y: R[1], tone: "accent" };
const GAUSS: ShortNode = { id: "gauss", label: "가우시안", role: "픽셀 하나에 하나", x: C[1], y: R[2], tone: "accent" };
const REND: ShortNode = { id: "rend", label: "다른 시점 렌더", role: "예측한 사진", x: C[0], y: R[2], tone: "accent" };
const REAL = (tone: ShortNode["tone"]): ShortNode => ({ id: "real", label: "실제 프레임", role: "정답은 이 사진", x: C[0], y: R[3], tone });
const LOSS: ShortNode = { id: "loss", label: "차이", role: "학습 신호", x: C[1], y: R[3], tone: "warn" };

export const FEEDFORWARD_GAUSSIAN_SHORT: ShortExplainerSpec = {
  id: "feedforward-gaussian",
  tag: "피드포워드 3D 복원",
  question: "정답 3D 없이 가우시안을 내는 망은 어떻게 배울까?",
  scenes: [
    {
      label: "광선",
      title: "픽셀 하나가 광선 하나를 정합니다",
      subtitle: "카메라에서 그 픽셀로",
      diagram: { nodes: [PIX, RAY, REAL("muted")], edges: [{ from: "pix", to: "ray", dir: "none" }], highlight: ["ray"] },
      takeaway: "픽셀 하나마다 **광선**이 정해집니다",
      narration: "입력 사진의 픽셀 하나는 카메라에서 그 픽셀로 향하는 광선 하나를 정하고, 3D 점은 이 광선 위 어딘가에 놓입니다.",
      mentions: ["광선"],
    },
    {
      label: "깊이",
      title: "광선 위 어디인지는 깊이 분포로 냅니다",
      subtitle: "한 값이 아니라 후보마다 확률",
      diagram: { nodes: [PIX, RAY, DEPTH, REAL("muted")], edges: [{ from: "pix", to: "ray", dir: "none" }, { from: "ray", to: "depth", label: "후보" }], pulses: [{ from: "ray", to: "depth", kind: "payload" }], highlight: ["depth"] },
      takeaway: "**깊이 분포**에서 위치를 뽑아 지역 최소에 갇히는 일을 줄입니다",
      narration: "위치를 한 값으로 직접 회귀하면 학습이 지역 최소에 갇히기 쉬워서, 깊이 후보마다의 확률 분포를 내고 거기서 위치를 뽑습니다.",
      mentions: ["깊이 분포"],
    },
    {
      label: "조각",
      title: "그 자리에 가우시안 하나를 놓습니다",
      subtitle: "크기, 회전, 불투명도, 색도 함께",
      diagram: { nodes: [PIX, RAY, DEPTH, GAUSS, REAL("muted")], edges: [{ from: "pix", to: "ray", dir: "none" }, { from: "ray", to: "depth" }, { from: "depth", to: "gauss", label: "뽑기" }], pulses: [{ from: "depth", to: "gauss", kind: "payload" }], highlight: ["gauss"] },
      takeaway: "픽셀마다 **가우시안** 하나가 놓입니다",
      narration: "뽑은 깊이에 크기, 회전, 불투명도, 색 계수를 가진 가우시안 하나를 놓습니다. 사진 8장 512×512면 2,097,152개로 장면 하나의 조각 수와 비슷합니다.",
      mentions: ["가우시안"],
    },
    {
      label: "렌더",
      title: "다른 시점에서 그려 실제 사진과 맞춰 봅니다",
      subtitle: "정답 3D가 필요 없습니다",
      diagram: { nodes: [PIX, RAY, DEPTH, GAUSS, REND, REAL("store")], edges: [{ from: "pix", to: "ray", dir: "none" }, { from: "ray", to: "depth" }, { from: "depth", to: "gauss" }, { from: "gauss", to: "rend", dir: "forward" }, { from: "rend", to: "real", label: "비교" }], pulses: [{ from: "rend", to: "real", kind: "payload" }], highlight: ["rend", "real"] },
      takeaway: "정답은 같은 장면을 다른 곳에서 찍은 **실제 프레임**입니다",
      narration: "예측한 가우시안으로 다른 시점 렌더를 하고 그 시점의 실제 프레임과 비교하므로, 영상 데이터만 있으면 정답 3D 없이 학습할 수 있습니다.",
      mentions: ["실제 프레임", "다른 시점 렌더"],
    },
    {
      label: "신호",
      title: "렌더와 실제 사진의 차이가 학습 신호입니다",
      subtitle: "역전파가 깊이 분포까지 닿습니다",
      diagram: { nodes: [PIX, RAY, DEPTH, GAUSS, REND, REAL("store"), LOSS], edges: [{ from: "pix", to: "ray", dir: "none" }, { from: "ray", to: "depth" }, { from: "depth", to: "gauss" }, { from: "gauss", to: "rend" }, { from: "rend", to: "real" }, { from: "real", to: "loss", dir: "forward" }], highlight: ["loss"] },
      takeaway: "**차이**를 줄이는 방향으로 망 전체가 고쳐집니다",
      narration: "렌더와 실제 프레임의 차이가 학습 신호가 되어 가우시안을 내는 망 전체를 고치고, 장면마다 최적화하던 일을 가중치 안에 미리 배워 둡니다.",
      mentions: ["차이"],
    },
  ],
};
