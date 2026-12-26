import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/** 본문 대응: overview. 랙 전력 숫자 셋이 각각 무엇의 값인지. */
export const RACK_HEAD_SHORT: ShortExplainerSpec = {
  id: "dch-rack",
  tag: "랙 직류 배전",
  question: "랙 전력은 얼마일까?",
  scenes: [
    {
      label: "흔한 랙",
      title: "시설에서 가장 흔한 랙은 4~5kW였다",
      subtitle: "Uptime 2026 설문, 679곳",
      diagram: {
        nodes: [N("common", "흔한 랙", "4~5kW 28%", C[0], R[0], "accent"), N("big", "30kW 넘는 곳", "24%", C[1], R[1])],
        edges: [{ from: "common", to: "big", dir: "none" }],
        highlight: ["common"],
      },
      takeaway: "**흔한 랙**은 4~5kW다",
      narration: "Uptime 설문에서 흔한 랙은 4~5kW로 28%였다. 30kW 넘는 랙이 있다는 곳은 24%였다.",
      mentions: ["흔한 랙", "30kW 넘는"],
    },
    {
      label: "최신 제품",
      title: "NVL72 랙 하나는 약 120kW다",
      subtitle: "엔비디아 가이드의 제품 한 대 값",
      diagram: {
        nodes: [N("common", "흔한 랙", "4~5kW 28%", C[0], R[0], "muted"), N("nvl", "NVL72", "약 120kW", C[1], R[0], "accent"), N("big", "30kW 넘는 곳", "24%", C[1], R[1], "muted")],
        edges: [{ from: "common", to: "nvl", dir: "none" }],
        marks: [{ x: 70, y: 100, text: "다른 질문의 값", tone: "muted" }],
        highlight: ["nvl"],
      },
      takeaway: "**NVL72**의 값은 제품 한 대의 값이다",
      narration: "NVL72 한 대는 약 120kW다. 시설의 흔한 랙과 최신 제품 한 대를 한 줄에 놓으면 과장이 된다.",
      mentions: ["NVL72", "흔한 랙"],
    },
    {
      label: "계획",
      title: "공급자는 1MW 랙 계획을 말한다",
      subtitle: "Kyber 2027년, 구글 2030년 전 500kW 초과",
      diagram: {
        nodes: [N("nvl", "NVL72", "약 120kW", C[0], R[0], "muted"), N("kyber", "Kyber", "1MW 이상", C[1], R[0], "accent"), N("goog", "구글 전망", "500kW 초과", C[1], R[1], "store")],
        edges: [{ from: "nvl", to: "kyber" }, { from: "kyber", to: "goog", dir: "none" }],
        pulses: [{ from: "nvl", to: "kyber", kind: "payload" }],
        highlight: ["kyber", "goog"],
      },
      takeaway: "**계획**과 지금의 값은 다른 숫자다",
      narration: "엔비디아는 Kyber 랙이 1MW 이상 IT 랙을 지원한다고 하고, 구글 전망은 2030년 전에 500kW를 넘는 수요다. 둘 다 공급자의 말이자 계획이다.",
      mentions: ["Kyber", "구글 전망"],
    },
  ],
};
