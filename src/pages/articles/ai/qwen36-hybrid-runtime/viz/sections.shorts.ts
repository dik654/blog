import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림. Q36R_MEMORY_SHORT ↔ #hybrid-runtime, Q36R_PREFIX_SHORT ↔ #prefix-transaction.
 * 값(8 GiB, 144·576 MiB, TP8 18 MiB·16 KiB, 16K chunk, draft 4개 중 2개)은 본문 값이다.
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

export const Q36R_MEMORY_SHORT: ShortExplainerSpec = {
  id: "q36r-mem",
  tag: "memory 합산",
  question: "무엇이 몇 배가 될까?",
  scenes: [
    S("공유", "weight는 한 번만 더한다", "request가 함께 쓴다",
      [N("w", "모델 weight", "한 번만", 0, 0, "muted"), N("req", "요청 하나", "자기 몫", 1, 1, "accent")], "w", "req", ["w", "req"],
      "**모델 weight**는 요청 수와 무관하게 한 벌이다",
      "모델 weight는 모든 요청이 함께 쓴다. 요청 하나가 따로 갖는 것은 자기 몫의 cache다.", ["모델 weight", "요청 하나"]),
    S("요청 몫", "길이 비례분과 고정분을 더한다", "M_KV(T) + M_Δ",
      [N("req", "요청 하나", "자기 몫", 1, 1, "accent"), N("kv", "KV 기록", "길이에 비례", 0, 2, "warn"), N("st", "고정 state", "144 MiB", 1, 3, "store")], "req", "kv", ["kv", "st"],
      "**KV 기록**과 **고정 state**는 자라는 방식이 다르다",
      "요청 하나의 몫은 길이에 비례하는 KV 기록과 길이와 무관한 고정 state 144 MiB의 합이다.", ["요청 하나", "KV 기록", "고정 state"]),
    S("개수", "KV 총량이 같아도 state는 네 배", "128K×1과 32K×4",
      [N("one", "128K 하나", "144 MiB", 0, 1, "muted"), N("four", "32K 네 개", "576 MiB", 1, 2, "accent")], "one", "four", ["four"],
      "**32K 네 개**는 길이 무관한 몫이 네 배다",
      "128K 하나와 32K 네 개는 KV가 8 GiB로 같지만, 길이와 무관한 몫은 144 MiB와 576 MiB로 갈린다.", ["128K 하나", "32K 네 개", "576 MiB"]),
    S("TP 분할", "GPU를 늘려도 KV는 head에서 멈춘다", "TP8의 rank 한 장",
      [N("st", "고정 state", "18 MiB", 0, 2, "store"), N("kv", "token KV", "16 KiB", 1, 3, "warn")], "st", "kv", ["st", "kv"],
      "**token KV**는 TP4와 TP8에서 같다",
      "TP8이면 rank당 고정 state는 18 MiB로 TP4의 절반이 된다. token KV는 head가 4개뿐이라 16 KiB 그대로다.", ["고정 state", "token KV", "16 KiB"]),
  ],
};

export const Q36R_PREFIX_SHORT: ShortExplainerSpec = {
  id: "q36r-prefix",
  tag: "prefix 확정",
  question: "어디까지가 정본일까?",
  scenes: [
    S("prefill", "chunk 끝의 state를 이어받는다", "두 번째 16K chunk",
      [N("ch", "chunk", "16K", 0, 0, "accent"), N("gen", "정본 세대", "KV+state", 1, 1, "store")], "ch", "gen", ["gen"],
      "**chunk**는 앞 state에서 이어 간다",
      "두 번째 16K chunk는 첫 chunk의 state에서 시작하고, 만든 KV와 state를 정본 세대에 이어 붙인다.", ["chunk", "정본 세대"]),
    S("decode", "token마다 KV 한 열, matrix 한 step", "shape은 그대로",
      [N("gen", "정본 세대", "prefix +1", 1, 1, "store"), N("tok", "token 하나", "한 step", 0, 2, "accent")], "tok", "gen", ["tok"],
      "**token 하나**가 세대를 한 칸 옮긴다",
      "decode는 token 하나마다 KV를 한 열 더하고 matrix를 한 step 고쳐 정본 세대를 한 칸 옮긴다.", ["token 하나", "정본 세대"]),
    S("draft", "후보 4개는 임시 분기다", "정본은 그대로",
      [N("gen", "정본 세대", "t에 고정", 1, 1, "muted"), N("dr", "MTP 후보", "4개, 임시", 0, 3, "warn")], "gen", "dr", ["dr"],
      "**MTP 후보**는 아직 과거가 아니다",
      "MTP 후보 4개는 세 state의 임시 분기에 계산한다. 정본 세대는 검증이 끝날 때까지 t에 있다.", ["MTP 후보", "정본 세대"]),
    S("commit", "2개 승인이면 셋 다 t+2까지", "나머지는 함께 버린다",
      [N("dr", "MTP 후보", "2개 승인", 0, 3, "warn"), N("gen", "정본 세대", "t+2", 1, 1, "accent")], "dr", "gen", ["gen"],
      "**정본 세대**는 세 state를 한 번에 옮긴다",
      "target이 2개를 승인하면 KV·recurrent state·convolution history의 정본 세대가 함께 t+2가 되고 나머지는 버린다.", ["정본 세대"]),
  ],
};
