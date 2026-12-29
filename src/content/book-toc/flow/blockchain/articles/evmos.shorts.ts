// 장면 1 overview, 장면 2 ante-state, 장면 3 evm-cache, 장면 4 failure-boundaries, 장면 5 ibc-boundary
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

const box = (id: string, column: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, x: C[column], y: R[row], label, role, tone });

const zoom = { path: ["5권 앱과 합의", "2부 체인 비교", "4장 거래 식별"], origin: { x: 222, y: 99 } };
const wallet = box("wallet", 0, 0, "지갑의 거래", "T7 · 10 송금");
const hash = box("hash", 1, 0, "화면 식별값", "T7 해시", "accent");
const fee = box("fee", 0, 1, "선차감", "690,000");
const ante = box("ante", 1, 1, "Ante 검사", "순번 8");
const tmp = box("tmp", 1, 2, "임시 사본", "Bob +10");
const result = box("result", 0, 2, "실행 결과", "REVERT면 버림", "warn");
const unknown = box("place", 0, 3, "블록의 위치", "아직 모름", "muted");
const found = box("place", 0, 3, "블록의 위치", "영수증 확인", "store");
const packet = box("packet", 1, 3, "IBC packet", "따로 확인");

const show = (nodes: readonly ShortNode[], links: readonly (readonly [string, string])[], added: readonly string[]): ShortDiagram => {
  const edges = links.map(([from, to]) => ({ from, to }));
  return {
    zoom, nodes, edges, highlight: added,
    pulses: edges.filter((edge) => added.includes(edge.to)).map((edge) => ({ ...edge, kind: "request" as const })),
  };
};

const first = [["wallet", "hash"]] as const;
const checked = [...first, ["wallet", "fee"], ["fee", "ante"]] as const;
const cached = [...checked, ["ante", "tmp"]] as const;
const decided = [...cached, ["tmp", "result"], ["result", "place"]] as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc-evmos",
  tag: "기록 찾기",
  question: "해시를 받으면 끝일까?",
  scenes: [
    {
      label: "해시",
      title: "지갑은 해시를 먼저 받는다",
      subtitle: "Alice가 Bob에게 10을 보내는 예",
      diagram: show([wallet, hash, unknown], first, ["hash"]),
      takeaway: "**화면 식별값**만으로는 블록의 위치를 모른다",
      narration: "지갑의 거래를 보내면 화면 식별값으로 T7 해시가 돌아온다. 블록의 위치는 아직 모른다.",
      mentions: ["지갑의 거래", "화면 식별값", "T7 해시", "블록의 위치"],
    },
    {
      label: "사전 검사",
      title: "실행 전에 비용과 순번이 먼저 적힌다",
      subtitle: "확정 저장 전의 작업 갈래",
      diagram: show([wallet, hash, fee, ante, unknown], checked, ["fee", "ante"]),
      takeaway: "**Ante 검사**를 지나면 순번은 8이 된다",
      narration: "선차감 690,000을 걷고 Ante 검사가 순번 8을 적는다.",
      mentions: ["선차감", "690,000", "Ante 검사", "순번 8"],
    },
    {
      label: "임시 실행",
      title: "EVM의 변경은 임시 사본에 둔다",
      subtitle: "성공해야 윗단계에 합친다",
      diagram: show([wallet, hash, fee, ante, tmp, unknown], cached, ["tmp"]),
      takeaway: "**임시 사본**의 Bob +10은 아직 확정이 아니다",
      narration: "EVM이 바꾼 Bob +10은 임시 사본에만 있다.",
      mentions: ["임시 사본", "Bob +10"],
    },
    {
      label: "판정",
      title: "영수증으로 성공과 실패를 가른다",
      subtitle: "블록 Commit 뒤에 확인한다",
      diagram: show([wallet, hash, fee, ante, tmp, result, found], decided, ["result", "place"]),
      takeaway: "**블록의 위치**와 영수증을 같은 높이에서 본다",
      narration: "실행 결과가 성공이면 사본을 합치고 REVERT면 버린다. 블록의 위치를 찾아 영수증 확인을 마친다.",
      mentions: ["실행 결과", "블록의 위치", "영수증 확인"],
    },
    {
      label: "체인 사이",
      title: "다른 체인의 입금은 따로 본다",
      subtitle: "T7 영수증과는 다른 과정",
      diagram: show([wallet, hash, fee, ante, tmp, result, found, packet], decided, ["packet"]),
      takeaway: "**IBC packet**의 완료는 이 영수증에 담기지 않는다",
      narration: "체인 사이 전송은 IBC packet의 수신 확인이나 시간 초과를 따로 확인한다.",
      mentions: ["IBC packet"],
    },
  ],
};
