import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: small-case(가정한 달력). 숫자는 ../../dc-construction-commissioning.tsx 머리 주석의 공유 숫자:
 * 인허가·설계 0~9개월, 변압기 발주 4개월째·납기 24개월(가정) → 도착 28개월째, 골조·설비 공사는 20개월째 끝, 결선 2개월 + 시운전 4개월 → 34개월.
 * 발주를 0개월로 당기면 도착 24 → 결선 26 → 시운전 끝 30개월.
 */
export const CONSTRUCTION_CRITICAL_PATH_SHORT: ShortExplainerSpec = {
  id: "dc-cx-path",
  tag: "공사 일정",
  question: "건물은 20개월에 끝나는데 왜 가동은 34개월일까?",
  scenes: [
    {
      label: "설계",
      title: "인허가와 설계가 먼저 9개월을 씁니다",
      subtitle: "달력은 모두 설명용 가정",
      diagram: {
        nodes: [{ id: "plan", label: "인허가·설계", role: "0~9개월", x: C[0], y: R[0], w: 284, tone: "accent" }],
        marks: [{ x: 144, y: 72, text: "설계가 끝나기 전에", anchor: "middle" }, { x: 144, y: 96, text: "발주를 시작합니다", anchor: "middle", tone: "muted" }],
        highlight: ["plan"],
      },
      takeaway: "**인허가·설계**는 0~9개월을 씁니다(가정)",
      narration: "공사의 첫 구간은 인허가와 설계로, 이 달력에서는 0~9개월입니다. 설계가 다 끝나기를 기다리면 뒤의 일정이 모두 밀리므로 일부 장비는 앞서 주문합니다.",
      mentions: ["인허가·설계", "0~9개월"],
    },
    {
      label: "발주",
      title: "변압기는 4개월째에 주문합니다",
      subtitle: "납기 24개월은 가정입니다",
      diagram: {
        nodes: [
          { id: "plan", label: "인허가·설계", role: "0~9개월", x: C[0], y: R[0], tone: "muted" },
          { id: "order", label: "변압기 발주", role: "4개월째", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "plan", to: "order" }],
        pulses: [{ from: "plan", to: "order", kind: "payload" }],
        marks: [{ x: 144, y: 72, text: "납기 24개월(가정) → 28개월째 도착", anchor: "middle" }, { x: 144, y: 96, text: "공개 자료는 주 단위 납기를 주지 않음", anchor: "middle", tone: "muted" }],
        highlight: ["order"],
      },
      takeaway: "**변압기 발주** 4개월째, 납기 24개월이면 28개월째 도착",
      narration: "설계 도중인 4개월째에 변압기를 주문하고 납기를 24개월로 가정하면 28개월째에 현장에 옵니다. 공개 자료에서 주 단위 납기를 확인하지 못해 이 값은 가정입니다.",
      mentions: ["변압기 발주", "4개월째", "28개월째"],
    },
    {
      label: "시공",
      title: "건물과 설비 공사는 20개월에 끝납니다",
      subtitle: "골조 6~16개월, 설비 12~20개월",
      diagram: {
        nodes: [
          { id: "plan", label: "인허가·설계", role: "0~9개월", x: C[0], y: R[0], tone: "muted" },
          { id: "order", label: "변압기 발주", role: "4개월째", x: C[1], y: R[0], tone: "muted" },
          { id: "build", label: "골조·설비", role: "20개월", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "plan", to: "build" }],
        pulses: [{ from: "plan", to: "build", kind: "payload" }],
        marks: [{ x: 144, y: 148, text: "골조와 설비가 겹쳐", anchor: "middle" }, { x: 144, y: 172, text: "20개월에 끝남", anchor: "middle", tone: "muted" }],
        highlight: ["build"],
      },
      takeaway: "**골조·설비**는 20개월에 끝납니다",
      narration: "골조는 6개월에서 16개월, 설비 설치는 12개월에서 20개월로 겹쳐 돌려 20개월에 끝납니다. 변압기가 제때 왔다면 곧바로 시운전으로 넘어갈 일정입니다.",
      mentions: ["골조·설비", "20개월"],
    },
    {
      label: "도착",
      title: "변압기는 28개월째에야 옵니다",
      subtitle: "건물이 8개월을 기다립니다",
      diagram: {
        nodes: [
          { id: "order", label: "변압기 발주", role: "4개월째", x: C[0], y: R[0], tone: "muted" },
          { id: "build", label: "골조·설비", role: "20개월", x: C[1], y: R[0], tone: "muted" },
          { id: "arrive", label: "변압기 도착", role: "28개월째", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "order", to: "arrive", label: "24개월" }],
        pulses: [{ from: "order", to: "arrive", kind: "payload" }],
        marks: [{ x: 144, y: 148, text: "건물은 20개월 → 28개월", anchor: "middle" }, { x: 144, y: 172, text: "8개월을 기다림", anchor: "middle", tone: "muted" }],
        highlight: ["arrive"],
      },
      takeaway: "**변압기 도착**이 8개월 늦어 건물이 기다립니다",
      narration: "건물이 20개월에 끝나도 변압기는 28개월째에 도착하므로 8개월 동안 전기를 넣을 수 없습니다. 이 구간이 전체 일정을 정하는 줄기입니다.",
      mentions: ["변압기 도착", "28개월째"],
    },
    {
      label: "시운전",
      title: "결선 2개월과 시운전 4개월을 더하면 34개월입니다",
      subtitle: "28 + 2 + 4 = 34",
      diagram: {
        nodes: [
          { id: "arrive", label: "변압기 도착", role: "28개월째", x: C[0], y: R[0], tone: "muted" },
          { id: "build", label: "골조·설비", role: "20개월", x: C[1], y: R[0], tone: "muted" },
          { id: "cx", label: "결선·시운전", role: "34개월", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "arrive", to: "cx", label: "2+4개월" }],
        pulses: [{ from: "arrive", to: "cx", kind: "payload" }],
        marks: [{ x: 144, y: 148, text: "기준 24개월보다", anchor: "middle" }, { x: 144, y: 172, text: "10개월 늦음", anchor: "middle", tone: "accent" }],
        highlight: ["cx"],
      },
      takeaway: "**결선·시운전**이 끝나는 때는 34개월입니다",
      narration: "도착한 변압기를 결선하는 데 2개월, 시운전에 4개월을 더하면 34개월이고, 20개월에 건물이 끝났다면 24개월이었을 일정보다 10개월 늦습니다.",
      mentions: ["결선·시운전", "34개월"],
    },
    {
      label: "조기 발주",
      title: "발주를 4개월 당기면 4개월이 줄어듭니다",
      subtitle: "도착 24개월째, 완료 30개월째",
      diagram: {
        nodes: [
          { id: "early", label: "조기 발주", role: "0개월째", x: C[0], y: R[0], tone: "accent" },
          { id: "cx", label: "결선·시운전", role: "~30개월", x: C[1], y: R[0] },
        ],
        edges: [{ from: "early", to: "cx" }],
        pulses: [{ from: "early", to: "cx", kind: "payload" }],
        marks: [{ x: 144, y: 72, text: "34개월이 30개월로, 4개월 단축", anchor: "middle" }, { x: 144, y: 96, text: "납기가 줄기라 주문 시점이 가동일을 정함", anchor: "middle", tone: "muted" }],
        highlight: ["early"],
      },
      takeaway: "**조기 발주**로 34개월이 30개월이 됩니다",
      narration: "0개월째에 주문하면 24개월째에 도착해 결선 2개월과 시운전 4개월을 거쳐 30개월째에 끝나고, 앞당긴 4개월만큼 줄어듭니다. 그래서 주요 장비는 설계가 끝나기 전에 주문합니다.",
      mentions: ["조기 발주", "30개월"],
    },
  ],
};
