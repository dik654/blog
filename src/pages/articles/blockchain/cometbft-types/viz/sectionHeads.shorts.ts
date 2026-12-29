// 절 머리 그림. BLOCK_HEADER → #block-header, VOTE_COMMIT → #vote-commit, VALIDATOR_SET → #validator-set.
// #overview 의 첫 그림은 CometBFTTypesEvidenceViz 다.
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [id: string, label: string, role: string, column: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortNode["tone"]];

function draw(cells: readonly Cell[], links: readonly (readonly [string, string])[], highlight: readonly string[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([id, label, role, column, row, tone]) => ({ id, label, role, x: C[column], y: R[row], tone }));
  const edges = links.map(([from, to]) => ({ from, to }));
  return { nodes, edges, highlight, pulses: edges.slice(-1).map((edge) => ({ ...edge, kind: "request" as const })) };
}

const txs: Cell = ["txs", "거래 목록", "Data", 0, 0];
const dataHash: Cell = ["dh", "DataHash", "거래의 hash", 1, 0];
const prev: Cell = ["prev", "직전 결과", "AppHash 등", 0, 1];
const header: Cell = ["header", "Header", "칸을 모음", 1, 1, "accent"];
const hb: Cell = ["hb", "HB41", "블록 ID", 1, 2, "store"];
const own: Cell = ["own", "B41 결과", "다음 Header", 0, 2, "muted"];

export const BLOCK_HEADER: ShortExplainerSpec = {
  id: "cbft-header",
  tag: "블록 ID",
  question: "B41의 ID는 어떻게 생길까?",
  scenes: [
    {
      label: "거래", title: "거래 목록을 먼저 묶다", subtitle: "거래 목록 → DataHash",
      diagram: draw([txs, dataHash, prev], [["txs", "dh"]], ["dh"]),
      takeaway: "**거래 목록**이 달라지면 **DataHash**도 달라진다.",
      narration: "B41에 담을 거래 목록을 hash 하나로 요약한다.",
      mentions: ["거래 목록", "DataHash"],
    },
    {
      label: "직전", title: "직전 블록의 결과를 함께 담다", subtitle: "직전 결과 → Header",
      diagram: draw([txs, dataHash, prev, header], [["txs", "dh"], ["prev", "header"], ["dh", "header"]], ["header"]),
      takeaway: "**Header**에는 현재 DataHash와 **직전 결과**가 함께 들어간다.",
      narration: "AppHash처럼 실행해야 나오는 값은 직전 블록의 것을 적는다.",
      mentions: ["Header", "직전 결과", "DataHash", "AppHash"],
    },
    {
      label: "ID", title: "Header를 hash해 ID를 만들다", subtitle: "Header → HB41",
      diagram: draw([txs, dataHash, prev, header, hb], [["txs", "dh"], ["prev", "header"], ["dh", "header"], ["header", "hb"]], ["hb"]),
      takeaway: "**Header**의 칸을 정한 순서로 묶은 값이 **HB41**이다.",
      narration: "표는 블록 전체 대신 이 블록 ID를 가리킨다.",
      mentions: ["Header", "HB41", "블록 ID"],
    },
    {
      label: "결과", title: "B41의 결과는 다음에 실리다", subtitle: "B41 결과 → 다음 Header",
      diagram: draw([txs, dataHash, prev, header, hb, own], [["txs", "dh"], ["prev", "header"], ["dh", "header"], ["header", "hb"]], ["own"]),
      takeaway: "**B41 결과**는 아직 없으므로 **다음 Header**에 적는다.",
      narration: "제안할 때는 B41을 실행하기 전이라 B41 결과를 HB41에 넣을 수 없다.",
      mentions: ["B41 결과", "다음 Header", "HB41"],
    },
  ],
};

const ctx: Cell = ["ctx", "서명 좌표", "HB41 등", 0, 0, "accent"];
const voteA: Cell = ["a", "A의 서명", "power 40", 0, 1];
const voteB: Cell = ["b", "B의 서명", "power 35", 1, 1];
const voteC: Cell = ["c", "C는 불참", "power 0 합산", 1, 0, "muted"];
const sum: Cell = ["sum", "합산", "75/100", 0, 2];
const commit: Cell = ["commit", "Commit", "결정 증거", 1, 2, "store"];

