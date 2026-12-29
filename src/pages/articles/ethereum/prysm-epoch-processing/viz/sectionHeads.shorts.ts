import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string, tone?: ShortNode["tone"]];

/** 한 줄에 두 칸씩 왼쪽에서 오른쪽으로 읽는다. 줄 안의 두 칸만 선으로 잇는다. */
function rows(...pairs: readonly (readonly [Cell, Cell])[]): ShortDiagram {
  const nodes: ShortNode[] = pairs.flatMap((pair, row) =>
    pair.map(([label, role, tone], col) => ({ id: `n${row}${col}`, x: C[col], y: R[row], label, role, tone: tone ?? (col ? "store" : "base") })),
  );
  const edges = pairs.map((_, row) => ({ from: `n${row}0`, to: `n${row}1` }));
  const last = pairs.length - 1;
  return { nodes, edges, highlight: [`n${last}1`], pulses: [{ ...edges[last], kind: "request" }] };
}

const CLOCK: readonly [Cell, Cell] = [["지금 상태", "slot 351"], ["다음 시간 칸", "slot 352"]];
const STAKE: readonly [Cell, Cell] = [["활성 잔액", "96"], ["참여 잔액", "64"]];
const DEPOSIT: readonly [Cell, Cell] = [["대기 예치", "40·32"], ["상태 판본", "Fulu"]];
const RESULT: readonly [Cell, Cell] = [["에폭 정산", "먼저 실행"], ["slot 변경", "그 뒤 352"]];

export const CASE_FLOW: ShortExplainerSpec = {
  id: "bc128-case",
  tag: "입력",
  question: "무엇을 들고 정산할까?",
  scenes: [
    { label: "참여", title: "경계 바로 앞에서 표를 센다", subtitle: "값은 설명용 지분 단위다.", diagram: rows(CLOCK, STAKE), takeaway: "**참여 잔액** 64를 **활성 잔액** 96과 비교한다.", narration: "지금 상태는 slot 351이고 활성 잔액은 96, 참여 잔액은 64다.", mentions: ["지금 상태", "활성 잔액", "참여 잔액"] },
    { label: "대기열", title: "기다리는 예치와 판본", subtitle: "판본이 처리 순서를 정한다.", diagram: rows(CLOCK, STAKE, DEPOSIT), takeaway: "**대기 예치**는 40과 32이고 **상태 판본**은 Fulu다.", narration: "대기 예치 40·32와 상태 판본 Fulu도 입력이다.", mentions: ["대기 예치", "상태 판본", "Fulu"] },
    { label: "시점", title: "정산한 뒤에 시간을 넘긴다", subtitle: "slot 352는 에폭 11의 첫 칸이다.", diagram: rows(CLOCK, STAKE, DEPOSIT, RESULT), takeaway: "**에폭 정산**이 끝나야 **slot 변경**을 한다.", narration: "에폭 정산을 먼저 실행하고 slot 변경은 그 뒤에 한다.", mentions: ["에폭 정산", "slot 변경"] },
  ],
};

const PICK: readonly [Cell, Cell] = [["상태 판본", "Fulu"], ["처리 함수", "하나 선택"]];
const FULU: readonly [Cell, Cell] = [["Electra 순서", "먼저 실행"], ["제안자 목록", "그다음 갱신"]];
const ORDER: readonly [Cell, Cell] = [["기록 읽기", "보상 계산"], ["기록 회전", "그 뒤 실행"]];
const EFFECT: readonly [Cell, Cell] = [["잔액 변경", "보상·예치"], ["유효 잔액", "그 뒤 갱신"]];

