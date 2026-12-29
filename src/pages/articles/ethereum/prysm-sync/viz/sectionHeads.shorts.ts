import {
  SHORT_COL as C,
  SHORT_ROW as R,
  type ShortDiagram,
  type ShortExplainerSpec,
  type ShortNode,
} from "../../../../../components/viz/short-explainer-types.ts";

// 절 머리 그림. 왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 순서로 상자를 하나씩 밝힌다.
type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const POS = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;

// 아직 다루지 않은 상자는 흐리게 먼저 깔아 두어 무대 크기가 장면마다 같다.
function draw(boxes: readonly Box[], count: number, mark?: string): ShortDiagram {
  const nodes: ShortNode[] = boxes.map(([label, role, tone], i) => ({
    id: "n" + i, label, role, x: C[POS[i][0]], y: R[POS[i][1]], tone: i < count ? (tone ?? "base") : "muted",
  }));
  const edges = nodes.slice(1, 4).map((node, i) => ({ from: nodes[i].id, to: node.id, dashed: i + 1 >= count }));
  const reading = edges.filter((edge) => !edge.dashed).slice(-1);
  return {
    nodes,
    edges,
    pulses: reading.map(({ from, to }) => ({ from, to, kind: "payload" as const })),
    marks: mark ? [{ x: 144, y: 173, text: mark, tone: "accent" }] : undefined,
    highlight: [nodes[count - 1].id],
  };
}

type Step = readonly [label: string, count: number, title: string, subtitle: string, takeaway: string, narration: string, mentions: readonly string[]];

function scenesOf(boxes: readonly Box[], steps: readonly Step[]): ShortExplainerSpec["scenes"] {
  return steps.map(([label, count, title, subtitle, takeaway, narration, mentions]) => ({
    label, title, subtitle, takeaway, narration, mentions, diagram: draw(boxes, count),
  }));
}

export const PSY_CASE: ShortExplainerSpec = {
  id: "psy-case",
  tag: "설명용 입력",
  question: "어디서 어디까지 갈까?",
  scenes: scenesOf([
  ["시작 기록", "slot 96", "store"],
  ["내 head", "slot 100", "accent"],
  ["확정 목표", "slot 128"],
  ["현재 slot", "slot 140"],
  ["batch 크기", "4 slot"],
  ["되짚기", "최대 32 slot"],
  ], [
  ["출발", 2, "slot 96에서 시작해 100까지 왔다", "checkpoint origin이 출발점이다.",
    "**시작 기록**은 96, **내 head**는 100이다.", "시작 기록 위에서 block 몇 개를 처리해 내 head가 100이 됐다.", ["시작 기록", "내 head"]],
  ["목표", 4, "목표는 두 개다", "이웃의 finalized 지점과 내 시계다.",
    "**확정 목표**는 128, **현재 slot**은 140이다.", "확정 목표는 peer status에서 얻고, 현재 slot은 local clock이 알려 준다.", ["확정 목표", "현재 slot"]],
  ["가정", 6, "batch는 4 slot로 줄여서 본다", "설명용 값이며 측정값이 아니다.",
    "**batch 크기** 4 slot은 순서를 보려고 고른 값이다.", "실제 queue는 설정한 batch limit을 쓰고, 되짚기는 head 뒤 최대 32 slot까지 간다.", ["batch 크기", "되짚기"]],
  ]),
};

export const PSY_ANCHOR: ShortExplainerSpec = {
  id: "psy-anchor",
  tag: "Checkpoint",
  question: "출발점은 어떻게 만들까?",
  scenes: scenesOf([
  ["state 받기", "finalized", "accent"],
  ["block 받기", "header의 slot"],
  ["짝 검사", "body root"],
  ["origin 저장", "SaveOrigin", "store"],
  ["신뢰 확인", "별도 경로", "warn"],
  ], [
  ["받기", 2, "state를 받고 그에 맞는 block을 받는다", "remote beacon API에서 가져온다.",
    "**state 받기** 다음에 **block 받기**를 한다.", "state 받기로 얻은 header의 slot을 보고 block 받기를 한다.", ["state 받기", "block 받기"]],
  ["짝", 3, "두 body root가 같은지 본다", "decode한 두 object를 맞춰 본다.",
    "**짝 검사**가 어긋나면 진행하지 않는다.", "짝 검사는 state header의 body root와 block body root를 비교한다.", ["짝 검사", "body root"]],
  ["저장", 4, "맞으면 origin으로 저장한다", "처음 처리할 block과 state가 된다.",
    "**origin 저장**으로 출발점이 생긴다.", "origin 저장은 검사를 마친 state와 block bytes를 database에 넣는다.", ["origin 저장"]],
  ["경계", 5, "짝이 맞아도 신뢰는 따로 확인한다", "한 provider의 대체 history도 짝은 맞을 수 있다.",
    "**신뢰 확인**은 endpoint 바깥에서 한다.", "신뢰 확인은 network·epoch·checkpoint root를 별도 경로에서 맞춰 본다.", ["신뢰 확인"]],
  ]),
};

