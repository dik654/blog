// 장면 1 overview, 장면 2 case, 장면 3 route, 장면 4 state-id, 장면 5 root, 장면 6 state, 장면 7 metadata, 장면 8 response, 장면 9 consistency, 장면 10 failure
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Box = readonly [label: string, role: string, column: 0 | 1, row: 0 | 1 | 2 | 3, from?: number];

// 첫 상자는 장 흐름 그림의 "외부 조회", 마지막 결과는 "돌려준 상태"다. 첫 상자는 모든 장면에서 같은 자리와 색을 지킨다.
function view(boxes: readonly Box[]): ShortDiagram {
  const all: Box[] = [["외부 조회", "head의 root", 0, 0], ...boxes];
  const nodes: ShortNode[] = all.map(([label, role, column, row], i) => ({
    id: "n" + i, label, role, x: C[column], y: R[row],
    tone: i === 0 ? "accent" : label === "돌려준 상태" ? "store" : "base",
  }));
  const edges = all.flatMap(([, , , , from], i) => (from === undefined ? [] : [{ from: "n" + from, to: "n" + i }]));
  return {
    zoom: { path: ["4권 합의 노드", "3부 저장과 조회", "6장 상태 조회"], origin: { x: 66, y: 99 } },
    nodes, edges,
    pulses: edges.map((edge, i) => ({ ...edge, kind: "payload" as const, delay: i * 0.18 })),
    highlight: ["n" + (all.length - 1)],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc141",
  tag: "상태 조회",
  question: "root 하나에 몇 번 읽을까?",
  scenes: [
    {
      label: "한 요청",
      title: "앱이 head의 state root를 묻는다",
      subtitle: "외부 조회 → 돌려준 상태",
      diagram: view([["상태 응답", "여러 번 읽기", 1, 0, 0], ["돌려준 상태", "JSON", 0, 1, 1]]),
      takeaway: "**외부 조회** 하나를 node가 여러 번 읽어 답한다",
      narration: "앱의 외부 조회를 받아 node가 상태 응답을 만들고, 돌려준 상태를 JSON으로 보낸다.",
      mentions: ["외부 조회", "상태 응답", "돌려준 상태"],
    },
    {
      label: "입력",
      title: "요청에 적힌 값부터 읽는다",
      subtitle: "GET · head · JSON",
      diagram: view([["방식", "GET", 1, 0, 0], ["state_id", "head", 1, 1, 0], ["받는 형식", "JSON", 0, 1, 0]]),
      takeaway: "**state_id**의 head는 고정된 root가 아니다",
      narration: "방식은 GET, state_id는 head, 받는 형식은 JSON이다. node의 head는 block A라고 둔다.",
      mentions: ["방식", "state_id", "받는 형식"],
    },
    {
      label: "입구",
      title: "REST는 handler로 바로 간다",
      subtitle: "ServeMux와 gRPC",
      diagram: view([["ServeMux", "GET route", 1, 0, 0], ["handler", "GetStateRoot", 1, 1, 1], ["gRPC server", "따로 등록", 0, 2]]),
      takeaway: "**ServeMux**에 등록된 handler가 요청을 받는다",
      narration: "ServeMux의 route가 handler를 고른다. gRPC server에는 다른 service를 따로 등록한다.",
      mentions: ["ServeMux", "handler", "gRPC server"],
    },
    {
      label: "이름",
      title: "head가 두 읽기로 갈린다",
      subtitle: "StateRoot와 State",
      diagram: view([["state_id", "head", 1, 0, 0], ["HeadBlock", "StateRoot()", 1, 1, 1], ["HeadState", "State()", 0, 1, 1]]),
      takeaway: "**HeadBlock**과 HeadState를 따로 읽는다",
      narration: "state_id의 head를 StateRoot는 HeadBlock으로, State는 HeadState로 푼다.",
      mentions: ["state_id", "HeadBlock", "HeadState"],
    },
    {
      label: "첫 조회",
      title: "block에 적힌 state root를 꺼낸다",
      subtitle: "응답의 data.root",
      diagram: view([["HeadBlock", "block A", 1, 0, 0], ["data.root", "Sₐ", 1, 1, 1]]),
      takeaway: "**data.root**는 BeaconState의 root Sₐ다",
      narration: "HeadBlock A의 header에서 state_root를 읽어 data.root에 담는다. Sₐ는 block 자체의 root와 다른 값이다.",
      mentions: ["HeadBlock", "data.root", "Sₐ"],
    },
    {
      label: "둘째 조회",
      title: "state를 읽어 block root를 만든다",
      subtitle: "latest block header",
      diagram: view([["HeadState", "BeaconState", 1, 0, 0], ["최근 header", "state 안", 1, 1, 1], ["block root", "Bₐ", 0, 1, 2]]),
      takeaway: "**block root** Bₐ를 만들려고 state를 다시 읽는다",
      narration: "HeadState 안의 최근 header를 hash해 block root Bₐ를 얻는다.",
      mentions: ["HeadState", "최근 header", "block root"],
    },
    {
      label: "판정",
      title: "두 boolean은 입력이 다르다",
      subtitle: "실행 검증과 확정",
      diagram: view([["optimistic", "head mode", 1, 0, 0], ["block root", "Bₐ", 0, 1], ["finalized", "Bₐ로 판정", 1, 1, 2]]),
      takeaway: "**finalized**는 block root로 묻는다",
      narration: "optimistic은 state ID head를 보고 지금 mode를 묻고, finalized는 block root Bₐ로 묻는다.",
      mentions: ["optimistic", "block root", "finalized"],
    },
    {
      label: "응답",
      title: "세 field를 JSON으로 묶는다",
      subtitle: "설명용 정상 응답",
      diagram: view([["data.root", "Sₐ", 1, 0, 0], ["두 boolean", "false·false", 1, 1, 0], ["돌려준 상태", "JSON", 0, 1, 0]]),
      takeaway: "**돌려준 상태**에는 root와 두 boolean이 있다",
      narration: "data.root Sₐ와 두 boolean을 JSON에 담아 돌려준 상태로 보낸다.",
      mentions: ["data.root", "두 boolean", "돌려준 상태"],
    },
    {
      label: "시점",
      title: "읽는 사이에 head가 바뀔 수 있다",
      subtitle: "검증 대상 시나리오",
      diagram: view([["첫 조회", "A의 Sₐ", 1, 0, 0], ["reorg", "A → B", 1, 1, 1], ["둘째 조회", "B의 state", 0, 1, 2]]),
      takeaway: "**reorg**로 값이 섞이는지는 시험해야 한다",
      narration: "첫 조회 뒤 reorg가 나고 둘째 조회가 B를 읽는 경우를 시험해야 한다. 실제로 재현한 결과는 아니다.",
      mentions: ["첫 조회", "reorg", "둘째 조회"],
    },
    {
      label: "실패",
      title: "실패하면 성공 응답을 만들지 않는다",
      subtitle: "400 · 404 · 500",
      diagram: view([["400", "ID 오류", 1, 0, 0], ["404", "자료 없음", 1, 1, 0], ["500", "내부 오류", 0, 1, 0]]),
      takeaway: "**400·404·500**으로 실패 원인을 나눈다",
      narration: "ID가 잘못되면 400, 찾는 자료가 없으면 404, 그 밖의 내부 실패는 500이다.",
      mentions: ["400", "404", "500"],
    },
    {
      label: "근거",
      title: "코드와 규격을 나눠 본다",
      subtitle: "route 등록 · 응답 field",
      diagram: view([["route 등록", "REST·gRPC", 1, 0, 0], ["응답 field", "API v4.0.0", 1, 1, 0]]),
      takeaway: "**응답 field**는 규격, **route 등록**은 코드에서 확인했다.",
      narration: "route 등록은 Prysm 코드에서, 응답 field는 API 규격에서 확인했다.",
      mentions: ["route 등록", "응답 field"],
    },
    {
      label: "확인",
      title: "root 둘을 구별할 수 있을까?",
      subtitle: "data.root · block root",
      diagram: view([["data.root", "state root", 1, 0, 0], ["block root", "finality 판정", 1, 1, 0]]),
      takeaway: "**data.root**와 **block root**는 다른 값이다.",
      narration: "data.root는 state의 root이고 block root는 finality 판정에 쓴다.",
      mentions: ["data.root", "block root"],
    },
  ],
};
