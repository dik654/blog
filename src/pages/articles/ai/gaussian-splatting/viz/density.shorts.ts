import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #density — 조각 수를 바꾸는 규칙. 값은 원 논문 보고(2026-12-24 재확인): 100스텝마다 점검, 위치 경사 평균 임계 0.0002, 쪼갤 때 크기 ÷1.6,
 * 3000스텝마다 불투명도를 0 근처로, 색 차수는 1000스텝마다 하나씩 연다. 전체 3만 스텝.
 */
const GRAD: ShortNode = { id: "grad", label: "위치 경사", role: "100스텝마다 점검", x: C[0], y: R[0], tone: "store" };
const LIMIT: ShortNode = { id: "limit", label: "임계 0.0002", role: "넘으면 후보", x: C[0], y: R[1], tone: "accent" };
const CLONE: ShortNode = { id: "clone", label: "복제", role: "작은 조각", x: C[1], y: R[1], tone: "accent" };
const SPLIT: ShortNode = { id: "split", label: "쪼개기", role: "큰 조각, 크기 ÷1.6", x: C[0], y: R[2], tone: "accent" };
const COUNT = (tone: ShortNode["tone"]): ShortNode => ({ id: "count", label: "조각 수", role: "늘고 줄어듦", x: C[0], y: R[3], tone });
const PRUNE: ShortNode = { id: "prune", label: "삭제", role: "불투명도 ≈ 0", x: C[1], y: R[2], tone: "warn" };
const RESET: ShortNode = { id: "reset", label: "전부 투명하게", role: "3000스텝마다", x: C[1], y: R[3], tone: "warn" };

export const GAUSSIAN_DENSITY_SHORT: ShortExplainerSpec = {
  id: "gaussian-density",
  tag: "가우시안 스플래팅",
  question: "조각이 모자란 곳은 어떻게 알까?",
  scenes: [
    {
      label: "신호",
      title: "계속 움직이고 싶어 하는 조각이 신호입니다",
      subtitle: "위치 경사의 평균 크기",
      diagram: { nodes: [GRAD, COUNT("muted")], highlight: ["grad"] },
      takeaway: "학습이 조각을 계속 옮기려 하면 **위치 경사**가 큽니다",
      narration: "렌더 결과가 사진과 다를 때 학습은 조각의 화면 위치를 옮기려 하고, 그 경사의 평균 크기가 큰 조각은 그곳에 조각이 모자란다는 신호입니다.",
      mentions: ["위치 경사"],
    },
    {
      label: "기준",
      title: "경사가 0.0002를 넘으면 후보입니다",
      subtitle: "100스텝마다 한 번 점검",
      diagram: { nodes: [GRAD, LIMIT, COUNT("muted")], edges: [{ from: "grad", to: "limit", label: "비교" }], highlight: ["limit"] },
      takeaway: "**임계 0.0002**를 넘는 조각만 늘릴 후보입니다",
      narration: "100스텝마다 조각의 위치 경사 평균을 임계 0.0002와 비교해 넘는 조각만 개수를 늘릴 후보로 고릅니다.",
      mentions: ["임계 0.0002"],
    },
    {
      label: "복제",
      title: "작은 조각은 복사해서 경사 쪽으로 옮깁니다",
      subtitle: "덜 채워진 곳",
      diagram: { nodes: [GRAD, LIMIT, CLONE, COUNT("muted")], edges: [{ from: "grad", to: "limit" }, { from: "limit", to: "clone" }], pulses: [{ from: "limit", to: "clone", kind: "payload" }], highlight: ["clone"] },
      takeaway: "작은 조각은 **복제**해 빈 곳을 채웁니다",
      narration: "후보가 작은 조각이면 영역을 덜 채운 것이라 같은 조각을 하나 더 만들어 경사가 가리키는 쪽으로 옮깁니다.",
      mentions: ["복제"],
    },
    {
      label: "쪼개기",
      title: "큰 조각은 둘로 쪼개 크기를 1.6으로 나눕니다",
      subtitle: "큰 얼룩 하나가 세부를 뭉갠 곳",
      diagram: { nodes: [GRAD, LIMIT, CLONE, SPLIT, COUNT("store")], edges: [{ from: "grad", to: "limit" }, { from: "limit", to: "clone" }, { from: "limit", to: "split", label: "크면" }, { from: "split", to: "count", label: "늘어남" }], pulses: [{ from: "limit", to: "split", kind: "payload" }], highlight: ["split"] },
      takeaway: "큰 조각은 **쪼개기**로 세부를 살립니다",
      narration: "후보가 큰 조각이면 얼룩 하나가 세부를 뭉갠 것이라 둘로 쪼개고 각각의 크기를 1.6으로 나눕니다. 복제와 쪼개기가 조각 수를 늘립니다.",
      mentions: ["쪼개기", "복제"],
    },
    {
      label: "정리",
      title: "투명해진 조각은 지우고 가끔 전부 투명하게 되돌립니다",
      subtitle: "떠다니는 조각을 청소",
      diagram: { nodes: [GRAD, LIMIT, CLONE, SPLIT, COUNT("store"), PRUNE, RESET], edges: [{ from: "grad", to: "limit" }, { from: "limit", to: "clone" }, { from: "limit", to: "split" }, { from: "split", to: "count" }, { from: "reset", to: "prune", label: "투명해짐" }], highlight: ["prune", "reset"] },
      takeaway: "**삭제**와 **전부 투명하게**가 쓸모없는 조각을 치웁니다",
      narration: "불투명도가 거의 0인 조각은 삭제하고, 3000스텝마다 모든 불투명도를 0 근처로 내려 필요한 조각만 다시 불투명해지게 하면 카메라 앞에 떠다니는 조각이 남지 못합니다.",
      mentions: ["삭제", "전부 투명하게"],
    },
  ],
};
