import type { ShortDiagram, ShortExplainerSpec, ShortNode, ShortPulseKind } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 작은 흐름 그림. 절 안에 절 전체를 보이는 기존 Viz가 없는 절에만 둔다.
 * 숫자는 모두 본문의 설명용 가정·원문 값이다. 요청 하나(C)는 글 머리 그림과 같은 분홍 원·accent다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });

/** 앞 장면 상자를 유지한 채 선을 따라 점이 옮겨 간다. */
function step(nodes: ShortNode[], links: readonly (readonly [string, string])[], highlight: string[], kind: ShortPulseKind = "request"): ShortDiagram {
  const edges = links.map(([from, to]) => ({ from, to }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind }] : [], highlight };
}

// 1절: 새 질문이 답을 받는 사람들 사이에 온다.
const O1 = N("old", "A·B", "답을 받는 중", C[0], R[0], "muted");
const O2 = N("new", "요청 C", "긴 새 질문", C[1], R[1], "accent");
const O3 = N("run", "실행 한 번", "누구를 넣을까", C[0], R[2]);
const O4 = N("wait", "전부 기다리기", "여유가 남는다", C[0], R[2], "warn");
const O5 = N("all", "전부 읽기", "다음 글자 지연", C[1], R[3], "warn");

export const OVERVIEW_FLOW: ShortExplainerSpec = {
  id: "cbs-overview",
  tag: "1절 새 질문",
  question: "새 질문은 언제 넣을까?",
  scenes: [
    { label: "도착", title: "답을 받는 두 사람 사이에 긴 질문이 온다", subtitle: "1절 · 두 가지 일이 겹친다", diagram: step([O1, O2], [], ["new"]), takeaway: "**요청 C**는 **A·B**가 답을 받는 중에 온다", narration: "A·B는 답을 받는 중이고 요청 C가 긴 새 질문을 들고 온다.", mentions: ["A·B", "요청 C"] },
    { label: "두 극단", title: "다 기다리게 하면 놀고, 다 읽히면 멈춘다", subtitle: "1절 · 어느 쪽도 손해가 있다", diagram: step([O1, O2, O4, O5], [], ["wait", "all"]), takeaway: "**전부 기다리기**도 **전부 읽기**도 손해가 있다", narration: "전부 기다리기를 택하면 계산 여유가 남고, 전부 읽기를 택하면 A·B의 다음 글자 지연이 생길 수 있다.", mentions: ["전부 기다리기", "전부 읽기", "A·B"] },
    { label: "매번 선택", title: "실행할 때마다 누구의 어느 부분인지 고른다", subtitle: "1절 · 이 글이 여는 선택", diagram: step([O1, O2, O3], [["old", "run"], ["new", "run"]], ["run"]), takeaway: "**실행 한 번**마다 넣을 몫을 다시 고른다", narration: "실행 한 번마다 A·B와 요청 C에서 어느 부분을 넣을지 다시 고른다. 토큰 수, 요청 자리, 저장 공간이 함께 걸린다.", mentions: ["실행 한 번", "요청 C", "A·B"] },
  ],
};

// 2절: 읽기 → 배정 → 실행 → 결과 → 다음 선택.
const B1 = N("lists", "진행·대기", "요청 목록", C[0], R[0], "muted");
const B2 = N("pick", "선택 담당자", "몫과 공간 확인", C[1], R[1], "accent");
const B3 = N("exec", "실행 담당자", "배정대로 계산", C[1], R[2]);
const B4 = N("out", "새 결과", "진행 기록 갱신", C[0], R[2], "store");
const B5 = N("next", "새 도착", "다음 후보", C[0], R[3], "accent");

