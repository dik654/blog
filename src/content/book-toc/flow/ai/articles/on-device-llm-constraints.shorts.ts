// 장면 1 overview, 장면 2 bandwidth, 장면 3 cards, 장면 4 npu, 장면 5 heat, 장면 6 reading
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/on-device-llm-constraints. 장 흐름(chapter:engines-and-models)의 엔진 비교 칸에서
 * 갈라지는 글이다. 따라가는 것은 폰에 올린 4비트 15억 파라미터 모델 하나다.
 */
const ZOOM = { path: ["2권 추론", "엔진 비교", "온디바이스"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const M = (role: string, tone: Tone = "accent"): ShortNode => ({ id: "req", label: "15억 모델", role, x: C[0], y: R[0], tone });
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
  id: "flow-ondevice",
  tag: "엔진 곁가지",
  question: "폰에서 얼마나 빠를까?",
  scenes: [
    S("갈라짐", "폰 속 15억 모델은 초당 몇 토큰일까", "엔진 비교에서 갈라짐",
      [M("4비트"), N("p", "폰", "배치 1", 1, 1, "store")], "req", "p", ["req"],
      "**15억 모델** 하나를 **폰** 한 대에서 따라간다",
      "4비트 15억 모델을 폰에 올리면 배치가 1이라 읽은 가중치를 나눠 쓸 요청이 없다.", ["15억 모델", "폰"]),
    S("상한", "읽기 폭을 가중치로 나눈다", "60 ÷ 0.84",
      [M("0.84GB"), N("cap", "상한", "71토큰/초", 1, 2, "accent")], "req", "cap", ["cap"],
      "**상한**은 **71토큰/초**다",
      "0.84GB를 60GB/s(가정)로 읽으면 상한은 71토큰/초다. 비트 수가 늘면 내려간다.", ["0.84GB", "상한", "71토큰/초"]),
    S("카드", "모델 카드 두 줄로 확인한다", "곱하면 약 50GB/s",
      [N("cap", "상한", "71토큰/초", 1, 2, "muted"), N("card", "카드 두 줄", "약 50GB/s", 0, 3, "accent")], "card", "cap", ["card"],
      "**카드 두 줄**도 읽기 폭에 어긋나지 않는다",
      "카드 두 줄의 속도에 메모리를 곱하면 약 50GB/s다. 상한 71토큰/초를 세운 식과 어긋나지 않지만 증명은 아니다.", ["카드 두 줄", "약 50GB/s", "71토큰/초"]),
    S("NPU", "NPU로 넘겨도 decode는 조금 빨라진다", "연산 1.6배, 전체 1.05~1.2배",
      [M("토큰 만들기", "base"), N("npu", "NPU", "1.05~1.2배", 1, 1, "accent")], "req", "npu", ["npu"],
      "**NPU**의 토큰 전체 이득은 **1.05~1.2배**다",
      "행렬 곱 하나가 빨라져도 NPU로 얻는 토큰 전체 이득은 1.05~1.2배다. prefill은 엔진에 따라 크게 갈린다.", ["NPU", "1.05~1.2배"]),
    S("열", "반복하면 처리량이 떨어진다", "한 휴대폰의 결과",
      [M("반복 질문"), N("heat", "발열", "절반 가까이", 1, 2, "warn")], "req", "heat", ["heat"],
      "**발열**로 처리량이 **절반 가까이** 내려간다",
      "한 휴대폰은 반복 질문 두 번 만에 발열로 처리량이 절반 가까이 떨어졌다.", ["발열", "절반 가까이", "반복 질문"]),
    S("읽기", "속도 한 줄에는 조건이 붙는다", "다섯 가지를 묻는다",
      [N("card", "카드 두 줄", "약 50GB/s", 0, 3, "muted"), N("five", "다섯 조건", "한 줄 점검", 1, 2, "accent")], "card", "five", ["five"],
      "**다섯 조건**이 있어야 속도를 견준다",
      "엔진, 비트 수, 입력 길이, 반복 횟수, 메모리라는 다섯 조건을 확인해야 공급자의 속도 한 줄을 견줄 수 있다.", ["다섯 조건"]),
  ],
};
