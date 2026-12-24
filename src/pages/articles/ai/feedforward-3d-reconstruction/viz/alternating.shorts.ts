import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #alternating — 프레임 안 어텐션과 전체 어텐션을 번갈아 쌓는 구조. 논문 보고(2026-12-24 확인): 기본 24층 쌍, 사진마다 카메라 토큰 1개와 레지스터 토큰 4개, 약 12억 파라미터.
 * 토큰 수 계산(이 글의 가정): 336×518 입력을 패치 14로 자르면 24 × 37 = 888토큰, 사진 100장이면 88,800토큰이 한 어텐션에 들어간다.
 */
const TA: ShortNode = { id: "ta", label: "사진 A 토큰", role: "패치 + 카메라 토큰", x: C[0], y: R[0], tone: "store" };
const TB: ShortNode = { id: "tb", label: "사진 B 토큰", role: "패치 + 카메라 토큰", x: C[1], y: R[0], tone: "store" };
const FRAME: ShortNode = { id: "frame", label: "프레임 안 어텐션", role: "자기 사진끼리", x: C[0], y: R[1], tone: "accent" };
const GLOBAL: ShortNode = { id: "global", label: "전체 어텐션", role: "모든 사진끼리", x: C[1], y: R[1], tone: "accent" };
const REPEAT: ShortNode = { id: "repeat", label: "번갈아 24번", role: "층을 쌓음", x: C[0], y: R[2], tone: "accent" };
const CAM = (tone: ShortNode["tone"]): ShortNode => ({ id: "cam", label: "카메라 헤드", role: "사진당 9개 값", x: C[0], y: R[3], tone });
const PIX = (tone: ShortNode["tone"]): ShortNode => ({ id: "pix", label: "픽셀 헤드", role: "깊이·점 지도", x: C[1], y: R[3], tone });

export const FEEDFORWARD_ALTERNATING_SHORT: ShortExplainerSpec = {
  id: "feedforward-alternating",
  tag: "피드포워드 3D 복원",
  question: "사진 여러 장을 어떻게 한 번에 읽을까?",
  scenes: [
    {
      label: "토큰",
      title: "사진마다 토큰이 되고 카메라 토큰이 하나 붙습니다",
      subtitle: "패치 토큰 + 카메라 토큰",
      diagram: { nodes: [TA, TB, CAM("muted"), PIX("muted")], highlight: ["ta", "tb"] },
      takeaway: "사진을 **토큰**으로 바꿔 카메라 토큰을 덧붙입니다",
      narration: "사진마다 패치 토큰을 만들고 그 사진의 카메라 자세를 담을 카메라 토큰을 하나 덧붙입니다. 이 토큰이 나중에 카메라 헤드의 입력이 됩니다.",
      mentions: ["토큰"],
    },
    {
      label: "안쪽",
      title: "한 사진 안의 토큰끼리 먼저 봅니다",
      subtitle: "사진 한 장의 구조",
      diagram: { nodes: [TA, TB, FRAME, CAM("muted"), PIX("muted")], edges: [{ from: "ta", to: "frame", label: "자기끼리" }], pulses: [{ from: "ta", to: "frame", kind: "request" }], highlight: ["frame"] },
      takeaway: "**프레임 안 어텐션**은 한 사진의 구조를 읽습니다",
      narration: "프레임 안 어텐션 층에서는 한 사진의 토큰끼리만 서로 봅니다. 이 층이 그 사진 안의 모양과 깊이 단서를 정리합니다.",
      mentions: ["프레임 안 어텐션"],
    },
    {
      label: "전체",
      title: "그다음 모든 사진의 토큰이 서로 봅니다",
      subtitle: "사진 사이의 대응",
      diagram: { nodes: [TA, TB, FRAME, GLOBAL, CAM("muted"), PIX("muted")], edges: [{ from: "tb", to: "global", label: "모두" }, { from: "frame", to: "global", dir: "none" }], pulses: [{ from: "tb", to: "global", kind: "request" }], highlight: ["global"] },
      takeaway: "**전체 어텐션**은 사진 사이의 같은 곳을 이어 줍니다",
      narration: "전체 어텐션 층에서는 모든 사진의 모든 토큰이 서로를 보므로, 사진 A의 한 점이 사진 B의 어느 점과 같은지가 여기서 연결됩니다.",
      mentions: ["전체 어텐션"],
    },
    {
      label: "반복",
      title: "두 층을 번갈아 24번 쌓습니다",
      subtitle: "전용 3D 구조는 거의 없습니다",
      diagram: { nodes: [TA, TB, FRAME, GLOBAL, REPEAT, CAM("muted"), PIX("muted")], edges: [{ from: "frame", to: "repeat", label: "다시" }, { from: "frame", to: "global", dir: "none" }], highlight: ["repeat"] },
      takeaway: "**번갈아 24번** 쌓고 3D 지식은 데이터에서 옵니다",
      narration: "프레임 안 층과 전체 층을 번갈아 24번 쌓으면 약 12억 파라미터이고, 3D 지식은 구조가 아니라 정답 3D가 있는 대량의 데이터에서 학습됩니다.",
      mentions: ["번갈아 24번"],
    },
    {
      label: "출력",
      title: "카메라 헤드와 픽셀 헤드가 값을 읽어 냅니다",
      subtitle: "포즈, 깊이, 점 지도",
      diagram: { nodes: [TA, TB, FRAME, GLOBAL, REPEAT, CAM("accent"), PIX("accent")], edges: [{ from: "repeat", to: "cam", label: "카메라 토큰" }, { from: "cam", to: "pix", dir: "none" }, { from: "frame", to: "global", dir: "none" }], pulses: [{ from: "repeat", to: "cam", kind: "payload" }], highlight: ["cam", "pix"] },
      takeaway: "**카메라 헤드**는 사진마다 9개 값, 픽셀 헤드는 깊이와 점 지도를 냅니다",
      narration: "카메라 헤드가 사진마다 회전 4, 이동 3, 시야각 2의 9개 값을 내고, 픽셀 헤드가 깊이 지도와 점 지도를 냅니다. 첫째 사진이 세계 좌표의 기준입니다.",
      mentions: ["카메라 헤드", "픽셀 헤드"],
    },
  ],
};