export const BLACK_BOX_FLOW: ShortExplainerSpec = {
  id: "cbs-black-box",
  tag: "2절 겉모습",
  question: "배정은 어떻게 돌까?",
  scenes: [
    { label: "읽기", title: "선택 담당자가 두 목록을 읽는다", subtitle: "2절 · 진행 중과 새 대기", diagram: step([B1, B2], [["lists", "pick"]], ["pick"]), takeaway: "**선택 담당자**가 **진행·대기** 목록을 읽는다", narration: "선택 담당자는 진행·대기 목록을 읽고 한 번에 계산할 수 있는 양 안에서 몫을 정하며 저장 공간도 확인한다.", mentions: ["선택 담당자", "진행·대기"] },
    { label: "실행", title: "실행 담당자가 배정대로 계산한다", subtitle: "2절 · 결과가 돌아온다", diagram: step([B1, B2, B3, B4], [["lists", "pick"], ["pick", "exec"], ["exec", "out"]], ["exec", "out"]), takeaway: "**실행 담당자**가 계산해 **새 결과**를 돌려준다", narration: "실행 담당자는 배정대로 계산하고 새 결과를 돌려주며 진행 기록이 바뀐다.", mentions: ["실행 담당자", "새 결과"] },
    { label: "다음 선택", title: "바뀐 기록과 새 도착을 함께 본다", subtitle: "2절 · 묶음은 고정되지 않는다", diagram: step([B1, B2, B3, B4, B5], [["lists", "pick"], ["pick", "exec"], ["exec", "out"], ["out", "next"]], ["next"]), takeaway: "다음 선택은 **새 결과**와 **새 도착**을 함께 본다", narration: "다음 선택은 새 결과로 바뀐 기록과 새 도착을 함께 본다. 같은 사람들이 처음부터 끝까지 한 묶음일 필요가 없다.", mentions: ["새 결과", "새 도착"] },
  ],
};

// 3절: 한도 8을 A·B가 2 쓰고 C가 6 받는다.
const S1 = N("cap", "한도 8", "계산할 토큰", C[0], R[0], "store");
const S2 = N("ab", "A·B", "1토큰씩 2", C[1], R[1]);
const S3 = N("cin", "요청 C", "입력 10토큰", C[0], R[2], "accent");
const S4 = N("now", "이번 배정", "2+6=8", C[1], R[3], "accent");
const S5 = N("later", "다음 읽기", "남은 입력 4", C[0], R[3], "muted");

export const SMALL_CASE_FLOW: ShortExplainerSpec = {
  id: "cbs-small-case",
  tag: "3절 작은 숫자",
  question: "여덟 자리를 어떻게 나눌까?",
  scenes: [
    { label: "A·B 먼저", title: "A와 B가 1토큰씩 가져간다", subtitle: "3절 · 여덟 중 둘", diagram: step([S1, S2], [["cap", "ab"]], ["ab"]), takeaway: "**한도 8**에서 **A·B**가 2를 쓴다", narration: "한도 8에서 답을 이어 쓰는 A·B가 1토큰씩 계산한다. 숫자는 가정이다.", mentions: ["한도 8", "A·B"] },
    { label: "C 배정", title: "남은 6을 새 요청 C에게 준다", subtitle: "3절 · 입력 10 중 6", diagram: step([S1, S2, S3, S4], [["cap", "ab"], ["cin", "now"], ["ab", "now"]], ["cin", "now"]), takeaway: "**이번 배정**의 합은 8이다", narration: "남은 6을 요청 C의 입력 10토큰에 주면 이번 배정은 2+6=8이다.", mentions: ["이번 배정", "요청 C"] },
    { label: "남은 입력", title: "C는 아직 답을 내지 못한다", subtitle: "3절 · 합 8이 답 8개는 아니다", diagram: step([S1, S2, S3, S4, S5], [["cap", "ab"], ["cin", "now"], ["ab", "now"], ["now", "later"]], ["later"]), takeaway: "**요청 C**는 4토큰을 **다음 읽기**로 넘긴다", narration: "요청 C는 4토큰을 다음 읽기로 넘긴다. 그래서 합 8이 새 답변 8개를 뜻하지는 않는다.", mentions: ["요청 C", "다음 읽기"] },
  ],
};

// 4절: 목록 → 기록 → 배정 결과 → 실행.
const I1 = N("running", "실행 목록", "A·B", C[0], R[0], "muted");
const I2 = N("waiting", "대기 목록", "C", C[1], R[1]);
const I3 = N("rec", "C의 기록", "0/10 → 6", C[1], R[2], "accent");
const I4 = N("res", "배정 결과", "식별자·양·위치", C[0], R[2], "store");
const I5 = N("exec", "실행 담당자", "다음 위치 계산", C[0], R[3]);

