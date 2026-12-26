import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #overview. rank 계약 → node 안 → node 밖 → 완료와 지표. 값(N개)은 본문의 all-reduce 설명이다. */
const RANK: ShortNode = { id: "rank", label: "rank 조각", role: "값 N개", x: C[0], y: R[0], tone: "accent" };
const DEAL: ShortNode = { id: "deal", label: "호출 계약", role: "연산·순서", x: C[1], y: R[0], tone: "store" };
const LOCAL: ShortNode = { id: "local", label: "노드 안", role: "NVLink·PCIe", x: C[0], y: R[1] };
const FAB: ShortNode = { id: "fab", label: "노드 밖", role: "HCA·fabric", x: C[1], y: R[1] };
const DONE: ShortNode = { id: "done", label: "모두 완료", role: "결과 N개", x: C[1], y: R[2] };
const STUCK: ShortNode = { id: "stuck", label: "timeout", role: "하나만 달라도", x: C[1], y: R[1], tone: "warn" };
const METER: ShortNode = { id: "meter", label: "지표", role: "algbw·busbw", x: C[0], y: R[2] };

const d = (nodes: ShortNode[], edges: NonNullable<ShortScene["diagram"]["edges"]>, from: string, to: string, highlight: string[]): ShortScene["diagram"] => ({
  nodes,
  edges,
  pulses: [{ from, to, kind: "payload" }],
  highlight,
});

export const COLL_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "coll-overview",
  tag: "collective 흐름",
  question: "언제 끝난 것일까?",
  scenes: [
    {
      label: "계약",
      title: "모든 rank가 같은 계약으로 들어와야 시작한다",
      subtitle: "연산·개수·자료형·순서",
      diagram: d([RANK, DEAL, STUCK], [{ from: "rank", to: "deal" }, { from: "deal", to: "stuck" }], "rank", "deal", ["rank", "deal"]),
      takeaway: "**호출 계약**이 어긋나면 전체가 멈춘다",
      narration: "rank 조각은 값 N개다. 그런데 한 rank라도 연산이나 개수, 순서가 다르면 호출 계약이 깨지고 나머지는 기다리다가 timeout을 만날 수 있다.",
      mentions: ["rank 조각", "N개", "호출 계약", "순서", "timeout"],
    },
    {
      label: "노드 안",
      title: "먼저 노드 안 NVLink와 PCIe를 지난다",
      subtitle: "local path",
      diagram: d([RANK, DEAL, LOCAL], [{ from: "rank", to: "deal" }, { from: "rank", to: "local" }], "rank", "local", ["local"]),
      takeaway: "**노드 안** 경로도 완료 시간에 들어간다",
      narration: "같은 노드의 GPU끼리는 NVLink·PCIe를 타고 조각을 합친다. 이 노드 안 구간이 느리면 뒤의 망이 빨라도 끝이 당겨지지 않는다.",
      mentions: ["NVLink·PCIe", "노드 안"],
    },
    {
      label: "노드 밖",
      title: "노드를 넘으면 HCA와 fabric이 이어받는다",
      subtitle: "remote path",
      diagram: d([RANK, DEAL, LOCAL, FAB], [{ from: "rank", to: "deal" }, { from: "rank", to: "local" }, { from: "local", to: "fab" }], "local", "fab", ["fab"]),
      takeaway: "**노드 밖** 길까지 하나의 작업이다",
      narration: "노드 안에서 모은 조각은 HCA·fabric을 건너 다른 노드의 조각과 만난다. 이 노드 밖 구간의 경로와 혼잡, 장애도 함께 본다.",
      mentions: ["HCA·fabric", "노드 밖"],
    },
    {
      label: "완료",
      title: "모두가 결과를 받고, 지표는 counter와 따로 읽는다",
      subtitle: "algbw · busbw · counter",
      diagram: d([RANK, DEAL, LOCAL, FAB, DONE, METER], [{ from: "rank", to: "deal" }, { from: "rank", to: "local" }, { from: "local", to: "fab" }, { from: "fab", to: "done" }, { from: "done", to: "meter" }], "fab", "done", ["done", "meter"]),
      takeaway: "**모두 완료**가 돼야 끝이다",
      narration: "결과 N개가 모든 rank에 남으면 모두 완료다. 여기서 나온 algbw·busbw 지표는 link를 실제로 지난 양을 뜻하지 않으니 wire counter로 따로 확인한다.",
      mentions: ["결과 N개", "모두 완료", "algbw·busbw", "지표"],
    },
  ],
};
