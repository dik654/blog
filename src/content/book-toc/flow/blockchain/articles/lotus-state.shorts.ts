// 장면 1 overview, 장면 2 actor-record, 장면 3 hamt-amt, 장면 4 snapshot-flush, 장면 5 release-gate
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

// 장 흐름의 "상태 보관" 칸을 확대한다. 주소 f0100의 요청 하나가 새 root에 남을 때까지 칸을 더한다.
// chain 채택은 StateTree 밖에서 따로 확인하므로 선을 잇지 않는다.
const ALL: readonly ShortNode[] = [
  { id: "request", x: C[0], y: R[0], label: "처리한 요청", role: "f0100 7→8" },
  { id: "root", x: C[0], y: R[1], label: "상태 보관", role: "root R0", tone: "store" },
  { id: "record", x: C[1], y: R[1], label: "actor record", role: "nonce 7" },
  { id: "head", x: C[1], y: R[2], label: "Head CID", role: "H_A" },
  { id: "trie", x: C[0], y: R[2], label: "HAMT·AMT", role: "갈래로 찾기" },
  { id: "layer", x: C[0], y: R[3], label: "변경층 A", role: "nonce 8" },
  { id: "next", x: C[1], y: R[3], label: "갱신한 항목", role: "새 root R1", tone: "store" },
  { id: "chain", x: C[1], y: R[0], label: "chain 채택", role: "따로 확인", tone: "warn" },
];
const LINKS = [
  { from: "request", to: "root" },
  { from: "root", to: "record" },
  { from: "record", to: "head" },
  { from: "head", to: "trie" },
  { from: "trie", to: "layer" },
  { from: "layer", to: "next" },
];

function upTo(count: number, added: readonly string[]): ShortDiagram {
  const nodes = ALL.slice(0, count);
  const ids = new Set(nodes.map((node) => node.id));
  const edges = LINKS.filter((edge) => ids.has(edge.from) && ids.has(edge.to));
  return {
    zoom: { path: ["6권 파일 보관", "1부 보관 약속", "2장 상태 변경"], origin: { x: 66, y: 99 } },
    nodes,
    edges,
    highlight: added,
    pulses: edges.filter((edge) => added.includes(edge.to)).map((edge, i) => ({ from: edge.from, to: edge.to, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc108",
  tag: "상태 변경",
  question: "nonce 8은 어디에 남을까?",
  scenes: [
    {
      label: "첫 주소",
      title: "요청 하나를 root R0에서 따라간다",
      subtitle: "f0100의 nonce 7→8",
      diagram: upTo(2, ["request", "root"]),
      takeaway: "**root R0**는 상태 그래프를 여는 첫 주소다",
      narration: "처리한 요청은 f0100의 nonce를 7에서 8로 바꾼다. 상태 보관의 시작점은 root R0다.",
      mentions: ["처리한 요청", "f0100", "상태 보관", "root R0"],
    },
    {
      label: "기록",
      title: "주소의 record는 어디를 가리킬까?",
      subtitle: "ID 주소로 다섯 필드를 읽는다",
      diagram: upTo(4, ["record", "head"]),
      takeaway: "**Head CID**가 상세 상태를 가리킨다",
      narration: "f0100의 actor record에서 nonce 7을 읽는다. 상세 상태는 Head CID인 H_A 아래에 따로 있다.",
      mentions: ["actor record", "nonce 7", "Head CID", "H_A"],
    },
    {
      label: "경로",
      title: "아래 목록은 어떤 길로 찾을까?",
      subtitle: "key나 index를 갈래 번호로 나눈다",
      diagram: upTo(5, ["trie"]),
      takeaway: "**HAMT·AMT**는 설정이 같아야 같은 길이 된다",
      narration: "Head 아래의 목록은 HAMT·AMT를 가리킬 수 있다. HAMT는 key의 hash로, AMT는 index로 갈래로 찾기를 한다.",
      mentions: ["Head", "HAMT·AMT", "갈래로 찾기"],
    },
    {
      label: "반영",
      title: "취소한 삭제 말고 nonce 8을 남긴다",
      subtitle: "층을 합친 뒤 flush한다",
      diagram: upTo(7, ["layer", "next"]),
      takeaway: "**새 root R1**에는 되돌리지 않은 변경만 담긴다",
      narration: "변경층 A에서 nonce 8을 쓴다. 그 위의 삭제는 되돌리고, 층을 합쳐 flush하면 새 root R1이 된다.",
      mentions: ["변경층 A", "nonce 8", "새 root R1"],
    },
    {
      label: "경계",
      title: "R1이 생기면 chain에도 채택됐을까?",
      subtitle: "root 생성과 채택은 별개다",
      diagram: upTo(8, ["chain"]),
      takeaway: "**chain 채택**은 상위 처리에서 따로 확인한다",
      narration: "version, schema, block, 층 상태가 맞지 않으면 멈춘다. 새 root R1이 생겨도 chain 채택은 따로 확인한다.",
      mentions: ["새 root R1", "chain 채택"],
    },
  ],
};
