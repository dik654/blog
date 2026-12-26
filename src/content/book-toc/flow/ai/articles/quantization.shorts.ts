// 장면 1 overview, 장면 2 affine-map, 장면 3 error-shape, 장면 4 format-boundary
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/quantization. 장 그림(model compression)의 "양자화 기초" 칸을 확대한 그림이다.
 * 구체물은 가중치 x = 0.7(scale 0.5, zero-point 0) → code 1 → 복원 0.5다. 값은 글의 설명용 가정이다.
 */
const ZOOM = { path: ["줄이고 짜기", "모델 경량화", "양자화 기초"], origin: { x: 66, y: 25 } } as const;
const W = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "w", label: "가중치", role, x: C[0], y: R[0], tone });
const Q = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "q", label: "code", role, x: C[1], y: R[0], tone });
const BACK = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "back", label: "복원값", role, x: C[1], y: R[1], tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-quantization",
  tag: "28장 양자화 기초",
  question: "0.7은 무엇으로 남나?",
  scenes: [
    {
      label: "한 값",
      title: "가중치 0.7을 작은 눈금 하나로 옮긴다",
      subtitle: "1절 · 실수와 codebook",
      diagram: {
        nodes: [W("x = 0.7"), Q("q = 1", "accent")],
        edges: [{ from: "w", to: "q" }],
        pulses: [{ from: "w", to: "q", kind: "payload" }],
        marks: [{ x: 144, y: R[1] + 24, text: "scale 0.5 · zero-point 0", tone: "muted", anchor: "middle" }],
        zoom: ZOOM,
        highlight: ["q"],
      },
      takeaway: "**가중치**는 유한한 code 하나가 된다",
      narration: "가중치 x = 0.7을 scale 0.5, zero-point 0인 눈금에 올리면 code 1이 저장된다. 연속된 실수는 codebook의 한 칸으로 바뀐다.",
      mentions: ["가중치", "code"],
    },
    {
      label: "다섯 연산",
      title: "나누고 반올림한 뒤 되돌리면 0.5다",
      subtitle: "2절 · round·clip·복원",
      diagram: {
        nodes: [W("x = 0.7", "muted"), Q("q = 1"), BACK("0.5", "accent")],
        edges: [{ from: "w", to: "q" }, { from: "q", to: "back" }],
        pulses: [{ from: "q", to: "back", kind: "payload" }],
        marks: [{ x: 70, y: R[1] + 24, text: "0.7 ÷ 0.5 = 1.4", tone: "accent", anchor: "middle" }],
        zoom: ZOOM,
        highlight: ["back"],
      },
      takeaway: "**복원값** 0.5는 원래 값과 0.2 차이가 난다",
      narration: "0.7을 0.5로 나눈 1.4를 반올림해 1을 얻고, 0.5를 곱해 복원값 0.5를 만든다. 저장량은 줄지만 0.2의 오차가 남는다.",
      mentions: ["복원값"],
    },
    {
      label: "두 오차",
      title: "range 안은 반올림, 밖은 포화다",
      subtitle: "3절 · 네 code {-2..1}의 예",
      diagram: {
        nodes: [W("x = 0.7", "muted"), Q("q = 1", "muted"), BACK("0.5", "muted"), { id: "in", label: "range 안", role: "-0.3 → -0.5", x: C[0], y: R[1], tone: "accent" }, { id: "out", label: "range 밖", role: "1.7 → 0.5", x: C[0], y: R[2], tone: "warn" }],
        edges: [{ from: "w", to: "q" }, { from: "q", to: "back" }],
        marks: [{ x: 226, y: R[2] + 24, text: "포화 오차 1.2", tone: "warn", anchor: "middle" }],
        zoom: ZOOM,
        highlight: ["in", "out"],
      },
      takeaway: "**range 밖**은 s/2 bound가 통하지 않는다",
      narration: "code가 -2부터 1까지 넷이면 range 안의 -0.3은 -0.5가 되어 0.2 어긋난다. range 밖의 1.7은 끝 code에 붙어 0.5가 되고 1.2가 남는다.",
      mentions: ["range 안", "range 밖"],
    },
    {
      label: "형식",
      title: "8-bit라도 INT와 FP8은 다른 code다",
      subtitle: "4절 · E4M3·E5M2",
      diagram: {
        nodes: [W("x = 0.7", "muted"), Q("등간격 INT"), { id: "fp", label: "FP8", role: "E4M3·E5M2", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "w", to: "q" }, { from: "q", to: "fp", dir: "none", dashed: true }],
        marks: [{ x: 144, y: R[2] + 24, text: "amax로 배율을 맞춤", tone: "muted", anchor: "middle" }],
        zoom: ZOOM,
        highlight: ["fp"],
      },
      takeaway: "**FP8**에는 affine INT 식을 그대로 쓰지 않는다",
      narration: "INT의 눈금은 등간격이지만 FP8은 E4M3·E5M2처럼 지수와 가수로 code를 만든다. amax 기반 배율은 지원 조건 안에서만 성립한다.",
      mentions: ["FP8", "amax"],
    },
  ],
};
