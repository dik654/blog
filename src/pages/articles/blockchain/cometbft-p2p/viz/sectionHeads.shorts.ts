import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

const node = (id: string, col: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, x: C[col], y: R[row], label, role, tone });

function draw(nodes: ShortNode[], links: readonly (readonly [string, string])[], highlight: string[]): ShortDiagram {
  const edges = links.map(([from, to]) => ({ from, to }));
  return {
    nodes, edges, highlight,
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const group = node("txs", 0, 0, "거래 묶음", "Txs");
const ready = node("sync", 1, 0, "수신 노드", "동기화 완료");
const one = node("tx", 1, 1, "한 건 꺼내기", "alice→bob 10");
const peer = node("peer", 0, 1, "보낸 상대", "TxInfo");
const check = node("app", 0, 2, "CheckTx", "현재 상태");
const result = node("out", 1, 2, "접수 결과", "이 노드만", "store");
const link = [["txs", "sync"], ["sync", "tx"]] as const;
const sent = [...link, ["tx", "peer"], ["peer", "app"]] as const;

export const TX_ADMISSION: ShortExplainerSpec = {
  id: "bc-cometbft-p2p-check",
  tag: "거래 접수",
  question: "0x30에 도착하면 접수도 끝날까?",
  scenes: [
    {
      label: "묶음", title: "먼저 받을 수 있는 상태인지 본다",
      subtitle: "동기화를 마친 노드에 한 건이 도착했다",
      diagram: draw([group, ready, one], link, ["sync", "tx"]),
      takeaway: "**수신 노드**가 동기화 중이면 이 메시지를 건너뛴다.",
      narration: "거래 묶음을 받은 수신 노드가 동기화를 마쳤다고 하자. 묶음이 비지 않았으므로 한 건 꺼내기로 넘어간다.",
      mentions: ["거래 묶음", "수신 노드", "한 건 꺼내기"],
    },
    {
      label: "거래별 검사", title: "상대가 누구였는지 적어 둔다",
      subtitle: "같은 묶음이라도 한 건씩 검사한다",
      diagram: draw([group, ready, one, peer, check], sent, ["peer", "app"]),
      takeaway: "**보낸 상대**의 ID를 붙여 거래마다 CheckTx를 부른다.",
      narration: "보낸 상대의 ID를 TxInfo에 넣는다. 앨리스의 거래와 이 정보를 함께 CheckTx에 건넨다.",
      mentions: ["보낸 상대", "TxInfo", "CheckTx"],
    },
    {
      label: "판정", title: "거절한 대상과 남은 연결을 가른다",
      subtitle: "형식이 올바른 묶음에 든 거래 한 건",
      diagram: draw([group, ready, one, peer, check, result], [...sent, ["app", "out"]], ["out"]),
      takeaway: "거래 한 건의 **접수 결과**가 거절이어도 연결은 유지할 수 있다.",
      narration: "CheckTx에서 거래를 검사한다. 접수 결과는 지금 이 노드만 정한다. 거래가 거절돼도 다음 메시지를 받을 수 있다.",
      mentions: ["CheckTx", "접수 결과", "이 노드만"],
    },
  ],
};
