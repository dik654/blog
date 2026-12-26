import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #handoff-contract. INC-81 조사를 맡기기 전에 다섯 항목이 모두 있는지 본다(H = 다섯의 AND). */
export const SUBAGENT_HANDOFF_SHORT: ShortExplainerSpec = {
  id: "cc-handoff",
  tag: "11장 위임 계약",
  question: "맡길 준비가 됐나?",
  scenes: [
    {
      label: "질문",
      title: "목표와 읽을 snapshot을 먼저 묶는다",
      subtitle: "objective·input",
      diagram: {
        nodes: [
          { id: "o", label: "objective", role: "원인 후보", x: C[0], y: R[0], tone: "accent" },
          { id: "x", label: "input", role: "log·auth 폴더", x: C[1], y: R[0], tone: "accent" },
          { id: "c", label: "capability", role: "아직 빈칸", x: C[0], y: R[1], tone: "muted" },
          { id: "a", label: "artifact", role: "아직 빈칸", x: C[1], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "o", to: "x", dir: "none" }],
        highlight: ["o", "x"],
      },
      takeaway: "**objective**와 **input**이 같이 가야 한다",
      narration: "INC-81 조사를 맡긴다면 objective는 원인 후보를 찾는 것이고 input은 실패 log와 auth 폴더의 snapshot이다. 둘 중 하나라도 비면 무엇을 조사했는지 확인할 수 없다.",
      mentions: ["objective", "input"],
    },
    {
      label: "범위",
      title: "실행 범위와 반환 모양은 따로 정한다",
      subtitle: "capability·artifact",
      diagram: {
        nodes: [
          { id: "o", label: "objective", role: "원인 후보", x: C[0], y: R[0] },
          { id: "x", label: "input", role: "log·auth 폴더", x: C[1], y: R[0] },
          { id: "c", label: "capability", role: "Read·Grep만", x: C[0], y: R[1], tone: "accent" },
          { id: "a", label: "artifact", role: "JSON receipt", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "o", to: "x", dir: "none" }, { from: "o", to: "c" }, { from: "x", to: "a" }],
        highlight: ["c", "a"],
      },
      takeaway: "**capability**와 **artifact**는 서로 다른 약속이다",
      narration: "capability는 Read·Grep만 열고 source edit를 막는 실행 범위다. artifact는 원인 후보와 재현 command를 담는 JSON receipt다.",
      mentions: ["capability", "artifact", "receipt"],
    },
    {
      label: "검증",
      title: "main이 검증할 방법이 마지막 칸이다",
      subtitle: "verifier",
      diagram: {
        nodes: [
          { id: "o", label: "objective", role: "원인 후보", x: C[0], y: R[0] },
          { id: "x", label: "input", role: "log·auth 폴더", x: C[1], y: R[0] },
          { id: "c", label: "capability", role: "Read·Grep만", x: C[0], y: R[1] },
          { id: "a", label: "artifact", role: "JSON receipt", x: C[1], y: R[1] },
          { id: "v", label: "verifier", role: "main이 재확인", x: C[0], y: R[2], tone: "accent" },
          { id: "h", label: "H=1", role: "위임 시작", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "o", to: "x", dir: "none" }, { from: "o", to: "c" }, { from: "x", to: "a" }, { from: "c", to: "v" }, { from: "v", to: "h" }],
        pulses: [{ from: "v", to: "h", kind: "request" }],
        highlight: ["v", "h"],
      },
      takeaway: "**verifier**까지 다섯이 다 있어야 H=1이다",
      narration: "verifier는 main이 인용한 file을 다시 읽고 재현 test를 돌리는 방법이다. 다섯 항목이 모두 있으면 H=1이고, verifier 하나만 없어도 위임은 시작되지 않는다.",
      mentions: ["verifier", "H=1"],
    },
  ],
};
