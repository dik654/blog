import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: deltanet-state 절 머리. 감쇠 → 오차 → 쓰기 → 고정 크기와 역할 분담의 순서다.
 * 값(γ=.9, 예측 3, value 5, 오차 2, β=.25, 쓰는 양 .5, 144 MiB)은 본문 값이다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const S = (label: string, title: string, subtitle: string, nodes: ShortNode[], from: string, to: string, highlight: string[], takeaway: string, narration: string, mentions: string[]): ShortScene => ({
  label,
  title,
  subtitle,
  diagram: { nodes, edges: [{ from, to }], pulses: [{ from, to, kind: "payload" }], highlight },
  takeaway,
  narration,
  mentions,
});

export const Q36_DELTANET_SHORT: ShortExplainerSpec = {
  id: "q36-delta",
  tag: "DeltaNet 한 step",
  question: "state는 어떻게 바뀔까?",
  scenes: [
    S("감쇠", "먼저 오래된 연관을 줄인다", "γ=.9를 곱한다",
      [N("st", "고정 state", "이전 값", 0, 0, "store"), N("dec", "감쇠", "γ=.9", 1, 1, "accent")], "st", "dec", ["dec"],
      "**감쇠**가 먼저, 쓰기는 그다음이다",
      "고정 state의 모든 칸에 γ=.9를 곱하는 감쇠부터 한다. 오래된 연관이 그만큼 옅어진다.", ["고정 state", "감쇠", "γ=.9"]),
    S("오차", "읽어 본 예측과 실제 값을 견준다", "5 − 3 = 2",
      [N("dec", "감쇠", "예측 3", 0, 1, "muted"), N("err", "오차", "5 − 3 = 2", 1, 2, "accent")], "dec", "err", ["err"],
      "**오차** 2만 새 정보다",
      "감쇠한 state를 현재 key로 읽으면 예측이 3이다. 실제 value 5에서 빼면 오차는 2다.", ["오차", "감쇠"]),
    S("쓰기", "오차의 일부만 key 방향에 적는다", "β=.25 × 2 = .5",
      [N("err", "오차", "2", 0, 2, "muted"), N("st", "고정 state", "+.5", 1, 3, "store")], "err", "st", ["st"],
      "**고정 state**의 크기는 그대로다",
      "오차에 β=.25를 곱한 .5만 key 방향으로 적는다. 고정 state의 칸 수는 늘지 않는다.", ["고정 state", "오차"]),
    S("크기", "context가 길어도 144 MiB", "request 하나 기준",
      [N("st", "고정 state", "144 MiB", 0, 0, "store"), N("kv", "KV 기록", "길이에 비례", 1, 3, "warn")], "st", "kv", ["st", "kv"],
      "**고정 state**와 **KV 기록**이 일을 나눈다",
      "고정 state는 request마다 144 MiB이고, attention의 KV 기록은 길이에 비례해 자란다. 압축과 정확한 조회를 나눠 맡는다.", ["고정 state", "KV 기록", "144 MiB"]),
  ],
};
