import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/image-probability-decisions의 절 머리 흐름 그림. 절 안에 절 전체를 보이는 그림이 없는 3·5·6절에만 둔다. 숫자는 글의 값(가정)이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/* 3절 aggregation */
export const IP_AGG: ShortExplainerSpec = {
  id: "ip-agg",
  tag: "3절 확률 결합",
  question: "어떤 순서로 합치나?",
  scenes: [
    {
      label: "view",
      title: "model 하나 안에서 두 view를 평균한다",
      subtitle: "(.750+.700)/2",
      diagram: { nodes: [N("req", "분류 예측", "pred-184", C[0], R[0], "accent"), N("a", "model A", "평균 .725", C[1], R[1])], edges: [{ from: "req", to: "a" }], pulses: [{ from: "req", to: "a", kind: "payload" }] },
      takeaway: "**model A**의 TTA 평균은 .725다",
      narration: "분류 예측 pred-184에서 model A가 원본과 좌우 반전 사진에 준 신발 확률은 .750과 .700이다. 두 값의 평균은 .725다.",
      mentions: ["분류 예측", "model A"],
    },
    {
      label: "model",
      title: "두 model을 고정한 weight로 합친다",
      subtitle: "(.7, .3)",
      diagram: { nodes: [N("req", "분류 예측", "pred-184", C[0], R[0]), N("a", "model A", "평균 .725", C[1], R[1]), N("b", "model B", ".620", C[0], R[2]), N("mix", "결합 확률", ".6935", C[1], R[2], "accent")], edges: [{ from: "a", to: "mix" }, { from: "b", to: "mix" }], pulses: [{ from: "a", to: "mix", kind: "payload" }], highlight: ["mix"] },
      takeaway: "**결합 확률**은 .6935다",
      narration: "model B가 .620이고 weight가 (.7, .3)이면 결합 확률은 .6935다. 두 model은 class 순서와 보정 정의가 같아야 한다.",
      mentions: ["결합 확률", "model B"],
    },
    {
      label: "기록",
      title: "평균한 값이 무엇인지 남긴다",
      subtitle: "logit 평균과 다르다",
      diagram: { nodes: [N("req", "분류 예측", "pred-184", C[0], R[0], "muted"), N("a", "model A", "평균 .725", C[1], R[1], "muted"), N("b", "model B", ".620", C[0], R[2], "muted"), N("mix", "결합 확률", ".6935", C[1], R[2]), N("def", "판정 정의", "확률을 평균", C[0], R[3], "store")], edges: [{ from: "mix", to: "def" }], highlight: ["def"] },
      takeaway: "**판정 정의**에 결합 방식을 적어야 재현한다",
      narration: "logit 평균과 probability 평균은 일반적으로 같지 않다. 어느 값을 합쳤는지 판정 정의에 남긴다.",
      mentions: ["판정 정의"],
    },
  ],
};

