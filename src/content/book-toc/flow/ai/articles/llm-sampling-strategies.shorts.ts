import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 장면 1 problem, 장면 2 temperature, 장면 3 top-k, 장면 4 top-p, 장면 5 test-time-compute
/**
 * 글 머리 큰 그림: ai/llm-sampling-strategies (1권 1부 1장 1.3 샘플링).
 * 질문 하나: 다음 토큰의 확률 분포에서 어떻게 토큰 하나를 고를까?
 * 구체물: 문장(속이 빈 분홍 원, 장 그림과 같은 C0·R0 자리)이 다섯 토큰의 분포 [0.50, 0.20, 0.15, 0.10, 0.05]로 나와
 * 온도로 모양이 바뀌고, top-k 또는 top-p로 잘리고, 마지막에 토큰 하나로 고른다.
 * 장 그림 칸 "샘플링"(장의 세 번째 칸, C0·R1)을 확대한 것이라 zoom.origin이 그 칸 가운데(66, 99)이고 경로가 "1권 이론 › 토큰 하나 › 샘플링"이다.
 * 모델이 낸 확률 분포에서 토큰 하나를 뽑는다. 마지막 장면에서는 이 선택과 완성된 후보들 중 답 하나를 고르는 일을 비교한다.
 * 본문 대응: 장면 순서와 숫자는 각 절(problem·temperature·top-k·top-p·test-time-compute)의 예시와 같다. 숫자는 모두 글의 설명용 값이다.
 */
