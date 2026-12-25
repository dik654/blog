import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "./grow.ts";

/**
 * 본문 대응: rack-math(그림 E, 광이 스위치 값을 넘는 순간).
 * 공유 숫자: 800G 64포트 스위치 1대 → 스위치 쪽 800G 모듈 64 + 반대편 400G 모듈 128 = 192개.
 * 값 비율(스위치 1 기준): 공급자 상표 광 약 4.9, 호환 광 약 0.9, 상표 구리 분기 약 0.6, 호환 구리 분기 약 0.1.
 */
const NODES: readonly ShortNode[] = [
  { id: "sw", label: "800G 스위치", role: "64포트 · 값 1", x: C[0], y: R[0], tone: "accent" },
  { id: "m8", label: "800G 모듈", role: "스위치 쪽 64개", x: C[0], y: R[1] },
  { id: "m4", label: "400G 모듈", role: "서버 쪽 128개", x: C[1], y: R[1] },
  { id: "brand", label: "상표 광", role: "스위치의 약 4.9배", x: C[0], y: R[2], tone: "warn" },
  { id: "comp", label: "호환 광", role: "스위치의 약 0.9배", x: C[1], y: R[2], tone: "store" },
  { id: "cu", label: "구리 분기", role: "0.1~0.6배", x: C[0], y: R[3], tone: "store" },
];
const EDGES: readonly ShortEdge[] = [
  { from: "sw", to: "m8", label: "포트마다" },
  { from: "m8", to: "m4" },
  { from: "m4", to: "brand", dir: "none", dashed: true },
  { from: "brand", to: "comp" },
  { from: "brand", to: "cu", dashed: true },
];

export const RACK_SHORT: ShortExplainerSpec = {
  id: "dcnet-optics-vs-switch",
  tag: "랙 계산 · AI 랙의 광",
  question: "800G 스위치 한 대를 광으로 채우면 스위치 값의 몇 배가 들까?",
  scenes: [
    {
      label: "스위치",
      title: "800G 64포트 스위치 한 대가 기준입니다",
      subtitle: "이 값을 1로 둡니다",
      diagram: grow(NODES, EDGES, 2, {}),
      takeaway: "**800G 스위치** 한 대의 값을 1로 둡니다",
      narration: "64포트짜리 스위치 한 대의 값을 1로 두고, 포트마다 800G 모듈이 붙으니 그 수부터 세어 봅니다.",
      mentions: ["800G 스위치", "64포트", "800G 모듈"],
    },
    {
      label: "모듈 수",
      title: "포트 64개가 모듈 192개가 됩니다",
      subtitle: "64 + 128",
      diagram: grow(NODES, EDGES, 3, { pulses: [{ from: "sw", to: "m8", kind: "payload" }], marks: [{ x: 144, y: 136, text: "64 + 128", anchor: "middle" }] }),
      takeaway: "64포트가 **64 + 128**개 모듈을 부릅니다",
      narration: "800G 포트마다 스위치 쪽에 800G 모듈이 하나, 반대편에 400G 모듈이 둘 붙으므로 64 더하기 128개가 됩니다.",
      mentions: ["800G 모듈", "400G 모듈", "64 + 128"],
    },
    {
      label: "상표 광",
      title: "상표 광으로 채우면 스위치의 약 5배",
      subtitle: "표시가 기준",
      diagram: grow(NODES, EDGES, 4, { highlight: ["brand"] }),
      takeaway: "상표 광은 스위치 값의 **약 4.9배**입니다",
      narration: "상표 광 모듈 192개를 합하면 스위치 값의 약 4.9배라서, 이 랙에서는 스위치보다 모듈이 훨씬 큰 항목입니다.",
      mentions: ["상표 광", "약 4.9배"],
    },
    {
      label: "호환",
      title: "호환 광으로 바꾸면 약 1배로 줄어듭니다",
      subtitle: "지원 정책 확인이 전제입니다",
      diagram: grow(NODES, EDGES, 5, { highlight: ["comp"] }),
      takeaway: "호환 광으로 바꾸면 **약 0.9배**로 줄어듭니다",
      narration: "같은 규격의 호환 광으로 바꾸면 스위치 값의 약 0.9배까지 내려가지만, 공급자가 호환 모듈을 지원하는지는 따로 확인해야 합니다.",
      mentions: ["호환 광", "약 0.9배"],
    },
    {
      label: "구리",
      title: "같은 랙은 구리 분기로 잇습니다",
      subtitle: "랙 배치가 케이블 예산을 정합니다",
      diagram: grow(NODES, EDGES, 6, { highlight: ["cu"] }),
      takeaway: "케이블 예산은 **랙 배치**가 정합니다",
      narration: "같은 랙이나 옆 랙은 구리 분기 케이블로 이으면 스위치 값의 0.1배에서 0.6배로 끝나고, 광은 그보다 먼 거리에만 씁니다.",
      mentions: ["구리 분기", "0.1"],
    },
  ],
};