/* 5절 evidence-boundary */
export const IP_SPLIT: ShortExplainerSpec = {
  id: "ip-split",
  tag: "5절 자료 분리",
  question: "test는 언제 여나?",
  scenes: [
    {
      label: "학습",
      title: "model은 학습 자료로만 배운다",
      subtitle: "학습 자료",
      diagram: { nodes: [N("train", "학습 자료", "model weight", C[0], R[0], "accent"), N("cal", "보정 자료", "T 고르기", C[1], R[1])], edges: [{ from: "train", to: "cal", dashed: true }] },
      takeaway: "**보정 자료**는 학습에 쓰지 않은 것이다",
      narration: "학습 자료는 model weight를 만들고, 보정 자료는 학습에 쓰지 않은 표본으로 temperature를 고른다.",
      mentions: ["학습 자료", "보정 자료"],
    },
    {
      label: "선택",
      title: "weight와 threshold를 고른 자료를 적는다",
      subtitle: "선택 자료",
      diagram: { nodes: [N("train", "학습 자료", "model weight", C[0], R[0]), N("cal", "보정 자료", "T 고르기", C[1], R[1]), N("sel", "선택 자료", "결합·기준", C[0], R[2], "accent")], edges: [{ from: "cal", to: "sel" }], pulses: [{ from: "cal", to: "sel", kind: "request" }], highlight: ["sel"] },
      takeaway: "**선택 자료**를 기록해야 어느 선택의 증거인지 안다",
      narration: "결합 weight와 threshold를 고르는 선택 자료도 기록한다. 같은 결과를 보며 계속 바꾸면 마지막 결과의 의미가 흐려진다.",
      mentions: ["선택 자료"],
    },
    {
      label: "마지막",
      title: "untouched test는 마지막에 한 번 평가한다",
      subtitle: "건드리지 않은 자료",
      diagram: { nodes: [N("train", "학습 자료", "model weight", C[0], R[0], "muted"), N("cal", "보정 자료", "T 고르기", C[1], R[1], "muted"), N("sel", "선택 자료", "결합·기준", C[0], R[2]), N("test", "test", "한 번만", C[1], R[2], "store")], edges: [{ from: "sel", to: "test" }], pulses: [{ from: "sel", to: "test", kind: "request" }], highlight: ["test"] },
      takeaway: "**test**는 모든 선택이 끝난 뒤 연다",
      narration: "untouched test는 마지막에 한 번만 평가한다. 실제 threshold와 인력, latency 예산은 이 글만으로 정할 수 없다.",
      mentions: ["test"],
    },
  ],
};

/* 6절 self-check */
export const IP_CHECK: ShortExplainerSpec = {
  id: "ip-check",
  tag: "6절 확인 질문",
  question: "경로를 되짚어 볼까?",
  scenes: [
    {
      label: "온도",
      title: "T를 한 건으로 고르면 왜 안 되나",
      subtitle: "보정 집합 전체",
      diagram: { nodes: [N("req", "분류 예측", "pred-184", C[0], R[0], "accent"), N("t", "온도 T", "1.5", C[1], R[1])], edges: [{ from: "req", to: "t" }] },
      takeaway: "**온도 T**는 보정 집합에서 고른다",
      narration: "분류 예측 하나만 보고 온도 T를 고르면 원하는 confidence에 맞추는 데 그친다.",
      mentions: ["분류 예측", "온도 T"],
    },
    {
      label: "평균",
      title: ".725는 두 view의 평균이다",
      subtitle: "model A",
      diagram: { nodes: [N("req", "분류 예측", "pred-184", C[0], R[0]), N("t", "온도 T", "1.5", C[1], R[1]), N("avg", "view 평균", ".725", C[0], R[2], "accent")], edges: [{ from: "t", to: "avg" }], pulses: [{ from: "t", to: "avg", kind: "payload" }], highlight: ["avg"] },
      takeaway: "**view 평균** .725가 결합의 한쪽이다",
      narration: "model A의 view 평균은 (.750+.700)/2로 .725가 된다.",
      mentions: ["view 평균"],
    },
    {
      label: "행동",
      title: "신발이 top이어도 검토 대기다",
      subtitle: ".6935<.700",
      diagram: { nodes: [N("req", "분류 예측", "pred-184", C[0], R[0], "muted"), N("t", "온도 T", "1.5", C[1], R[1], "muted"), N("avg", "view 평균", ".725", C[0], R[2]), N("act", "검토 대기", ".6935<.700", C[1], R[2], "warn")], edges: [{ from: "avg", to: "act" }], pulses: [{ from: "avg", to: "act", kind: "request" }], highlight: ["act"] },
      takeaway: "기준에 못 미치면 **검토 대기**로 보낸다",
      narration: "결합한 신발 확률 .6935가 자동 분류 기준 .700보다 작으므로 검토 대기가 된다.",
      mentions: ["검토 대기"],
    },
  ],
};