export const VOTE_COMMIT: ShortExplainerSpec = {
  id: "cbft-commit",
  tag: "표 세기",
  question: "Commit은 언제 성립할까?",
  scenes: [
    {
      label: "좌표", title: "A가 서명할 내용을 고정하다", subtitle: "서명 좌표 → A의 서명",
      diagram: draw([ctx, voteA], [["ctx", "a"]], ["ctx"]),
      takeaway: "**서명 좌표**에는 chain·높이·round·종류·블록이 들어간다.",
      narration: "A의 서명은 demo-1, 높이 41, round 0, PRECOMMIT, HB41에 묶인다.",
      mentions: ["서명 좌표", "A의 서명", "HB41"],
      textOnly: ["Commit"], // PRECOMMIT 안의 글자라 Commit 상자를 부른 것이 아니다.
    },
    {
      label: "B", title: "B도 같은 좌표에 서명하다", subtitle: "B의 서명 → power 35",
      diagram: draw([ctx, voteA, voteB], [["ctx", "a"], ["ctx", "b"]], ["b"]),
      takeaway: "**B의 서명**도 같은 블록을 가리켜야 더할 수 있다.",
      narration: "B의 유효한 precommit은 power 35를 보탠다.",
      mentions: ["B의 서명", "power 35"],
      textOnly: ["Commit"], // precommit 안의 글자라 Commit 상자를 부른 것이 아니다.
    },
    {
      label: "합산", title: "모인 power를 더하다", subtitle: "40 + 35 = 75",
      diagram: draw([ctx, voteA, voteB, voteC, sum], [["ctx", "a"], ["ctx", "b"], ["a", "sum"]], ["sum"]),
      takeaway: "**C는 불참**해 더할 power가 없고 **75/100**이 남는다.",
      narration: "검증한 서명만 검증자마다 한 번씩 합산한다.",
      mentions: ["C는 불참", "75/100", "합산"],
    },
    {
      label: "성립", title: "2/3를 넘으면 Commit이다", subtitle: "75 > 66⅔",
      diagram: draw([ctx, voteA, voteB, voteC, sum, commit], [["ctx", "a"], ["ctx", "b"], ["a", "sum"], ["sum", "commit"]], ["commit"]),
      takeaway: "**75/100**은 2/3를 넘으므로 **Commit**이 된다.",
      narration: "이 서명 묶음이 B41의 결정 증거다.",
      mentions: ["75/100", "Commit", "결정 증거"],
    },
  ],
};

const set41: Cell = ["set", "당시 명단", "높이 41", 0, 0, "accent"];
const verify: Cell = ["verify", "서명 검증", "75/100", 0, 1];
const prio: Cell = ["prio", "priority", "차례마다 갱신", 1, 0];
const proposer: Cell = ["prop", "다음 제안자", "가장 높은 값", 1, 1];
const conflict: Cell = ["conf", "상충한 표", "블록이 둘", 0, 2, "warn"];
const evidence: Cell = ["ev", "확인된 증거", "앱에 전달", 1, 2, "store"];

export const VALIDATOR_SET: ShortExplainerSpec = {
  id: "cbft-valset",
  tag: "검증자 명단",
  question: "power와 priority는 같을까?",
  scenes: [
    {
      label: "명단", title: "그때의 명단으로 서명을 확인하다", subtitle: "당시 명단 → 서명 검증",
      diagram: draw([set41, verify], [["set", "verify"]], ["set"]),
      takeaway: "**당시 명단**의 공개키와 power로 **서명 검증**을 한다.",
      narration: "높이 41의 명단이 75/100을 계산하는 근거다.",
      mentions: ["당시 명단", "서명 검증", "75/100"],
    },
    {
      label: "제안자", title: "제안 차례는 다른 값으로 고르다", subtitle: "priority → 다음 제안자",
      diagram: draw([set41, verify, prio, proposer], [["set", "verify"], ["prio", "prop"]], ["prio", "prop"]),
      takeaway: "**priority**는 **다음 제안자**를 고르는 값이다.",
      narration: "priority가 가장 높아도 그 블록이 결정됐다는 증거는 되지 않는다.",
      mentions: ["priority", "다음 제안자"],
    },
    {
      label: "상충", title: "같은 차례에 블록이 둘이라면", subtitle: "상충한 표를 따로 모은다.",
      diagram: draw([set41, verify, prio, proposer, conflict], [["set", "verify"], ["prio", "prop"]], ["conf"]),
      takeaway: "**상충한 표** 두 장은 아직 증거 후보일 뿐이다.",
      narration: "같은 검증자가 같은 높이·round·종류에서 서로 다른 블록에 서명한 경우다.",
      mentions: ["상충한 표"],
    },
    {
      label: "전달", title: "확인한 뒤 앱에 넘기다", subtitle: "상충한 표 → 확인된 증거",
      diagram: draw([set41, verify, prio, proposer, conflict, evidence], [["set", "verify"], ["prio", "prop"], ["conf", "ev"]], ["ev"]),
      takeaway: "당시 명단과 서명, 나이를 확인한 것이 **확인된 증거**다.",
      narration: "검증을 통과한 상충한 표는 블록에 담긴 뒤 앱에 전달된다.",
      mentions: ["확인된 증거", "당시 명단", "상충한 표"],
    },
  ],
};
