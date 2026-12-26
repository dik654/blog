import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/** 본문 대응: cost. 건설비 숫자는 센 범위를 먼저 읽는다. */
export const COST_HEAD_SHORT: ShortExplainerSpec = {
  id: "cx-cost",
  tag: "공사 일정",
  question: "MW당 얼마일까?",
  scenes: [
    {
      label: "환산",
      title: "W당 1달러는 MW당 100만 달러다",
      subtitle: "싱가포르 14.5달러/W",
      diagram: {
        nodes: [N("w", "W당 값", "14.5달러", C[0], R[0]), N("mw", "MW당 값", "1,450만 달러", C[1], R[0], "accent"), N("sc", "센 범위", "시설 건설비", C[1], R[1])],
        edges: [{ from: "w", to: "mw" }, { from: "mw", to: "sc", dir: "none" }],
        pulses: [{ from: "w", to: "mw", kind: "payload" }],
        highlight: ["mw"],
      },
      takeaway: "**MW당 값**은 곱하기만 하면 된다",
      narration: "W당 값 14.5달러에 100만 W를 곱하면 MW당 1,450만 달러다. 한 컨설팅 업체 지수의 시설 건설비다.",
      mentions: ["W당 값", "MW당", "시설 건설비"],
    },
    {
      label: "다른 범위",
      title: "1,130만 달러는 골조·기본 설비만 센다",
      subtitle: "shell & core, 2026 전망",
      diagram: {
        nodes: [N("w", "시설 건설비", "1,450만", C[0], R[0], "muted"), N("mw", "shell·core", "1,130만", C[1], R[0], "accent"), N("sc", "임차인 설비", "별도", C[1], R[1], "warn")],
        edges: [{ from: "w", to: "mw", dir: "none" }, { from: "mw", to: "sc", dir: "none" }],
        highlight: ["mw"],
      },
      takeaway: "**범위**가 다르면 비교하지 않는다",
      narration: "shell·core는 건물과 기본 설비만 센 평균이라 시설 건설비와 비교할 수 없다. 임차인 설비는 AI용이 MW당 최대 2,500만 달러로 별도다.",
      mentions: ["shell·core", "시설 건설비", "임차인 설비"],
    },
    {
      label: "합산",
      title: "11.3 + 25 = 36.3은 산술일 뿐이다",
      subtitle: "한 건물의 값이 아님",
      diagram: {
        nodes: [N("w", "평균 전망", "11.3", C[0], R[0]), N("mw", "상한", "25", C[1], R[0], "warn"), N("sc", "합 36.3", "근거 아님", C[1], R[1], "muted")],
        edges: [{ from: "w", to: "sc", dir: "none" }, { from: "mw", to: "sc", dir: "none" }],
        highlight: ["sc"],
      },
      takeaway: "**합**은 한 건물의 값이 아니다",
      narration: "평균 전망 11.3에 상한 25를 더하면 36.3 백만 달러/MW지만 서로 다른 범위를 더한 값이라 근거로 쓰지 않는다.",
      mentions: ["평균 전망", "상한", "36.3"],
    },
  ],
};
