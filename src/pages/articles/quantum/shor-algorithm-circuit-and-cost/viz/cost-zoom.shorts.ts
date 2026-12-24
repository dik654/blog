import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: cost(비용은 거듭제곱 안에 있다). n=2,048, 교재식 세기: 지수 2n비트 × 곱셈 하나 = 덧셈 n번 × 덧셈 하나 = Toffoli n개 → 2n³.
 * 2n³ = 2 × 2,048³ = 17,179,869,184 ≈ 1.7×10¹⁰. 덧셈 하나는 Toffoli n−1개로 센다(2025년 추정서 3.1절).
 */

const PREP: ShortNode = { id: "prep", label: "중첩 준비", role: "지수에 H", x: C[0], y: R[0] };
const POWER = (tone?: ShortNode["tone"]): ShortNode => ({ id: "power", label: "거듭제곱", role: "g의 a제곱", x: C[1], y: R[0], tone: tone ?? "accent" });
const QFT: ShortNode = { id: "qft", label: "QFT", role: "회전 n²/2개", x: C[0], y: R[1], tone: "muted" };
const MULS: ShortNode = { id: "muls", label: "제어 곱셈", role: "지수 비트마다", x: C[1], y: R[1], tone: "accent" };
const ADDS: ShortNode = { id: "adds", label: "덧셈", role: "곱셈당 n번", x: C[1], y: R[2], tone: "accent" };
const TOF: ShortNode = { id: "tof", label: "Toffoli", role: "덧셈당 n개", x: C[0], y: R[2], tone: "accent" };
const TOTAL: ShortNode = { id: "total", label: "합계 2n³", role: "n=2,048이면", x: C[0], y: R[3], tone: "store" };
const REAL: ShortNode = { id: "real", label: "최적화 추정", role: "수십억 개대", x: C[1], y: R[3], tone: "warn" };

