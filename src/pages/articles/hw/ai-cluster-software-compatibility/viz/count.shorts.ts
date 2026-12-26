/** 본문 대응: #case 절 머리 그림. 값은 본문 값이고 노드 수·이미지 구분은 (가정)이다. */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const COMPAT_COUNT_SHORT: ShortExplainerSpec = {
  id: "cmp-count",
  tag: "3절 숫자",
  question: "93.75%면 충분할까?",
  scenes: [
    {
      label: "두 이미지",
      title: "15대는 A, 1대는 B",
      subtitle: "하나의 학습 작업",
      diagram: {
        nodes: [
          N("a", "15대", "이미지 A", C[0], R[0], "base"),
          N("b", "1대", "이미지 B", C[1], R[1], "warn"),
        ],
        edges: [{ from: "a", to: "b" }],
        pulses: [{ from: "a", to: "b", kind: "payload" }],
        highlight: ["a", "b"],
      },
      takeaway: "**1대**만 이미지가 다르다",
      narration: "16노드 학습 작업에서 15대는 이미지 A, 1대만 이미지 B라고 하자(가정).",
      mentions: ["15대", "1대"],
    },
    {
      label: "대기",
      title: "초기화가 멈추면 모두 기다린다",
      subtitle: "GPU 128개",
      diagram: {
        nodes: [
          N("a", "15대", "이미지 A", C[0], R[0], "base"),
          N("b", "1대", "이미지 B", C[1], R[1], "warn"),
          N("wait", "GPU 128개", "모두 대기", C[0], R[2], "warn"),
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "wait" }],
        pulses: [{ from: "b", to: "wait", kind: "payload" }],
        highlight: ["wait"],
      },
      takeaway: "**GPU 128개**가 통신 초기화 하나를 기다린다",
      narration: "그 1대의 네트워크 장치 이름이나 통신 라이브러리 동작이 달라 communicator 초기화가 멈추면 GPU 128개가 모두 기다린다.",
      mentions: ["1대", "GPU 128개"],
    },
    {
      label: "문턱",
      title: "15/16으로는 시작할 수 없다",
      subtitle: "16/16이 문턱",
      diagram: {
        nodes: [
          N("a", "15대", "이미지 A", C[0], R[0], "base"),
          N("b", "1대", "이미지 B", C[1], R[1], "warn"),
          N("wait", "GPU 128개", "모두 대기", C[0], R[2], "warn"),
          N("gate", "16/16 통과", "preflight", C[1], R[3], "store"),
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "wait" }, { from: "a", to: "gate" }],
        pulses: [{ from: "a", to: "gate", kind: "payload" }],
        highlight: ["gate"],
      },
      takeaway: "**16/16 통과**라야 작업을 시작한다",
      narration: "배포 성공률 15/16은 93.75%지만 모자란다. 같은 manifest와 preflight가 16/16 통과해야 한다.",
      mentions: ["16/16 통과"],
    },
  ],
};
