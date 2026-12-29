import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL, SHORT_ROW, type ShortExplainerSpec, type ShortNode, type ShortScene } from "../../../../../components/viz/short-explainer-types.ts";

type Box = readonly [label: string, role: string, column: 0 | 1, row: 0 | 1 | 2 | 3, from?: number | readonly number[]];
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
      id: "n" + i, label, role, x: SHORT_COL[column], y: SHORT_ROW[row],
      tone: i === 0 ? "accent" : i >= first ? "store" : "base",
    }));
    const edges = boxes.flatMap(([, , , , from], i) => (from === undefined ? [] : [from].flat().map((source) => ({ from: "n" + source, to: "n" + i }))));
    return { ...scene, diagram: { nodes, edges, highlight: nodes.slice(first).map((node) => node.id) } };
  });
}

export const CASE: ShortExplainerSpec = {
  id: "prop-case", tag: "예제", question: "무엇을 가정하고 따라갈까?",
  scenes: steps([
    { label: "차례", title: "validator 17의 차례라고 둔다", subtitle: "Fulu · slot 353", add: [["제안할 차례", "slot 353", 0, 0], ["validator 17", "제안자", 0, 1, 0]], takeaway: "**validator 17**이 slot 353을 맡는다", narration: "제안할 차례는 slot 353이고 제안자는 validator 17이라고 가정한다.", mentions: ["제안할 차례", "validator 17"] },
    { label: "parent", title: "직전 블록을 하나 놓는다", subtitle: "설명용 parent", add: [["P352", "parent 블록", 1, 1]], takeaway: "**P352**가 새 블록의 parent가 된다", narration: "fork choice가 고를 parent를 P352라고 부른다.", mentions: ["P352", "parent"] },
    { label: "실행", title: "실행 자료도 하나 정한다", subtitle: "local payload", add: [["L353", "자체 실행 자료", 1, 2]], takeaway: "**L353**이 builder 입찰보다 선택된다고 둔다", narration: "이 사례의 실행 자료는 자기 실행 client가 만든 L353이다.", mentions: ["L353"] },
  ]),
};

export const DUTY: ShortExplainerSpec = {
  id: "prop-duty", tag: "제안자", question: "내 차례는 어디서 알까?",
  scenes: steps([
    { label: "slot", title: "slot 번호를 epoch 안 자리로 바꾼다", subtitle: "353 = 11 × 32 + 1", add: [["slot 353", "epoch 11", 0, 0], ["나머지 1", "353 mod 32", 0, 1, 0]], takeaway: "**나머지 1**이 읽을 자리다", narration: "slot 353은 epoch 11에 속하고 epoch 안 나머지 1번 자리다.", mentions: ["slot 353", "나머지 1"] },
    { label: "표", title: "state가 가진 표를 읽는다", subtitle: "proposer_lookahead", add: [["lookahead[1]", "값 17", 1, 1, 1]], takeaway: "**lookahead[1]**에 17이 적혀 있다고 둔다", narration: "Fulu state는 제안자를 미리 적어 둔 표를 가지고 있어 lookahead[1]만 읽으면 된다.", mentions: ["lookahead[1]"] },
    { label: "제안자", title: "17번 검증자가 제안자다", subtitle: "현재 slot의 권한", add: [["validator 17", "제안자", 1, 2, 2]], takeaway: "**validator 17**만 이 slot에 서명한다", narration: "읽은 번호가 validator 17이므로 그 키를 가진 검증자 client가 일을 시작한다.", mentions: ["validator 17"] },
  ]),
};

export const REQUEST: ShortExplainerSpec = {
  id: "prop-request", tag: "요청", question: "후보는 어떻게 부탁할까?",
  scenes: steps([
    { label: "서명", title: "먼저 무작위 기여에 서명한다", subtitle: "epoch 11 · DOMAIN_RANDAO", add: [["검증자 client", "키 보관", 0, 0], ["RANDAO 값", "서명", 0, 1, 0]], takeaway: "**RANDAO 값**은 블록 서명과 다른 서명이다", narration: "검증자 client가 epoch 11에 대한 RANDAO 값을 만든다.", mentions: ["검증자 client", "RANDAO 값"] },
    { label: "요청", title: "값을 실어 블록을 요청한다", subtitle: "GET /eth/v3/.../353", add: [["Beacon node", "블록 조립", 1, 1, 1]], takeaway: "**Beacon node**에 재료 조립을 맡긴다", narration: "slot, RANDAO 값, graffiti, builder 설정을 Beacon node에 보낸다.", mentions: ["Beacon node", "RANDAO 값"] },
    { label: "후보", title: "서명 전 후보가 돌아온다", subtitle: "unsigned candidate", add: [["미서명 후보", "서명 없음", 1, 2, 2]], takeaway: "**미서명 후보**는 아직 제출할 수 없다", narration: "돌아온 미서명 후보에는 제안자의 블록 서명이 없다.", mentions: ["미서명 후보"] },
  ]),
};

