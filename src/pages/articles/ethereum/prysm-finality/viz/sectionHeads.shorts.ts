import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];

/** 한 줄에 두 칸씩 왼쪽에서 오른쪽으로 읽는다. 줄 안의 두 칸만 선으로 잇는다. */
function rows(...pairs: readonly (readonly [Cell, Cell])[]): ShortDiagram {
  const nodes: ShortNode[] = pairs.flatMap((pair, row) =>
    pair.map(([label, role], col) => ({ id: `n${row}${col}`, x: C[col], y: R[row], label, role, tone: col ? ("store" as const) : ("base" as const) })),
  );
  const edges = pairs.map((_, row) => ({ from: `n${row}0`, to: `n${row}1` }));
  const last = pairs.length - 1;
  return { nodes, edges, highlight: [`n${last}1`], pulses: [{ ...edges[last], kind: "request" }] };
}

const PAST: readonly [Cell, Cell] = [["이전 기록", "0001"], ["갱신 전 기준", "epoch 10"]];
const NOW: readonly [Cell, Cell] = [["지금 에폭", "11"], ["참여 잔액", "64 / 96"]];
const CHECKED: readonly [Cell, Cell] = [["서명·목표", "검증 끝"], ["중복·제재", "빼고 합산"]];
const GOAL: readonly [Cell, Cell] = [["판정할 것", "2/3 경계"], ["결과 자리", "bit 0"]];

export const CASE_FLOW: ShortExplainerSpec = {
  id: "bc132-case",
  tag: "입력",
  question: "무엇을 들고 판정할까?",
  scenes: [
    { label: "기록", title: "앞선 판정 결과가 남아 있다", subtitle: "번호와 잔액은 설명용이다.", diagram: rows(PAST, NOW), takeaway: "**이전 기록**은 0001이고 **갱신 전 기준**은 epoch 10이다.", narration: "이전 기록 0001과 갱신 전 기준 epoch 10에서 시작한다.", mentions: ["이전 기록", "갱신 전 기준"] },
    { label: "표", title: "이번 에폭의 표가 모인다", subtitle: "측정값이 아닌 가정값이다.", diagram: rows(PAST, NOW, CHECKED), takeaway: "**지금 에폭** 11의 **참여 잔액**은 64 / 96이다.", narration: "지금 에폭은 11이고 참여 잔액은 전체 96 가운데 64다.", mentions: ["지금 에폭", "참여 잔액"] },
    { label: "전제", title: "표는 검증을 마친 것만 센다", subtitle: "검증자마다 한 번만 더한다.", diagram: rows(PAST, NOW, CHECKED, GOAL), takeaway: "**서명·목표** 검증 뒤 **중복·제재**를 빼고 합산한다.", narration: "서명·목표 확인은 끝났다고 두고, 중복·제재 대상은 빼고 잔액을 더한다.", mentions: ["서명·목표", "중복·제재"] },
  ],
};

const PAIR: readonly [Cell, Cell] = [["기준점", "epoch·root"], ["투표", "출발→목표"]];
const WHO: readonly [Cell, Cell] = [["검증자", "서명한 표"], ["유효 잔액", "표의 무게"]];
const SUM: readonly [Cell, Cell] = [["검증자 번호", "한 번씩"], ["참여 잔액", "64"]];
const TEST: readonly [Cell, Cell] = [["3×64", "192"], ["2×96", "192"]];

export const CHECKPOINT_FLOW: ShortExplainerSpec = {
  id: "bc132-check",
  tag: "기준점과 잔액",
  question: "표를 어떻게 셀까?",
  scenes: [
    { label: "표", title: "표는 두 기준점을 가리킨다", subtitle: "epoch와 root가 한 쌍이다.", diagram: rows(PAIR, WHO), takeaway: "**투표**는 **기준점** 두 개를 잇는다.", narration: "기준점은 epoch와 root의 쌍이고 투표는 출발에서 목표로 향한다.", mentions: ["기준점", "투표"] },
    { label: "합산", title: "사람 수가 아니라 잔액을 더한다", subtitle: "같은 검증자는 한 번만 센다.", diagram: rows(PAIR, WHO, SUM), takeaway: "**검증자 번호**로 모아 **참여 잔액** 64를 얻는다.", narration: "검증자 번호마다 한 번씩 모은 참여 잔액은 64다.", mentions: ["검증자 번호", "참여 잔액"] },
    { label: "비교", title: "정수 곱으로 경계를 본다", subtitle: "3×63=189였다면 미달이다.", diagram: rows(PAIR, WHO, SUM, TEST), takeaway: "**3×64**와 **2×96**이 같아 경계를 통과한다.", narration: "3×64와 2×96은 둘 다 192라서 통과한다.", mentions: ["3×64", "2×96", "192"] },
  ],
};

