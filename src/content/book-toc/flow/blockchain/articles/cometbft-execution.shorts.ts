// 장면 1 overview, 장면 2 validate-block, 장면 3 execute-block, 장면 4 save-state
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

const box = (id: string, column: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, x: C[column], y: R[row], label, role, tone });

const flow = (nodes: ShortNode[], links: [string, string][], highlight: string[]): ShortDiagram => ({
  zoom: { path: ["5권 앱과 합의", "1부 블록 전달", "3장 반영 시점"], origin: { x: 222, y: 99 } },
  nodes,
  edges: links.map(([from, to]) => ({ from, to })),
  pulses: links.map(([from, to], i) => ({ from, to, kind: "request" as const, delay: i * 0.18 })),
  highlight,
});

const block = box("block", 0, 0, "선택한 블록", "B41", "accent");

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc-comet-exec",
  tag: "실행과 저장",
  question: "블록을 정하면 끝일까?",
  scenes: [
    {
      label: "출발",
      title: "블록은 정했지만 앱은 그대로다",
      subtitle: "합의가 B41을 정한 직후",
      diagram: flow(
        [block, box("app", 0, 2, "앱 상태", "h40 · A40"), box("node", 0, 1, "노드 상태", "h40 · A40")],
        [["block", "node"]],
        ["block"],
      ),
      takeaway: "**선택한 블록**이 있어도 앱 상태는 아직 h40이다.",
      narration: "합의가 선택한 블록 B41을 적었지만 앱 상태와 노드 상태는 h40에 머문다.",
      mentions: ["선택한 블록", "앱 상태", "노드 상태"],
    },
    {
      label: "검증",
      title: "바로 다음 블록인지 확인한다",
      subtitle: "실패하면 앱을 부르지 않음",
      diagram: flow(
        [block, box("check", 1, 0, "이어짐 검사", "41 · A40", "accent"), box("app", 0, 2, "앱 상태", "h40 · A40"), box("node", 0, 1, "노드 상태", "h40 · A40")],
        [["block", "check"], ["node", "check"]],
        ["check"],
      ),
      takeaway: "**이어짐 검사**를 통과해야 B41을 실행한다.",
      narration: "이어짐 검사는 노드 상태를 읽어 B41의 높이와 직전 블록, A40을 맞춰 본다.",
      mentions: ["이어짐 검사", "노드 상태"],
    },
    {
      label: "실행",
      title: "실행 결과를 먼저 저장한다",
      subtitle: "앱 Commit보다 앞선 기록",
      diagram: flow(
        [block, box("check", 1, 0, "이어짐 검사", "41 · A40"), box("result", 1, 1, "실행 결과", "R41 저장", "accent"), box("app", 0, 2, "앱 상태", "h40 · A40"), box("node", 0, 1, "노드 상태", "h40 · A40")],
        [["block", "check"], ["check", "result"]],
        ["result"],
      ),
      takeaway: "**실행 결과** R41을 남긴 뒤에 앱이 Commit한다.",
      narration: "검증한 블록을 실행해 실행 결과 R41을 저장한다. 이때 다음 노드 상태의 AppHash는 아직 비어 있다.",
      mentions: ["실행 결과", "노드 상태"],
    },
    {
      label: "저장",
      title: "Commit 뒤에 노드 상태를 저장한다",
      subtitle: "멈추면 남은 높이로 판단",
      diagram: flow(
        [block, box("check", 1, 0, "이어짐 검사", "41 · A40"), box("result", 1, 1, "실행 결과", "R41 저장"), box("app", 0, 2, "앱 상태", "h41 · A41", "store"), box("node", 0, 1, "노드 상태", "h41 · A41", "store"), box("done", 1, 2, "저장한 결과", "세 곳 h41", "store")],
        [["block", "check"], ["check", "result"], ["result", "app"], ["app", "node"], ["app", "done"]],
        ["done"],
      ),
      takeaway: "**저장한 결과**의 높이를 보고 다시 할 일을 고른다.",
      narration: "앱 상태를 Commit한 뒤 노드 상태에 A41을 넣어 저장하면 저장한 결과가 모두 h41이 된다. 세 저장은 한 번에 묶이지 않는다.",
      mentions: ["저장한 결과", "앱 상태", "노드 상태"],
    },
  ],
};