export const PARENT: ShortExplainerSpec = {
  id: "prop-parent", tag: "parent", question: "어느 블록 위에 지을까?",
  scenes: steps([
    { label: "준비", title: "준비된 node만 후보를 만든다", subtitle: "syncing · optimistic", add: [["Beacon node", "블록 조립", 0, 0], ["준비 확인", "두 조건 false", 0, 1, 0]], takeaway: "**준비 확인**을 통과해야 다음으로 간다", narration: "Beacon node는 동기화 중이거나 실행 검증이 남은 상태면 요청을 거절한다.", mentions: ["Beacon node", "준비 확인"] },
    { label: "선택", title: "fork choice를 갱신해 parent를 고른다", subtitle: "GetProposerHead", add: [["P352", "parent", 1, 1, 1]], takeaway: "**P352**를 parent로 고른다", narration: "fork choice를 갱신한 뒤 GetProposerHead가 돌려준 P352를 parent로 쓴다.", mentions: ["P352", "parent"] },
    { label: "상태", title: "parent의 상태를 현재 slot까지 옮긴다", subtitle: "slot 353까지", add: [["State", "slot 353", 1, 2, 2]], takeaway: "**State**가 조립의 기준이 된다", narration: "P352의 State를 가져와 slot 353까지 전진시킨다.", mentions: ["State", "P352"] },
  ]),
};

export const BODY: ShortExplainerSpec = {
  id: "prop-body", tag: "body", question: "body에는 무엇이 들어갈까?",
  scenes: steps([
    { label: "합의", title: "pool에서 합의 재료를 모은다", subtitle: "투표·slashing·탈퇴 등", add: [["P352", "parent", 0, 0], ["합의 재료", "pool의 작업", 0, 1, 0]], takeaway: "**합의 재료**는 상한과 검증을 통과해야 한다", narration: "P352 위에서 attestation, deposit, exit 같은 합의 재료를 모은다.", mentions: ["P352", "합의 재료"] },
    { label: "실행", title: "그사이 실행 자료를 고른다", subtitle: "local 또는 builder", add: [["실행 자료", "local·builder", 1, 1, 0]], takeaway: "**실행 자료**는 local과 builder 중 하나다", narration: "local payload를 받고 조건이 맞으면 builder 입찰도 물어 실행 자료를 정한다.", mentions: ["실행 자료", "local", "builder"] },
    { label: "합치기", title: "두 갈래를 한 body에 담는다", subtitle: "Fulu 형식", add: [["블록 body", "Fulu", 0, 2, [1, 2]]], takeaway: "**블록 body**가 채워진다", narration: "합의 재료 수집이 끝나기를 기다린 뒤 두 결과를 블록 body에 담는다.", mentions: ["블록 body", "합의 재료"] },
  ]),
};

export const ROOT: ShortExplainerSpec = {
  id: "prop-root", tag: "state root", question: "서명 전에 무엇이 남았나?",
  scenes: steps([
    { label: "후보", title: "body를 채워도 한 칸이 비어 있다", subtitle: "state_root 미정", add: [["미서명 후보", "body 채움", 0, 0], ["State", "parent 기준", 0, 1]], takeaway: "**미서명 후보**에는 결과 요약값이 아직 없다", narration: "미서명 후보와 parent 기준의 State를 나란히 놓는다.", mentions: ["미서명 후보", "State"] },
    { label: "적용", title: "후보를 실제 규칙으로 적용한다", subtitle: "Fulu 전이", add: [["State 전이", "후보 적용", 1, 1, [0, 1]]], takeaway: "**State 전이**를 미리 한 번 돌린다", narration: "블록 처리와 같은 State 전이를 후보에 적용해 결과 상태를 만든다.", mentions: ["State 전이", "후보"] },
    { label: "요약", title: "결과 상태의 root를 적는다", subtitle: "hash-tree-root", add: [["state_root", "hash-tree-root", 1, 2, 2]], takeaway: "**state_root**가 parent와 body를 결과에 묶는다", narration: "나온 상태의 hash-tree-root를 state_root에 채운다.", mentions: ["state_root", "hash-tree-root"] },
  ]),
};

