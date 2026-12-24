import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #tiles — 한 프레임을 그리는 순서. 1920×1080을 16×16 타일로 나누면 120 × 68 = 8,160칸.
 * 조각 300만 개가 평균 4칸에 닿는다고 가정하면 키 12,000,000개를 한 번에 정렬한다(설명용 가정).
 * 순서는 원 논문의 서술을 따랐고 정렬은 조각 단위다. 원 논문 보고: 134 FPS(Mip-NeRF 360 장면, A6000) ≈ 프레임당 7.5ms.
 */
const G: ShortNode = { id: "g", label: "3D 조각", role: "300만 개", x: C[0], y: R[0], tone: "store" };
const E: ShortNode = { id: "e", label: "화면 타원", role: "투영한 결과", x: C[1], y: R[0], tone: "accent" };
const TILE: ShortNode = { id: "tile", label: "16×16 타일", role: "8,160칸", x: C[1], y: R[1], tone: "accent" };
const KEY: ShortNode = { id: "key", label: "(타일, 깊이)", role: "조각마다 여러 개", x: C[0], y: R[1], tone: "accent" };
const SORT: ShortNode = { id: "sort", label: "정렬 한 번", role: "1,200만 개 키", x: C[0], y: R[2], tone: "accent" };
const BLEND: ShortNode = { id: "blend", label: "앞에서 뒤로", role: "타일별 합성", x: C[1], y: R[2], tone: "accent" };
const OUT = (tone: ShortNode["tone"]): ShortNode => ({ id: "out", label: "픽셀 색", role: "한 프레임", x: C[1], y: R[3], tone });
const STOP: ShortNode = { id: "stop", label: "멈춤", role: "남은 빛 0.02", x: C[0], y: R[3], tone: "store" };

export const GAUSSIAN_FRAME_SHORT: ShortExplainerSpec = {
  id: "gaussian-frame",
  tag: "가우시안 스플래팅",
  question: "300만 조각을 7ms 안에 어떻게 그릴까?",
  scenes: [
    {
      label: "투영",
      title: "3D 조각을 화면에 던져 타원으로 만듭니다",
      subtitle: "조각이 있는 곳만 계산합니다",
      diagram: { nodes: [G, E, OUT("muted")], edges: [{ from: "g", to: "e" }], pulses: [{ from: "g", to: "e", kind: "payload", label: "투영" }], highlight: ["e"] },
      takeaway: "광선을 쏘지 않고 조각을 **화면 타원**으로 만듭니다",
      narration: "픽셀마다 광선을 쏘는 대신 조각 300만 개를 한 번씩 화면에 투영해 타원으로 만듭니다. 조각이 닿지 않는 빈 곳은 계산하지 않습니다.",
      mentions: ["화면 타원", "투영"],
    },
    {
      label: "타일",
      title: "화면을 16×16 타일로 나눕니다",
      subtitle: "1920×1080이면 8,160칸",
      diagram: { nodes: [G, E, TILE, OUT("muted")], edges: [{ from: "g", to: "e" }, { from: "e", to: "tile", label: "닿는 칸" }], highlight: ["tile"] },
      takeaway: "화면을 **16×16 타일**로 나누고 타원이 닿는 칸을 구합니다",
      narration: "화면을 16×16 픽셀 타일로 나누면 1920×1080에서 8,160칸이고, 타원마다 자기가 닿는 칸을 구합니다.",
      mentions: ["16×16 타일", "닿는 칸"],
    },
    {
      label: "키",
      title: "닿는 타일마다 (타일, 깊이) 키를 만듭니다",
      subtitle: "평균 4칸에 닿으면 1,200만 개",
      diagram: { nodes: [G, E, TILE, KEY, OUT("muted")], edges: [{ from: "g", to: "e" }, { from: "e", to: "tile" }, { from: "tile", to: "key" }], highlight: ["key"] },
      takeaway: "조각이 닿는 칸마다 **(타일, 깊이)** 키 하나가 생깁니다",
      narration: "조각이 평균 4칸에 닿는다고 가정하면 키가 1,200만 개이고, 각 키는 타일 번호와 깊이를 한 숫자에 담습니다.",
      mentions: ["(타일, 깊이)"],
    },
    {
      label: "정렬",
      title: "키 전체를 한 번에 정렬합니다",
      subtitle: "픽셀마다 따로 정렬하지 않습니다",
      diagram: { nodes: [G, E, TILE, KEY, SORT, OUT("muted")], edges: [{ from: "g", to: "e" }, { from: "e", to: "tile" }, { from: "tile", to: "key" }, { from: "key", to: "sort", label: "섞인 키" }], pulses: [{ from: "key", to: "sort", kind: "payload" }], highlight: ["sort"] },
      takeaway: "**정렬 한 번**으로 타일별 앞뒤 순서가 모두 정해집니다",
      narration: "섞인 키 1,200만 개를 GPU에서 한 번만 정렬하면 타일끼리 묶이고 각 타일 안에서는 가까운 조각이 앞에 옵니다. 픽셀 200만 개가 따로 정렬하는 일은 없습니다.",
      mentions: ["정렬 한 번", "섞인 키"],
    },
    {
      label: "합성",
      title: "타일마다 앞에서 뒤로 색을 쌓습니다",
      subtitle: "NeRF와 같은 합성식",
      diagram: { nodes: [G, E, TILE, KEY, SORT, BLEND, OUT("accent")], edges: [{ from: "g", to: "e" }, { from: "e", to: "tile" }, { from: "tile", to: "key" }, { from: "key", to: "sort" }, { from: "sort", to: "blend" }, { from: "blend", to: "out", label: "색 쌓기" }], pulses: [{ from: "blend", to: "out", kind: "payload" }], highlight: ["blend"] },
      takeaway: "타일마다 **앞에서 뒤로** 반투명하게 색을 쌓습니다",
      narration: "타일 하나를 스레드 블록 하나가 맡아 정렬된 목록을 앞에서 뒤로 훑으며 색 쌓기를 합니다. 합성식은 NeRF 글의 식과 같은 모양입니다.",
      mentions: ["앞에서 뒤로", "색 쌓기"],
    },
    {
      label: "멈춤",
      title: "빛이 거의 막히면 그 픽셀은 멈춥니다",
      subtitle: "뒤 조각은 보지 않습니다",
      diagram: { nodes: [G, E, TILE, KEY, SORT, BLEND, OUT("base"), STOP], edges: [{ from: "g", to: "e" }, { from: "e", to: "tile" }, { from: "tile", to: "key" }, { from: "key", to: "sort" }, { from: "sort", to: "blend" }, { from: "blend", to: "out" }, { from: "stop", to: "out", dashed: true }], highlight: ["stop"] },
      takeaway: "남은 빛이 거의 없으면 **멈춤**이고 뒤 조각은 건너뜁니다",
      narration: "앞 조각들이 빛을 거의 다 막아 남은 빛이 0.02 정도가 되면 그 픽셀은 멈추고, 그 뒤의 조각은 아무리 많아도 계산하지 않습니다.",
      mentions: ["멈춤"],
    },
  ],
};
