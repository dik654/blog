// 장면 1 overview, 장면 2 attention-kv, 장면 3 deltanet-state
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/qwen36-hybrid-architecture. 장 흐름(chapter:engines-and-models)의 엔진 비교 칸에서
 * 갈라지는 글이다. 따라가는 것은 요청 하나가 남기는 두 기억(KV 기록·고정 state)이다.
 */
const ZOOM = { path: ["2권 추론", "엔진 비교", "Qwen3.6"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const REQ = (role: string, tone: Tone = "accent"): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone });
const KV = (role: string, tone: Tone = "warn"): ShortNode => ({ id: "kv", label: "KV 기록", role, x: C[1], y: R[1], tone });
const ST = (role: string, tone: Tone = "store"): ShortNode => ({ id: "st", label: "고정 state", role, x: C[1], y: R[2], tone });
const S = (label: string, title: string, subtitle: string, nodes: ShortNode[], from: string, to: string, highlight: string[], takeaway: string, narration: string, mentions: string[]): ShortScene => ({
  label,
  title,
  subtitle,
  diagram: { nodes, edges: [{ from, to }], pulses: [{ from, to, kind: "payload" }], highlight, zoom: ZOOM },
  takeaway,
  narration,
  mentions,
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-q36-arch",
  tag: "엔진 곁가지",
  question: "요청은 뭘 기억할까?",
  scenes: [
    S("갈라짐", "64층이 과거를 두 방식으로 기억한다", "엔진 비교에서 갈라짐",
      [REQ("64층 통과"), KV("Attention 16층"), ST("DeltaNet 48층")], "req", "kv", ["kv", "st"],
      "**요청 하나**가 **KV 기록**과 **고정 state** 둘을 남긴다",
      "Qwen3.6-27B를 지나는 요청 하나는 Attention 16층에 KV 기록을, DeltaNet 48층에 고정 state를 남긴다.", ["요청 하나", "KV 기록", "고정 state"]),
    S("KV 기록", "token마다 64 KiB씩 쌓인다", "32K면 약 2 GiB",
      [REQ("64 KiB/token", "base"), KV("약 2 GiB", "accent")], "req", "kv", ["kv"],
      "**KV 기록**은 길이에 비례해 자란다",
      "K와 V를 남기는 층은 16개뿐이라 token 하나에 64 KiB다. 32K token이면 KV 기록이 약 2 GiB가 된다.", ["KV 기록", "64 KiB"]),
    S("고정 state", "틀린 만큼만 고쳐 같은 크기를 지킨다", "request당 144 MiB",
      [REQ("32K token", "muted"), KV("약 2 GiB", "muted"), ST("144 MiB", "accent")], "kv", "st", ["st"],
      "**고정 state**는 길이와 무관하게 **144 MiB**다",
      "DeltaNet은 예측에서 어긋난 오차만 다시 써서 고정 state를 144 MiB로 유지한다. 대신 token 원본은 남지 않는다.", ["고정 state", "144 MiB"]),
  ],
};
