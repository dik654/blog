// 장면 1 overview, 장면 2 qsa-index, 장면 3 gated-residual, 장면 4 ple-ngram, 장면 5 param-classes, 장면 6 request-state
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/qwen38-flash-next-architecture. 장 흐름(chapter:engines-and-models)의 엔진 비교 칸에서
 * 갈라지는 글이다. 따라가는 것은 요청 하나가 48층을 지나며 남기는 기억(KV 기록·고정 state)이다.
 */
const ZOOM = { path: ["2권 추론", "엔진 비교", "Qwen3.8"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "요청 하나", role, 0, 0, tone);
const KV = (role: string, tone: Tone = "warn") => N("kv", "KV 기록", role, 1, 1, tone);
const ST = (role: string, tone: Tone = "store") => N("st", "고정 state", role, 1, 2, tone);
const IDX = (role: string, tone: Tone = "base") => N("idx", "블록 색인", role, 0, 2, tone);
const LANE = (role: string, tone: Tone = "base") => N("lane", "네 갈래", role, 1, 0, tone);
const TAB = (role: string, tone: Tone = "store") => N("tab", "n-gram 표", role, 0, 3, tone);
const BB = (role: string, tone: Tone = "base") => N("bb", "backbone", role, 1, 3, tone);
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
  id: "flow-q38-flash",
  tag: "엔진 곁가지",
  question: "48층은 뭘 남길까?",
  scenes: [
    S("갈라짐", "48층이 선형 36개와 희소 12개로 갈린다", "엔진 비교에서 갈라짐",
      [REQ("48층 통과"), KV("희소 12층"), ST("선형 36층")], "req", "kv", ["kv", "st"],
      "**요청 하나**는 **KV 기록**과 **고정 state**를 남긴다",
      "Qwen3.8-Flash-Next를 지나는 요청 하나는 희소 attention 12층에 KV 기록을, 선형 36층에 고정 state를 남긴다.", ["요청 하나", "KV 기록", "고정 state"]),
    S("블록 색인", "읽을 블록 512개를 먼저 고른다", "최대 2,051자리",
      [REQ("질의 하나", "muted"), KV("2,051자리"), IDX("512블록 선택", "accent")], "idx", "kv", ["idx", "kv"],
      "**블록 색인**이 고른 곳만 **KV 기록**을 읽는다",
      "블록 색인이 4토큰 블록에 점수를 매겨 512개를 고른다. KV 기록은 꼬리를 더해 최대 2,051자리만 읽는다.", ["블록 색인", "KV 기록", "2,051"]),
    S("층 사이", "층 사이 벡터가 10,240차원이 된다", "2,560 × 네 갈래",
      [REQ("10,240차원", "base"), LANE("섞고 되돌림", "accent"), KV("희소 12층", "muted"), ST("선형 36층", "muted")], "req", "lane", ["lane"],
      "**네 갈래** 통로를 게이트로 섞어 쓴다",
      "요청 하나의 토큰은 층 사이를 네 갈래 10,240차원으로 지난다. 블록에는 섞은 2,560차원 하나만 들어간다.", ["네 갈래", "10,240"]),
    S("2번 층", "토큰 하나가 표에서 16행을 꺼낸다", "n-gram 조회",
      [REQ("2번 층", "base"), LANE("섞고 되돌림", "muted"), TAB("16행 조회", "accent")], "tab", "req", ["tab"],
      "**n-gram 표**는 크지만 읽는 것은 16행이다",
      "2번 층에서만 직전 토큰 조합을 해시해 n-gram 표의 16행을 읽는다. 표 전체는 95.4 GiB다.", ["n-gram 표", "16행"]),
    S("가중치", "토큰이 지나는 것은 약 58억 개다", "125.5B 가운데",
      [REQ("5.8B 통과", "base"), KV("희소 12층", "muted"), BB("125.5B 적재", "accent"), TAB("51.2B 조회용")], "bb", "tab", ["bb"],
      "**backbone**과 **n-gram 표**는 따로 센다",
      "backbone 125.5B 가운데 토큰 하나가 지나는 것은 약 58억 개다. n-gram 표 51.2B는 조회에만 쓴다.", ["backbone", "n-gram 표"]),
    S("요청 상태", "262,144 토큰이면 약 6.9 GiB다", "자라는 것과 고정",
      [KV("6 GiB", "accent"), IDX("키 0.75 GiB"), ST("108 MiB")], "kv", "idx", ["kv", "idx", "st"],
      "자라는 것은 **KV 기록**과 **블록 색인** 키다",
      "262,144 토큰에서 KV 기록 6 GiB와 블록 색인 키 0.75 GiB가 자라고, 고정 state는 108 MiB에 머문다.", ["KV 기록", "블록 색인", "고정 state"]),
  ],
};
