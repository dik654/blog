import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/early-stopping의 절 머리 흐름 그림. 값은 모두 본문의 설명용 가정이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const ES_STOP: ShortExplainerSpec = {
  id: "es-stop",
  tag: "3절 멈춤과 복원",
  question: "언제 멈추고 뭘 주나?",
  scenes: [
    {
      label: "초과",
      title: "counter가 patience를 넘는 첫 순간",
      subtitle: "c > P",
      diagram: {
        nodes: [N("req", "자료 한 행", "검증 손실 .41", C[0], R[0], "accent"), N("c", "counter 3", "P=2 초과", C[1], R[0], "base"), N("stop", "stop", "eval 5", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "c" }, { from: "c", to: "stop" }],
        pulses: [{ from: "c", to: "stop", kind: "request" }],
        highlight: ["req", "stop"],
      },
      takeaway: "**counter 3**이 되어 **stop**한다",
      narration: "검증 자료 한 행씩의 손실을 평균한 값이 .41인 eval 5에서 counter 3이 되어 P=2를 넘으면 멈춘다.",
      mentions: ["자료 한 행", "counter 3", "stop"],
    },
    {
      label: "최선",
      title: "반환 index는 가장 낮은 손실의 것",
      subtitle: "argmin",
      diagram: {
        nodes: [N("req", "자료 한 행", "검증 손실 .41", C[0], R[0], "accent"), N("c", "counter 3", "P=2 초과", C[1], R[0], "base"), N("stop", "stop", "eval 5", C[1], R[1], "base"), N("best", "eval 2", "loss .38", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "c" }, { from: "c", to: "stop" }, { from: "stop", to: "best" }],
        pulses: [{ from: "stop", to: "best", kind: "request" }],
        highlight: ["req", "best"],
      },
      takeaway: "**eval 2**의 손실이 가장 낮다",
      narration: "stop 이전의 평가 가운데 손실이 가장 낮은 것은 eval 2의 .38이다.",
      mentions: ["eval 2"],
    },
    {
      label: "복원",
      title: "마지막 상태 대신 그 저장본을 불러온다",
      subtitle: "immutable snapshot",
      diagram: {
        nodes: [N("req", "자료 한 행", "검증 손실 .41", C[0], R[0], "accent"), N("c", "counter 3", "P=2 초과", C[1], R[0], "base"), N("stop", "stop", "eval 5", C[1], R[1], "base"), N("best", "eval 2", "loss .38", C[0], R[1], "base"), N("ret", "반환", "저장본 복원", C[0], R[2], "accent")],
        edges: [{ from: "req", to: "c" }, { from: "c", to: "stop" }, { from: "stop", to: "best" }, { from: "best", to: "ret" }],
        pulses: [{ from: "best", to: "ret", kind: "request" }],
        highlight: ["req", "ret"],
      },
      takeaway: "**반환**은 last가 아니라 저장해 둔 best다",
      narration: "best event마다 지워지지 않는 저장본을 남겨야 eval 2를 복원해 반환할 수 있다.",
      mentions: ["반환"],
    },
  ],
};

export const ES_ARTIFACT: ShortExplainerSpec = {
  id: "es-artifact",
  tag: "4절 저장 꾸러미",
  question: "무엇을 함께 남기나?",
  scenes: [
    {
      label: "모델",
      title: "선택된 평가의 parameter를 고정한다",
      subtitle: "immutable snapshot",
      diagram: {
        nodes: [N("req", "자료 한 행", "검증 목록", C[0], R[0], "accent"), N("model", "model state", "eval 2의 값", C[1], R[0], "base"), N("pre", "data 계약", "전처리·label", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "model" }, { from: "model", to: "pre" }],
        pulses: [{ from: "model", to: "pre", kind: "request" }],
        highlight: ["req", "pre"],
      },
      takeaway: "**model state**만으로는 입력을 재현할 수 없다",
      narration: "자료 한 행을 같은 방식으로 다시 읽으려면 model state와 함께 data 계약, 곧 전처리와 label mapping, validation manifest digest를 남긴다.",
      mentions: ["자료 한 행", "model state", "data 계약"],
    },
    {
      label: "학습",
      title: "이어 배울 때는 optimizer 상태도",
      subtitle: "moment·LR·scaler",
      diagram: {
        nodes: [N("req", "자료 한 행", "검증 목록", C[0], R[0], "accent"), N("model", "model state", "eval 2의 값", C[1], R[0], "base"), N("pre", "data 계약", "전처리·label", C[1], R[1], "base"), N("opt", "optimizer", "moment·LR", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "model" }, { from: "model", to: "pre" }, { from: "pre", to: "opt" }],
        pulses: [{ from: "pre", to: "opt", kind: "request" }],
        highlight: ["req", "opt"],
      },
      takeaway: "**optimizer** 상태가 있어야 같은 길을 잇는다",
      narration: "resume까지 한다면 optimizer moment, LR clock, scaler를 함께 저장한다.",
      mentions: ["optimizer"],
    },
    {
      label: "기록",
      title: "왜 이 모델인지 남긴다",
      subtitle: "metric·δ·patience",
      diagram: {
        nodes: [N("req", "자료 한 행", "검증 목록", C[0], R[0], "accent"), N("model", "model state", "eval 2의 값", C[1], R[0], "base"), N("pre", "data 계약", "전처리·label", C[1], R[1], "base"), N("opt", "optimizer", "moment·LR", C[0], R[1], "base"), N("rec", "선택 기록", "best·stop index", C[0], R[2], "accent")],
        edges: [{ from: "req", to: "model" }, { from: "model", to: "pre" }, { from: "pre", to: "opt" }, { from: "opt", to: "rec" }],
        pulses: [{ from: "opt", to: "rec", kind: "request" }],
        highlight: ["req", "rec"],
      },
      takeaway: "**선택 기록**이 있어야 다시 고를 수 있다",
      narration: "metric, direction, δ, patience, cadence, best와 stop index를 선택 기록으로 남긴다.",
      mentions: ["선택 기록"],
    },
  ],
};