export const INSIDE_STEP_FLOW: ShortExplainerSpec = {
  id: "cbs-inside-step",
  tag: "4절 기록",
  question: "무엇을 적어 둘까?",
  scenes: [
    { label: "두 목록", title: "A·B는 진행, C는 대기 목록에 있다", subtitle: "4절 · 어디에 있는 요청인가", diagram: step([I1, I2], [], ["running", "waiting"]), takeaway: "**실행 목록**과 **대기 목록**을 따로 본다", narration: "A·B는 실행 목록에, C는 대기 목록에 있다.", mentions: ["실행 목록", "대기 목록"] },
    { label: "위치 기록", title: "C는 0/10에서 시작해 6을 받는다", subtitle: "4절 · 길이와 계산 위치", diagram: step([I1, I2, I3], [["waiting", "rec"]], ["rec"]), takeaway: "**C의 기록**은 길이와 계산 위치를 따로 둔다", narration: "C의 기록은 입력 길이 10과 계산한 위치를 따로 적는다. 처음은 0/10이고 첫 배정에 6을 넣는다.", mentions: ["C의 기록", "0/10"] },
    { label: "배정 결과", title: "식별자, 계산량, 저장 위치를 넘긴다", subtitle: "4절 · 실행 담당자가 받는 목록", diagram: step([I1, I2, I3, I4, I5], [["waiting", "rec"], ["rec", "res"], ["res", "exec"]], ["res", "exec"], "payload"), takeaway: "**배정 결과**를 받은 **실행 담당자**가 계산한다", narration: "배정 결과에는 식별자와 계산량, 저장 위치가 담기고 실행 담당자가 받아 A·B의 다음 위치와 C의 앞부분을 계산한다.", mentions: ["배정 결과", "실행 담당자"] },
  ],
};

// 6절: 역할에 이름을 붙인다.
const U1 = N("running", "실행 목록", "running set", C[0], R[0]);
const U2 = N("waiting", "대기열", "waiting queue", C[1], R[1]);
const U3 = N("dec", "결정 단위", "scheduling step", C[0], R[2], "accent");
const U4 = N("gpu", "GPU 계산", "다른 단계", C[1], R[2], "muted");
const U5 = N("limit", "토큰 한도", "step budget 8", C[0], R[3], "store");

export const STEP_UNIT_FLOW: ShortExplainerSpec = {
  id: "cbs-step-unit",
  tag: "6절 이름",
  question: "이 선택을 뭐라 부를까?",
  scenes: [
    { label: "두 이름", title: "진행 목록과 대기 목록에 이름을 붙인다", subtitle: "6절 · running과 waiting", diagram: step([U1, U2], [], ["running", "waiting"]), takeaway: "**실행 목록**은 running, **대기열**은 waiting이다", narration: "진행 중인 목록은 실행 목록, 받아 주기를 기다리는 목록은 대기열이다.", mentions: ["실행 목록", "대기열"] },
    { label: "결정 단위", title: "한 번의 배정이 scheduling step이다", subtitle: "6절 · GPU 계산과 다르다", diagram: step([U1, U2, U3, U4], [["running", "dec"], ["waiting", "dec"], ["dec", "gpu"]], ["dec"]), takeaway: "**결정 단위**는 **GPU 계산**과 다른 단계다", narration: "이번에 넣을 요청과 계산량을 정하는 결정 단위가 scheduling step이며 실제 GPU 계산과는 다르다.", mentions: ["결정 단위", "GPU 계산", "scheduling step"] },
    { label: "한도", title: "토큰 한도는 8이다", subtitle: "6절 · 이 사례의 step budget", diagram: step([U1, U2, U3, U4, U5], [["running", "dec"], ["waiting", "dec"], ["dec", "gpu"], ["dec", "limit"]], ["limit"]), takeaway: "이 사례의 **토큰 한도**는 8이다", narration: "토큰 한도 8 안에서 A·B가 쓴 2가 C의 몫을 정한다.", mentions: ["토큰 한도"] },
  ],
};

