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
  id: "fc-case", tag: "예제", question: "두 갈래에는 무엇이 있나?",
  scenes: steps([
    { label: "출발점", title: "두 가지는 J320에서 갈라진다", subtitle: "justified root J320", add: [["두 갈래 기록", "vote 비교", 0, 0], ["J320", "갈라지는 곳", 0, 1, 0]], takeaway: "**두 갈래 기록**의 출발점은 J320이다", narration: "설명용 Fulu slot 353에서 justified root J320 아래에 두 갈래 기록이 있다.", mentions: ["두 갈래 기록", "J320"] },
    { label: "지지", title: "latest vote만 먼저 센다", subtitle: "A 96 · B 80", add: [["A353", "지지 96", 1, 0, 0], ["B353", "지지 80", 1, 1, 0]], takeaway: "vote만 보면 **A353**이 더 무겁다", narration: "두 block은 모두 검증을 통과했다. latest vote만 반영하면 A353 쪽이 96, B353 쪽이 80이다.", mentions: ["A353", "B353"] },
    { label: "기준", title: "boost 계산에 쓸 합을 정한다", subtitle: "설명용 3,200", add: [["전체 잔액", "3,200", 0, 2]], takeaway: "**전체 잔액** 3,200은 설명용 정규화 값이다", narration: "Total active balance 3,200은 산식이 정수로 떨어지게 맞춘 값이며 실제 chain에서 잰 값이 아니다.", mentions: ["3,200"] },
  ]),
};

export const STATE: ShortExplainerSpec = {
  id: "fc-state", tag: "상태", question: "값은 누가 갖고 있나?",
  scenes: steps([
    { label: "표", title: "validator의 표는 ForkChoice가 갖는다", subtitle: "current · next", add: [["ForkChoice", "표와 잔액", 0, 0], ["Vote", "현재·다음", 0, 1, 0]], takeaway: "**Vote**는 현재와 다음 한 쌍이다", narration: "ForkChoice는 validator마다 Vote 하나와 잔액 snapshot을 갖는다.", mentions: ["ForkChoice", "Vote"] },
    { label: "저장", title: "기준점과 head는 Store에 있다", subtitle: "checkpoint · boost", add: [["Store", "checkpoint", 1, 0, 0], ["Node", "block마다", 1, 1, 2]], takeaway: "**Store**가 head 계산의 경계를 갖는다", narration: "ForkChoice 안의 Store가 checkpoint, proposer boost, cached head와 block마다의 Node를 갖는다.", mentions: ["Store", "checkpoint"] },
    { label: "노드", title: "node에는 두 가지 무게가 있다", subtitle: "직접 지지와 합계", add: [["balance", "직접 지지", 1, 2, 3], ["weight", "자식 포함", 1, 3, 4]], takeaway: "**Node**의 balance와 weight는 다른 값이다", narration: "Node의 balance는 직접 지지이고 weight는 자식까지 더한 합계다.", mentions: ["Node", "balance", "weight"] },
  ]),
};

export const BOOST: ShortExplainerSpec = {
  id: "fc-boost", tag: "boost", question: "40은 언제 더해질까?",
  scenes: steps([
    { label: "도착", title: "현재 slot의 block이 제때 온다", subtitle: "attestation due 전", add: [["B353", "첫 block", 0, 0], ["제시간", "마감 전", 0, 1, 0]], takeaway: "**제시간**에 온 첫 block만 대상이 된다", narration: "B353이 현재 slot에서 attestation due 전에 처음 도착했다고 가정한다.", mentions: ["B353", "제시간"] },
    { label: "조건", title: "dependent root도 같아야 한다", subtitle: "기존 head와 비교", add: [["같은 뿌리", "기존 head", 1, 1, 1]], takeaway: "**같은 뿌리** 조건까지 맞아야 기록한다", narration: "이전 epoch의 dependent root가 현재 head와 같을 때만 proposerBoostRoot에 적는다. 이것이 그림의 같은 뿌리다.", mentions: ["같은 뿌리", "head"] },
    { label: "계산", title: "committee weight의 40%를 더한다", subtitle: "3,200 ÷ 32 = 100", add: [["임시 점수", "+40", 1, 2, 2]], takeaway: "**임시 점수** 40이 B353에 붙는다", narration: "3,200을 32 slots로 나눈 100의 40%인 40을 B353의 직접 balance에 잠시 더한다.", mentions: ["임시 점수", "40", "B353"] },
  ]),
};

export const HEAD: ShortExplainerSpec = {
  id: "fc-head", tag: "head", question: "head는 왜 다시 바뀔까?",
  scenes: steps([
    { label: "353", title: "slot 353에는 B가 더 무겁다", subtitle: "120 > 96", add: [["slot 353", "B 120·A 96", 0, 0], ["B353", "현재 head", 0, 1, 0]], takeaway: "**B353**이 지금의 head다", narration: "slot 353에서는 B 쪽 weight 120이 A 쪽 96보다 크므로 head는 B353이다.", mentions: ["slot 353", "B353"] },
    { label: "354", title: "새 slot이 boost 대상을 비운다", subtitle: "NewSlot", add: [["slot 354", "B 80·A 96", 1, 0, 0]], takeaway: "**slot 354**에서는 40이 빠진다", narration: "NewSlot이 proposerBoostRoot를 비우고 다음 Head가 40을 빼므로 slot 354의 B는 80이다.", mentions: ["slot 354", "80"] },
    { label: "선택", title: "같은 vote에서 head가 A로 간다", subtitle: "96 > 80", add: [["A353", "새 head", 1, 1, 2]], takeaway: "**A353**으로 바뀌어도 확정은 아니다", narration: "A의 96이 B의 80보다 크니 head가 A353이 된다. 남은 tree 안의 선택이 바뀐 것이며 finality는 아니다.", mentions: ["A353"] },
  ]),
};