export const FORK_FLOW: ShortExplainerSpec = {
  id: "bc128-fork",
  tag: "판본과 순서",
  question: "어떤 순서로 처리할까?",
  scenes: [
    { label: "선택", title: "판본에 맞는 갈래 하나를 탄다", subtitle: "여러 판본의 함수를 섞지 않는다.", diagram: rows(PICK, FULU), takeaway: "Fulu는 **Electra 순서** 뒤에 **제안자 목록**을 갱신한다.", narration: "상태 판본을 읽어 처리 함수를 선택한다. Fulu는 Electra 순서를 먼저 실행하고 제안자 목록을 뒤에 갱신한다.", mentions: ["상태 판본", "처리 함수", "Electra 순서", "제안자 목록"] },
    { label: "읽기", title: "읽기가 회전보다 먼저다", subtitle: "뒤 단계가 덮어쓸 값을 앞에서 읽는다.", diagram: rows(PICK, FULU, ORDER), takeaway: "**기록 읽기**를 마친 뒤에 **기록 회전**을 한다.", narration: "보상 계산의 기록 읽기가 끝나야 기록 회전을 할 수 있다.", mentions: ["기록 읽기", "기록 회전", "보상 계산"] },
    { label: "갱신", title: "잔액을 바꾼 다음 유효 잔액을 고친다", subtitle: "다음 에폭은 새 값을 쓴다.", diagram: rows(PICK, FULU, ORDER, EFFECT), takeaway: "**잔액 변경**이 끝난 뒤 **유효 잔액**을 갱신한다.", narration: "보상과 예치로 잔액 변경을 마치고 유효 잔액을 갱신한다.", mentions: ["잔액 변경", "유효 잔액"] },
  ],
};

const BASE: readonly [Cell, Cell] = [["기본 보상", "100"], ["표의 비중", "14/64"]];
const SHARE: readonly [Cell, Cell] = [["참여율", "64/96"], ["정수 결과", "14"]];
const SUM: readonly [Cell, Cell] = [["더하고 빼기", "보상−패널티"], ["갱신한 잔액", "검증자마다"]];
const HEAD: readonly [Cell, Cell] = [["head 표 놓침", "다른 규칙"], ["대칭 패널티", "부과 안 함"]];

export const PAY_FLOW: ShortExplainerSpec = {
  id: "bc128-pay",
  tag: "보상 계산",
  question: "보상은 얼마가 될까?",
  scenes: [
    { label: "곱셈", title: "기준값에 비중과 참여율을 곱한다", subtitle: "100은 설명용 가정값이다.", diagram: rows(BASE, SHARE), takeaway: "**기본 보상** 100에서 **정수 결과** 14가 나온다.", narration: "기본 보상에 표의 비중과 참여율을 곱하고 정수로 나누면 정수 결과는 14다.", mentions: ["기본 보상", "표의 비중", "참여율", "정수 결과"] },
    { label: "반영", title: "잔액에 보상과 패널티를 반영한다", subtitle: "검증자마다 따로 계산한다.", diagram: rows(BASE, SHARE, SUM), takeaway: "**더하고 빼기**를 마치면 **갱신한 잔액**이 남는다.", narration: "보상을 더하고 패널티를 빼는 더하고 빼기 뒤에 갱신한 잔액을 저장한다.", mentions: ["더하고 빼기", "갱신한 잔액"] },
    { label: "예외", title: "head 표는 다르게 다룬다", subtitle: "source·target 표와 다른 점이다.", diagram: rows(BASE, SHARE, SUM, HEAD), takeaway: "**head 표 놓침**에는 **대칭 패널티**가 없다.", narration: "head 표 놓침에는 source·target과 같은 대칭 패널티를 부과하지 않는다.", mentions: ["head 표 놓침", "대칭 패널티"] },
  ],
};

const FIRST: readonly [Cell, Cell] = [["처리 한도", "64"], ["첫 예치", "40"]];
const APPLY: readonly [Cell, Cell] = [["40 반영", "한도 안"], ["남은 한도", "24"]];
const WAIT: readonly [Cell, Cell] = [["둘째 예치", "32"], ["대기열 유지", "다음 에폭"]];
const GUARD: readonly [Cell, Cell] = [["확정된 위치", "먼저 확인"], ["건수 상한", "함께 확인"]];

