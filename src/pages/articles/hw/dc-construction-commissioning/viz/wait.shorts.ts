import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/** 본문 대응: overview. 건물과 장비 중 늦는 쪽이 불 켜는 날을 정한다. */
export const WAIT_HEAD_SHORT: ShortExplainerSpec = {
  id: "cx-wait",
  tag: "공사 일정",
  question: "불은 왜 안 켜질까?",
  scenes: [
    {
      label: "현장",
      title: "골조와 배관은 거의 끝나 보인다",
      subtitle: "가정한 장면",
      diagram: {
        nodes: [N("frame", "골조·배관", "올라감", C[0], R[0], "accent"), N("room", "전기실", "비어 있음", C[1], R[0], "warn"), N("lamp", "불", "안 켜짐", C[1], R[1])],
        edges: [{ from: "frame", to: "room" }, { from: "room", to: "lamp", dashed: true }],
        highlight: ["room"],
      },
      takeaway: "**전기실** 한 칸이 비어 있다",
      narration: "골조·배관이 다 올라가도 전기실 한 칸이 비면 불이 켜지지 않는다.",
      mentions: ["골조·배관", "전기실", "불"],
    },
    {
      label: "변압기",
      title: "변압기가 오는 중이면 건물은 기다린다",
      subtitle: "장비 주문 시점이 일정을 정한다",
      diagram: {
        nodes: [N("frame", "골조·배관", "올라감", C[0], R[0], "muted"), N("room", "전기실", "비어 있음", C[1], R[0]), N("tr", "변압기", "공장에서 오는 중", C[1], R[1], "warn")],
        edges: [{ from: "frame", to: "room" }, { from: "tr", to: "room" }],
        pulses: [{ from: "tr", to: "room", kind: "payload" }],
        highlight: ["tr"],
      },
      takeaway: "**변압기**가 도착해야 불이 켜진다",
      narration: "전기를 받는 변압기가 공장에서 오는 중이면 건물이 아무리 완성돼도 전기실은 빈 채다.",
      mentions: ["변압기", "전기실"],
    },
    {
      label: "전력 확보",
      title: "설문 응답자의 48%가 전력 확보를 꼽았다",
      subtitle: "건설 컨설팅 업체의 2025년 설문",
      diagram: {
        nodes: [N("frame", "설문 응답", "48%", C[0], R[0], "accent"), N("room", "전력 확보", "일정 최대 장애", C[1], R[0]), N("grid", "계통 연결", "긴 대기", C[1], R[1], "warn")],
        edges: [{ from: "frame", to: "room" }, { from: "room", to: "grid", dir: "none" }],
        highlight: ["room", "grid"],
      },
      takeaway: "응답의 48%가 **전력 확보**를 꼽았다",
      narration: "52개 시장을 조사한 업체의 설문에서 응답자의 48%가 전력 확보를 일정의 가장 큰 장애로 꼽았고, 대표 인터뷰는 계통 연결의 긴 대기를 든다.",
      mentions: ["전력 확보", "계통 연결", "48%"],
    },
  ],
};