const NEXT: readonly [Cell, Cell] = [["새 bit", "0011"], ["새 기준", "epoch 11"]];
const KEEP: readonly [Cell, Cell] = [["이전 기준", "epoch 10"], ["따로 보관", "갱신 전 값"]];
const MATCH: readonly [Cell, Cell] = [["bit 확인", "0011"], ["간격 확인", "10+1=11"]];
const OUT: readonly [Cell, Cell] = [["확정", "epoch 10"], ["후보 정리", "충돌 가지"]];

export const FINAL_FLOW: ShortExplainerSpec = {
  id: "bc132-final",
  tag: "확정",
  question: "어느 쪽을 확정할까?",
  scenes: [
    { label: "보관", title: "갱신 전 값을 먼저 챙긴다", subtitle: "새 값과 따로 둔다.", diagram: rows(NEXT, KEEP), takeaway: "**이전 기준**과 **새 기준**을 함께 들고 있다.", narration: "이전 기준 epoch 10을 보관하고 새 기준 epoch 11을 고른다.", mentions: ["이전 기준", "새 기준"] },
    { label: "조건", title: "bit와 간격이 모두 맞아야 한다", subtitle: "이 사례의 조건이다.", diagram: rows(NEXT, KEEP, MATCH), takeaway: "**bit 확인**과 **간격 확인**을 둘 다 통과한다.", narration: "bit 확인은 0011이고 간격 확인은 10+1=11이다.", mentions: ["bit 확인", "간격 확인"] },
    { label: "결과", title: "확정하고 나서 후보를 지운다", subtitle: "판정과 정리는 다른 함수다.", diagram: rows(NEXT, KEEP, MATCH, OUT), takeaway: "**확정**한 뒤 **후보 정리**는 fork choice가 맡는다.", narration: "확정 대상은 epoch 10이고, 후보 정리는 그 뒤에 따로 한다.", mentions: ["확정", "후보 정리"] },
  ],
};

const GET: readonly [Cell, Cell] = [["받은 지점", "epoch·root"], ["확정 대기", "지날 때까지"]];
const SELF: readonly [Cell, Cell] = [["오래 쉰 노드", "복귀"], ["로컬 DB", "대조할 곳"]];
const DB: readonly [Cell, Cell] = [["블록 존재", "DB 조회"], ["확정 블록", "여부 확인"]];
const RANGE: readonly [Cell, Cell] = [["slot 구간", "root 찾기"], ["검증 완료", "true 기록"]];

export const WEAK_FLOW: ShortExplainerSpec = {
  id: "bc132-weak",
  tag: "시작 지점",
  question: "받은 지점이 맞을까?",
  scenes: [
    { label: "대기", title: "내 확정이 지나가길 기다린다", subtitle: "받은 값은 바깥에서 온다.", diagram: rows(GET, SELF), takeaway: "**받은 지점**은 **확정 대기** 뒤에 검사한다.", narration: "받은 지점의 epoch를 내 확정이 지날 때까지 확정 대기한다.", mentions: ["받은 지점", "확정 대기"] },
    { label: "조회", title: "내 DB에 있는 확정 블록인가", subtitle: "둘 중 하나라도 아니면 실패다.", diagram: rows(GET, SELF, DB), takeaway: "**블록 존재**와 **확정 블록** 여부를 본다.", narration: "블록 존재를 조회하고 확정 블록인지 확인한다.", mentions: ["블록 존재", "확정 블록"] },
    { label: "완료", title: "epoch의 slot 범위까지 맞춘다", subtitle: "세 조건을 모두 통과해야 한다.", diagram: rows(GET, SELF, DB, RANGE), takeaway: "**slot 구간**에서 찾으면 **검증 완료**다.", narration: "지정한 epoch의 slot 구간에서 root를 찾으면 검증 완료로 적는다.", mentions: ["slot 구간", "검증 완료"] },
  ],
};

const SHORT: readonly [Cell, Cell] = [["참여 잔액", "63"], ["2/3 경계", "64 필요"]];
const LOW: readonly [Cell, Cell] = [["63 / 96", "189<192"], ["새 확정", "생기지 않음"]];
const MISS: readonly [Cell, Cell] = [["root 없음", "오류 반환"], ["정리·검증", "완료 안 됨"]];
const LIMIT: readonly [Cell, Cell] = [["확정 전진", "기준점만"], ["영구 보관", "따로 확인"]];