export const PSY_PHASES: ShortExplainerSpec = {
  id: "psy-phases",
  tag: "두 구간",
  question: "한 번에 140까지 갈까?",
  scenes: scenesOf([
  ["head 100", "지금 위치", "accent"],
  ["첫 단계", "128까지"],
  ["둘째 단계", "140까지"],
  ["block 검증", "receiver 몫", "store"],
  ], [
  ["첫째", 2, "확정 지점까지 먼저 간다", "batch 단위로 receiver에 넘긴다.",
    "**head 100**에서 **첫 단계**로 128까지 간다.", "head 100에서 시작한 첫 단계는 finalized epoch의 시작 slot이 목표다.", ["head 100", "첫 단계"]],
  ["둘째", 3, "남은 구간은 queue를 다시 연다", "목표가 local current slot으로 바뀐다.",
    "**둘째 단계**는 slot 140을 향한다.", "둘째 단계는 linear parent 관계를 확인하며 block마다 처리한다.", ["둘째 단계"]],
  ["검증", 4, "어느 단계든 검증은 건너뛰지 않는다", "queue mode는 범위만 바꾼다.",
    "**block 검증**은 두 단계 모두 receiver가 맡는다.", "peer 응답은 block 검증을 지나야 chain에 들어간다.", ["block 검증"]],
  ]),
};

export const PSY_RANGE: ShortExplainerSpec = {
  id: "psy-range",
  tag: "Range",
  question: "늦게 온 앞 range는?",
  scenes: scenesOf([
  ["range 요청", "101부터 4칸", "accent"],
  ["빈 slot", "block 없음"],
  ["먼저 도착", "109–112"],
  ["앞 range 대기", "dataParsed"],
  ["순서 전달", "slot 순", "store"],
  ], [
  ["요청", 2, "slot 위치를 요청하면 빈칸은 빠진다", "102가 비면 block은 세 개일 수 있다.",
    "**range 요청**의 응답은 **빈 slot**만큼 적을 수 있다.", "range 요청은 위치를 말할 뿐이라 빈 slot에는 block이 오지 않는다.", ["range 요청", "빈 slot"]],
  ["도착", 4, "뒤 range가 먼저 올 수 있다", "lookahead machine 네 개가 따로 받는다.",
    "**먼저 도착**한 응답은 **앞 range 대기**에 들어간다.", "109–112가 먼저 도착하면 앞 range 대기 상태로 보관한다.", ["먼저 도착", "앞 range 대기"]],
  ["전달", 5, "앞이 풀리면 slot 순서로 내보낸다", "첫 range부터 consumer로 간다.",
    "**순서 전달**은 도착 순서를 따르지 않는다.", "순서 전달 덕분에 consumer는 101부터 차례로 받는다.", ["순서 전달"]],
  ]),
};

export const PSY_OWNER: ShortExplainerSpec = {
  id: "psy-owner",
  tag: "상태의 주인",
  question: "진척은 누가 바꿀까?",
  scenes: scenesOf([
  ["queue", "stateSent", "accent"],
  ["consumer", "batch 수신"],
  ["receiver", "검증·저장"],
  ["HeadSlot", "진척 기준", "store"],
  ], [
  ["전달", 2, "queue의 sent는 전달했다는 뜻이다", "commit 영수증이 아니다.",
    "**queue**는 **consumer**에게 batch를 넘긴다.", "queue가 sent로 바꿔도 consumer가 받았다는 데까지다.", ["queue", "consumer"]],
  ["처리", 3, "chain을 바꾸는 곳은 따로 있다", "processFetchedData가 호출한다.",
    "**receiver**가 검증·transition·저장을 한다.", "receiver가 parent와 state transition을 처리한다.", ["receiver"]],
  ["기준", 4, "실제 진척은 chain head로 잰다", "queue는 다음 window 전에 다시 읽는다.",
    "**HeadSlot**이 전진해야 따라잡은 것이다.", "HeadSlot은 가장 높이 받은 응답의 slot과 같지 않을 수 있다.", ["HeadSlot"]],
  ]),
};

