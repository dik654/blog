// 장면 1 overview, 장면 2 gap, 장면 3 audit, 장면 4 ablation
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/regularization-practice(4권 1부 5장 5.4절). 장 흐름의 '벌어진 오차' 칸(C0·R2)을 확대한 그림이다.
 * 장면 i ↔ 본문 절: 1 overview, 2 gap, 3 audit, 4 ablation (공통 끝 절 제외).
 * 구체물은 자료 한 행이다. 값(.18, .31, .13, .80, .82)은 모두 본문의 설명용 가정이다.
 */
const ZOOM = { path: ["4권 만들기", "학습 돌리기", "벌어진 오차"], origin: { x: 66, y: 142 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-rg-article",
  tag: "5.4 벌어진 오차",
  question: "간격은 왜 벌어졌나?",
  scenes: [
    {
      label: "두 오차",
      title: "같은 자료를 두 무리로 나눠 잰다",
      subtitle: "1절 · 용어부터 분리",
      diagram: {
        nodes: [N("req", "자료 한 행", "train·val 중 하나", C[0], R[0], "accent"), N("tr", "train loss", "갱신에 쓴 행", C[1], R[0], "accent"), N("va", "val loss", "갱신에 안 쓴 행", C[1], R[1], "accent"), N("audit", "원인 감사", "확정은 그 뒤", C[0], R[1], "base")],
        edges: [{ from: "req", to: "tr" }, { from: "tr", to: "va" }, { from: "va", to: "audit" }],
        pulses: [{ from: "va", to: "audit", kind: "request" }],
        zoom: ZOOM,
        highlight: ["req", "tr", "va"],
      },
      takeaway: "**train loss**와 **val loss**의 간격은 판정의 시작일 뿐이다",
      narration: "자료 한 행은 train에 속해 갱신에 쓰이거나 validation에 속해 채점만 받는다. 두 무리의 train loss와 val loss가 벌어져도 곧바로 과적합은 아니라서 원인 감사가 남는다.",
      mentions: ["자료 한 행", "train loss", "val loss", "원인 감사"],
    },
    {
      label: "간격",
      title: "같은 checkpoint, 같은 loss의 두 평균을 뺀다",
      subtitle: "2절 · G = val − train",
      diagram: {
        nodes: [N("req", "자료 한 행", "평균에 들어감", C[0], R[0], "accent"), N("tr", "train 평균", ".18", C[1], R[0], "base"), N("va", "val 평균", ".31", C[1], R[1], "base"), N("g", "gap G", ".31−.18=.13", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "tr" }, { from: "tr", to: "va" }, { from: "va", to: "g" }],
        pulses: [{ from: "va", to: "g", kind: "request" }],
        zoom: ZOOM,
        highlight: ["req", "g"],
      },
      takeaway: "**gap G**는 .13이지만 크기만으로 좋고 나쁨을 모른다",
      narration: "자료 한 행의 loss를 모은 train 평균 .18과 val 평균 .31의 차이가 gap G .13이다(설명용 가정). .80과 .82처럼 gap이 작아도 underfitting일 수 있다.",
      mentions: ["자료 한 행", "gap G", "train 평균", "val 평균"],
    },
    {
      label: "감사",
      title: "과적합을 판단하기 전에 네 원인을 확인한다",
      subtitle: "3절 · regularizer는 그 뒤",
      diagram: {
        nodes: [N("req", "자료 한 행", "split에 섞였나", C[0], R[0], "accent"), N("lk", "누출", "같은 사용자", C[1], R[0], "accent"), N("pm", "처리 불일치", "변환·분모", C[1], R[1], "accent"), N("nz", "잡음·이동", "label·분포", C[0], R[1], "base")],
        edges: [{ from: "req", to: "lk" }, { from: "lk", to: "pm" }, { from: "pm", to: "nz" }],
        pulses: [{ from: "pm", to: "nz", kind: "request" }],
        zoom: ZOOM,
        highlight: ["req", "lk", "pm"],
      },
      takeaway: "**누출**과 **처리 불일치**는 regularizer로 못 고친다",
      narration: "자료 한 행의 누출, 처리 불일치, 잡음·이동을 먼저 살핀다. 네 원인을 배제한 뒤에도 학습 오차가 낮은 채 검증 오차와의 차이가 계속 벌어지면 과적합을 의심한다.",
      mentions: ["자료 한 행", "누출", "처리 불일치", "잡음·이동"],
      textOnly: [],
    },
    {
      label: "한 축",
      title: "seed를 짝지어 regularizer 하나만 바꾼다",
      subtitle: "4절 · 이득과 부작용",
      diagram: {
        nodes: [N("req", "자료 한 행", "같은 split", C[0], R[0], "accent"), N("base", "baseline", "seed 3개", C[1], R[0], "base"), N("reg", "한 축 변경", "같은 seed", C[1], R[1], "accent"), N("d", "paired Δ", "짝끼리 뺌", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "base" }, { from: "base", to: "reg" }, { from: "reg", to: "d" }],
        pulses: [{ from: "reg", to: "d", kind: "request" }],
        zoom: ZOOM,
        highlight: ["req", "reg", "d"],
      },
      takeaway: "**한 축 변경**의 효과는 **paired Δ**로 본다",
      narration: "자료 한 행의 split과 update 수를 같게 두고 baseline과 한 축 변경 run을 seed끼리 뺀 paired Δ를 본다. train fit, worst slice, calibration, cost도 함께 본다.",
      mentions: ["자료 한 행", "baseline", "한 축 변경", "paired Δ"],
    },
  ],
};