export const FAILURE: ShortExplainerSpec = {
  id: "prop-fail", tag: "멈춤", question: "어디에서 멈출 수 있나?",
  scenes: steps([
    { label: "서명 전", title: "후보를 만들지 못하면 서명도 없다", subtitle: "동기화 중 · payload 없음", add: [["제안 요청", "slot 353", 0, 0], ["후보 없음", "서명 전 멈춤", 0, 1, 0]], takeaway: "**후보 없음**이면 서명까지 가지 않는다", narration: "node가 준비되지 않았거나 local payload를 못 받으면 제안 요청은 후보 없음으로 끝난다.", mentions: ["제안 요청", "후보 없음"] },
    { label: "제출 전", title: "check가 막으면 제출하지 않는다", subtitle: "서명은 이미 있다", add: [["check 실패", "제출 중단", 1, 1]], takeaway: "**check 실패**면 서명이 있어도 보내지 않는다", narration: "local 보호 기록의 check 실패는 만들어진 서명의 제출을 멈춘다.", mentions: ["check 실패", "제출"] },
    { label: "제출 뒤", title: "보낸 뒤의 결과는 따로 본다", subtitle: "head · finality", add: [["제출 성공", "finality 아님", 1, 2]], takeaway: "**제출 성공**은 채택을 뜻하지 않는다", narration: "제출 성공 응답을 받아도 head 선택과 finality는 뒤 단계에서 정해진다.", mentions: ["제출 성공", "finality"] },
  ]),
};

export const SOURCE_HEAD: ShortExplainerSpec = {
  id: "bc130-src",
  tag: "근거",
  question: "어디까지 확인한 것일까?",
  scenes: [
    {
      label: "규칙",
      title: "제안의 기준",
      subtitle: "consensus-specs v1.7.0-beta.4다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "spec beta.4", role: "aa16bb4c", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "proposer", role: "lookahead", tone: "base" }, { id: "n2", x: C[0], y: R[2], label: "전이 규칙", role: "fork별 body", tone: "accent" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**전이 규칙**은 spec이 정한다.",
      narration: "spec beta.4에서 proposer 조회와 전이 규칙을 확인했다.",
      mentions: ["spec beta.4", "proposer", "전이 규칙"],
    },
    {
      label: "구현",
      title: "조립과 발행",
      subtitle: "Prysm v7.3.1의 코드다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "Prysm v7.3.1", role: "96d418cd", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "v3 request", role: "조립", tone: "accent" }, { id: "n2", x: C[0], y: R[2], label: "publish", role: "서명 뒤", tone: "base" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**v3 request**의 순서는 이 release의 것이다.",
      narration: "Prysm v7.3.1에서 v3 request와 publish 경로를 확인했다.",
      mentions: ["Prysm v7.3.1", "v3 request", "publish"],
    },
    {
      label: "한계",
      title: "넓혀 말하지 않는 것",
      subtitle: "Gloas v4는 밖이다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "v7.3.1", role: "release 시점", tone: "accent" }, { id: "n1", x: C[1], y: R[1], label: "Gloas v4", role: "다루지 않음", tone: "base" }, { id: "n2", x: C[0], y: R[2], label: "다른 client", role: "해당 없음", tone: "base" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n0"],
      },
      takeaway: "**v7.3.1** 시점의 순서로만 읽는다.",
      narration: "v7.3.1 시점의 구현이며 Gloas v4와 다른 client에는 넓히지 않는다.",
      mentions: ["v7.3.1", "Gloas v4", "다른 client"],
    },
  ],
};

export const QUIZ_HEAD: ShortExplainerSpec = {
  id: "bc130-check",
  tag: "확인",
  question: "무엇을 다시 설명해야 할까?",
  scenes: [
    {
      label: "역할",
      title: "누가 무엇을 맡을까?",
      subtitle: "validator client와 beacon node다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "client", role: "key·서명", tone: "accent" }, { id: "n1", x: C[1], y: R[1], label: "beacon node", role: "조립·전파", tone: "base" }, { id: "n2", x: C[0], y: R[2], label: "lookahead", role: "proposer 조회", tone: "base" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n0"],
      },
      takeaway: "**client**는 서명, node는 조립을 맡는다.",
      narration: "client는 서명하고 beacon node는 조립하며 lookahead는 proposer를 알려 준다.",
      mentions: ["client", "beacon node", "lookahead"],
    },
    {
      label: "경계",
      title: "root를 받으면 끝일까?",
      subtitle: "제출 식별값일 뿐이다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "block root", role: "제출 식별", tone: "accent" }, { id: "n1", x: C[1], y: R[1], label: "peer 검증", role: "뒤 단계", tone: "base" }, { id: "n2", x: C[0], y: R[2], label: "finality", role: "더 뒤", tone: "base" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n0"],
      },
      takeaway: "**block root**는 finality가 아니다.",
      narration: "block root를 받아도 peer 검증과 finality가 남는다.",
      mentions: ["block root", "peer 검증", "finality"],
    },
    {
      label: "선택",
      title: "builder가 실패하면?",
      subtitle: "local payload가 있으면 다르다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "builder bid", role: "오류", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "local payload", role: "준비됨", tone: "accent" }, { id: "n2", x: C[0], y: R[2], label: "조립", role: "계속 가능", tone: "base" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**local payload**가 있으면 이어 갈 수 있다.",
      narration: "builder bid가 오류여도 local payload로 조립을 이어 간다.",
      mentions: ["builder bid", "local payload", "조립"],
    },
  ],
};