export const PSY_LIVE: ShortExplainerSpec = {
  id: "psy-live",
  tag: "처리 전환",
  question: "새 block은 언제 볼까?",
  scenes: scenesOf([
  ["따라잡는 중", "Syncing true", "accent"],
  ["gossip block", "Ignore"],
  ["완료 신호", "markSynced"],
  ["정상 검증", "완료 뒤", "store"],
  ], [
  ["대기", 2, "따라잡는 동안 온 block은 넘긴다", "propagation은 가능하다고 적혀 있다.",
    "**따라잡는 중**의 **gossip block**은 Ignore다.", "따라잡는 중에는 remote gossip block을 처리하지 않는다.", ["따라잡는 중", "gossip block", "Ignore"]],
  ["완료", 3, "두 단계가 끝나면 신호를 낸다", "bool을 바꾸고 channel을 닫는다.",
    "**완료 신호**는 markSynced가 낸다.", "완료 신호와 함께 synced 값이 true가 된다.", ["완료 신호", "markSynced"]],
  ["검증", 4, "그 뒤에 온 block을 검증한다", "signature·parent·fork choice를 본다.",
    "**정상 검증**은 완료 뒤에 열린다.", "정상 검증 경로로 들어가도 검사를 통과해야 받아들인다.", ["정상 검증"]],
  ]),
};

export const PSY_FAIL: ShortExplainerSpec = {
  id: "psy-fail",
  tag: "실패 경계",
  question: "실패하면 어디서 설까?",
  scenes: scenesOf([
  ["잘못된 자료", "peer 감점", "warn"],
  ["다시 요청", "new로 복귀"],
  ["빈 응답", "skipped"],
  ["없는 parent", "head 유지", "warn"],
  ["완료 전", "gossip Ignore"],
  ], [
  ["잘못", 2, "잘못된 자료면 그 range를 다시 받는다", "뒤 range도 함께 기다린다.",
    "**잘못된 자료**는 감점하고 **다시 요청**한다.", "잘못된 자료가 오면 machine을 되돌려 다시 요청한다.", ["잘못된 자료", "다시 요청"]],
  ["빈칸", 3, "빈 응답은 거짓의 증거가 아니다", "empty slot이 이어질 수 있다.",
    "**빈 응답**은 skipped로 두고 다른 window를 본다.", "빈 응답만으로 그 range를 처리했다고 하지 않는다.", ["빈 응답", "skipped"]],
  ["부모", 5, "전진할 수 없으면 상태를 그대로 둔다", "parent가 없거나 아직 따라잡는 중이다.",
    "**없는 parent**면 head를, **완료 전**이면 gossip을 막는다.", "없는 parent는 receiver 오류가 되고, 완료 전 gossip block은 Ignore한다.", ["없는 parent", "완료 전"]],
  ]),
};

export const PSY_PROOF: ShortExplainerSpec = {
  id: "psy-proof",
  tag: "근거",
  question: "무엇을 어디서 확인했나?",
  scenes: scenesOf([
  ["합의 규격", "요청 형식", "accent"],
  ["Prysm 코드", "v7.3.1"],
  ["신뢰 안내서", "checkpoint"],
  ["gossip 관문", "Ignore 조건", "store"],
  ], [
  ["규격", 2, "wire 규칙과 구현을 나눈다", "커밋을 고정해 읽었다.",
    "**합의 규격**과 **Prysm 코드**의 범위는 다르다.", "합의 규격은 요청과 응답의 뜻을, Prysm 코드는 queue 구현을 보여 준다.", ["합의 규격", "Prysm 코드"]],
  ["신뢰", 3, "출발점의 신뢰는 따로 읽는다", "weak subjectivity 안내서다.",
    "**신뢰 안내서**는 최근 checkpoint의 범위를 정한다.", "신뢰 안내서는 임의의 endpoint를 믿게 해 주지 않는다.", ["신뢰 안내서"]],
  ["관문", 4, "전환 조건은 validator 코드에서 본다", "initial sync 중의 처리다.",
    "**gossip 관문**의 Ignore는 처벌이 아니다.", "gossip 관문은 block이 유효한지 판정하기 전에 멈춘다.", ["gossip 관문", "Ignore"]],
  ]),
};

export const PSY_CHECK: ShortExplainerSpec = {
  id: "psy-check",
  tag: "확인 질문",
  question: "네 가지를 답해 볼까?",
  scenes: scenesOf([
  ["순서", "왜 기다릴까", "accent"],
  ["sent 표시", "commit일까"],
  ["짝 검사", "충분할까"],
  ["Ignore", "왜 필요할까", "store"],
  ], [
  ["순서", 2, "도착과 반영을 구분해 본다", "109–112의 사례로 답한다.",
    "**순서**와 **sent 표시**의 뜻을 말해 본다.", "순서를 지키는 이유와 sent 표시의 뜻을 차례로 답해 본다.", ["순서", "sent 표시"]],
  ["신뢰", 3, "내부 일관성의 한계를 말해 본다", "state와 block의 짝이다.",
    "**짝 검사**만으로 신뢰가 생기는지 답해 본다.", "짝 검사가 확인하는 것과 확인하지 못하는 것을 나눠 본다.", ["짝 검사"]],
  ["전환", 4, "두 writer를 막는 이유를 답한다", "initial sync 중의 gossip block이다.",
    "**Ignore**가 막는 일을 설명해 본다.", "Ignore가 없다면 같은 chain state에 무엇이 끼어들지 생각해 본다.", ["Ignore"]],
  ]),
};
