import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/** 본문 대응: tradeoff. 물을 아끼는 값을 치르는 곳. */
export const TRADE_HEAD_SHORT: ShortExplainerSpec = {
  id: "dcw-trade",
  tag: "물 사용량",
  question: "물을 아끼면 누가 낼까?",
  scenes: [
    {
      label: "전기",
      title: "증발이 하던 일을 팬과 냉동기가 한다",
      subtitle: "PUE가 오른다",
      diagram: {
        nodes: [N("off", "증발 없음", "물 아낌", C[0], R[0], "accent"), N("fan", "팬과 냉동기", "전력으로 냉각", C[1], R[0]), N("pue", "PUE", "오른다", C[1], R[1], "warn")],
        edges: [{ from: "off", to: "fan" }, { from: "fan", to: "pue" }],
        pulses: [{ from: "off", to: "fan", kind: "payload" }],
        highlight: ["pue"],
      },
      takeaway: "먼저 **전력**으로 값을 치른다",
      narration: "물을 안 쓰면 증발이 공짜로 하던 일을 팬과 냉동기가 전기로 한다. 전력을 더 써서 PUE가 오른다.",
      mentions: ["팬과 냉동기", "PUE", "전력"],
    },
    {
      label: "더운 날",
      title: "가장 더운 날에는 보조 설비를 둔다",
      subtitle: "Fairwater 설명은 공급자 자료",
      diagram: {
        nodes: [N("fan", "연중 대부분", "외기로 충분", C[0], R[0]), N("hot", "더운 날", "보조 필요", C[1], R[0], "warn"), N("help", "보조 설비", "물을 씀", C[1], R[1], "accent")],
        edges: [{ from: "fan", to: "hot" }, { from: "hot", to: "help" }],
        pulses: [{ from: "hot", to: "help", kind: "payload" }],
        highlight: ["help"],
      },
      takeaway: "**더운 날**의 보조를 남겨 둔다",
      narration: "연중 대부분 건식으로 충분해도 더운 날에는 보조 설비가 필요하다. Fairwater는 그날만 물을 쓴다고 설명한다(공급자 자료).",
      mentions: ["더운 날", "보조 설비"],
    },
    {
      label: "지역",
      title: "어느 쪽이 이득인지는 지역이 정한다",
      subtitle: "물값, 전기값, 수자원 사정",
      diagram: {
        nodes: [N("fan", "물 부족 지역", "물 아낌", C[0], R[0], "accent"), N("grid", "전기 빠듯", "반대일 수 있음", C[1], R[0], "store"), N("help", "선택", "숫자만으론 못 함", C[1], R[1])],
        edges: [{ from: "fan", to: "help" }, { from: "grid", to: "help" }],
        highlight: ["help"],
      },
      takeaway: "이 글의 숫자만으로는 **선택**을 가리지 못한다",
      narration: "물 부족 지역에서는 전기를 더 써도 물을 줄이는 쪽이 낫고, 전기 빠듯한 곳은 반대일 수 있다. 선택은 지역 사정까지 봐야 한다.",
      mentions: ["물 부족 지역", "전기 빠듯", "선택"],
    },
  ],
};