export const SHOR_COST_SHORT: ShortExplainerSpec = {
  id: "shor-cost-zoom",
  tag: "Shor의 비용 · 확대해 세기",
  question: "RSA-2048 인수분해의 비용은 회로의 어디서 나올까?",
  scenes: [
    {
      label: "세 덩어리",
      title: "회로는 준비, 거듭제곱, 푸리에 변환 셋입니다",
      subtitle: "비용으로 보면 한쪽으로 쏠립니다",
      diagram: {
        nodes: [PREP, POWER(), QFT],
        edges: [{ from: "prep", to: "power", label: "지수" }, { from: "power", to: "qft" }],
        pulses: [{ from: "prep", to: "power", kind: "payload" }],
        highlight: ["power"],
      },
      takeaway: "비용을 따질 곳은 **거듭제곱**입니다",
      narration: "회로는 지수 칸을 중첩으로 만드는 중첩 준비, 모듈러 거듭제곱, 지수 칸에 거는 QFT의 세 덩어리입니다. QFT는 회전 n 제곱의 절반 개라 싼 편이므로 비용은 거듭제곱에서 따집니다.",
      mentions: ["중첩 준비", "거듭제곱", "QFT"],
    },
    {
      label: "확대",
      title: "거듭제곱 상자를 열면 곱셈이 쌓여 있습니다",
      subtitle: "지수 비트가 1이면 g의 2ᵏ제곱을 곱합니다",
      diagram: {
        nodes: [PREP, POWER(), QFT, MULS],
        edges: [{ from: "prep", to: "power", dir: "none" }, { from: "power", to: "qft", dir: "none" }, { from: "power", to: "muls", label: "확대" }],
        pulses: [{ from: "power", to: "muls", kind: "request" }],
        highlight: ["muls"],
        zoom: { path: ["Shor 회로", "거듭제곱"], origin: { x: 222, y: 25 } },
      },
      takeaway: "지수 비트마다 **제어 곱셈**이 하나씩입니다",
      narration: "거듭제곱 상자를 확대하면 지수의 비트마다 제어 곱셈이 하나씩 있습니다. 그 비트가 1일 때만 g의 2의 k제곱을 곱하는 계산이고, 지수는 2n비트라 곱셈이 2n번입니다.",
      mentions: ["제어 곱셈", "거듭제곱"],
    },
    {
      label: "곱셈",
      title: "곱셈 하나는 n비트 덧셈 n번입니다",
      subtitle: "자릿수마다 한 번씩 더합니다",
      diagram: {
        nodes: [PREP, POWER("muted"), QFT, MULS, ADDS],
        edges: [{ from: "power", to: "muls", dir: "none" }, { from: "muls", to: "adds", label: "확대" }],
        pulses: [{ from: "muls", to: "adds", kind: "request" }],
        highlight: ["adds"],
        zoom: { path: ["제어 곱셈", "덧셈"], origin: { x: 222, y: 99 } },
      },
      takeaway: "곱셈 하나가 **덧셈** n번으로 풀립니다",
      narration: "제어 곱셈 하나를 다시 확대하면 n비트 수를 자릿수마다 한 번씩 더하는 덧셈 n번입니다. 학교에서 배운 세로 곱셈의 모양을 되돌릴 수 있는 회로로 옮긴 것입니다.",
      mentions: ["덧셈", "제어 곱셈"],
    },
    {
      label: "덧셈",
      title: "덧셈 하나는 Toffoli 약 n개입니다",
      subtitle: "자리 올림을 계산하는 게이트",
      diagram: {
        nodes: [PREP, POWER("muted"), QFT, MULS, ADDS, TOF],
        edges: [{ from: "muls", to: "adds", dir: "none" }, { from: "adds", to: "tof", label: "확대" }],
        pulses: [{ from: "adds", to: "tof", kind: "request" }],
        highlight: ["tof"],
        zoom: { path: ["덧셈", "Toffoli"], origin: { x: 222, y: 173 } },
      },
      takeaway: "덧셈 하나는 **Toffoli** 약 n개입니다",
      narration: "n비트 덧셈 하나는 자리 올림을 계산하는 Toffoli 게이트 약 n개로 이루어집니다. 2025년 추정서는 정확히 n에서 1을 뺀 개수로 셉니다.",
      mentions: ["Toffoli", "덧셈"],
    },
    {
      label: "합산",
      title: "세 층을 곱하면 n³에 비례합니다",
      subtitle: "2n × n × n = 2n³",
      diagram: {
        nodes: [PREP, POWER("muted"), QFT, MULS, ADDS, TOF, TOTAL],
        edges: [{ from: "adds", to: "tof", dir: "none" }, { from: "tof", to: "total" }],
        pulses: [{ from: "tof", to: "total", kind: "payload" }],
        highlight: ["total"],
      },
      takeaway: "교재식으로 세면 **합계 2n³**, 약 1.7×10¹⁰입니다",
      narration: "지수 2n비트에 곱셈 하나의 덧셈 n번, 덧셈 하나의 Toffoli n개를 곱하면 합계 2n³입니다. n이 2048이면 약 170억 개이고 모듈러 줄이기와 제어 비용은 이 세기에서 뺀 것입니다.",
      mentions: ["합계 2n³"],
    },
    {
      label: "줄이기",
      title: "실제 추정은 이 교재식보다 낮은 수십억 개대입니다",
      subtitle: "묶어 읽는 표, 나머지 수 체계, 짧은 지수",
      diagram: {
        nodes: [PREP, POWER("muted"), QFT, MULS, ADDS, TOF, TOTAL, REAL],
        edges: [{ from: "total", to: "real", label: "줄임" }, { from: "adds", to: "tof", dir: "none" }],
        pulses: [{ from: "total", to: "real", kind: "request" }],
        highlight: ["real"],
      },
      takeaway: "**최적화 추정**은 수십억 개대로 내려옵니다",
      narration: "추정서들은 지수 여러 비트를 표 한 번으로 읽고 큰 수 하나 대신 작은 소수 여럿의 나머지로 계산하는 식으로 줄입니다. 그 최적화 추정은 교재식 합계 2n³ 170억보다 낮은 수십억 개대입니다.",
      mentions: ["최적화 추정", "합계 2n³"],
    },
  ],
};
