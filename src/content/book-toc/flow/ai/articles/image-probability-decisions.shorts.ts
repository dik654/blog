// 장면 1 overview, 장면 2 temperature, 장면 3 aggregation, 장면 4 action, 장면 5 evidence-boundary, 장면 6 self-check
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/image-probability-decisions(4권 9장 9.4). 장 층의 "확률 판정" 칸(C0·R2)을 확대한 그림이다.
 * 주인공 ‘분류 예측’(분홍 원 점, C0·R0)은 예측 pred-184다. 점수 (4, 2, 0)과 결합 확률 .6935, 기준 .700은 글의 가정이다.
 */
const ZOOM = { path: ["4권 만들기", "이미지 분류", "확률 판정"], origin: { x: 222, y: 138 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const req = (role: string, tone: ShortNode["tone"] = "accent") => N("req", "분류 예측", role, C[0], R[0], tone);

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-imgprob",
  tag: "9.4 확률 판정",
  question: "분류 점수를 보고 자동 처리할지 검토를 기다릴지 어떻게 정할까?",
  scenes: [
    {
      label: "점수",
      title: "raw score는 아직 확률도 행동도 아니다",
      subtitle: "(4, 2, 0)",
      diagram: { nodes: [req("점수 4·2·0"), N("act", "판정 경로", "네 결정", C[1], R[1], "accent")], edges: [{ from: "req", to: "act" }], pulses: [{ from: "req", to: "act", kind: "payload" }], zoom: ZOOM, highlight: ["act"] },
      takeaway: "**분류 예측**에서 실제 처리까지 네 단계를 거친다",
      narration: "분류 예측 pred-184를 보자. 신발 점수가 가장 크지만 판정 경로를 거쳐야 업무 행동이 정해진다.",
      mentions: ["분류 예측", "판정 경로"],
    },
    {
      label: "온도",
      title: "보정 집합에서 고른 T로 눈금을 맞춘다",
      subtitle: "T=1.5",
      diagram: { nodes: [req("신발 .750"), N("act", "판정 경로", "네 결정", C[1], R[1]), N("t", "온도 T", "1.5", C[0], R[2], "accent")], edges: [{ from: "t", to: "req" }], pulses: [{ from: "t", to: "req", kind: "payload" }], zoom: ZOOM, highlight: ["t"] },
      takeaway: "**온도 T**는 순서를 두고 간격만 바꾼다",
      narration: "보정 집합의 평균 NLL이 가장 작은 온도 T=1.5를 고른다. 신발 확률은 .750이 되고 class 순서는 그대로다.",
      mentions: ["온도 T"],
    },
    {
      label: "결합",
      title: "view를 평균한 뒤 model을 합친다",
      subtitle: ".725와 .620",
      diagram: { nodes: [req("신발 .750"), N("act", "판정 경로", "네 결정", C[1], R[1], "muted"), N("t", "온도 T", "1.5", C[0], R[2], "muted"), N("mix", "결합 확률", ".6935", C[1], R[2], "accent")], edges: [{ from: "t", to: "mix" }], pulses: [{ from: "t", to: "mix", kind: "payload" }], zoom: ZOOM, highlight: ["mix"] },
      takeaway: "**결합 확률**은 정해진 순서로 만든다",
      narration: "model 하나 안에서 view를 평균하고, weight (.7, .3)로 model을 합치면 결합 확률은 .6935다.",
      mentions: ["결합 확률"],
    },
    {
      label: "행동",
      title: "기준에 못 미치면 검토 대기로 보낸다",
      subtitle: ".6935<.700",
      diagram: { nodes: [req("신발 top"), N("act", "판정 경로", "네 결정", C[1], R[1], "muted"), N("t", "온도 T", "1.5", C[0], R[2], "muted"), N("mix", "결합 확률", ".6935", C[1], R[2]), N("wait", "검토 대기", "기준 .700", C[0], R[3], "warn")], edges: [{ from: "mix", to: "wait" }], pulses: [{ from: "mix", to: "wait", kind: "request" }], zoom: ZOOM, highlight: ["wait"] },
      takeaway: "top이 신발이어도 **검토 대기**다",
      narration: "결합한 확률이 기준 .700에 못 미치므로 검토 대기가 된다. 예측 class와 업무 행동은 다르다.",
      mentions: ["검토 대기"],
    },
    {
      label: "자료",
      title: "선택에 쓴 자료를 나눠 두고 test는 마지막",
      subtitle: "untouched test",
      diagram: { nodes: [req("신발 top", "muted"), N("act", "판정 경로", "네 결정", C[1], R[1]), N("data", "자료 분리", "test는 한 번", C[0], R[2], "accent"), N("mix", "결합 확률", ".6935", C[1], R[2], "muted"), N("wait", "검토 대기", "기준 .700", C[0], R[3], "muted")], edges: [{ from: "data", to: "act" }], zoom: ZOOM, highlight: ["data"] },
      takeaway: "**자료 분리**가 선택의 증거를 지킨다",
      narration: "보정·결합·기준을 고르는 자료를 나누고 기록한다. 자료 분리가 없으면 마지막 결과가 무엇의 증거인지 알 수 없다.",
      mentions: ["자료 분리"],
    },
    {
      label: "점검",
      title: "판정 경로를 질문 셋으로 되짚는다",
      subtitle: "온도·결합·행동",
      diagram: { nodes: [req("신발 top", "muted"), N("act", "판정 경로", "네 결정", C[1], R[1]), N("data", "자료 분리", "test는 한 번", C[0], R[2], "muted"), N("mix", "결합 확률", ".6935", C[1], R[2], "muted"), N("check", "확인 질문", "세 가지", C[0], R[3], "accent")], edges: [{ from: "data", to: "check" }], zoom: ZOOM, highlight: ["check"] },
      takeaway: "**확인 질문** 세 가지로 보정과 결합, 판정을 되짚는다",
      narration: "확인 질문은 세 가지다. 한 사례만 보고 온도를 정하면 왜 안 될까? 평균 확률 .725는 어떻게 구했을까? 신발일 확률이 가장 높아도 자동 분류를 보류한 이유는 무엇일까?",
      mentions: ["확인 질문"],
    },
  ],
};