// 7절: 잔액이 8→7→6→0.
const T1 = N("b0", "잔액 8", "시작", C[0], R[0], "store");
const T2 = N("a", "A가 1", "잔액 7", C[1], R[0]);
const T3 = N("b", "B가 1", "잔액 6", C[1], R[1]);
const T4 = N("c", "요청 C", "min(10,6)=6", C[0], R[1], "accent");
const T5 = N("cap4", "조각 상한 4", "C는 4, 잔액 2", C[0], R[2], "warn");

export const TOKEN_BUDGET_FLOW: ShortExplainerSpec = {
  id: "cbs-token-budget",
  tag: "7절 잔액",
  question: "잔액은 어떻게 줄까?",
  scenes: [
    { label: "running", title: "A와 B가 차례로 1씩 가져간다", subtitle: "7절 · 8에서 6까지", diagram: step([T1, T2, T3], [["b0", "a"], ["a", "b"]], ["a", "b"], "payload"), takeaway: "**잔액 8**이 A와 B를 거쳐 6이 된다", narration: "잔액 8에서 A가 1, B가 1을 가져가 8→7→6이 된다.", mentions: ["잔액 8", "A가 1", "B가 1"] },
    { label: "C 조각", title: "C는 min(10,6)=6을 받는다", subtitle: "7절 · 남은 잔액이 조각 크기", diagram: step([T1, T2, T3, T4], [["b0", "a"], ["a", "b"], ["b", "c"]], ["c"], "payload"), takeaway: "**요청 C**는 잔액 크기인 6을 받는다", narration: "요청 C는 남은 입력 10과 잔액 6 중 작은 6을 받는다.", mentions: ["요청 C"] },
    { label: "조각 상한", title: "상한 4를 켜면 C는 4만 받는다", subtitle: "7절 · 잔액 2가 남는다", diagram: step([T1, T2, T3, T4, T5], [["b0", "a"], ["a", "b"], ["b", "c"], ["c", "cap4"]], ["cap4"]), takeaway: "**조각 상한 4**면 C는 4, 잔액은 2다", narration: "조각 상한 4를 두면 min(10,6,4)=4라 잔액 2가 남고, 다른 요청도 자리와 저장 조건을 통과해야 쓴다.", mentions: ["조각 상한 4"] },
  ],
};

// 10절: 검사 → 후보 → 저장 공간 → 진행 목록.
const M1 = N("check", "잔액·상한", "6 남음, 상한 4", C[0], R[0]);
const M0 = N("seat2", "A·B 두 자리", "상한 4 중 2", C[1], R[1], "muted");
const M2 = N("cand", "후보 6", "min(10−0, 6)", C[0], R[2], "accent");
const M3 = N("alloc", "저장 공간", "allocate_slots", C[1], R[2], "store");
const M4 = N("run", "실행 목록", "C가 들어옴", C[1], R[3], "accent");
const M5 = N("brk", "break", "잔액 안 뺀다", C[0], R[3], "warn");

export const ADMISSION_FLOW: ShortExplainerSpec = {
  id: "cbs-admission",
  tag: "10절 수용",
  question: "C는 언제 들어올까?",
  scenes: [
    { label: "먼저 검사", title: "잔액과 진행 요청 상한부터 본다", subtitle: "10절 · waiting 경로", diagram: step([M1, M0], [], ["check"]), takeaway: "**잔액·상한**을 먼저 통과해야 한다", narration: "원문의 waiting 경로는 잔액·상한 검사를 먼저 한다. A·B 두 자리에 C를 더해도 상한 4 안이다.", mentions: ["잔액·상한", "A·B 두 자리"] },
    { label: "후보", title: "C의 배정 후보는 6이다", subtitle: "10절 · 남은 입력과 잔액 중 작은 값", diagram: step([M1, M0, M2], [["check", "cand"]], ["cand"]), takeaway: "**후보 6**은 아직 성공한 배정이 아니다", narration: "입력 10에서 계산한 0을 빼고 잔액 6으로 자르면 후보 6이다.", mentions: ["후보 6"] },
    { label: "공간 확보", title: "공간을 얻어야 진행 목록에 오른다", subtitle: "10절 · 성공 분기", diagram: step([M1, M0, M2, M3, M4], [["check", "cand"], ["cand", "alloc"], ["alloc", "run"]], ["alloc", "run"]), takeaway: "**저장 공간**을 얻은 뒤에 **실행 목록**에 든다", narration: "저장 공간 확보에 성공하면 실행 목록에 C를 넣고 상태와 num_scheduled_tokens를 갱신한다.", mentions: ["저장 공간", "실행 목록"] },
    { label: "실패", title: "공간이 없으면 순회를 멈춘다", subtitle: "10절 · break 분기", diagram: { ...step([M1, M0, M2, M3, M5], [["check", "cand"], ["cand", "alloc"]], ["brk"]), edges: [{ from: "check", to: "cand" }, { from: "cand", to: "alloc" }, { from: "alloc", to: "brk", dashed: true }] }, takeaway: "실패하면 **break**라서 잔액을 빼지 않는다", narration: "저장 공간이 없으면 break다. C를 받은 것처럼 잔액을 빼지 않는다.", mentions: ["break", "저장 공간"] },
  ],
};

