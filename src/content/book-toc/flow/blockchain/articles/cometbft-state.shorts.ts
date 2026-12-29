// 장면 1 overview, 장면 2 durable-stores, 장면 3 replay, 장면 4 state-sync
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

const zoom = { path: ["5권 앱과 합의", "1부 블록 전달", "3장 반영 시점"], origin: { x: 66, y: 99 } };
const node = (id: string, column: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, x: C[column], y: R[row], label, role, tone });

function diagram(nodes: ShortNode[], links: readonly (readonly [string, string])[], highlight: string[]): ShortDiagram {
  const edges = links.map(([from, to]) => ({ from, to }));
  return {
    zoom, nodes, edges, highlight,
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const block = node("block", 0, 0, "보관한 블록", "B42", "store");
const answer = node("answer", 1, 0, "처리 응답", "F42", "store");
const app = node("app", 1, 1, "앱의 상태", "h42", "store");
const state = (role: string) => node("state", 0, 1, "기준 상태", role, "accent");
const verdict = node("verdict", 0, 2, "복구 판정", "mock 재생");
const next = node("next", 1, 2, "다음 시작점", "높이 43");
const trust = node("trust", 0, 3, "신뢰 header", "h·h+1·h+2");
const outside = node("outside", 1, 3, "외부 사본", "snapshot");
const saved = [["block", "answer"], ["answer", "app"]] as const;
const recover = [...saved, ["app", "state"], ["state", "verdict"], ["verdict", "next"]] as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc-cometbft-state",
  tag: "기준 상태",
  question: "재시작은 어디서부터?",
  scenes: [
    {
      label: "멈춤",
      title: "앱은 저장했는데 상태는 뒤에 남았다",
      subtitle: "h42 · h42 · h41",
      diagram: diagram([block, app, state("아직 h41")], [["block", "app"]], ["state"]),
      takeaway: "**보관한 블록**은 B42인데 **기준 상태**는 h41이다.",
      narration: "보관한 블록 B42를 앱에 반영해 앱의 상태는 h42가 됐지만, 기준 상태를 저장하기 전에 node가 멈췄다.",
      mentions: ["보관한 블록", "B42", "앱의 상태", "기준 상태", "h41"],
    },
    {
      label: "순서",
      title: "저장 순서가 흔적을 남긴다",
      subtitle: "블록 → 응답 → 앱 → 상태",
      diagram: diagram([block, answer, app, state("아직 h41")], [...saved, ["app", "state"]], ["answer"]),
      takeaway: "앱 Commit보다 **처리 응답**을 먼저 저장해 둔다.",
      narration: "블록을 저장한 뒤 처리 응답 F42를 남기고, 앱 Commit을 거쳐 마지막에 기준 상태를 저장한다.",
      mentions: ["처리 응답", "F42", "기준 상태"],
    },
    {
      label: "복구",
      title: "응답을 다시 써서 상태만 채운다",
      subtitle: "앱은 다시 실행하지 않는다",
      diagram: diagram([block, answer, app, state("h42"), verdict, next], recover, ["verdict", "next"]),
      takeaway: "**복구 판정**을 마치면 **다음 시작점**은 높이 43이다.",
      narration: "복구 판정은 저장한 F42로 mock 재생을 골라 기준 상태를 h42로 올린다. AppHash가 맞으면 다음 시작점은 높이 43이다.",
      mentions: ["복구 판정", "F42", "기준 상태", "h42", "다음 시작점", "높이 43"],
    },
    {
      label: "새 node",
      title: "기록이 없는 새 node는 다르게 시작한다",
      subtitle: "state sync",
      diagram: diagram(
        [block, answer, app, state("h42"), verdict, next, trust, outside],
        [...recover, ["trust", "outside"]],
        ["trust", "outside"],
      ),
      takeaway: "**외부 사본**은 **신뢰 header**와 맞아야 시작점이 된다.",
      narration: "새 node는 외부 사본인 snapshot을 받아 적용하고, 신뢰 header로 확인한 값과 맞을 때만 저장해 이어 간다.",
      mentions: ["외부 사본", "snapshot", "신뢰 header"],
    },
  ],
};
