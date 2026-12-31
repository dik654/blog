// 장면 1 overview, 장면 2 state-machine, 장면 3 stop-and-restore, 장면 4 artifact
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/early-stopping(4권 1부 5장 5.5절). 장 흐름의 '조기 종료' 칸(C1·R2)을 확대한 그림이다.
 * 장면 i ↔ 본문 절: 1 overview, 2 state-machine, 3 stop-and-restore, 4 artifact (공통 끝 절 제외).
 * 구체물은 자료 한 행(검증 자료)이다. 값(.42 .38 .39 .40 .41, δ=0, P=2)은 모두 본문의 설명용 가정이다.
 */
const ZOOM = { path: ["4권 만들기", "학습 돌리기", "조기 종료"], origin: { x: 222, y: 142 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-es-article",
  tag: "5.5 조기 종료",
  question: "어느 모델을 돌려주나?",
  scenes: [
    {
      label: "다섯 손실",
      title: "멈춘 곳과 돌려줄 곳이 다르다",
      subtitle: "1절 · 다섯 validation",
      diagram: {
        nodes: [N("req", "자료 한 행", "검증 자료의 행", C[0], R[0], "accent"), N("loss", "val loss", ".42 .38 .39", C[1], R[0], "accent"), N("best", "best", "eval 2의 .38", C[1], R[1], "accent"), N("stop", "stop", "eval 5", C[0], R[1], "base")],
        edges: [{ from: "req", to: "loss" }, { from: "loss", to: "best" }, { from: "best", to: "stop" }],
        pulses: [{ from: "best", to: "stop", kind: "request" }],
        zoom: ZOOM,
        highlight: ["req", "loss", "best"],
      },
      takeaway: "**best**는 eval 2, **stop**은 eval 5다",
      narration: "검증 자료 한 행들의 평균인 val loss가 .42, .38, .39, .40, .41이면 best는 eval 2의 .38이고 stop은 eval 5다.",
      mentions: ["자료 한 행", "val loss", "best", "stop"],
    },
    {
      label: "상태",
      title: "비교 한 번이 best와 counter를 바꾼다",
      subtitle: "2절 · m < b − δ",
      diagram: {
        nodes: [N("req", "자료 한 행", "평가에 쓰임", C[0], R[0], "accent"), N("m", "새 loss", "m", C[1], R[0], "base"), N("b", "best b", "개선하면 교체", C[1], R[1], "accent"), N("c", "counter c", "0 또는 +1", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "m" }, { from: "m", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        zoom: ZOOM,
        highlight: ["req", "b", "c"],
      },
      takeaway: "**새 loss**가 **best b**보다 δ 넘게 낮아지면 **counter c**를 0으로 돌린다",
      narration: "자료 한 행들로 낸 새 loss가 best b보다 δ 넘게 낮으면 best b를 바꾸고 counter c를 0으로 돌린다. 아니면 counter c만 1 늘린다.",
      mentions: ["자료 한 행", "새 loss", "best b", "counter c"],
    },
    {
      label: "복원",
      title: "last를 버리고 best 저장본을 되살린다",
      subtitle: "3절 · c > P",
      diagram: {
        nodes: [N("req", "자료 한 행", "같은 검증 자료", C[0], R[0], "accent"), N("c", "counter 3", "P=2 초과", C[1], R[0], "base"), N("stop", "stop", "eval 5", C[1], R[1], "accent"), N("ret", "반환", "eval 2 저장본", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "c" }, { from: "c", to: "stop" }, { from: "stop", to: "ret" }],
        pulses: [{ from: "stop", to: "ret", kind: "request" }],
        zoom: ZOOM,
        highlight: ["req", "stop", "ret"],
      },
      takeaway: "**counter 3**에서 멈추고 **eval 2 저장본**을 돌려준다",
      narration: "자료 한 행들로 잰 손실이 세 번 연속 개선되지 않아 counter 3이 P=2를 넘으면 stop한다. 반환은 eval 2 저장본이다.",
      mentions: ["자료 한 행", "counter 3", "stop", "eval 2 저장본"],
    },
    {
      label: "꾸러미",
      title: "weight만으로는 복원이 끝나지 않는다",
      subtitle: "4절 · 재현 state",
      diagram: {
        nodes: [N("req", "자료 한 행", "검증 목록", C[0], R[0], "accent"), N("model", "model state", "eval 2", C[1], R[0], "accent"), N("opt", "optimizer", "moment·LR", C[1], R[1], "base"), N("rec", "선택 기록", "δ·P·index", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "model" }, { from: "model", to: "opt" }, { from: "opt", to: "rec" }],
        pulses: [{ from: "opt", to: "rec", kind: "request" }],
        zoom: ZOOM,
        highlight: ["req", "model", "rec"],
      },
      takeaway: "**model state**에 **선택 기록**을 함께 묶는다",
      narration: "자료 한 행을 다시 채점하려면 model state와 전처리, label mapping을, 학습을 잇는다면 optimizer까지 남긴다. 선택 기록에는 δ, patience, best와 stop index를 적는다.",
      mentions: ["자료 한 행", "model state", "optimizer", "선택 기록"],
      textOnly: ["best", "stop"],
    },
  ],
};