// 14절: Orca는 iteration마다 다시 고른다.
const R1 = N("pool", "요청 집합", "진행+새 도착", C[0], R[0]);
const R2 = N("sel", "Select", "batch 고르기", C[1], R[1], "accent");
const R3 = N("iter", "iteration", "모델 한 번", C[1], R[2]);
const R4 = N("d", "D 도착", "다음 후보", C[0], R[2], "accent");
const R5 = N("rsv", "저장 예약", "최대 토큰만큼", C[1], R[3], "store");

export const ORCA_FLOW: ShortExplainerSpec = {
  id: "cbs-orca",
  tag: "14절 Orca",
  question: "Orca는 언제 다시 고를까?",
  scenes: [
    { label: "선택", title: "요청 집합에서 batch를 고른다", subtitle: "14절 · Algorithm 1", diagram: step([R1, R2], [["pool", "sel"]], ["sel"]), takeaway: "**요청 집합**에서 **Select**가 batch를 고른다", narration: "Orca의 Algorithm 1은 요청 집합에서 Select로 batch를 고른다.", mentions: ["요청 집합", "Select"] },
    { label: "한 번 실행", title: "모델 iteration 하나를 돌린다", subtitle: "14절 · 경계가 생긴다", diagram: step([R1, R2, R3], [["pool", "sel"], ["sel", "iter"]], ["iter"]), takeaway: "고른 batch는 **iteration** 하나를 실행한다", narration: "고른 batch를 모델의 iteration 하나에 보낸다.", mentions: ["iteration"] },
    { label: "D 합류", title: "경계 전에 온 D가 다시 후보가 된다", subtitle: "14절 · 다시 고르는 시점", diagram: step([R1, R2, R3, R4], [["pool", "sel"], ["sel", "iter"], ["iter", "d"]], ["d"]), takeaway: "**D 도착**은 다음 경계에서 후보가 된다", narration: "본문의 D 도착처럼 다음 경계 전에 온 요청을 새 후보에 넣는다.", mentions: ["D 도착"] },
    { label: "예약 조건", title: "저장 공간은 최대 토큰만큼 잡는다", subtitle: "14절 · 본문 규칙과 다른 점", diagram: step([R1, R2, R3, R4, R5], [["pool", "sel"], ["sel", "iter"], ["iter", "d"], ["iter", "rsv"]], ["rsv"]), takeaway: "**저장 예약**은 6·4 조각 규칙과 다르다", narration: "원문은 새 요청의 최대 토큰 수만큼 저장 예약을 한다. 본문의 6·4 조각 규칙까지 Orca가 주는 것은 아니다.", mentions: ["저장 예약"] },
  ],
};

// 15절: decode 먼저, 남은 예산에 조각.
const P1 = N("tau", "예산 τ=8", "토큰 상한", C[0], R[0], "store");
const P2 = N("dec", "decode", "A·B, nₜ=2", C[1], R[1]);
const P3 = N("chunk", "C의 조각", "c=6, nₜ=8", C[1], R[2], "accent");
const P4 = N("next", "둘째 실행", "C 4 + D 2", C[0], R[2], "accent");