export const FAILURE: ShortExplainerSpec = {
  id: "fc-fail", tag: "경계", question: "계산은 어디서 멈출까?",
  scenes: steps([
    { label: "입력", title: "검증 전 표는 들어오지 않는다", subtitle: "attestation 검증", add: [["표 입력", "검증 뒤", 0, 0], ["node 반영", "있는 root만", 0, 1, 0]], takeaway: "**node 반영**은 아는 root에만 한다", narration: "검증에 실패한 attestation은 표 입력이 되지 못하고, resolve할 node가 없는 root에는 balance를 더하지 않는다.", mentions: ["표 입력", "node 반영"] },
    { label: "반환", title: "기준점이나 후보가 없으면 오류다", subtitle: "store.head", add: [["head 반환", "justified root", 1, 1, 1]], takeaway: "**head 반환** 앞에서 두 가지를 확인한다", narration: "justified root를 모르거나 viable한 tip이 없으면 head 반환 대신 오류를 돌려준다.", mentions: ["head 반환", "justified root"] },
    { label: "새 slot", title: "새 slot은 boost부터 비운다", subtitle: "NewSlot", add: [["새 slot", "boost 비움", 0, 2], ["prune", "epoch 시작", 1, 2, 3]], takeaway: "**새 slot**이 이전 head를 확정하지는 않는다", narration: "새 slot에서는 boost root를 비우고, epoch가 시작될 때만 checkpoint 갱신과 prune을 이어 한다.", mentions: ["새 slot", "prune"] },
  ]),
};

export const SOURCE_HEAD: ShortExplainerSpec = {
  id: "bc131-src",
  tag: "근거",
  question: "어디까지 확인한 것일까?",
  scenes: [
    {
      label: "규칙",
      title: "head 선택의 기준",
      subtitle: "consensus-specs v1.7.0-beta.4다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "spec beta.4", role: "aa16bb4c", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "get_head", role: "선택 규칙", tone: "accent" }, { id: "n2", x: C[0], y: R[2], label: "boost 40%", role: "제안 점수", tone: "base" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**get_head**의 규칙은 spec이 정한다.",
      narration: "spec beta.4에서 get_head와 boost 40%를 확인했다.",
      mentions: ["spec beta.4", "get_head", "boost 40%"],
    },
    {
      label: "구현",
      title: "계산을 빠르게",
      subtitle: "Prysm v7.3.1의 코드다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "Prysm v7.3.1", role: "96d418cd", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "vote 교체", role: "current·next", tone: "base" }, { id: "n2", x: C[0], y: R[2], label: "best 자식", role: "미리 저장", tone: "accent" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**best 자식**의 저장은 구현의 선택이다.",
      narration: "Prysm v7.3.1에서 vote 교체와 best 자식 저장을 확인했다.",
      mentions: ["Prysm v7.3.1", "vote 교체", "best 자식"],
    },
    {
      label: "한계",
      title: "넓혀 말하지 않는 것",
      subtitle: "Gloas 선택은 밖이다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "v7.3.1", role: "snapshot", tone: "accent" }, { id: "n1", x: C[1], y: R[1], label: "Gloas", role: "다루지 않음", tone: "base" }, { id: "n2", x: C[0], y: R[2], label: "다른 client", role: "해당 없음", tone: "base" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n0"],
      },
      takeaway: "**v7.3.1**의 자료구조로만 읽는다.",
      narration: "v7.3.1의 snapshot이며 Gloas와 다른 client로 넓히지 않는다.",
      mentions: ["v7.3.1", "Gloas", "다른 client"],
    },
  ],
};

export const QUIZ_HEAD: ShortExplainerSpec = {
  id: "bc131-check",
  tag: "확인",
  question: "무엇을 다시 설명해야 할까?",
  scenes: [
    {
      label: "표",
      title: "왜 두 칸일까?",
      subtitle: "반영한 표와 새 표를 나눈다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "current", role: "반영한 표", tone: "accent" }, { id: "n1", x: C[1], y: R[1], label: "next", role: "최신 표", tone: "base" }, { id: "n2", x: C[0], y: R[2], label: "잔액 이동", role: "빼고 더함", tone: "base" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n0"],
      },
      takeaway: "**current**와 next를 나눠 잔액을 옮긴다.",
      narration: "current에서 빼고 next에 더하는 것이 잔액 이동이다.",
      mentions: ["current", "next", "잔액 이동"],
    },
    {
      label: "확정",
      title: "head면 확정일까?",
      subtitle: "slot 354에는 A353이다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "B353", role: "slot 353 head", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "A353", role: "slot 354 head", tone: "base" }, { id: "n2", x: C[0], y: R[2], label: "finality", role: "따로 판정", tone: "accent" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "head가 바뀐 것은 **finality**가 아니다.",
      narration: "B353에서 A353으로 바뀌어도 finality와는 따로다.",
      mentions: ["B353", "A353", "finality"],
    },
    {
      label: "점수",
      title: "왜 80이 120일까?",
      subtitle: "임시 점수가 더해진다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "표 80", role: "받은 지지", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "boost 40", role: "임시 점수", tone: "accent" }, { id: "n2", x: C[0], y: R[2], label: "합계 120", role: "지금 점수", tone: "base" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**boost 40**은 임시 점수다.",
      narration: "표 80에 boost 40을 더해 합계 120이 된다.",
      mentions: ["표 80", "boost 40", "합계 120"],
    },
  ],
};