export const FAIL_FLOW: ShortExplainerSpec = {
  id: "bc132-fail",
  tag: "한계",
  question: "어디서 멈출까?",
  scenes: [
    { label: "미달", title: "표가 모자라면 새 확정이 없다", subtitle: "기존 기준점은 유지한다.", diagram: rows(SHORT, LOW), takeaway: "**63 / 96**이면 **새 확정**이 생기지 않는다.", narration: "63 / 96은 경계에 못 미쳐 새 확정이 없다.", mentions: ["63 / 96", "새 확정"] },
    { label: "누락", title: "root를 못 찾으면 오류다", subtitle: "후보 정리와 시작 지점 검사다.", diagram: rows(SHORT, LOW, MISS), takeaway: "**root 없음**이면 **정리·검증**이 끝나지 않는다.", narration: "root 없음은 오류로 돌려주고 정리·검증은 완료로 치지 않는다.", mentions: ["root 없음", "정리·검증"] },
    { label: "범위", title: "확정이 모든 것을 약속하지는 않는다", subtitle: "보관과 앱 성공은 다른 증거다.", diagram: rows(SHORT, LOW, MISS, LIMIT), takeaway: "**확정 전진**만으로 **영구 보관**을 알 수는 없다.", narration: "확정 전진이 있어도 영구 보관은 따로 확인한다.", mentions: ["확정 전진", "영구 보관"] },
  ],
};

export const SOURCE_HEAD: ShortExplainerSpec = {
  id: "bc132-src",
  tag: "근거",
  question: "어디까지 확인한 것일까?",
  scenes: [
    {
      label: "규칙",
      title: "확정 조건의 기준",
      subtitle: "consensus-specs v1.7.0-beta.4다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "spec beta.4", role: "aa16bb4c", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "표 잔액", role: "target", tone: "base" }, { id: "n2", x: C[0], y: R[2], label: "네 pattern", role: "justify bit", tone: "accent" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**네 pattern**은 spec의 규칙이다.",
      narration: "spec beta.4에서 표 잔액과 네 pattern을 확인했다.",
      mentions: ["spec beta.4", "표 잔액", "네 pattern"],
    },
    {
      label: "구현",
      title: "정리와 확인",
      subtitle: "Prysm v7.3.1의 코드다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "Prysm v7.3.1", role: "96d418cd", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "가지 정리", role: "fork choice", tone: "base" }, { id: "n2", x: C[0], y: R[2], label: "받은 지점", role: "epoch·root", tone: "accent" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**받은 지점**의 신뢰는 코드 밖의 일이다.",
      narration: "Prysm v7.3.1에서 가지 정리와 받은 지점 검사를 확인했다.",
      mentions: ["Prysm v7.3.1", "가지 정리", "받은 지점"],
    },
    {
      label: "한계",
      title: "자료가 정하지 않는 것",
      subtitle: "일수와 제공자는 밖이다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "예시 일수", role: "상수 아님", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "provider", role: "별도 선택", tone: "accent" }, { id: "n2", x: C[0], y: R[2], label: "다른 client", role: "일반화 안 함", tone: "base" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**provider** 선택은 자료가 해결하지 않는다.",
      narration: "예시 일수는 상수가 아니며 provider는 따로 고른다.",
      mentions: ["예시 일수", "provider"],
    },
  ],
};

export const QUIZ_HEAD: ShortExplainerSpec = {
  id: "bc132-quiz",
  tag: "확인",
  question: "무엇을 다시 설명해야 할까?",
  scenes: [
    {
      label: "표",
      title: "왜 개수를 안 셀까?",
      subtitle: "validator별로 한 번 더한다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "여러 묶음", role: "같은 사람", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "index 합침", role: "참여 기록", tone: "base" }, { id: "n2", x: C[0], y: R[2], label: "잔액 합", role: "한 번만", tone: "accent" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**잔액 합**은 validator마다 한 번이다.",
      narration: "여러 묶음을 index 합침으로 모아 잔액 합을 구한다.",
      mentions: ["여러 묶음", "index 합침", "잔액 합"],
    },
    {
      label: "복귀",
      title: "받은 지점을 믿어도 될까?",
      subtitle: "검사는 자기 DB와의 일치다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "받은 지점", role: "epoch·root", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "DB 대조", role: "일치 검사", tone: "base" }, { id: "n2", x: C[0], y: R[2], label: "제공자", role: "신뢰는 별도", tone: "accent" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**제공자** 신뢰는 검사가 대신하지 못한다.",
      narration: "받은 지점을 DB 대조로 확인해도 제공자 선택은 따로다.",
      mentions: ["받은 지점", "DB 대조", "제공자"],
    },
    {
      label: "조건",
      title: "왜 epoch 10일까?",
      subtitle: "bit와 간격을 함께 본다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "bit 0011", role: "조건 일치", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "간격 1", role: "10에서 11", tone: "base" }, { id: "n2", x: C[0], y: R[2], label: "epoch 10", role: "확정", tone: "accent" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**epoch 10**이 확정 대상이다.",
      narration: "bit 0011과 간격 1이 맞아 epoch 10을 확정한다.",
      mentions: ["bit 0011", "간격 1", "epoch 10"],
    },
  ],
};
