import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "../../dc-network-equipment-field-guide/viz/grow.ts";

/**
 * 본문 대응: price-distance(그림 E, 속도·거리·구리에 따른 배수). 값은 2026-12-25 판매 목록의 표시가에서 계산한 배수.
 * 공유 숫자: 상표 대 직판 호환 25G SR 50~90배 -> 800G SR8 약 4배, 100G SR4 -> LR4 상표 약 1.4배, 400G DR4 -> LR4 상표 약 1.9배, 호환 DAC 9~15배.
 */
const NODES: readonly ShortNode[] = [
  { id: "brand", label: "상표 모듈", role: "값 1로 둠", x: C[0], y: R[0], tone: "accent" },
  { id: "compat", label: "호환 모듈", role: "배수만큼 쌈", x: C[1], y: R[0], tone: "store" },
  { id: "speed", label: "속도가 오르면", role: "90배에서 4배", x: C[0], y: R[1] },
  { id: "dist", label: "거리가 늘면", role: "상표 1.4~1.9배", x: C[1], y: R[1] },
  { id: "dac", label: "구리 DAC", role: "호환 9~15배", x: C[0], y: R[2], tone: "store" },
  { id: "rule", label: "랙 안은 구리", role: "랙 밖은 광", x: C[1], y: R[2], tone: "warn" },
];
const EDGES: readonly ShortEdge[] = [
  { from: "brand", to: "compat" },
  { from: "brand", to: "speed", dir: "none" },
  { from: "compat", to: "dist", dir: "none" },
  { from: "speed", to: "dac", dir: "none", dashed: true },
  { from: "dac", to: "rule" },
];

export const PRICE_SHORT: ShortExplainerSpec = {
  id: "oc-price",
  tag: "값 · 속도와 거리",
  question: "광 모듈 값은 속도와 거리가 늘 때 어떻게 움직일까?",
  scenes: [
    {
      label: "기준",
      title: "상표 값을 1로 두고 호환 값을 견줍니다",
      subtitle: "2026-12-25 판매 목록의 표시가, 직판 호환사 한 곳",
      diagram: grow(NODES, EDGES, 2, { pulses: [{ from: "brand", to: "compat", kind: "request" }], marks: [{ x: 144, y: 110, text: "같은 규격, 같은 날", anchor: "middle", tone: "muted" }, { x: 144, y: 190, text: "달러 대신 배수로", anchor: "middle", tone: "muted" }] }),
      takeaway: "**호환 모듈**은 상표 모듈보다 몇 배 쌉니다",
      narration: "달러 값은 하루 만에 낡으므로 공급자 상표 모듈 값을 1로 놓고 직판 호환 모듈을 배수로만 비교하는데, 같은 규격에서 몇 배에서 수십 배까지 쌌습니다.",
      mentions: ["상표 모듈", "호환 모듈", "배수"],
    },
    {
      label: "속도",
      title: "속도가 오를수록 배수는 줄고 절대액은 큽니다",
      subtitle: "25G SR 50~90배, 800G SR8 약 4배",
      diagram: grow(NODES, EDGES, 3, { highlight: ["speed"] }),
      takeaway: "속도가 오르면 배수가 **90배에서 4배**로 줄어듭니다",
      narration: "속도가 오르면 상표와 호환의 차이가 90배에서 4배로 줄어드는데, 25G SR은 50배에서 90배였고 800G SR8은 약 4배이며 대신 모듈 한 개의 값 자체는 훨씬 커집니다.",
      mentions: ["속도가 오르면", "90배에서 4배"],
    },
    {
      label: "거리",
      title: "같은 속도에서 거리를 늘리면 한 자릿수 배입니다",
      subtitle: "상표 안에서 SR4 → LR4, DR4 → LR4",
      diagram: grow(NODES, EDGES, 4, { highlight: ["dist"] }),
      takeaway: "거리를 늘리면 상표 값이 **1.4~1.9배**가 됩니다",
      narration: "거리가 늘면 상표 값은 1.4~1.9배가 됩니다. 100G는 SR4에서 LR4로, 400G는 DR4에서 LR4로 바꿀 때이고, 거리 때문에 두 자릿수 배로 뛰지는 않습니다.",
      mentions: ["거리가 늘면", "1.4~1.9배"],
    },
    {
      label: "구리",
      title: "구리 DAC는 호환 쪽 배수도 큽니다",
      subtitle: "25G와 100G, 직판 호환 대 상표",
      diagram: grow(NODES, EDGES, 5, { highlight: ["dac"] }),
      takeaway: "**구리 DAC**의 호환 배수는 9~15배입니다",
      narration: "25G와 100G 구리 DAC는 직판 호환이 9~15배 싸서, 선 수가 많은 서버 링크일수록 이 차이가 총액에 쌓입니다.",
      mentions: ["구리 DAC", "9~15배"],
    },
    {
      label: "원칙",
      title: "그래서 랙 안은 구리, 랙 밖은 광입니다",
      subtitle: "배치가 케이블 예산을 정합니다",
      diagram: grow(NODES, EDGES, 6, { highlight: ["rule"] }),
      takeaway: "**랙 안은 구리**, 랙 밖은 광으로 시작합니다",
      narration: "같은 랙과 옆 랙은 구리로 잇고 그 밖은 광으로 잇는다는 규칙이 값의 구조에서 그대로 나오며, 어디에 무엇을 놓느냐가 케이블 예산을 정합니다.",
      mentions: ["랙 안은 구리", "랙 밖은 광"],
    },
  ],
};
