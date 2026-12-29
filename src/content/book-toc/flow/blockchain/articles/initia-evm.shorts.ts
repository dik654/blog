// 장면 1 overview, 장면 2 tx-envelope, 장면 3 state-bridge, 장면 4 release
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

const box = (id: string, column: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, x: C[column], y: R[row], label, role, tone });

const zoom = { path: ["5권 앱과 합의", "2부 체인 비교", "4장 거래 식별"], origin: { x: 222, y: 25 } };
const wallet = box("wallet", 0, 0, "지갑의 거래", "T7 · nonce 7");
const wrap = box("wrap", 1, 0, "거래 포장", "SDK 거래", "accent");
const read = box("read", 1, 1, "앱이 읽은 거래", "MsgCall");
const ante = box("ante", 0, 1, "Ante 검사", "sequence 8");
const queue = box("queue", 0, 2, "대기 목록", "MsgSend 10");
const cache = box("cache", 1, 2, "잔액 후보", "A 90 · B 10");
const commit = box("commit", 1, 3, "블록 commit", "8 · 90 · 10", "store");
const fail = box("fail", 0, 3, "실패한 경우", "8 · 100 · 0", "warn");

const show = (nodes: readonly ShortNode[], links: readonly (readonly [string, string])[], added: readonly string[]): ShortDiagram => {
  const edges = links.map(([from, to]) => ({ from, to }));
  return {
    zoom, nodes, edges, highlight: added,
    pulses: edges.filter((edge) => added.includes(edge.to)).map((edge) => ({ ...edge, kind: "request" as const })),
  };
};
const L = [["wallet", "wrap"], ["wrap", "read"], ["read", "ante"], ["ante", "queue"], ["queue", "cache"], ["cache", "commit"]] as const;
// 실패 갈래는 대기 목록에서 바로 아래로 내려간다.
const last = [...L, ["queue", "fail"]] as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc081",
  tag: "거래 포장",
  question: "해시를 받으면 끝일까?",
  scenes: [
    {
      label: "들어오기",
      title: "지갑의 거래를 Cosmos 앱에 맞춘다",
      subtitle: "Alice가 10ufoo를 보낸다",
      diagram: show([wallet, wrap, read], L.slice(0, 2), ["wallet", "wrap", "read"]),
      takeaway: "**지갑의 거래**는 다시 포장해 앱에 들어온다",
      narration: "지갑의 거래 T7은 거래 포장을 거쳐 SDK 거래가 되고, 앱이 읽은 거래는 MsgCall이다. 해시를 돌려받아도 아직 commit 전이다.",
      mentions: ["지갑의 거래", "거래 포장", "SDK 거래", "앱이 읽은 거래", "MsgCall"],
    },
    {
      label: "읽기",
      title: "메시지보다 사전 검사가 먼저다",
      subtitle: "Ante가 순번을 먼저 올린다",
      diagram: show([wallet, wrap, read, ante], L.slice(0, 3), ["ante"]),
      takeaway: "**Ante 검사**가 sequence 8을 먼저 쓴다",
      narration: "앱이 읽은 거래가 Ante 검사를 통과하면 sequence 8이 메시지보다 먼저 쓰인다.",
      mentions: ["앱이 읽은 거래", "Ante 검사", "sequence 8"],
    },
    {
      label: "예약",
      title: "송금은 줄을 섰다가 실행된다",
      subtitle: "precompile은 keeper를 바로 안 부른다",
      diagram: show([wallet, wrap, read, ante, queue, cache], L.slice(0, 5), ["queue", "cache"]),
      takeaway: "**대기 목록**을 거쳐 잔액 후보가 생긴다",
      narration: "MsgSend 10은 대기 목록에 들어간다. 별도 사본에서 성공하면 잔액 후보가 A 90 · B 10이 된다.",
      mentions: ["MsgSend 10", "대기 목록", "잔액 후보", "A 90 · B 10"],
    },
    {
      label: "확정",
      title: "commit까지 가야 저장된 결과다",
      subtitle: "실패하면 순번만 남을 수 있다",
      diagram: show([wallet, wrap, read, ante, queue, cache, commit, fail], last, ["commit", "fail"]),
      takeaway: "**블록 commit** 뒤에야 8 · 90 · 10이다",
      narration: "전부 성공해 블록 commit까지 가면 순번·Alice·Bob이 8 · 90 · 10이다. 실패한 경우에는 commit 뒤 8 · 100 · 0일 수 있다.",
      mentions: ["블록 commit", "8 · 90 · 10", "실패한 경우", "8 · 100 · 0"],
    },
  ],
};
