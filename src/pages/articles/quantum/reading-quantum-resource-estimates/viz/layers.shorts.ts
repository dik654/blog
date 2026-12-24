import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: layers·walk. 2025년 RSA-2048 추정서의 값(저자 보고): 논리 1,537개(1,280+131+126), 거리 25, 논리당 1,352·430, 합계 897,864, 주기 1 µs.
 */
export const RESOURCE_LAYERS_SHORT: ShortExplainerSpec = {
  id: "resource-three-layers",
  tag: "자원 추정",
  question: "추정서의 큐비트 수는 어떻게 만들어질까?",
  scenes: [
    {
      label: "알고리즘",
      title: "첫 층은 논리 큐비트와 Toffoli입니다",
      subtitle: "하드웨어와 무관합니다",
      diagram: {
        nodes: [{ id: "alg", label: "알고리즘 층", role: "논리 1,537개, Toffoli 65억", x: C[0], y: R[0], w: 284, tone: "accent" }],
        marks: [{ x: 144, y: 130, text: "회로의 크기", tone: "muted", anchor: "middle" }],
        highlight: ["alg"],
      },
      takeaway: "**알고리즘 층**은 회로의 크기를 셉니다",
      narration: "2025년 추정서의 첫 층은 논리 큐비트 1,537개와 Toffoli 65억 개입니다. 장치와 상관없이 회로를 세면 나오는 숫자입니다.",
      mentions: ["알고리즘 층"],
    },
    {
      label: "정정",
      title: "둘째 층이 논리를 물리로 바꿉니다",
      subtitle: "거리 25, 논리당 1,352와 430",
      diagram: {
        nodes: [
          { id: "alg", label: "알고리즘 층", role: "논리 1,537개, Toffoli 65억", x: C[0], y: R[0], w: 284, tone: "muted" },
          { id: "ecc", label: "오류 정정 층", role: "논리 1개당 물리 큐비트 1,352·430개", x: C[0], y: R[1], w: 284, tone: "accent" },
        ],
        edges: [{ from: "alg", to: "ecc", label: "환산" }],
        pulses: [{ from: "alg", to: "ecc", kind: "payload" }],
        highlight: ["ecc"],
      },
      takeaway: "**오류 정정 층**이 논리를 물리 큐비트로 바꿉니다",
      narration: "거리 25의 일반 패치는 논리 하나에 1,352개이고, 쉬는 큐비트를 묶어 저장하면 약 430개입니다. 이 층이 부호와 배치를 고릅니다.",
      mentions: ["오류 정정 층"],
    },
    {
      label: "구역",
      title: "계산과 공장 구역도 더합니다",
      subtitle: "7×18 = 126패치",
      diagram: {
        nodes: [
          { id: "ecc", label: "오류 정정 층", role: "논리 1개당 물리 큐비트 1,352·430개", x: C[0], y: R[0], w: 284, tone: "muted" },
          { id: "zone", label: "계산·공장 구역", role: "7×18패치 = 물리 큐비트 170,352개", x: C[0], y: R[1], w: 284, tone: "accent" },
        ],
        edges: [{ from: "ecc", to: "zone", label: "+" }],
        highlight: ["zone"],
      },
      takeaway: "**계산·공장 구역**이 17만 개를 더합니다",
      narration: "격자 수술과 매직 상태 공급이 일어나는 구역은 126패치, 물리 큐비트 170,352개입니다.",
      mentions: ["계산·공장 구역"],
    },
    {
      label: "합계",
      title: "합치면 약 90만 개입니다",
      subtitle: "550,400 + 177,112 + 170,352",
      diagram: {
        nodes: [
          { id: "zone", label: "계산·공장 구역", role: "7×18패치 = 물리 큐비트 170,352개", x: C[0], y: R[0], w: 284, tone: "muted" },
          { id: "sum", label: "물리 큐비트", role: "합계 897,864", x: C[0], y: R[1], w: 284, tone: "accent" },
        ],
        edges: [{ from: "zone", to: "sum", label: "+" }],
        pulses: [{ from: "zone", to: "sum", kind: "payload" }],
        marks: [{ x: 144, y: 150, text: "논문 표기는 100만 미만", tone: "muted", anchor: "middle" }],
        highlight: ["sum"],
      },
      takeaway: "합계 **물리 큐비트**는 897,864개입니다",
      narration: "쉬는 입력 550,400, 활성 177,112, 구역 170,352를 더하면 897,864이고 논문은 이를 100만 미만으로 적었습니다.",
      mentions: ["물리 큐비트"],
    },
    {
      label: "시간",
      title: "하드웨어 가정이 벽시계 시간을 정합니다",
      subtitle: "주기 1 µs, 반응 10 µs",
      diagram: {
        nodes: [
          { id: "sum", label: "물리 큐비트", role: "합계 897,864", x: C[0], y: R[0], w: 284, tone: "muted" },
          { id: "hw", label: "하드웨어 가정 층", role: "주기 1 µs, 반응 10 µs", x: C[0], y: R[1], w: 284, tone: "accent" },
          { id: "time", label: "실행 시간", role: "한 번 12.07시간, 총 4.96일", x: C[0], y: R[2], w: 284, tone: "warn" },
        ],
        edges: [{ from: "sum", to: "hw" }, { from: "hw", to: "time" }],
        pulses: [{ from: "hw", to: "time", kind: "request" }],
        highlight: ["hw", "time"],
      },
      takeaway: "**하드웨어 가정 층**이 4.96일을 정합니다",
      narration: "주기 1 마이크로초와 반응 10 마이크로초라는 가정이 있어야 실행 시간이 한 번 12시간, 실패를 넣은 총 4.96일이 나옵니다. 가정이 틀리면 시간이 통째로 바뀝니다.",
      mentions: ["하드웨어 가정 층", "실행 시간"],
    },
  ],
};
