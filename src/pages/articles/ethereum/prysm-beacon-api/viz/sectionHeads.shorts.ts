import { SHORT_COL as C, SHORT_ROW as R, type ShortExplainerSpec, type ShortNode, type ShortScene } from "../../../../../components/viz/short-explainer-types.ts";

type Box = readonly [label: string, role: string, column: 0 | 1, row: 0 | 1 | 2 | 3, from?: number];
interface Step {
  label: string;
  title: string;
  subtitle: string;
  add: readonly Box[];
  takeaway: string;
  narration: string;
  mentions: readonly string[];
}

// 장면마다 상자를 더한다. from은 앞서 놓은 상자의 번호이고, 그 상자에서 선을 잇는다.
function steps(list: readonly Step[]): ShortScene[] {
  const boxes: Box[] = [];
  return list.map(({ add, ...scene }) => {
    const first = boxes.length;
    boxes.push(...add);
    const nodes = boxes.map(([label, role, column, row], i): ShortNode => ({
      id: "n" + i, label, role, x: C[column], y: R[row],
      tone: i === 0 ? "accent" : i >= first ? "store" : "base",
    }));
    const edges = boxes.flatMap(([, , , , from], i) => (from === undefined ? [] : [{ from: "n" + from, to: "n" + i }]));
    return { ...scene, diagram: { nodes, edges, highlight: nodes.slice(first).map((node) => node.id) } };
  });
}

export const CASE: ShortExplainerSpec = {
  id: "bapi-case", tag: "요청", question: "요청에는 무엇이 담겼나?",
  scenes: steps([
    { label: "요청", title: "앱이 head의 root를 묻는다", subtitle: "GET 요청 하나", add: [["외부 조회", "GET", 0, 0], ["경로", "head의 root", 1, 1, 0]], takeaway: "**외부 조회**는 값을 읽기만 한다", narration: "앱이 GET으로 /eth/v1/beacon/states/head/root 경로를 부른다.", mentions: ["외부 조회", "경로"] },
    { label: "형식", title: "받고 싶은 형식도 적는다", subtitle: "Accept 헤더", add: [["받는 형식", "JSON", 0, 1, 0]], takeaway: "이 endpoint의 **받는 형식**은 JSON이다", narration: "Accept에는 application/json을 적는다. 이 endpoint가 지원하는 응답 형식이다.", mentions: ["받는 형식", "JSON"] },
    { label: "시작", title: "node가 보던 시점을 정해 둔다", subtitle: "설명용 상태", add: [["node의 head", "A·slot 105", 1, 2]], takeaway: "시작할 때 **node의 head**는 A라고 둔다", narration: "설명을 위해 node의 head가 slot 105의 block A라고 둔다. head는 고정된 root가 아니다.", mentions: ["node의 head", "slot 105"] },
  ]),
};

export const ROUTE: ShortExplainerSpec = {
  id: "bapi-route", tag: "입구", question: "요청은 어느 입구로 가나?",
  scenes: steps([
    { label: "길 찾기", title: "ServeMux가 route를 고른다", subtitle: "method와 경로", add: [["외부 조회", "HTTP GET", 0, 0], ["ServeMux", "GET route", 1, 1, 0]], takeaway: "**ServeMux**에 route를 바로 등록한다", narration: "외부 조회는 Go의 ServeMux에서 method와 경로가 모두 맞는 route를 찾는다.", mentions: ["외부 조회", "ServeMux"] },
    { label: "처리", title: "middleware를 지나 handler에 닿는다", subtitle: "형식 확인과 계측", add: [["middleware", "형식·계측", 0, 1, 1], ["handler", "GetStateRoot", 0, 2, 2]], takeaway: "**handler**가 JSON 응답을 직접 만든다", narration: "middleware가 JSON Accept와 압축 인코딩을 처리하고 요청 수와 시간을 잰 뒤 handler로 넘긴다.", mentions: ["middleware", "handler"] },
    { label: "별도", title: "gRPC는 따로 등록한다", subtitle: "같은 process, 다른 입구", add: [["gRPC server", "따로 등록", 1, 2]], takeaway: "이 요청은 **gRPC server**를 지나지 않는다", narration: "gRPC service들은 gRPC server에 따로 등록한다. 같은 process에 있어도 이 REST 요청의 길은 아니다.", mentions: ["gRPC server"] },
  ]),
};

