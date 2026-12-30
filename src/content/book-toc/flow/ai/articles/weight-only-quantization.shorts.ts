// 장면 1 overview, 장면 2 output-reconstruction, 장면 3 gptq-awq, 장면 4 artifact-boundary
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/weight-only-quantization. 장 그림(model compression)의 "가중치 양자화" 칸을 확대한 그림이다.
 * 구체물은 XW를 지키는 D 재조정과 첫 channel norm 10배다. 입력·오차 값(10, 1, 0.04)은 설명용 가정이다.
 */
const ZOOM = { path: ["줄이고 짜기", "모델 경량화", "가중치 양자화"], origin: { x: 222, y: 80 } } as const;
const W = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "w", label: "가중치", role, x: C[0], y: R[0], tone });
const A = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "a", label: "activation", role, x: C[1], y: R[0], tone });
const E = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "e", label: "출력 차이", role, x: C[1], y: R[1], tone });
const D = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "d", label: "D 조정", role, x: C[0], y: R[2], tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-woq",
  tag: "28장 가중치 양자화",
  question: "출력은 어떻게 지키나?",
  scenes: [
    {
      label: "나눠 낮춤",
      title: "가중치만 낮추고 activation은 남긴다",
      subtitle: "1절 · W와 A의 정밀도",
      diagram: {
        nodes: [W("4-bit로"), A("높은 정밀도")],
        edges: [{ from: "w", to: "a", dir: "none" }],
        marks: [{ x: 144, y: R[1] + 24, text: "W4A16 같은 조합", tone: "muted", anchor: "middle" }],
        zoom: ZOOM,
        highlight: ["w"],
      },
      takeaway: "**가중치**만 낮은 bit로 저장한다",
      narration: "가중치는 low-bit code로 저장하고 activation은 높은 정밀도로 남긴다. 예를 들어 W4A16은 weight 4-bit와 activation 16-bit를 적은 것이다.",
      mentions: ["가중치", "activation"],
    },
    {
      label: "출력 차이",
      title: "가중치 오차는 0.04로 같아도 출력 오차는 10배 차이 난다",
      subtitle: "2절 · 첫 channel 입력 10",
      diagram: {
        nodes: [W("4-bit로", "muted"), A("10과 1 (가정)", "accent"), E("10 × 0.04")],
        edges: [{ from: "a", to: "e" }],
        pulses: [{ from: "a", to: "e", kind: "payload" }],
        marks: [{ x: 70, y: R[1] + 24, text: "XW 대 XŴ", tone: "accent", anchor: "middle" }],
        zoom: ZOOM,
        highlight: ["e"],
      },
      takeaway: "오차는 **출력 차이**로 재야 채널이 구분된다",
      narration: "두 채널의 입력이 각각 10과 1이라고 하자. 가중치 오차는 0.04로 같아도 출력 차이는 각각 0.4와 0.04로 10배 차이 난다. 그래서 양자화 전후의 출력 XW와 XŴ를 견준다.",
      mentions: ["출력 차이"],
    },
    {
      label: "D 조정",
      title: "float 결과를 두고 눈금 자리를 바꾼다",
      subtitle: "3절 · GPTQ와 AWQ",
      diagram: {
        nodes: [W("DW로 키움"), A("XD⁻¹로 줄임", "base"), E("XW는 같음", "base"), D("AWQ의 방식")],
        edges: [{ from: "w", to: "d" }, { from: "d", to: "e", label: "보존" }],
        marks: [{ x: 226, y: R[2] + 24, text: "GPTQ는 2차 보정", tone: "muted", anchor: "middle" }],
        zoom: ZOOM,
        highlight: ["d"],
      },
      takeaway: "**D 조정**은 곱의 값을 바꾸지 않고 오차 분포를 바꾼다",
      narration: "AWQ는 입력을 D로 나누고 가중치에 D를 곱해 float 곱 XW를 지키면서 중요한 channel의 눈금을 늘린다. GPTQ는 근사 second-order 보정을 쓴다.",
      mentions: ["D 조정", "XW"],
    },
    {
      label: "확인",
      title: "파일 이름이 아니라 kernel까지 본다",
      subtitle: "4절 · method·container",
      diagram: {
        nodes: [W("낮춘 결과", "muted"), D("조정 끝", "muted"), { id: "file", label: "container", role: "GGUF", x: C[1], y: R[2], tone: "warn" }, { id: "k", label: "kernel", role: "실행 확인", x: C[1], y: R[3], tone: "accent" }],
        edges: [{ from: "w", to: "d" }, { from: "d", to: "file" }, { from: "file", to: "k" }],
        marks: [{ x: 70, y: R[3] + 24, text: "4-bit만으로 부족", tone: "warn", anchor: "middle" }],
        zoom: ZOOM,
        highlight: ["k"],
      },
      takeaway: "**container** 이름만으로는 배포를 정할 수 없다",
      narration: "GGUF는 여러 tensor type을 담는 container라 method와 kernel을 알려 주지 않는다. 낮춘 가중치는 exact artifact와 kernel까지 확인해야 쓸 수 있다.",
      mentions: ["container", "kernel"],
    },
  ],
};