export const QUEUE_FLOW: ShortExplainerSpec = {
  id: "bc128-queue",
  tag: "예치 대기열",
  question: "예치를 다 반영할까?",
  scenes: [
    { label: "반영", title: "들어가는 만큼 반영한다", subtitle: "64에서 40을 쓴다.", diagram: rows(FIRST, APPLY), takeaway: "**40 반영** 뒤 **남은 한도**는 24다.", narration: "처리 한도 안에 첫 예치가 들어가 40 반영을 마치면 남은 한도는 24다.", mentions: ["처리 한도", "첫 예치", "40 반영", "남은 한도"] },
    { label: "대기", title: "넘치면 그 자리에서 멈춘다", subtitle: "32는 24보다 크다.", diagram: rows(FIRST, APPLY, WAIT), takeaway: "**둘째 예치** 32는 **대기열 유지**로 끝난다.", narration: "둘째 예치는 남은 한도보다 커서 대기열 유지 상태가 된다.", mentions: ["둘째 예치", "대기열 유지", "남은 한도"] },
    { label: "조건", title: "한도 말고도 보는 조건이 있다", subtitle: "이 사례는 두 조건을 통과했다고 가정한다.", diagram: rows(FIRST, APPLY, WAIT, GUARD), takeaway: "**확정된 위치**와 **건수 상한**도 확인한다.", narration: "예치를 반영하기 전에 확정된 위치인지, 건수 상한을 넘지 않는지도 본다.", mentions: ["확정된 위치", "건수 상한"] },
  ],
};

const EDIT: readonly [Cell, Cell] = [["작업 상태", "직접 고침"], ["앞 단계", "이미 반영"]];
const STOP: readonly [Cell, Cell] = [["뒤 단계", "오류 발생", "warn"], ["호출 결과", "오류 반환"]];
const KEEP: readonly [Cell, Cell] = [["호출한 쪽", "저장 보류"], ["slot 352", "올리지 않음"]];
const REMAIN: readonly [Cell, Cell] = [["앞선 변경", "그대로 남음"], ["완성 결과", "아직 아님"]];

export const FAIL_FLOW: ShortExplainerSpec = {
  id: "bc128-fail",
  tag: "오류 처리",
  question: "중간에 멈추면 어떻게?",
  scenes: [
    { label: "중단", title: "오류가 나면 남은 단계를 멈춘다", subtitle: "단계마다 사본을 따로 만들지 않는다.", diagram: rows(EDIT, STOP), takeaway: "**뒤 단계**가 실패하면 **호출 결과**는 오류다.", narration: "앞 단계가 작업 상태를 직접 고친 뒤, 뒤 단계에서 오류가 나면 호출 결과로 오류를 돌려준다.", mentions: ["앞 단계", "작업 상태", "뒤 단계", "호출 결과"] },
    { label: "보류", title: "호출한 쪽이 결과를 쓰지 않는다", subtitle: "성공한 결과만 다음으로 넘긴다.", diagram: rows(EDIT, STOP, KEEP), takeaway: "**호출한 쪽**은 **slot 352**로 올리지 않는다.", narration: "호출한 쪽은 저장을 보류하고 slot 352로 진행하지 않는다.", mentions: ["호출한 쪽", "slot 352"] },
    { label: "남음", title: "바뀐 값은 저절로 돌아가지 않는다", subtitle: "자동으로 되돌리는 기능은 없다.", diagram: rows(EDIT, STOP, KEEP, REMAIN), takeaway: "**앞선 변경**이 남은 상태는 **완성 결과**가 아니다.", narration: "앞선 변경은 그대로 남으므로 일부만 바뀐 상태를 완성 결과로 다루지 않는다.", mentions: ["앞선 변경", "완성 결과"] },
  ],
};

