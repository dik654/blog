// 장면 1 overview, 장면 2 position-modal, 장면 3 memory-profile, 장면 4 release-check
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/qwen36-long-context-deployment. 장 흐름(chapter:engines-and-models)의 엔진 비교 칸에서
 * 갈라지는 글이다. qwen36-hybrid 두 글의 요청 하나·KV 기록·고정 state를 그대로 잇는다.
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
  id: "flow-q36-long",
  tag: "엔진 곁가지",
  question: "긴 문맥, 감당될까?",
  scenes: [
    S("갈라짐", "긴 문맥은 세 가지 문제다", "엔진 비교에서 갈라짐",
      [REQ("262,144"), KV("길이에 비례")], "req", "kv", ["req", "kv"],
      "**요청 하나**가 길면 **KV 기록**만의 문제가 아니다",
      "요청 하나가 262,144 token이면 위치 표현, KV 기록 같은 메모리 수용, 정보 회수를 따로 따진다.", ["요청 하나", "KV 기록"]),
    S("위치", "head 256칸 중 64칸에 위치를 넣는다", "partial RoPE",
      [REQ("긴 입력", "base"), KV("그대로", "muted"), { id: "rot", label: "회전 좌표", role: "64/256", x: C[0], y: R[2], tone: "accent" }], "req", "rot", ["rot"],
      "**회전 좌표**는 **KV 기록**을 줄이지 않는다",
      "회전 좌표 64칸은 위치를 표현할 뿐이고, KV 기록의 byte는 그대로다.", ["회전 좌표", "KV 기록"]),
    S("48 GiB", "known floor 44.89 GiB, 남는 칸 3.11", "262K · mixed-FP8",
      [{ id: "w", label: "weight", role: "28.75 GiB", x: C[0], y: R[1], tone: "muted" }, KV("16 GiB"), ST("0.14 GiB")], "w", "kv", ["kv", "st"],
      "**weight** 위에 **KV 기록**과 **고정 state**를 얹는다",
      "weight 28.75 GiB에 KV 기록 16 GiB와 고정 state 0.14 GiB를 더하면 known floor가 44.89 GiB다.", ["weight", "KV 기록", "고정 state"]),
    S("승인", "네 가지 기록으로 승인한다", "구조·메모리·커널·품질",
      [KV("peak 측정", "muted"), ST("peak 측정", "muted"), { id: "ok", label: "승인 단위", role: "기록 네 개", x: C[0], y: R[3], tone: "accent" }], "st", "ok", ["ok"],
      "**승인 단위**는 load 성공만으로 만들지 않는다",
      "승인 단위는 구조·메모리·커널·품질 기록이 같은 배포를 가리킬 때 만든다.", ["승인 단위"]),
  ],
};