export const STATE_ID: ShortExplainerSpec = {
  id: "bapi-stateid", tag: "이름 풀기", question: "head는 무엇으로 풀릴까?",
  scenes: steps([
    { label: "이름", title: "state_id는 문자열 한 칸이다", subtitle: "여기서는 head", add: [["state_id", "head", 0, 0], ["가리키는 것", "지금 head", 1, 1, 0]], takeaway: "**state_id**는 조회할 대상을 고르는 이름이다", narration: "이 요청의 state_id는 head다. node가 지금 head라고 보는 대상을 뜻한다.", mentions: ["state_id", "head"] },
    { label: "두 길", title: "함수마다 읽는 곳이 다르다", subtitle: "StateRoot와 State", add: [["HeadBlock", "StateRoot()", 1, 0, 0], ["HeadState", "State()", 0, 1, 0]], takeaway: "같은 head가 **HeadBlock**과 HeadState로 갈린다", narration: "StateRoot는 HeadBlock을 읽고 State는 HeadState를 읽는다. 결과 하나를 함께 쓰지 않는다.", mentions: ["HeadBlock", "HeadState"] },
    { label: "다른 값", title: "이름 말고 값을 적을 수도 있다", subtitle: "표준이 받는 형태", add: [["직접 적기", "slot·root", 0, 2]], takeaway: "**직접 적기**는 slot이나 state root를 쓴다", narration: "state_id에는 genesis, finalized, justified 같은 이름이나 직접 적기로 slot과 root를 넣을 수도 있다.", mentions: ["state_id", "직접 적기", "slot"] },
  ]),
};

export const ROOT: ShortExplainerSpec = {
  id: "bapi-root", tag: "첫 조회", question: "data.root는 어디서 올까?",
  scenes: steps([
    { label: "블록", title: "지금의 head block을 읽는다", subtitle: "headStateRoot", add: [["head", "첫 조회", 0, 0], ["HeadBlock A", "block 읽기", 1, 1, 0]], takeaway: "첫 조회는 **HeadBlock A**를 읽는다", narration: "StateRoot(head)는 먼저 HeadBlock A를 읽는다.", mentions: ["HeadBlock A", "head"] },
    { label: "칸", title: "header에 적힌 값을 꺼낸다", subtitle: "state_root field", add: [["state_root", "Sₐ", 0, 1, 1]], takeaway: "**state_root**의 값 Sₐ를 꺼낸다", narration: "그 block의 header에 있는 state_root field가 Sₐ다. block root와는 다른 값이다.", mentions: ["state_root", "Sₐ"] },
    { label: "응답", title: "이 값이 data.root가 된다", subtitle: "BeaconState의 root", add: [["data.root", "Sₐ", 0, 2, 2]], takeaway: "**data.root**는 BeaconState의 HashTreeRoot다", narration: "Sₐ를 응답의 data.root에 담는다. BeaconState의 HashTreeRoot를 가리키는 값이다.", mentions: ["data.root", "Sₐ"] },
  ]),
};

export const STATE: ShortExplainerSpec = {
  id: "bapi-state", tag: "둘째 조회", question: "state는 왜 또 읽을까?",
  scenes: steps([
    { label: "객체", title: "이번에는 객체를 읽는다", subtitle: "State(head)", add: [["head", "둘째 조회", 0, 0], ["HeadState", "BeaconState", 1, 1, 0]], takeaway: "둘째 조회는 **HeadState**를 돌려준다", narration: "State(head)는 root가 아니라 HeadState라는 BeaconState 객체를 읽는다.", mentions: ["HeadState", "BeaconState"] },
    { label: "header", title: "state 안에 header가 들어 있다", subtitle: "latest block header", add: [["최근 header", "state 안", 0, 1, 1]], takeaway: "**최근 header**는 이 state를 만든 block의 것이다", narration: "BeaconState에는 latest block header, 곧 최근 header가 field로 들어 있다.", mentions: ["최근 header", "BeaconState"] },
    { label: "root", title: "header를 hash해 block root를 얻는다", subtitle: "finalized 판정 재료", add: [["block root", "Bₐ", 0, 2, 2]], takeaway: "**block root** Bₐ가 finalized 판정에 필요하다", narration: "최근 header를 hash하면 block root Bₐ가 나온다. 이 값을 얻으려고 state를 읽는다.", mentions: ["block root", "Bₐ", "최근 header"] },
  ]),
};

