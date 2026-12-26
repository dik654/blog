/** 본문 대응: #overview 절 머리 그림. 값은 본문 값이고 노드 수·이미지 구분은 (가정)이다. */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const COMPAT_STOP_SHORT: ShortExplainerSpec = {
  id: "cmp-stop",
  tag: "1절 도입",
  question: "왜 작업이 멈췄을까?",
  scenes: [
    {
      label: "배포",
      title: "16대에 같은 이미지를 배포한다",
      subtitle: "(가정) B300 16노드",
      diagram: {
        nodes: [
          N("img", "컨테이너", "같은 이미지", C[0], R[0], "accent"),
          N("one", "한 노드 시험", "모두 성공", C[1], R[1], "base"),
        ],
        edges: [{ from: "img", to: "one" }],
        pulses: [{ from: "img", to: "one", kind: "payload" }],
        highlight: ["img", "one"],
      },
      takeaway: "**한 노드 시험**은 모두 성공했다",
      narration: "B300 16노드에 같은 컨테이너 이미지를 배포하고 한 노드 시험을 했더니 모두 성공했다(가정).",
      mentions: ["컨테이너", "한 노드 시험"],
    },
    {
      label: "멈춤",
      title: "16노드 작업은 시작하지 못한다",
      subtitle: "rank 하나가 막힌다",
      diagram: {
        nodes: [
          N("img", "컨테이너", "같은 이미지", C[0], R[0], "base"),
          N("one", "한 노드 시험", "모두 성공", C[1], R[1], "base"),
          N("job", "16노드 작업", "rank 멈춤", C[0], R[2], "warn"),
        ],
        edges: [{ from: "img", to: "one" }, { from: "one", to: "job" }],
        pulses: [{ from: "one", to: "job", kind: "payload" }],
        highlight: ["job"],
      },
      takeaway: "**16노드 작업**은 rank 하나가 통신을 못 시작해 멈춘다",
      narration: "그런데 16노드 작업에서는 rank 하나가 통신을 시작하지 못해 멈췄다.",
      mentions: ["16노드 작업"],
    },
    {
      label: "원인",
      title: "그 노드만 호스트 조합이 달랐다",
      subtitle: "조용히 물러난 경로",
      diagram: {
        nodes: [
          N("img", "컨테이너", "같은 이미지", C[0], R[0], "base"),
          N("one", "한 노드 시험", "모두 성공", C[1], R[1], "base"),
          N("job", "16노드 작업", "rank 멈춤", C[0], R[2], "warn"),
          N("host", "그 노드", "커널·NIC 다름", C[1], R[3], "warn"),
        ],
        edges: [{ from: "img", to: "one" }, { from: "one", to: "job" }, { from: "job", to: "host" }],
        pulses: [{ from: "job", to: "host", kind: "payload" }],
        highlight: ["host"],
      },
      takeaway: "**그 노드**만 커널과 NIC 펌웨어 조합이 달랐다",
      narration: "확인해 보니 그 노드만 커널과 NIC 펌웨어 조합이 달랐고, 컨테이너 안 통신 라이브러리는 다른 경로로 조용히 물러나 있었다.",
      mentions: ["그 노드", "컨테이너"],
    },
  ],
};
