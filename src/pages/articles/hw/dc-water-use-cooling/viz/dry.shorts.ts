import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/** 본문 대응: dry. 건식·증발식·단열 냉각이 식힐 수 있는 바닥 온도. */
export const DRY_HEAD_SHORT: ShortExplainerSpec = {
  id: "dcw-dry",
  tag: "물 사용량",
  question: "바람으로만 식히면?",
  scenes: [
    {
      label: "건식",
      title: "건식 냉각기는 바깥 공기로 관 속 물을 식힌다",
      subtitle: "물이 줄지 않음",
      diagram: {
        nodes: [N("pipe", "관 속 물", "닫혀 있음", C[0], R[0]), N("dry", "건식 냉각기", "물 소비 0", C[1], R[0], "accent"), N("limit", "건구 온도", "식힘의 바닥", C[1], R[1], "warn")],
        edges: [{ from: "pipe", to: "dry" }, { from: "dry", to: "limit" }],
        pulses: [{ from: "pipe", to: "dry", kind: "payload" }],
        highlight: ["dry", "limit"],
      },
      takeaway: "바닥은 바깥 **건구 온도**다",
      narration: "건식 냉각기는 자동차 라디에이터처럼 관 속 물을 바깥 공기로 식혀 물이 줄지 않는다. 대신 건구 온도 아래로는 못 내려간다.",
      mentions: ["건식 냉각기", "건구 온도", "관 속 물"],
    },
    {
      label: "습구",
      title: "증발식은 더 낮은 습구 온도 근처까지 내린다",
      subtitle: "습구 온도 < 건구 온도",
      diagram: {
        nodes: [N("dry", "건구 온도", "건식의 바닥", C[0], R[0], "muted"), N("wet", "습구 온도", "증발식 근처", C[1], R[0], "accent"), N("tower", "증발식", "물을 씀", C[1], R[1])],
        edges: [{ from: "dry", to: "wet" }, { from: "tower", to: "wet" }],
        marks: [{ x: 70, y: 100, text: "습구가 더 낮다", tone: "muted" }],
        highlight: ["wet"],
      },
      takeaway: "**습구 온도** 근처는 물을 써야 내려간다",
      narration: "증발식 냉각은 습구 온도 근처까지 내릴 수 있다. 습구 온도는 건구 온도보다 낮아서 한여름 낮의 차이가 생긴다.",
      mentions: ["습구 온도", "건구 온도", "증발식"],
    },
    {
      label: "단열",
      title: "단열 냉각은 더운 날에만 물을 뿌린다",
      subtitle: "일반 원리, 사례 수치는 확인 못함",
      diagram: {
        nodes: [N("air", "흡입 공기", "더운 날", C[0], R[0], "warn"), N("spray", "물 분무", "그날만", C[1], R[0], "accent"), N("dry", "건식 냉각기", "평소엔 건식", C[1], R[1])],
        edges: [{ from: "air", to: "spray" }, { from: "spray", to: "dry" }],
        pulses: [{ from: "spray", to: "dry", kind: "payload" }],
        highlight: ["spray"],
      },
      takeaway: "물을 쓰는 시간을 **줄일 뿐** 없애지 못한다",
      narration: "단열 냉각은 건식 냉각기 앞에서 흡입 공기에 물을 뿌려 더운 날에만 물을 쓴다. 쓰는 시간을 줄이는 것이지 없애는 것은 아니다.",
      mentions: ["건식 냉각기", "흡입 공기", "물"],
    },
  ],
};
