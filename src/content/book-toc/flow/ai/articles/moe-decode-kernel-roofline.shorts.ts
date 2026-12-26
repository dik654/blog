// 장면 1 overview, 장면 2 roofline, 장면 3 kernel, 장면 4 runtime, 장면 5 mtp, 장면 6 measurement
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/moe-decode-kernel-roofline. 장 흐름(chapter:engines-and-models)의 엔진 비교 칸에서
 * 갈라지는 글이다. 따라가는 것은 요청 하나(batch 1)의 token 한 개다. 숫자는 본문의 설명용 가정·계산 예다.
 */
const ZOOM = { path: ["2권 추론", "엔진 비교", "decode kernel"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const Q = (role: string, tone: Tone = "accent"): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone });
const N = (id: string, label: string, role: string, col: 0 | 1, row: 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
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
  id: "flow-moe-decode",
  tag: "엔진 곁가지",
  question: "왜 한 token이 느릴까?",
  scenes: [
    S("갈라짐", "token 하나의 비용은 둘로 갈린다", "엔진 비교에서 갈라짐",
      [Q("batch 1 decode"), N("fw", "forward", "한 번의 시간", 0, 1, "base"), N("n", "확정 수", "forward당 token", 1, 1, "base")], "req", "fw", ["fw", "n"],
      "**forward** 시간과 **확정 수**가 속도를 정한다",
      "요청 하나를 decode할 때는 forward 한 번이 얼마나 걸리는지와 확정 수, 곧 그 한 번에 몇 token을 정하는지를 함께 본다.", ["요청 하나", "forward", "확정 수"]),
    S("하한", "weight를 옮기는 데만 0.83ms", "6.65GB ÷ 8TB/s",
      [Q("token 하나"), N("fw", "forward", "HBM 항", 0, 1, "muted"), N("w", "weight", "6.65GB 가정", 0, 2, "store"), N("t", "0.83ms", "HBM 하한", 1, 2, "accent")], "w", "t", ["w", "t"],
      "**weight** 이동만으로 **0.83ms**가 든다",
      "요청 하나의 token step에서 rank당 weight를 6.65GB로 가정하면 8TB/s로 옮겨도 0.83ms가 든다. 다른 시간은 뺀 하한이다.", ["요청 하나", "weight", "0.83ms"]),
    S("kernel", "forward 안의 대기를 줄인다", "Split-K·TMEM·PQ-GEMM",
      [Q("token 하나", "muted"), N("fw", "forward", "kernel들", 0, 1, "base"), N("k", "kernel 셋", "병렬·겹침·융합", 1, 1, "accent")], "k", "fw", ["k"],
      "**kernel 셋**이 **forward** 안을 고친다",
      "kernel 셋은 작은 GEMM의 병렬성, 단계의 겹침, 중간 HBM 왕복을 각각 손본다.", ["kernel 셋", "forward"]),
    S("runtime", "kernel 뒤에는 runtime이 남는다", "0.4를 4배 → 1.43배",
      [Q("token 하나", "muted"), N("k", "kernel 셋", "0.4 → 0.1", 1, 1, "muted"), N("rt", "runtime", "0.6 그대로", 1, 2, "warn")], "k", "rt", ["rt"],
      "남은 **runtime**이 다음 병목이다",
      "kernel 몫 0.4를 4배 빠르게 해도 runtime 0.6이 남아 전체는 1.43배다. 이 비율은 계산 예다.", ["runtime"]),
    S("MTP", "한 번 읽고 여러 token을 확정", "평균 3.5개 (계산 예)",
      [Q("여러 token"), N("w", "weight", "1번 읽기", 0, 2, "store"), N("v", "한 번 검증", "앞에서 확정", 1, 2, "accent"), N("g", "1.9GB", "token당 몫", 1, 3, "store")], "w", "v", ["v", "g"],
      "**한 번 검증**이면 token당 **1.9GB**다",
      "요청 하나의 앞선 후보를 main model이 한 번 검증해 평균 3.5개를 확정하면 weight 몫은 token당 1.9GB다. 다른 비용은 남는다.", ["요청 하나", "한 번 검증", "1.9GB"]),
    S("측정", "세 수치를 섞지 않고 적는다", "µs·TB/s·tok/s",
      [Q("token 하나", "muted"), N("m", "측정 조건", "장비·길이·품질", 0, 2, "accent"), N("r", "tok/s", "loop 전체", 1, 2, "store")], "m", "r", ["m"],
      "**tok/s**는 **측정 조건**과 함께 읽는다",
      "요청 하나의 속도를 tok/s로 말하려면 측정 조건을 붙인다. µs와 TB/s는 다른 층의 수치다.", ["요청 하나", "tok/s", "측정 조건"]),
  ],
};