const ZOOM = { path: ["1권 이론", "토큰 하나", "샘플링"], origin: { x: 66, y: 99 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const SENT = (role: string): ShortNode => N("sent", "문장", role, C[0], R[0], "accent");
const DIST = (tone: ShortNode["tone"] = "base"): ShortNode => N("dist", "분포", "A~E 다섯 개", C[1], R[0], tone);
const TEMP = (tone: ShortNode["tone"] = "base"): ShortNode => N("temp", "온도 T", "logit ÷ T", C[1], R[1], tone);
const ADJ = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => N("adj", "조절된 분포", role, C[0], R[1], tone);
const TOPK = (tone: ShortNode["tone"] = "base"): ShortNode => N("topk", "top-k", "k=2, A·B만", C[0], R[2], tone);
const TOPP = (tone: ShortNode["tone"] = "base"): ShortNode => N("topp", "top-p", "p=0.8, A·B·C", C[1], R[2], tone);

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-sampling",
  tag: "1.3 샘플링",
  question: "다음 토큰의 확률 분포에서 토큰 하나를 어떻게 고를까?",
  scenes: [
    {
      label: "분포",
      title: "같은 다섯 토큰에서 top-k는 2개, top-p는 3개를 남긴다",
      subtitle: "문제: 분포 하나를 두고 규칙마다 남는 후보가 다르다",
      diagram: {
        nodes: [SENT("확률 분포"), DIST("accent")],
        edges: [{ from: "sent", to: "dist" }],
        pulses: [{ from: "sent", to: "dist", kind: "request" }],
        marks: [
          { x: 144, y: 112, text: "top-k=2 → A·B", anchor: "middle" },
          { x: 144, y: 134, text: "top-p=0.8 → A·B·C", anchor: "middle" },
        ],
        zoom: ZOOM,
        highlight: ["dist"],
      },
      takeaway: "**분포** 하나에서 규칙마다 다른 후보가 남는다",
      narration: "문장이 모델을 지나면 후보 토큰 다섯 개의 확률 분포가 나온다. 원본에 top-k=2를 적용하면 A·B만, top-p=0.8을 적용하면 누적 0.85가 되는 A·B·C까지 남는다.",
      mentions: ["문장", "분포"],
    },
    {
      label: "온도",
      title: "온도는 자르기 전에 분포의 뾰족함을 먼저 바꾼다",
      subtitle: "Temperature 절 · 분포의 모양을 바꾼다",
      diagram: {
        nodes: [SENT("분포 조절"), DIST(), TEMP("accent"), ADJ("A가 0.769", "accent")],
        edges: [{ from: "sent", to: "dist" }, { from: "dist", to: "temp" }, { from: "temp", to: "adj" }],
        pulses: [{ from: "temp", to: "adj", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["temp", "adj"],
      },
      takeaway: "**온도 T**가 1등 토큰 쪽으로 분포를 몰거나 편다",
      narration: "logit을 T로 나눠 다시 softmax에 넣는다. 조절된 분포는 T=0.5이면 [0.769, 0.123, 0.069, 0.031, 0.008]로 1등 A에 몰리고, T=2이면 [0.340, 0.215, 0.186, 0.152, 0.107]로 다섯 확률이 서로 가까워진다.",
      mentions: ["분포", "온도 T", "조절된 분포"],
    },
    {
      label: "top-k",
      title: "top-k는 확률 순서로 정확히 k개만 남긴다",
      subtitle: "Top-k 절 · 고정 개수로 자른다",
      diagram: {
        nodes: [SENT("후보 자름"), DIST(), TEMP("muted"), ADJ("T 적용 뒤"), TOPK("accent")],
        edges: [{ from: "sent", to: "dist" }, { from: "dist", to: "temp" }, { from: "temp", to: "adj" }, { from: "adj", to: "topk", label: "k=2" }],
        pulses: [{ from: "adj", to: "topk", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["topk"],
      },
      takeaway: "**top-k**는 분포 모양과 상관없이 k개만 남긴다",
      narration: "원본 분포에 k=2를 적용하면 top-k는 A·B만 남기고 나머지 세 토큰은 확률 0이 된다. 남은 합 0.7로 나누면 A=0.714, B=0.286이고, C의 0.15가 B의 0.2와 크게 다르지 않아도 버려진다.",
      mentions: ["top-k"],
    },
    {
      label: "top-p",
      title: "top-p는 누적 확률로 남길 개수를 매번 다시 정한다",
      subtitle: "Top-p 절 · 누적 확률로 자른다",
      diagram: {
        nodes: [SENT("후보 자름"), DIST(), TEMP("muted"), ADJ("T 적용 뒤"), TOPK("muted"), TOPP("accent")],
        edges: [{ from: "dist", to: "temp" }, { from: "temp", to: "adj" }, { from: "adj", to: "topk" }, { from: "topk", to: "topp", label: "대신", dashed: true, dir: "none" }],
        pulses: [{ from: "topk", to: "topp", kind: "request" }],
        zoom: ZOOM,
        highlight: ["topp"],
      },
      takeaway: "**top-p**는 분포가 평평할수록 더 많이 남긴다",
      narration: "p=0.8이면 A+B=0.70으로 모자라 C까지 더한 0.85에서 멈추고, 세 개가 0.588·0.235·0.176으로 재정규화된다. top-k=2가 늘 2개를 남기는 것과 달리, T=2로 평평해진 분포에서는 네 번째 D에서야 0.893으로 넘어 4개가 남는다.",
      mentions: ["top-p", "top-k"],
    },
    {
      label: "연산",
      title: "토큰을 하나 고르는 일과 답을 하나 고르는 일은 다르다",
      subtitle: "추론할 때 계산을 더 쓰는 예",
      diagram: {
        nodes: [
          SENT("한 단계의 분포"),
          N("token", "다음 토큰", "하나 뽑기", C[1], R[0], "store"),
          N("many", "답 후보 여러 개", "top-p=0.9", C[0], R[1], "accent"),
          N("pick", "선택한 답", "하나 고르기", C[1], R[1], "store"),
        ],
        edges: [{ from: "sent", to: "token" }, { from: "many", to: "pick" }],
        pulses: [{ from: "many", to: "pick", kind: "request" }],
        zoom: ZOOM,
        highlight: ["token", "pick"],
      },
      takeaway: "**답 후보 여러 개**를 만들어 비교할 수도 있다",
      narration: "문장을 이어 갈 때는 한 단계마다 다음 토큰 하나를 뽑는다. 같은 top-p=0.9 설정으로 답 후보 여러 개를 만들어 비교할 수도 있다. Snell 외(2024)는 문제 난이도에 맞춰 계산량을 나눈 전략의 효율이 고정 배분보다 최대 4배 높았다고 보고했다.",
      mentions: ["문장", "다음 토큰", "답 후보 여러 개"],
    },
  ],
};