export const METADATA: ShortExplainerSpec = {
  id: "bapi-meta", tag: "두 boolean", question: "두 값은 무엇을 물을까?",
  scenes: steps([
    { label: "낙관", title: "하나는 실행 검증 상태를 묻는다", subtitle: "execution_optimistic", add: [["head", "state ID", 0, 0], ["optimistic", "지금 mode", 1, 1, 0]], takeaway: "**optimistic**은 state ID를 보고 묻는다", narration: "head이면 node의 지금 optimistic mode를 다시 조회한다.", mentions: ["optimistic", "head"] },
    { label: "재료", title: "다른 하나는 block root가 필요하다", subtitle: "state의 header를 hash", add: [["block root", "Bₐ", 0, 1]], takeaway: "finality에는 **block root**를 쓴다", narration: "state의 latest block header를 hash해 block root Bₐ를 만든다.", mentions: ["block root", "Bₐ"] },
    { label: "확정", title: "block root로 확정 여부를 묻는다", subtitle: "finalized", add: [["finalized", "Bₐ로 판정", 0, 2, 2]], takeaway: "**finalized**는 state root를 묻지 않는다", narration: "finalized는 Bₐ를 만든 block이 확정됐는지 답한다.", mentions: ["finalized", "Bₐ"] },
  ]),
};

export const RESPONSE: ShortExplainerSpec = {
  id: "bapi-json", tag: "응답", question: "JSON에는 무엇이 들까?",
  scenes: steps([
    { label: "root", title: "첫 field는 state root다", subtitle: "data.root", add: [["data.root", "Sₐ", 0, 0], ["읽은 곳", "첫 조회", 1, 1, 0]], takeaway: "**data.root**에 Sₐ를 담는다", narration: "data.root에는 첫 조회에서 읽은 Sₐ를 담는다.", mentions: ["data.root", "Sₐ"] },
    { label: "두 값", title: "boolean 두 개를 곁들인다", subtitle: "설명용 응답", add: [["optimistic", "false", 0, 1], ["finalized", "false", 0, 2]], takeaway: "**optimistic**과 finalized는 설명용으로 false다", narration: "설명용 응답에서는 optimistic과 finalized가 모두 false다.", mentions: ["optimistic", "finalized", "false"] },
    { label: "묶기", title: "세 field를 JSON 하나로 보낸다", subtitle: "application/json", add: [["JSON 응답", "세 field", 1, 2, 3]], takeaway: "**JSON 응답**에 세 field가 모두 있어야 한다", narration: "표준은 세 field를 모두 required로 정하고 JSON 응답으로 보낸다.", mentions: ["JSON 응답", "field"] },
  ]),
};

export const CONSISTENCY: ShortExplainerSpec = {
  id: "bapi-head", tag: "시점", question: "그 사이 head가 바뀌면?",
  scenes: steps([
    { label: "첫 읽기", title: "root는 A에서 읽었다", subtitle: "StateRoot(head)", add: [["첫 조회", "A의 Sₐ", 0, 0], ["읽은 block", "head A", 1, 1, 0]], takeaway: "**첫 조회**는 A의 Sₐ를 읽는다", narration: "첫 조회 StateRoot(head)가 A에서 Sₐ를 읽었다고 하자.", mentions: ["첫 조회", "Sₐ"] },
    { label: "교체", title: "그 뒤 head가 B로 바뀐다고 하자", subtitle: "검증 시나리오", add: [["reorg", "A → B", 0, 1, 0], ["둘째 조회", "B의 state", 0, 2, 2]], takeaway: "**reorg** 뒤 둘째 조회는 B를 읽을 수 있다", narration: "호출 사이에 reorg가 나면 둘째 조회 State(head)는 B의 state를 읽게 된다.", mentions: ["reorg", "둘째 조회"] },
    { label: "확인", title: "섞이는지는 시험해야 안다", subtitle: "아직 재현하지 않음", add: [["섞임 여부", "시험 대상", 1, 2, 3]], takeaway: "**섞임 여부**는 아직 재현하지 않았다", narration: "Sₐ와 B 쪽 metadata가 한 응답에 담기는지, 섞임 여부를 시험해야 한다.", mentions: ["섞임 여부", "Sₐ"] },
  ]),
};