export const SARATHI_FLOW: ShortExplainerSpec = {
  id: "cbs-sarathi",
  tag: "15절 Sarathi",
  question: "남은 예산은 누가 쓸까?",
  scenes: [
    { label: "decode 먼저", title: "진행 중인 decode를 먼저 넣는다", subtitle: "15절 · Algorithm 3", diagram: step([P1, P2], [["tau", "dec"]], ["dec"]), takeaway: "**decode**가 먼저라 nₜ=2에서 시작한다", narration: "예산 τ=8에서 decode하는 A·B를 먼저 넣으면 nₜ=2다.", mentions: ["decode", "nₜ=2"] },
    { label: "조각", title: "남은 6에 C의 입력 조각을 넣는다", subtitle: "15절 · 2+6=8", diagram: step([P1, P2, P3], [["tau", "dec"], ["dec", "chunk"]], ["chunk"], "payload"), takeaway: "**C의 조각** 6이 들어가 nₜ=8이 된다", narration: "C의 조각 c=6을 넣으면 nₜ=8이다. 설명용 숫자다.", mentions: ["C의 조각", "nₜ=8"] },
    { label: "둘째 실행", title: "남은 4와 D의 2를 넣는다", subtitle: "15절 · 다시 8", diagram: step([P1, P2, P3, P4], [["tau", "dec"], ["dec", "chunk"], ["chunk", "next"]], ["next"]), takeaway: "**둘째 실행**도 다시 8이 된다", narration: "둘째 실행은 A·B에 더해 C의 남은 4와 D의 2를 넣어 다시 8이다. 논문이 측정한 workload는 아니다.", mentions: ["둘째 실행"] },
  ],
};

// 16절: 같은 배정량 1, 다른 단계.
const Y1 = N("c1", "C의 마지막", "입력, 배정 1", C[0], R[0], "accent");
const Y2 = N("a1", "A의 다음", "출력, 배정 1", C[1], R[1]);
const Y3 = N("read", "함께 읽기", "길이·위치·출력", C[0], R[2], "store");
const Y4 = N("cap", "조각 상한 512", "3000토큰 6번", C[1], R[2], "warn");
const Y5 = N("check", "배정 확인", "한도·공간·기록", C[1], R[3]);

export const BOUNDARY_FLOW: ShortExplainerSpec = {
  id: "cbs-boundary",
  tag: "16절 한계",
  question: "배정량 1은 어느 단계?",
  scenes: [
    { label: "같은 1", title: "입력 마지막도 다음 출력도 배정 1이다", subtitle: "16절 · 숫자만으로는 모른다", diagram: step([Y1, Y2], [], ["c1", "a1"]), takeaway: "**C의 마지막**과 **A의 다음**은 둘 다 1이다", narration: "C의 마지막 입력도 A의 다음 출력 계산도 배정량은 1이다.", mentions: ["C의 마지막", "A의 다음"] },
    { label: "상태 읽기", title: "길이와 위치, 출력 상태를 함께 본다", subtitle: "16절 · 단계 가르기", diagram: step([Y1, Y2, Y3], [["c1", "read"]], ["read"]), takeaway: "**함께 읽기**로 prefill과 decode를 가른다", narration: "입력 길이와 진행 위치, 출력 상태를 함께 읽기 해야 단계를 구별한다.", mentions: ["함께 읽기"] },
    { label: "조각 상한", title: "상한 512면 3000토큰을 여섯 번에 읽는다", subtitle: "16절 · 횟수가 늘어난다", diagram: step([Y1, Y2, Y3, Y4], [["c1", "read"]], ["cap"]), takeaway: "**조각 상한 512**는 실행 횟수를 늘린다", narration: "큰 사례의 입력 3000토큰은 조각 상한 512면 두 번이 아니라 여섯 번에 읽는다. 지연이 조각 크기에 늘 비례하지는 않는다.", mentions: ["조각 상한 512", "3000토큰"] },
    { label: "정확성", title: "지연은 배정이 맞는지 본 뒤에 잰다", subtitle: "16절 · 확인 순서", diagram: step([Y1, Y2, Y3, Y4, Y5], [["c1", "read"], ["cap", "check"]], ["check"]), takeaway: "**배정 확인**이 지연 측정보다 먼저다", narration: "배정 확인은 합이 한도 안인지, 공간을 받았는지, 예약과 완료 기록이 맞는지를 본다. 그다음에 같은 workload로 지연을 잰다.", mentions: ["배정 확인"] },
  ],
};
