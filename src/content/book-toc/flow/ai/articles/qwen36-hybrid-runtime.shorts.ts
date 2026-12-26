// 장면 1 overview, 장면 2 hybrid-runtime, 장면 3 prefix-transaction
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/qwen36-hybrid-runtime. 장 흐름(chapter:engines-and-models)의 엔진 비교 칸에서
 * 갈라지는 글이다. qwen36-hybrid-architecture의 요청 하나·KV 기록·고정 state를 그대로 잇는다.
 */
const ZOOM = { path: ["2권 추론", "엔진 비교", "Qwen3.6"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const REQ = (role: string, tone: Tone = "accent"): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone });
const KV = (role: string, tone: Tone = "warn"): ShortNode => ({ id: "kv", label: "KV 기록", role, x: C[1], y: R[1], tone });
const ST = (role: string, tone: Tone = "store"): ShortNode => ({ id: "st", label: "고정 state", role, x: C[1], y: R[2], tone });
const EDGE = (role: string, tone: Tone = "accent"): ShortNode => ({ id: "a", label: "승인 경계", role, x: C[0], y: R[3], tone });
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
  id: "flow-q36-run",
  tag: "엔진 곁가지",
  question: "두 기억을 어떻게 맞출까?",
  scenes: [
    S("갈라짐", "두 기억이 한 요청의 과거를 이룬다", "엔진 비교에서 갈라짐",
      [REQ("생성 중"), KV("token마다 한 열"), ST("같은 크기")], "req", "kv", ["kv", "st"],
      "**요청 하나**의 **KV 기록**과 **고정 state**는 함께 움직인다",
      "요청 하나가 생성하는 동안 KV 기록과 고정 state는 같은 과거를 설명해야 한다.", ["요청 하나", "KV 기록", "고정 state"]),
    S("합산", "요청 수만큼 고정 state가 붙는다", "32K 네 개의 경우",
      [REQ("32K×4", "base"), KV("합쳐 8 GiB", "muted"), ST("576 MiB", "accent")], "kv", "st", ["st"],
      "**고정 state**는 요청마다 따로 더한다",
      "32K 요청 네 개의 KV 기록은 합쳐서 8 GiB이고 고정 state는 네 조각, 576 MiB다.", ["고정 state", "KV 기록", "576 MiB"]),
    S("확정", "승인된 token까지만 함께 남긴다", "draft 4개 중 2개",
      [REQ("후보 4개", "base"), KV("t+2", "base"), ST("t+2", "base"), EDGE("2개 승인")], "a", "st", ["a"],
      "**승인 경계** 하나가 두 기억을 함께 자른다",
      "MTP 후보 4개 중 2개만 통과하면 승인 경계 뒤의 KV 기록과 고정 state를 함께 버린다.", ["승인 경계", "KV 기록", "고정 state"]),
  ],
};