export const FAILURE: ShortExplainerSpec = {
  id: "bapi-fail", tag: "실패", question: "실패는 몇 번이 될까?",
  scenes: steps([
    { label: "400", title: "요청이 잘못되면 400이다", subtitle: "빈 값·형식 오류", add: [["state_id", "빈 값·형식", 0, 0], ["400", "ID 오류", 1, 1, 0]], takeaway: "**400**은 state ID가 비었거나 형식이 틀린 때다", narration: "state_id가 비었거나 형식을 해석할 수 없으면 400을 보낸다.", mentions: ["400", "ID"] },
    { label: "404", title: "자료가 없으면 404다", subtitle: "root·state·slot", add: [["404", "자료 없음", 0, 1]], takeaway: "**404**는 찾는 자료가 없는 때다", narration: "state root나 state, slot의 자료가 없으면 404를 보낸다.", mentions: ["404", "자료"] },
    { label: "500", title: "그 밖의 내부 실패는 500이다", subtitle: "header·hash·lookup", add: [["500", "내부 오류", 0, 2]], takeaway: "**500**에서도 성공 응답은 만들지 않는다", narration: "header나 hash가 실패하거나 다른 내부 조회 오류가 나면 500을 보낸다.", mentions: ["500", "내부"] },
  ]),
};

export const SOURCE_HEAD: ShortExplainerSpec = {
  id: "bc141-src",
  tag: "근거",
  question: "어디까지 확인한 것일까?",
  scenes: [
    {
      label: "구현",
      title: "코드에서 본 것",
      subtitle: "Prysm v7.3.1의 release다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "Prysm v7.3.1", role: "96d418cd", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "route 등록", role: "REST·gRPC", tone: "base" }, { id: "n2", x: C[0], y: R[2], label: "호출 순서", role: "GetStateRoot", tone: "accent" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**호출 순서**는 이 release에서만 말한다.",
      narration: "Prysm v7.3.1에서 route 등록과 호출 순서를 읽었다.",
      mentions: ["Prysm v7.3.1", "route 등록", "호출 순서"],
    },
    {
      label: "규격",
      title: "주고받는 형식",
      subtitle: "Beacon APIs v4.0.0이다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "API v4.0.0", role: "88fc9402", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "응답 field", role: "JSON", tone: "accent" }, { id: "n2", x: C[0], y: R[2], label: "status", role: "400·404·500", tone: "base" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**응답 field**의 형식은 API 규격이 정한다.",
      narration: "API v4.0.0에서 응답 field와 status를 확인했다.",
      mentions: ["API v4.0.0", "응답 field", "status"],
    },
    {
      label: "한계",
      title: "넓혀 말하지 않는 것",
      subtitle: "develop과 다른 client는 밖이다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "v7.3.1", role: "이 release", tone: "accent" }, { id: "n1", x: C[1], y: R[1], label: "develop", role: "일반화 안 함", tone: "base" }, { id: "n2", x: C[0], y: R[2], label: "다른 client", role: "해당 없음", tone: "base" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n0"],
      },
      takeaway: "**v7.3.1**의 동작으로만 읽는다.",
      narration: "읽은 것은 v7.3.1이고 develop과 다른 client에는 넓히지 않는다.",
      mentions: ["v7.3.1", "develop", "다른 client"],
    },
  ],
};

export const QUIZ_HEAD: ShortExplainerSpec = {
  id: "bc141-check",
  tag: "확인",
  question: "무엇을 다시 설명해야 할까?",
  scenes: [
    {
      label: "경로",
      title: "어디서 읽을까?",
      subtitle: "root와 state는 읽는 곳이 다르다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "head 질문", role: "state ID", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "StateRoot", role: "HeadBlock", tone: "accent" }, { id: "n2", x: C[0], y: R[2], label: "State", role: "HeadState", tone: "base" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**StateRoot**와 State는 읽는 곳이 다르다.",
      narration: "head 질문에서 StateRoot는 HeadBlock을, State는 HeadState를 읽는다.",
      mentions: ["head 질문", "StateRoot", "State"],
    },
    {
      label: "판정",
      title: "두 root는 같을까?",
      subtitle: "응답의 root와 finality의 root다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "data.root", role: "state의 root", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "block root", role: "header hash", tone: "base" }, { id: "n2", x: C[0], y: R[2], label: "finality", role: "block 기준", tone: "accent" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**finality**는 block root로 판정한다.",
      narration: "data.root는 state의 root이고 finality는 block root로 본다.",
      mentions: ["data.root", "block root", "finality"],
    },
    {
      label: "형식",
      title: "SSZ 응답이 있을까?",
      subtitle: "OpenAPI와 route를 본다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "OpenAPI", role: "JSON만", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "Prysm route", role: "JSON만", tone: "base" }, { id: "n2", x: C[0], y: R[2], label: "SSZ 응답", role: "말할 수 없음", tone: "accent" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**SSZ 응답**은 근거가 없다.",
      narration: "OpenAPI와 Prysm route 모두 JSON만 정의해 SSZ 응답은 말할 수 없다.",
      mentions: ["OpenAPI", "Prysm route", "SSZ 응답"],
    },
  ],
};
