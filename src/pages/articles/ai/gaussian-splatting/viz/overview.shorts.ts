import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #overview — NeRF와 삼각형 메시 사이를 노리는 방식. 글 머리 큰 그림의 1절 장면을 받아 같은 질문으로 시작한다.
 * 값은 본문에 있는 것만 쓴다: NeRF는 가장 좋은 설정에서 한 장에 십수 초, 삼각형은 빠르지만 사진에서 곧바로 얻기 어렵다.
 */
const NERF = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "nerf", label: "NeRF", role: "화질 좋음, 느림", x: C[0], y: R[0], tone });
const MESH = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "mesh", label: "삼각형 메시", role: "빠름, 얻기 어려움", x: C[1], y: R[1], tone });
const LIST: ShortNode = { id: "list", label: "타원체 목록", role: "함수 대신 저장", x: C[0], y: R[1], tone: "accent" };
const SPLAT: ShortNode = { id: "splat", label: "던져 붙이기", role: "광선 없이", x: C[1], y: R[2], tone: "accent" };
const LEARN: ShortNode = { id: "learn", label: "경사 학습", role: "합성식이 같은 모양", x: C[0], y: R[2], tone: "accent" };
const RAST: ShortNode = { id: "rast", label: "래스터화", role: "있는 곳만 계산", x: C[1], y: R[3], tone: "accent" };

export const GAUSSIAN_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "gaussian-overview",
  tag: "가우시안 스플래팅",
  question: "방 사진을 웹에서 돌려 보려면 무엇이 달라져야 할까?",
  scenes: [
    {
      label: "두 극단",
      title: "NeRF는 느리고 삼각형은 얻기 어렵다",
      subtitle: "사진 수백 장으로 만든 장면",
      diagram: { nodes: [NERF("warn"), MESH("warn")], highlight: ["nerf", "mesh"] },
      takeaway: "화질은 **NeRF**, 속도는 삼각형이 앞선다",
      narration: "NeRF는 픽셀마다 광선을 쏴서 가장 좋은 설정에서 한 장을 그리는 데 십수 초가 걸린다. 삼각형 메시는 매우 빠르지만 사진에서 곧바로 얻기 어렵다.",
      mentions: ["NeRF"],
    },
    {
      label: "목록",
      title: "장면을 함수가 아니라 타원체 목록으로 저장한다",
      subtitle: "반투명한 3D 가우시안",
      diagram: { nodes: [NERF(), MESH(), LIST], edges: [{ from: "nerf", to: "list", label: "대신" }], highlight: ["list"] },
      takeaway: "신경망 대신 **타원체 목록**을 저장한다",
      narration: "3D 가우시안 스플래팅은 원 논문 저자들이 2023년에 제안했고, 장면을 반투명한 타원체의 목록으로 적는다.",
      mentions: ["타원체 목록"],
    },
    {
      label: "던지기",
      title: "광선을 쏘지 않고 타원체를 화면에 던져 붙인다",
      subtitle: "splat은 물감을 튀겨 붙인다는 뜻",
      diagram: { nodes: [NERF(), MESH(), LIST, SPLAT], edges: [{ from: "list", to: "splat" }], pulses: [{ from: "list", to: "splat", kind: "payload" }], highlight: ["splat"] },
      takeaway: "픽셀마다 묻지 않고 조각을 **던져 붙이기**로 그린다",
      narration: "그리는 쪽에서는 빈 공간을 더듬는 광선 대신 타원체를 화면에 한 번씩 던져 붙인다.",
      mentions: ["던져 붙이기"],
    },
    {
      label: "이유",
      title: "합성식이 NeRF와 같은 모양이고 있는 곳만 계산한다",
      subtitle: "학습도 속도도 되는 이유",
      diagram: { nodes: [NERF(), MESH(), LIST, SPLAT, LEARN, RAST], edges: [{ from: "list", to: "splat" }, { from: "splat", to: "learn" }, { from: "splat", to: "rast" }], highlight: ["learn", "rast"] },
      takeaway: "**경사 학습**과 **래스터화**가 둘 다 가능해진다",
      narration: "타원체를 앞에서 뒤로 겹치는 식이 NeRF의 합성식과 같은 모양이라 사진과 비교해 경사 하강으로 고칠 수 있다. 조각이 있는 곳만 계산하므로 GPU가 원래 잘하는 래스터화에도 맞는다.",
      mentions: ["경사 학습", "래스터화"],
    },
  ],
};
