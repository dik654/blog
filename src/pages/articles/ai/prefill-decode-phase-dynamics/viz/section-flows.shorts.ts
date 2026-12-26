// 절 머리의 작은 흐름 그림(절마다 3장면). export 이름 = 절 id. 숫자는 모두 본문 값이다.
import type { ShortDiagram, ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** [id, 이름, 역할, 열, 줄, 색] */
type Cell = readonly [string, string, string, 0 | 1, 0 | 1 | 2 | 3, ShortTone?];

/** links는 "a>b" 꼴. 첫 선에는 요청 점이 지나고, hi는 이번 장면에서 더한 상자다. */
function d(cells: readonly Cell[], links: readonly string[], hi: readonly string[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([id, label, role, col, row, tone]) => ({ id, label, role, tone, x: C[col], y: R[row] }));
  const edges = links.map((link) => {
    const [from, to] = link.split(">");
    return { from, to };
  });
  return { nodes, edges, pulses: edges[0] ? [{ ...edges[0], kind: "request" }] : [], highlight: hi };
}

// 1절 overview
const AB: Cell = ["ab", "A·B", "답 이어 쓰기", 0, 0, "muted"];
const NEW: Cell = ["c", "새 요청 C", "긴 문서", 1, 0, "accent"];
const GPU: Cell = ["gpu", "같은 장치", "함께 씀", 0, 3, "store"];

export const OVERVIEW_FLOW: ShortExplainerSpec = {
  id: "pd-overview",
  tag: "긴 입력",
  question: "누가 기다리게 될까?",
  scenes: [
    { label: "끼어듦", title: "답을 쓰는 중에 긴 문서가 온다", subtitle: "두 사람 뒤에 새 요청", diagram: d([AB, NEW, GPU], [], ["c", "gpu"]), takeaway: "**새 요청 C**와 **A·B**가 같은 장치를 쓴다", narration: "A·B가 답변을 한 조각씩 받는데 긴 문서를 넣은 새 요청 C가 같은 장치에 들어온다.", mentions: ["A·B", "새 요청 C", "같은 장치"] },
    { label: "먼저 읽기", title: "C를 다 읽으면 A·B가 멈춘다", subtitle: "한쪽 끝", diagram: d([AB, NEW, GPU, ["all", "전부 읽기", "C 먼저", 1, 1], ["stall", "A·B 대기", "답이 멈춤", 0, 1, "warn"]], ["c>all", "all>stall"], ["all", "stall"]), takeaway: "**전부 읽기**를 고르면 **A·B 대기**가 생긴다", narration: "C의 문서를 전부 읽기로 하면 그동안 A·B 대기가 생긴다.", mentions: ["A·B", "전부 읽기", "A·B 대기"] },
    { label: "나눠 넣기", title: "반대로 미루면 C의 첫 답이 없다", subtitle: "그래서 조금씩 섞는다", diagram: d([AB, NEW, GPU, ["slice", "조각 넣기", "A·B와 함께", 1, 1, "accent"], ["measure", "시간 재기", "마지막 결정", 1, 2, "store"]], ["c>slice", "slice>measure"], ["slice", "measure"]), takeaway: "**조각 넣기**의 크기는 **시간 재기**까지 해야 정한다", narration: "C를 계속 미루면 첫 답을 못 받는다. 그래서 조각 넣기로 섞고 마지막에는 시간 재기로 확인한다.", mentions: ["조각 넣기", "시간 재기"] },
  ],
};

// 2절 black-box
const INPUT: Cell = ["in", "남은 위치", "한도와 함께", 0, 0];
const PICK: Cell = ["pick", "배정 담당", "몫을 고름", 0, 1, "accent"];
const EXEC: Cell = ["exec", "실행 담당", "함께 계산", 0, 2];

export const BLACK_BOX_FLOW: ShortExplainerSpec = {
  id: "pd-box",
  tag: "네 동작",
  question: "한 실행은 어떻게 돌까?",
  scenes: [
    { label: "고르기", title: "남은 위치를 보고 몫을 고른다", subtitle: "입력과 배정", diagram: d([INPUT, PICK], ["in>pick"], ["pick"]), takeaway: "**배정 담당**은 **남은 위치**와 한도를 본다", narration: "요청별 남은 위치와 이번 한도를 받아 배정 담당이 처리할 양을 고른다.", mentions: ["남은 위치", "배정 담당"] },
    { label: "계산", title: "묶음을 계산하고 진행을 돌려준다", subtitle: "실행 담당의 일", diagram: d([INPUT, PICK, EXEC, ["out", "결과", "새 진행 위치", 1, 2]], ["pick>exec", "exec>out"], ["exec", "out"]), takeaway: "**실행 담당**이 **결과**와 새 진행 위치를 돌려준다", narration: "실행 담당은 고른 묶음을 계산해 결과와 새 진행 위치를 돌려준다.", mentions: ["실행 담당", "결과"] },
    { label: "두 장부", title: "넣은 일과 걸린 시간을 따로 남긴다", subtitle: "배정량은 시간이 아니다", diagram: d([INPUT, PICK, EXEC, ["work", "일 장부", "6위치", 1, 1, "store"], ["time", "시간 장부", "잰 값", 1, 2, "warn"]], ["pick>exec", "exec>time", "pick>work"], ["work", "time"]), takeaway: "**일 장부**에 6을 적어도 **시간 장부**는 비어 있다", narration: "여섯 위치를 골라 일 장부에 적어도 약속한 시간 안에 끝난다는 뜻은 아니다. 시간 장부를 따로 둔다.", mentions: ["일 장부", "시간 장부"] },
  ],
};

// 3절 small-case
const LIMIT: Cell = ["limit", "이번 한도", "6위치", 0, 0, "accent"];
const AONE: Cell = ["a", "A와 B", "1 + 1", 0, 1, "muted"];

export const SMALL_CASE_FLOW: ShortExplainerSpec = {
  id: "pd-case",
  tag: "한도 6",
  question: "C는 몇 칸을 받을까?",
  scenes: [
    { label: "먼저 A·B", title: "한도 6에서 A와 B를 먼저 넣는다", subtitle: "모든 수는 가정", diagram: d([LIMIT, AONE, ["cin", "C 입력", "20위치", 1, 0]], ["limit>a"], ["a"]), takeaway: "**A와 B**가 **이번 한도**에서 2칸을 쓴다", narration: "이번 한도는 6위치다. A와 B가 한 위치씩 먼저 쓰고 C 입력은 20위치다.", mentions: ["이번 한도", "A와 B", "C 입력"] },
    { label: "남은 4", title: "C는 4위치만 들어간다", subtitle: "A1+B1+C4=6", diagram: d([LIMIT, AONE, ["cin", "C 입력", "20위치", 1, 0], ["c4", "C의 몫", "4위치", 0, 2, "accent"], ["rest", "남은 입력", "16위치", 1, 2, "warn"]], ["limit>a", "a>c4", "c4>rest"], ["c4", "rest"]), takeaway: "**C의 몫**은 4, **남은 입력**은 16이다", narration: "6에서 2를 빼면 C의 몫은 4위치다. 남은 입력은 16위치가 된다.", mentions: ["C의 몫", "남은 입력"] },
    { label: "다른 선택", title: "전부 넣으면 22, 안 넣으면 2", subtitle: "빈칸 채우기가 정답은 아니다", diagram: d([LIMIT, AONE, ["all", "C 전부", "22위치 · 초과", 1, 1, "warn"], ["none", "C 없음", "2위치 · 여유", 1, 2], ["c4", "C의 몫", "4위치", 0, 2, "accent"]], ["limit>a", "a>c4"], ["all", "none"]), takeaway: "**C 전부**는 한도를 넘고 **C 없음**은 4칸을 남긴다", narration: "C 전부를 넣으면 22위치가 되어 넘친다. C 없음이면 2위치만 처리한다. 다 채워야 가장 빠르다는 보장은 없다.", mentions: ["C 전부", "C 없음"] },
  ],
};

// 4절 inside-step
const WORK: Cell = ["run", "A1·B1·C4", "한 실행", 0, 0, "accent"];

export const INSIDE_STEP_FLOW: ShortExplainerSpec = {
  id: "pd-ledger",
  tag: "두 장부",
  question: "무엇을 따로 셀까?",
  scenes: [
    { label: "바탕", title: "A·B만 돌리면 200백만 번과 140 MB", subtitle: "작은 모형의 가정", diagram: d([WORK, ["calc", "연산", "200백만 번", 0, 2], ["move", "전송", "140 MB", 1, 2]], ["run>calc"], ["calc", "move"]), takeaway: "**연산**과 **전송**은 다른 장부에 적는다", narration: "A·B만 처리할 때 연산은 200백만 번, 전송은 140 MB라고 둔다.", mentions: ["연산", "전송"] },
    { label: "140 MB", title: "가중치는 함께 쓰고 기록은 각자 쓴다", subtitle: "100 + 20 + 20", diagram: d([WORK, ["calc", "연산", "200백만 번", 0, 2], ["move", "전송", "140 MB", 1, 2], ["weight", "공통 가중치", "100 MB", 1, 0, "store"], ["hist", "A·B 기록", "20 MB씩", 1, 1]], ["weight>hist", "hist>move"], ["weight", "hist"]), takeaway: "**공통 가중치** 100 MB에 **A·B 기록**이 붙는다", narration: "전송 140 MB는 공통 가중치 100 MB와 A·B 기록 20 MB씩이다.", mentions: ["전송", "공통 가중치", "A·B 기록"] },
    { label: "C 4위치", title: "C 4위치를 더하면 600백만 번과 148 MB", subtitle: "위치마다 100백만 번, 2 MB", diagram: d([WORK, ["calc", "연산", "600백만 번", 0, 2, "accent"], ["move", "전송", "148 MB", 1, 2, "accent"], ["weight", "공통 가중치", "100 MB", 1, 0, "store"], ["add", "C 한 위치", "+100백만 · 2MB", 0, 1]], ["run>add", "add>calc"], ["add"]), takeaway: "**C 한 위치**마다 **연산**이 전송보다 빨리 는다", narration: "C 한 위치를 더할 때마다 연산은 100백만 번, 전송은 2 MB 는다. 4위치면 600백만 번과 148 MB다.", mentions: ["C 한 위치", "연산", "전송"] },
  ],
};

// 5절 why-two-resources
const RATE: Cell = ["rate", "장치 속도", "1조/s · 100GB/s", 0, 0];

export const TWO_LIMITS_FLOW: ShortExplainerSpec = {
  id: "pd-two-limits",
  tag: "두 하한",
  question: "어느 쪽이 더 걸릴까?",
  scenes: [
    { label: "C 4", title: "C 4위치: 전송 1.48 ms가 더 크다", subtitle: "모두 가정", diagram: d([RATE, ["calc", "계산 하한", "0.6 ms", 0, 2], ["move", "전송 하한", "1.48 ms", 1, 2, "accent"]], ["rate>calc"], ["calc", "move"]), takeaway: "**전송 하한**이 **계산 하한**보다 크다", narration: "C가 4위치면 계산 하한은 0.6 ms, 전송 하한은 1.48 ms다. 1.48 ms보다 빨리 끝낼 수 없다.", mentions: ["계산 하한", "전송 하한"] },
    { label: "C 16", title: "C 16위치: 계산 1.8 ms가 앞선다", subtitle: "전송은 1.72 ms", diagram: d([RATE, ["calc", "계산 하한", "1.8 ms", 0, 2, "accent"], ["move", "전송 하한", "1.72 ms", 1, 2], ["more", "C 16위치", "전송 172 MB", 1, 1]], ["rate>calc", "more>move"], ["more"]), takeaway: "**C 16위치**에서는 **계산 하한**이 더 큰 제약이다", narration: "C 16위치를 넣으면 계산 하한은 1.8 ms, 전송 하한은 1.72 ms다. 전송량도 172 MB로 늘었다.", mentions: ["C 16위치", "계산 하한", "전송 하한"] },
    { label: "한도 6", title: "한도 6은 속도를 알려 주지 않는다", subtitle: "경로를 확인해야 한다", diagram: d([RATE, ["calc", "계산 하한", "1.8 ms", 0, 2], ["move", "전송 하한", "1.72 ms", 1, 2], ["limit", "배정 한도", "위치 수만", 1, 0, "warn"], ["path", "실제 경로", "연산·이동", 0, 1, "accent"]], ["rate>path", "path>calc"], ["limit", "path"]), takeaway: "**배정 한도**만으로는 **실제 경로**의 시간을 모른다", narration: "A·B의 간격을 줄이려면 배정 한도뿐 아니라 실제 경로의 연산과 데이터 이동을 확인해야 한다.", mentions: ["배정 한도", "실제 경로"] },
  ],
};

// 6절 phase-terms
const PRE: Cell = ["pre", "prefill", "C의 입력 읽기", 0, 0, "accent"];
const DEC: Cell = ["dec", "decode", "A·B 다음 토큰", 1, 0];

export const PHASE_TERMS_FLOW: ShortExplainerSpec = {
  id: "pd-names",
  tag: "이름 붙이기",
  question: "둘은 어떻게 다를까?",
  scenes: [
    { label: "두 일", title: "읽기는 prefill, 이어 쓰기는 decode", subtitle: "하는 일에 붙인 이름", diagram: d([PRE, DEC, ["mix", "mixed batch", "A1·B1·C4", 0, 2]], ["pre>mix"], ["pre", "dec"]), takeaway: "**prefill**과 **decode**가 **mixed batch**로 묶인다", narration: "C의 입력을 읽는 일이 prefill, A·B가 다음 토큰을 만드는 일이 decode다. 둘을 함께 담으면 mixed batch다.", mentions: ["prefill", "decode", "mixed batch"] },
    { label: "층 수", title: "둘 다 32층을 모두 지난다", subtitle: "깊이는 같다 (가정)", diagram: d([PRE, DEC, ["layers", "32층 전부", "둘 다 통과", 0, 1, "store"], ["mix", "mixed batch", "A1·B1·C4", 0, 2]], ["pre>layers", "layers>mix"], ["layers"]), takeaway: "다른 것은 깊이가 아니라 **32층 전부**를 지나는 위치 수다", narration: "prefill도 decode도 32층 전부를 지나야 다음 토큰의 확률이 나온다.", mentions: ["prefill", "decode", "32층 전부"] },
    { label: "폭", title: "4위치면 128칸, 1위치면 32칸", subtitle: "새로 계산하는 칸", diagram: d([PRE, DEC, ["layers", "32층 전부", "둘 다 통과", 0, 1, "store"], ["wide", "4 × 32", "128칸", 0, 2, "accent"], ["narrow", "1 × 32", "32칸", 1, 2]], ["pre>layers", "layers>wide"], ["wide", "narrow"]), takeaway: "**4 × 32**와 **1 × 32**, 폭만 다르다", narration: "예로 prefill 4위치는 4 × 32 = 128칸, decode 첫 실행은 1 × 32 = 32칸을 새로 계산한다.", mentions: ["prefill", "decode", "4 × 32", "1 × 32"] },
  ],
};

// 9절 arithmetic-intensity
const RIDGE: Cell = ["ridge", "ridge point", "10 FLOP/byte", 0, 0, "store"];

export const INTENSITY_FLOW: ShortExplainerSpec = {
  id: "pd-intensity",
  tag: "연산 집약도",
  question: "어느 한도가 걸릴까?",
  scenes: [
    { label: "ridge", title: "두 속도의 비가 10이다", subtitle: "1조 ÷ 1000억", diagram: d([RIDGE, ["ratio", "작업의 비", "FLOP ÷ byte", 0, 2]], ["ridge>ratio"], ["ridge"]), takeaway: "**ridge point**는 두 속도 한도가 만나는 **10**이다", narration: "작업의 비를 장치 속도의 비와 견준다. 그 경계인 ridge point는 10 FLOP/byte다.", mentions: ["작업의 비", "ridge point"] },
    { label: "c=4", title: "600/148≈4.054, 10보다 작다", subtitle: "전송 쪽이 앞선다", diagram: d([RIDGE, ["ratio", "작업의 비", "FLOP ÷ byte", 0, 2], ["four", "c=4", "≈ 4.054", 1, 1], ["mem", "전송 제한", "memory-bound", 1, 2, "warn"]], ["ridge>ratio", "four>mem"], ["four", "mem"]), takeaway: "**c=4**는 10보다 작아 **전송 제한**이다", narration: "c=4의 작업의 비는 약 4.054라서 전송 제한이다.", mentions: ["작업의 비", "c=4", "전송 제한"] },
    { label: "c=16", title: "1800/172≈10.465, 10보다 크다", subtitle: "단계 이름만으로는 모른다", diagram: d([RIDGE, ["ratio", "작업의 비", "FLOP ÷ byte", 0, 2], ["sixteen", "c=16", "≈ 10.465", 1, 1, "accent"], ["cpu", "계산 제한", "compute-bound", 1, 2]], ["ridge>ratio", "sixteen>cpu"], ["sixteen", "cpu"]), takeaway: "같은 prefill도 **c=16**이면 **계산 제한**이다", narration: "c=16의 작업의 비는 약 10.465라서 계산 제한으로 넘어간다. 병목은 작업과 장치의 관계다.", mentions: ["작업의 비", "c=16", "계산 제한"] },
  ],
};

// 10절 bound-not-measurement
const GOAL: Cell = ["goal", "목표", "2 ms", 0, 0, "accent"];

export const BOUND_FLOW: ShortExplainerSpec = {
  id: "pd-bound",
  tag: "하한과 관측",
  question: "하한이면 통과일까?",
  scenes: [
    { label: "c=16", title: "하한 1.8 ms는 목표 2 ms 아래다", subtitle: "버릴 수 없다는 뜻일 뿐", diagram: d([GOAL, ["low", "c=16 하한", "1.8 ms", 0, 1], ["c20", "c=20 하한", "2.2 ms", 1, 1, "warn"]], ["goal>low"], ["low", "c20"]), takeaway: "**c=20 하한**은 **목표**를 넘어 처음부터 탈락이다", narration: "목표 2 ms에 c=16 하한 1.8 ms는 아직 후보다. c=20 하한 2.2 ms는 처음부터 끝낼 수 없다.", mentions: ["목표", "c=16 하한", "c=20 하한"] },
    { label: "관측", title: "실제 2.3 ms면 목표에 실패한다", subtitle: "하한과 모순은 없다", diagram: d([GOAL, ["low", "c=16 하한", "1.8 ms", 0, 1], ["seen", "관측", "2.3 ms (가정)", 0, 2, "warn"]], ["goal>low", "low>seen"], ["seen"]), takeaway: "**관측** 2.3 ms는 하한 이상이라 모순이 아니다", narration: "c=16 하한 위에서 관측 2.3 ms가 나오면 목표 실패지만 모순은 아니다.", mentions: ["c=16 하한", "관측"] },
    { label: "더해지는 것", title: "준비, 동기화, 통신이 시간을 더한다", subtitle: "상한은 따로 없다", diagram: d([GOAL, ["low", "c=16 하한", "1.8 ms", 0, 1], ["seen", "관측", "2.3 ms (가정)", 0, 2, "warn"], ["extra", "추가 비용", "준비·통신", 1, 2], ["wait", "토큰 간격", "대기·전달", 1, 3]], ["goal>low", "low>seen", "extra>wait"], ["extra", "wait"]), takeaway: "**추가 비용**과 **토큰 간격**은 하한에 들어 있지 않다", narration: "겹치지 못한 시간과 추가 비용이 붙는다. 사용자가 보는 토큰 간격에는 실행 사이 대기와 전달도 들어간다.", mentions: ["추가 비용", "토큰 간격"] },
  ],
};

// 11절 paper-roofline
const WORKQ: Cell = ["ops", "작업의 비", "4.054", 0, 0, "accent"];

export const ROOFLINE_FLOW: ShortExplainerSpec = {
  id: "pd-roof",
  tag: "Roofline §3",
  question: "roof는 무엇을 말할까?",
  scenes: [
    { label: "두 지붕", title: "연산 속도와 전송 속도×비 중 작은 쪽", subtitle: "원 보고서 §3", diagram: d([WORKQ, ["peak", "연산 속도", "1 TFLOP/s", 0, 2], ["slope", "전송×비", "≈ 405.4G", 1, 2, "accent"]], ["ops>peak"], ["peak", "slope"]), takeaway: "성능은 **연산 속도**와 **전송×비** 중 작은 쪽을 넘지 못한다", narration: "c=4의 작업의 비에 100 GB/s를 곱한 전송×비 약 405.4 GFLOP/s는 연산 속도보다 작다.", mentions: ["작업의 비", "전송×비", "연산 속도"] },
    { label: "시간", title: "600 MFLOP를 나누면 1.48 ms", subtitle: "상한이 하한 시간이 된다", diagram: d([WORKQ, ["slope", "전송×비", "≈ 405.4G", 1, 2], ["time", "시간 하한", "1.48 ms", 1, 3, "accent"]], ["slope>time"], ["time"]), takeaway: "**전송×비**로 일을 나누면 **시간 하한** 1.48 ms다", narration: "600 MFLOP를 전송×비로 나누면 시간 하한이 다시 1.48 ms로 나온다.", mentions: ["전송×비", "시간 하한"] },
    { label: "byte", title: "cache 뒤에 오간 byte를 센다", subtitle: "논리 크기와 다를 수 있다", diagram: d([WORKQ, ["slope", "전송×비", "≈ 405.4G", 1, 2], ["time", "시간 하한", "1.48 ms", 1, 3], ["logic", "텐서 크기", "논리적 값", 0, 2], ["hbm", "DRAM byte", "실제 전송", 0, 3, "warn"]], ["slope>time", "logic>hbm"], ["logic", "hbm"]), takeaway: "**텐서 크기**와 **DRAM byte**가 같다는 보장은 없다", narration: "원 보고서는 cache가 걸러 낸 뒤의 DRAM byte를 센다. 텐서 크기를 그대로 쓰면 타일 사이 재읽기를 놓칠 수 있다.", mentions: ["DRAM byte", "텐서 크기"] },
  ],
};

// 12절 source-progress
const DIFF: Cell = ["rule", "남은 차이", "총위치 − 완료", 0, 0, "accent"];

export const PROGRESS_FLOW: ShortExplainerSpec = {
  id: "pd-progress",
  tag: "vLLM 코드",
  question: "코드는 무엇을 볼까?",
  scenes: [
    { label: "차이", title: "완료 위치와 총위치의 차이를 본다", subtitle: "scheduler.py L440~450", diagram: d([DIFF, ["a", "A·B", "101−100=1", 0, 2], ["c", "C", "20−0=20", 1, 2]], ["rule>a"], ["a", "c"]), takeaway: "**A·B**의 **남은 차이**는 1, C는 20이다", narration: "남은 차이는 A·B가 각각 101−100=1이고 C가 20−0=20이다. 가정한 값이다.", mentions: ["남은 차이", "A·B"] },
    { label: "자르기", title: "상한과 잔액으로 자른다", subtitle: "L516~523", diagram: d([DIFF, ["a", "A·B", "101−100=1", 0, 2], ["c", "C", "20−0=20", 1, 2], ["budget", "남은 잔액", "6→5→4", 0, 1, "store"]], ["rule>budget", "budget>a"], ["budget"]), takeaway: "A, B를 배정하면 **남은 잔액**이 4가 된다", narration: "요청별 상한과 남은 잔액으로 남은 차이를 자른다. A·B 뒤에 남은 잔액은 4다.", mentions: ["남은 잔액", "남은 차이", "A·B"] },
    { label: "C의 몫", title: "C의 20은 잔액 4에 맞춰 잘린다", subtitle: "같은 연산이 C에도 간다", diagram: d([DIFF, ["a", "A·B", "101−100=1", 0, 2], ["c", "C", "20−0=20", 1, 2], ["budget", "남은 잔액", "6→5→4", 0, 1, "store"], ["got", "C 배정", "4위치", 1, 3, "accent"]], ["budget>a", "c>got"], ["got"]), takeaway: "**C 배정**은 20이 아니라 4다", narration: "C의 필요량 20은 남은 잔액에 맞춰 C 배정 4위치가 된다.", mentions: ["남은 잔액", "C 배정"] },
  ],
};

// 13절 source-priority
const LIST: Cell = ["list", "running 순서", "위에서부터", 0, 0, "accent"];

export const PRIORITY_FLOW: ShortExplainerSpec = {
  id: "pd-order",
  tag: "진행 목록",
  question: "decode가 늘 먼저일까?",
  scenes: [
    { label: "목록", title: "원문은 목록 순서로 살핀다", subtitle: "scheduler.py L483부터", diagram: d([LIST, ["ab", "A·B 앞", "1씩 받음", 0, 1], ["cc", "C도 진행", "목록에 합류", 1, 0]], ["list>ab"], ["ab", "cc"]), takeaway: "**C도 진행** 요청이 되면 **running 순서**에 섞인다", narration: "running 순서대로 요청을 살핀다. 입력 일부를 읽은 C도 진행 요청이라 C도 진행 목록에 든다. A·B 앞 사례에서는 1씩 받는다.", mentions: ["running 순서", "C도 진행", "A·B 앞"] },
    { label: "반례", title: "앞의 P가 6을 모두 쓴다", subtitle: "P는 아직 읽는 중 (가정)", diagram: d([LIST, ["p", "P", "6 모두 받음", 0, 1, "warn"], ["out", "A·B", "잔액 0, 빠짐", 0, 2, "warn"]], ["list>p", "p>out"], ["p", "out"]), takeaway: "**P**가 앞이면 **A·B**는 이번에 못 들어간다", narration: "P가 6위치를 모두 받으면 잔액은 0이라 A·B는 이번에 배정되지 않는다.", mentions: ["P", "A·B"] },
    { label: "조건", title: "문서 요약과 분기를 구분한다", subtitle: "동기식·단일 장치 사례", diagram: d([LIST, ["p", "P", "6 모두 받음", 0, 1], ["out", "A·B", "잔액 0, 빠짐", 0, 2], ["doc", "문서 요약", "decode 우선", 1, 1], ["src", "원문 분기", "순회 조건", 1, 2, "accent"]], ["list>p", "p>out", "doc>src"], ["doc", "src"]), takeaway: "**문서 요약**은 **원문 분기**와 같이 읽는다", narration: "문서 요약은 decode 우선이지만 원문 분기를 보면 순회 조건이 있다. 진행 요청 우선이 A·B 예약은 아니다.", mentions: ["문서 요약", "원문 분기", "A·B"] },
  ],
};

// 14절 source-admission
const WAIT: Cell = ["wait", "대기 C", "필요 20", 0, 0, "accent"];

export const ADMISSION_FLOW: ShortExplainerSpec = {
  id: "pd-admit",
  tag: "대기 요청",
  question: "C는 바로 들어갈까?",
  scenes: [
    { label: "센다", title: "필요한 20위치를 센다", subtitle: "scheduler.py L879", diagram: d([WAIT, ["cut", "상한 확인", "양수면 자름", 0, 1]], ["wait>cut"], ["cut"]), takeaway: "**대기 C**는 먼저 별도 **상한 확인**을 거친다", narration: "대기 C가 필요한 20위치를 센 뒤 요청별 상한 확인을 한다. 상한 0은 추가 상한을 끈다는 뜻이다.", mentions: ["대기 C", "상한 확인"] },
    { label: "잔액", title: "chunking이면 min(20,4)=4", subtitle: "L899~914", diagram: d([WAIT, ["cut", "상한 확인", "양수면 자름", 0, 1], ["min", "min(20,4)", "4위치", 0, 2, "accent"]], ["wait>cut", "cut>min"], ["min"]), takeaway: "chunking이 켜지면 **min(20,4)**로 4다", narration: "chunking 허용을 확인하고 남은 20과 잔액 4 중 작은 값을 고르면 min(20,4)의 결과는 4위치다.", mentions: ["min(20,4)"] },
    { label: "조건", title: "저장 공간과 요청 자리도 통과한다", subtitle: "작은 배정은 충분하다고 가정", diagram: d([WAIT, ["cut", "상한 확인", "양수면 자름", 0, 1], ["min", "min(20,4)", "4위치", 0, 2], ["kv", "KV 공간", "할당 조건", 1, 2, "store"], ["slot", "요청 자리", "빈 곳 필요", 1, 3]], ["wait>cut", "cut>min", "min>kv", "kv>slot"], ["kv", "slot"]), takeaway: "**KV 공간**과 **요청 자리**가 없으면 4도 못 받는다", narration: "뒤이어 KV 공간과 요청 자리 조건을 통과해야 한다. 전체 입력 자리를 먼저 보는 설정에서는 C4 공간만으로 부족하다.", mentions: ["KV 공간", "요청 자리"] },
  ],
};

// 15절 paper-sarathi
const BUD: Cell = ["bud", "남은 예산", "한도 6", 0, 0, "accent"];

export const SARATHI_FLOW: ShortExplainerSpec = {
  id: "pd-sarathi",
  tag: "Algorithm 3",
  question: "무엇부터 담을까?",
  scenes: [
    { label: "decode", title: "진행 중 decode를 먼저 담는다", subtitle: "6~8행", diagram: d([BUD, ["dec", "decode", "A1 · B1", 0, 1], ["part", "진행 입력", "9~12행", 1, 1]], ["bud>dec"], ["dec", "part"]), takeaway: "**decode** 다음이 **진행 입력** 조각이다", narration: "남은 예산에 decode를 먼저 담고 진행 입력 조각을 넣는다.", mentions: ["남은 예산", "decode", "진행 입력"] },
    { label: "새 요청", title: "남은 4칸에 C4를 넣는다", subtitle: "13~20행", diagram: d([BUD, ["dec", "decode", "A1 · B1", 0, 1], ["part", "진행 입력", "9~12행", 1, 1], ["new", "새 요청", "C 4위치", 0, 2, "accent"]], ["bud>dec", "dec>new"], ["new"]), takeaway: "**새 요청**은 마지막에 **남은 예산**만큼 받는다", narration: "마지막으로 남은 예산 안에서 새 요청을 받으면 C4가 들어간다.", mentions: ["새 요청", "남은 예산"] },
    { label: "예산 고르기", title: "예산은 프로파일링으로 고른다", subtitle: "§4.3", diagram: d([BUD, ["dec", "decode", "A1 · B1", 0, 1], ["new", "새 요청", "C 4위치", 0, 2], ["prof", "프로파일링", "목표 이내", 1, 0, "store"], ["kv", "작은 조각", "KV 재접근", 1, 2, "warn"]], ["bud>dec", "dec>new", "prof>bud"], ["prof", "kv"]), takeaway: "**작은 조각**은 반복 KV 접근과 준비 비용을 늘린다", narration: "여러 token 수를 재는 프로파일링으로 목표를 넘지 않는 예산을 고른다. 작은 조각은 반복 KV 접근을 늘릴 수 있다.", mentions: ["프로파일링", "작은 조각"] },
  ],
};

// 16절 large-case
const TOK: Cell = ["tok", "토큰당 KV", "524,288 byte", 0, 0, "accent"];

export const LARGE_FLOW: ShortExplainerSpec = {
  id: "pd-large",
  tag: "dense 가정",
  question: "byte를 어떻게 맞출까?",
  scenes: [
    { label: "요청", title: "1,024토큰이면 512 MiB", subtitle: "요청 하나의 기록", diagram: d([TOK, ["req", "요청 하나", "512 MiB", 0, 1]], ["tok>req"], ["req"]), takeaway: "**토큰당 KV** × 1,024가 **요청 하나**의 기록이다", narration: "토큰당 KV 0.5 MiB에 1,024토큰을 곱하면 요청 하나가 512 MiB를 읽는다.", mentions: ["토큰당 KV", "요청 하나"] },
    { label: "64개", title: "64요청이면 32 GiB", subtitle: "34,359,738,368바이트", diagram: d([TOK, ["req", "요청 하나", "512 MiB", 0, 1], ["all", "64요청", "32 GiB", 0, 2, "accent"], ["weight", "가중치", "14 GB", 1, 2, "store"]], ["tok>req", "req>all"], ["all", "weight"]), takeaway: "**64요청**의 기록에 **가중치** 14 GB가 더해진다", narration: "64요청은 32 GiB이고 같은 step에서 가중치 14 GB를 한 번 읽는다고 둔다.", mentions: ["64요청", "가중치"] },
    { label: "시간", title: "48,359,738,368바이트 ÷ 3.35 TB/s", subtitle: "GiB와 GB를 구분한다", diagram: d([TOK, ["req", "요청 하나", "512 MiB", 0, 1], ["all", "64요청", "32 GiB", 0, 2], ["weight", "가중치", "14 GB", 1, 2, "store"], ["time", "전송 하한", "14.4357 ms", 0, 3, "accent"]], ["req>all", "all>time", "tok>req"], ["time"]), takeaway: "바이트로 맞춰 더하면 **전송 하한**은 14.4357 ms다", narration: "두 값을 바이트로 바꿔 더해 3.35 TB/s로 나누면 전송 하한은 약 14.4357 ms다.", mentions: ["전송 하한"] },
  ],
};

// 21절 paper-distserve
const CIN: Cell = ["cin", "C의 입력", "읽기 담당", 0, 0, "accent"];

export const DISTSERVE_FLOW: ShortExplainerSpec = {
  id: "pd-distserve",
  tag: "분리 배치",
  question: "나누면 무엇이 남을까?",
  scenes: [
    { label: "나누기", title: "입력과 생성을 다른 GPU에 둔다", subtitle: "DistServe", diagram: d([CIN, ["pre", "입력 GPU", "prefill", 0, 1], ["dec", "생성 GPU", "A·B decode", 1, 1]], ["cin>pre"], ["pre", "dec"]), takeaway: "C의 읽기가 **생성 GPU**의 묶음에 직접 안 들어간다", narration: "C의 입력은 입력 GPU가, A·B의 생성은 생성 GPU가 맡는다.", mentions: ["입력 GPU", "생성 GPU"] },
    { label: "전달", title: "대신 KV를 넘겨야 한다", subtitle: "OPT-66B 512토큰 약 1.13 GB", diagram: d([CIN, ["pre", "입력 GPU", "prefill", 0, 1], ["dec", "생성 GPU", "A·B decode", 1, 1], ["kv", "KV 전달", "≈ 1.13 GB", 0, 2, "warn"]], ["cin>pre", "pre>kv"], ["kv"]), takeaway: "**KV 전달**이 새 비용으로 붙는다", narration: "논문은 512토큰 KV 약 1.13 GB를 예로 든다. 입력 GPU에서 생성 GPU로 KV 전달이 생긴다.", mentions: ["KV 전달", "입력 GPU", "생성 GPU"] },
    { label: "부하", title: "초당 10요청이면 약 90 Gbit", subtitle: "대기열은 두 곳에 남는다", diagram: d([CIN, ["pre", "입력 GPU", "prefill", 0, 1], ["dec", "생성 GPU", "A·B decode", 1, 1], ["kv", "KV 전달", "≈ 1.13 GB", 0, 2], ["rate", "10요청/s", "≈ 11.3 GB/s", 0, 3, "accent"]], ["cin>pre", "pre>kv", "kv>rate"], ["rate"]), takeaway: "**10요청/s**면 **KV 전달**이 초당 약 11.3 GB다", narration: "10요청/s에서 KV 전달은 초당 약 11.3 GB, 약 90 Gbit다.", mentions: ["10요청/s", "KV 전달"] },
  ],
};

// 22절 prefill-optimization
const KERN: Cell = ["kern", "실행 경로", "byte·속도", 0, 0, "accent"];

export const KNOBS_FLOW: ShortExplainerSpec = {
  id: "pd-knobs",
  tag: "손볼 곳",
  question: "무엇부터 바꿀까?",
  scenes: [
    { label: "실행", title: "먼저 실제 kernel을 확인한다", subtitle: "byte와 달성 FLOP/s", diagram: d([KERN, ["io", "확인할 것", "IO·tile·통신", 1, 0], ["order", "배정과 순서", "다음 차례", 0, 1]], [], ["io", "order"]), takeaway: "**실행 경로**의 측정 없이 개선을 보고하지 않는다", narration: "같은 C4라도 실행 경로의 byte와 속도를 먼저 본다. 확인할 것은 IO와 tile, 통신이고 배정과 순서는 그다음이다.", mentions: ["실행 경로", "확인할 것", "배정과 순서"] },
    { label: "배정", title: "C 길이와 A·B 순서를 바꾼다", subtitle: "요청 기록으로 잇는다", diagram: d([KERN, ["order", "배정과 순서", "C 길이·순서", 0, 1], ["log", "요청 기록", "첫 도착·간격", 1, 1, "store"]], ["kern>order", "order>log"], ["log"]), takeaway: "작은 조각은 한 번을 줄여도 **첫 도착**을 늘릴 수 있다", narration: "배정과 순서를 바꾸고 요청 기록으로 첫 도착·간격을 함께 잇는다.", mentions: ["배정과 순서", "요청 기록", "첫 도착"] },
    { label: "배치", title: "마지막에 장치 배치를 정한다", subtitle: "KV 전송과 대기열까지", diagram: d([KERN, ["order", "배정과 순서", "C 길이·순서", 0, 1], ["log", "요청 기록", "첫 도착·간격", 1, 1, "store"], ["place", "장치 배치", "장치 수", 0, 2], ["slo", "SLO 측정", "표본·기간", 1, 2, "accent"]], ["kern>order", "order>place", "place>slo"], ["place", "slo"]), takeaway: "**장치 배치**의 후보도 **SLO 측정**으로 검증한다", narration: "장치 배치와 장치 수를 정한 뒤 고정한 표본과 기간의 SLO 측정으로 후보를 검증한다.", mentions: ["장치 배치", "SLO 측정"] },
  ],
};

// 23절 boundary
const MODEL: Cell = ["model", "작은 배정", "A1·B1·C4", 0, 0, "accent"];

export const BOUNDARY_FLOW: ShortExplainerSpec = {
  id: "pd-boundary",
  tag: "범위",
  question: "어디까지 말할까?",
  scenes: [
    { label: "뺀 것", title: "비동기·추측·다중 장치는 뺐다", subtitle: "공간은 충분하다고 가정", diagram: d([MODEL, ["cond", "뺀 조건", "비동기·추측", 1, 0, "warn"], ["book", "예약 시점", "≠ GPU 완료", 0, 1]], ["model>book"], ["cond", "book"]), takeaway: "**예약 시점**과 GPU가 끝낸 시점은 다르다", narration: "작은 배정은 뺀 조건이 있다. 진행 위치의 예약 시점은 GPU 완료와 다르다.", mentions: ["작은 배정", "뺀 조건", "예약 시점"] },
    { label: "섞지 않기", title: "하한과 가정값을 합치지 않는다", subtitle: "14.2 ms는 별도 배포", diagram: d([MODEL, ["low", "시간 하한", "같은 범위", 0, 2], ["other", "14.2 ms", "별도 배포", 1, 2, "warn"]], ["model>low"], ["low", "other"]), takeaway: "**14.2 ms**는 **시간 하한**과 같은 조건이 아니다", narration: "시간 하한은 같은 범위로 센 작업의 것이다. 14.2 ms를 같은 조건의 확정 시간으로 합치지 않는다.", mentions: ["시간 하한", "14.2 ms"] },
    { label: "구분", title: "속도, 용량, 누적량을 구분한다", subtitle: "끝까지 섞지 않는다", diagram: d([MODEL, ["low", "시간 하한", "같은 범위", 0, 2], ["rate", "최대 속도", "≠ 달성 속도", 1, 1], ["cap", "저장 용량", "≠ 누적 전송", 1, 3, "store"]], ["model>low"], ["rate", "cap"]), takeaway: "**최대 속도**와 **저장 용량**은 측정값이 아니다", narration: "최대 속도는 달성 속도와, 저장 용량은 누적 전송량과 다르다.", mentions: ["최대 속도", "저장 용량"] },
  ],
};