export const SOURCE_HEAD: ShortExplainerSpec = {
  id: "bc128-src",
  tag: "근거",
  question: "어디까지 확인한 것일까?",
  scenes: [
    {
      label: "규칙",
      title: "순서의 기준",
      subtitle: "consensus-specs v1.7.0-beta.4다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "spec beta.4", role: "aa16bb4c", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "호출 순서", role: "process_epoch", tone: "accent" }, { id: "n2", x: C[0], y: R[2], label: "lookahead", role: "proposer", tone: "base" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**호출 순서**의 정본은 spec이다.",
      narration: "spec beta.4에서 호출 순서와 lookahead를 확인했다.",
      mentions: ["spec beta.4", "호출 순서", "lookahead"],
    },
    {
      label: "구현",
      title: "fork별 분기",
      subtitle: "Prysm v7.3.1의 코드다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "Prysm v7.3.1", role: "96d418cd", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "fork 분기", role: "state 판본", tone: "accent" }, { id: "n2", x: C[0], y: R[2], label: "오류 반환", role: "중단 경계", tone: "base" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**fork 분기**는 이 release의 코드다.",
      narration: "Prysm v7.3.1에서 fork 분기와 오류 반환을 확인했다.",
      mentions: ["Prysm v7.3.1", "fork 분기", "오류 반환"],
    },
    {
      label: "입력",
      title: "예제 수치의 성격",
      subtitle: "실측이 아니다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "slot 351", role: "설명용", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "balance", role: "96·64", tone: "accent" }, { id: "n2", x: C[0], y: R[2], label: "benchmark", role: "아님", tone: "base" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**balance** 값은 순서를 따라가는 예제다.",
      narration: "slot 351과 balance 값은 예제이며 benchmark 결과가 아니다.",
      mentions: ["slot 351", "balance", "benchmark"],
    },
  ],
};

export const QUIZ_HEAD: ShortExplainerSpec = {
  id: "bc128-check",
  tag: "확인",
  question: "무엇을 다시 설명해야 할까?",
  scenes: [
    {
      label: "순서",
      title: "왜 뒤에 바꿀까?",
      subtitle: "보상은 이전 참여를 읽는다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "보상 계산", role: "이전 참여", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "참여 회전", role: "기록 이동", tone: "accent" }, { id: "n2", x: C[0], y: R[2], label: "덮어쓰기", role: "순서가 틀리면", tone: "base" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**참여 회전**은 보상 계산 뒤에 온다.",
      narration: "보상 계산이 읽기 전에 참여 회전을 하면 덮어쓰기가 일어난다.",
      mentions: ["보상 계산", "참여 회전", "덮어쓰기"],
    },
    {
      label: "대기",
      title: "왜 32가 남을까?",
      subtitle: "예산 64에서 40을 쓴다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "처리 예산", role: "64", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "입금 40", role: "처리", tone: "base" }, { id: "n2", x: C[0], y: R[2], label: "입금 32", role: "남은 24보다 큼", tone: "accent" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**입금 32**는 대기열에 남는다.",
      narration: "처리 예산에서 입금 40을 쓰면 24가 남아 입금 32는 기다린다.",
      mentions: ["처리 예산", "입금 40", "입금 32"],
    },
    {
      label: "fork",
      title: "왜 Electra를 먼저 돌릴까?",
      subtitle: "Fulu는 뒤에 하나를 더한다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "Electra 순서", role: "재사용", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "lookahead", role: "마지막에 추가", tone: "accent" }, { id: "n2", x: C[0], y: R[2], label: "Fulu", role: "두 가지를 합침", tone: "base" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**lookahead**만 Fulu가 더한다.",
      narration: "Fulu는 Electra 순서를 쓰고 lookahead를 마지막에 더한다.",
      mentions: ["Electra 순서", "lookahead", "Fulu"],
    },
  ],
};
