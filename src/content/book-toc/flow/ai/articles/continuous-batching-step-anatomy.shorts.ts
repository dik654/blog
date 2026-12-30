// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-step, 장면 5 why-two-limits, 장면 6 step-unit,
// 장면 7 token-budget, 장면 8 batch-shape, 장면 9 source-running, 장면 10 source-admission, 장면 11 source-output,
// 장면 12 progress-and-result, 장면 13 sequence-accounting, 장면 14 paper-orca-iteration, 장면 15 paper-sarathi-serve, 장면 16 boundary
import type { ShortDiagram, ShortExplainerSpec, ShortNode, ShortPulseKind } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/continuous-batching-step-anatomy(2권 1부 2장 2.2절). 장 층(chapter:inside-one-step)의
 * "스텝 배정" 칸(C1·R1)을 확대한 그림이다. 장면 i ↔ 본문 절 순서는 파일 맨 위에 적었다.
 * 무대 틀: 요청 하나(글의 새 요청 C, 분홍 원)는 C0·R0, 함께 도는 진행 중 요청은 C1·R2에 둔다. 장마다 달라지는 상자만 덧붙인다.
 * 숫자는 모두 글에 있는 설명용 가정 값이다.
 */
const ZOOM = { path: ["2권 추론", "서버 한 대", "한 스텝 안", "스텝 배정"], origin: { x: 222, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });

const REQ = (role: string): ShortNode => N("req", "요청 하나", role, C[0], R[0], "accent");
const OTHER = (role: string): ShortNode => N("other", "진행 중 요청", role, C[1], R[2], "muted");
const BUDGET = (role: string): ShortNode => N("budget", "토큰 잔액", role, C[1], R[0], "store");
const LIST = (role: string): ShortNode => N("list", "배정 목록", role, C[1], R[1], "accent");
const SPACE = (role: string): ShortNode => N("space", "저장 공간", role, C[0], R[1], "store");
const X = (id: string, label: string, role: string, tone: Tone = "base") => N(id, label, role, C[0], R[2], tone);
const Y = (id: string, label: string, role: string, tone: Tone = "base") => N(id, label, role, C[0], R[3], tone);
const Z = (id: string, label: string, role: string, tone: Tone = "base") => N(id, label, role, C[1], R[3], tone);

function diagram(nodes: ShortNode[], from: string, to: string, highlight: string[], kind: ShortPulseKind = "request"): ShortDiagram {
  return { nodes, edges: [{ from, to }], pulses: [{ from, to, kind }], highlight, zoom: ZOOM };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-step-anatomy",
  tag: "스텝 배정 해부",
  question: "한 번에 누구를 넣을까?",
  scenes: [
    {
      label: "새 질문",
      title: "답을 쓰는 요청들 사이로 긴 질문이 온다",
      subtitle: "1절 · 답을 이어 쓰면서 새 질문 받기",
      diagram: diagram([REQ("긴 새 입력"), OTHER("답을 받는 중")], "req", "other", ["req", "other"]),
      takeaway: "**요청 하나**와 **진행 중 요청**이 계산을 나눠 쓴다",
      narration: "진행 중 요청이 답을 받는 사이에 요청 하나가 긴 새 입력을 들고 온다. 모두 끝날 때까지 세우거나 한꺼번에 읽히는 대신 실행마다 몫을 고른다.",
      mentions: ["요청 하나", "진행 중 요청"],
    },
    {
      label: "겉모습",
      title: "남은 일을 읽고 몫을 정해 목록을 넘긴다",
      subtitle: "2절 · 나눠 넣고 결과 받기",
      diagram: diagram([REQ("대기 중"), LIST("몫과 위치"), OTHER("답을 받는 중")], "req", "list", ["list"]),
      takeaway: "선택 담당자는 몫과 공간을 **배정 목록**에 적는다",
      narration: "선택 담당자가 요청 하나와 진행 중 요청을 읽고 이번 몫과 놓을 자리를 정해 배정 목록을 만든다. 실행 결과가 오면 바뀐 기록으로 다시 고른다.",
      mentions: ["요청 하나", "진행 중 요청", "배정 목록"],
    },
    {
      label: "작은 숫자",
      title: "8토큰 중 2를 쓰면 6이 남는다",
      subtitle: "3절 · 여덟 자리를 나누기",
      diagram: diagram([REQ("입력 10토큰"), BUDGET("8−2=6"), LIST("1+1+6=8"), OTHER("1토큰씩")], "budget", "list", ["budget", "list"], "payload"),
      takeaway: "**요청 하나**는 남은 6을 받고 4를 남긴다",
      narration: "한도 8에서 진행 중 요청 A·B가 1토큰씩 쓰면 토큰 잔액은 6이다. 요청 하나가 입력 10토큰 중 6을 받는다. 가정이다.",
      mentions: ["요청 하나", "진행 중 요청", "토큰 잔액"],
    },
    {
      label: "기록",
      title: "길이와 계산 위치를 따로 적는다",
      subtitle: "4절 · 위치와 남은 용량",
      diagram: diagram([REQ("0/10 → 6"), BUDGET("8−2=6"), LIST("식별자·양·위치"), SPACE("놓을 주소"), OTHER("다음 위치")], "list", "space", ["space"]),
      takeaway: "**배정 목록**에는 **저장 공간**의 위치도 담긴다",
      narration: "요청 하나의 기록은 0/10에서 시작한다. 배정 목록에는 식별자와 계산량, 저장 공간의 위치가 담겨 실행 담당자에게 간다.",
      mentions: ["요청 하나", "배정 목록", "저장 공간"],
    },
    {
      label: "두 한도",
      title: "토큰이 남아도 자리나 공간이 없으면 못 든다",
      subtitle: "5절 · 상한 2 반례",
      diagram: diagram([REQ("대기에 남음"), BUDGET("6 남음"), SPACE("없어도 거부"), OTHER("A·B"), X("seat", "요청 자리", "상한 2", "warn")], "other", "seat", ["seat"]),
      takeaway: "**요청 자리**가 없으면 6토큰이 남아도 못 받는다",
      narration: "진행 요청 상한을 2로 낮추면 진행 중 요청 A·B가 요청 자리를 다 써서 토큰 잔액 6이 있어도 요청 하나는 못 들어온다. 저장 공간이 없어도 마찬가지다.",
      mentions: ["요청 자리", "토큰 잔액", "저장 공간", "진행 중 요청", "요청 하나"],
    },
    {
      label: "이름",
      title: "이 결정 한 번이 scheduling step이다",
      subtitle: "6절 · 이름 붙이기",
      diagram: diagram([REQ("대기열"), BUDGET("한도 8"), LIST("scheduling step"), OTHER("실행 목록")], "req", "list", ["list"]),
      takeaway: "**배정 목록**을 정하는 단위가 scheduling step이다",
      narration: "요청 하나는 대기열에, 진행 중 요청은 실행 목록에 있다. 배정 목록을 정하는 결정 단위를 scheduling step이라 부른다.",
      mentions: ["요청 하나", "진행 중 요청", "배정 목록", "대기열", "실행 목록"],
    },
    {
      label: "잔액",
      title: "잔액이 8→7→6으로 줄고 6이 조각이 된다",
      subtitle: "7절 · 같은 잔액에서 배정",
      diagram: diagram([REQ("min(10,6)=6"), BUDGET("8→7→6→0"), LIST("A1 B1 C6"), OTHER("1씩"), X("cap", "조각 상한", "4면 C는 4", "warn")], "budget", "list", ["budget", "cap"], "payload"),
      takeaway: "**조각 상한**이 4면 **요청 하나**는 4만 받는다",
      narration: "토큰 잔액은 8→7→6으로 줄고 요청 하나가 min(10,6)=6을 받는다. 조각 상한 4를 두면 4를 받고 2가 남는다.",
      mentions: ["토큰 잔액", "요청 하나", "조각 상한"],
    },
    {
      label: "둘째 실행",
      title: "C의 입력을 마저 읽고 D에 2토큰을 배정한다",
      subtitle: "8절 · 실행마다 다른 조합",
      diagram: diagram([REQ("남은 4"), BUDGET("8→6→2→0"), LIST("A1 B1 C4 D2"), OTHER("1씩"), X("d", "새 요청 D", "입력 2토큰", "accent")], "d", "list", ["d"]),
      takeaway: "**새 요청 D**가 남은 2를 써 합이 다시 8이다",
      narration: "둘째 실행에서는 8토큰 중 A와 B에 요청 하나당 1토큰씩 배정한다. C에는 남은 입력 4토큰을 배정한다. 새 요청 D가 마지막 2토큰을 받아 배정 목록은 A1 B1 C4 D2가 된다. 세 번의 실행에서 배정한 합계는 차례로 8, 8, 4다.",
      mentions: ["요청 하나", "새 요청 D", "배정 목록"],
    },
    {
      label: "순회 순서",
      title: "진행 목록 먼저가 decode 먼저는 아니다",
      subtitle: "9절 · P 다음 A 반례",
      diagram: diagram([REQ("C"), BUDGET("4→0"), LIST("P 4"), OTHER("P 6 다음 A 1"), X("a", "뒤의 A", "이번 미선택", "warn")], "other", "list", ["a"]),
      takeaway: "앞의 P가 4를 쓰면 **뒤의 A**는 못 뽑힌다",
      narration: "running 순서가 P 다음 A이고 토큰 잔액이 4면 min(6,4)=4를 P가 가져가 뒤의 A는 선택되지 않는다. 목록 순서일 뿐이다.",
      mentions: ["토큰 잔액", "뒤의 A"],
    },
    {
      label: "수용",
      title: "저장 공간을 받은 뒤에야 들어온다",
      subtitle: "10절 · waiting 경로",
      diagram: diagram([REQ("후보 6"), BUDGET("6 남음"), LIST("C 6"), SPACE("allocate_slots"), OTHER("A·B")], "space", "list", ["space"]),
      takeaway: "**저장 공간** 확보에 실패하면 잔액을 빼지 않는다",
      narration: "요청 하나의 후보 6은 allocate_slots가 저장 공간을 확보해야 배정 목록에 오른다. 실패하면 break다.",
      mentions: ["요청 하나", "저장 공간", "배정 목록"],
    },
    {
      label: "실행 기록",
      title: "합 8은 입력 위치의 합이지 답 8개가 아니다",
      subtitle: "11절 · SchedulerOutput",
      diagram: diagram([REQ("아직 답 없음"), LIST("A1 B1 C6"), OTHER("답 2개"), X("sum", "합계 8", "입력 위치 수", "store")], "list", "sum", ["sum"], "payload"),
      takeaway: "**합계 8**은 답변 8개를 뜻하지 않는다",
      narration: "배정 목록의 A1 B1 C6을 더한 합계 8은 계산할 입력 위치 수다. 첫 실행의 요청 하나는 아직 답을 내지 않는다.",
      mentions: ["배정 목록", "합계 8", "요청 하나"],
    },
    {
      label: "예약",
      title: "계산 위치는 GPU보다 먼저 늘어난다",
      subtitle: "12절 · 갱신 시점",
      diagram: diagram([REQ("0→6 예약"), LIST("C 6"), OTHER("실행 중"), X("gpu", "GPU 결과", "아직 없음", "muted")], "list", "gpu", ["gpu"]),
      takeaway: "기록이 6이어도 **GPU 결과**는 아직일 수 있다",
      narration: "배정을 반환하기 전에 요청 하나의 num_computed_tokens가 6으로 늘어난다. 그 시점에 GPU 결과는 아직 없을 수 있다.",
      mentions: ["요청 하나", "GPU 결과"],
    },
    {
      label: "생성 경로",
      title: "응답 셋을 요구하면 생성 경로도 셋이다",
      subtitle: "13절 · n=3",
      diagram: diagram([REQ("응답 1개"), LIST("자리 4개"), OTHER("A·B"), X("n3", "n=3 요청", "자식 셋", "accent")], "n3", "list", ["n3"]),
      takeaway: "**n=3 요청**은 자식 셋의 자리를 따로 구한다",
      narration: "n=3 요청은 0_p, 1_p, 2_p 자식으로 나뉘어 자리를 하나씩 확인한다. 본문의 요청 하나는 응답 하나만 만든다.",
      mentions: ["n=3 요청", "요청 하나"],
    },
    {
      label: "Orca",
      title: "Orca는 iteration마다 다시 고른다",
      subtitle: "14절 · 원 논문의 선택",
      diagram: diagram([REQ("후보"), LIST("batch"), OTHER("후보"), Y("orca", "Orca Select", "다시 고름", "store")], "orca", "req", ["orca"]),
      takeaway: "**Orca Select**는 6·4 조각까지 주지 않는다",
      narration: "Orca Select는 iteration 경계마다 요청 하나와 진행 중 요청을 다시 후보로 본다. 본문의 6·4 조각 배정까지 그대로 주는 것은 아니다.",
      mentions: ["Orca Select", "요청 하나", "진행 중 요청"],
    },
    {
      label: "Sarathi",
      title: "decode 2 뒤의 남은 6에 조각을 넣는다",
      subtitle: "15절 · 남은 예산에 입력 조각",
      diagram: diagram([REQ("조각 c=6"), BUDGET("τ=8"), LIST("nₜ=2+6=8"), OTHER("decode 먼저"), Y("sarathi", "Sarathi", "예산에 채움", "store")], "sarathi", "other", ["sarathi"]),
      takeaway: "**Sarathi**는 decode 뒤 남은 예산에 조각을 넣는다",
      narration: "Sarathi는 진행 중 요청의 decode를 먼저 넣어 nₜ=2를 만들고 요청 하나의 조각 6을 더해 8을 채운다. 원문 규칙에 설명용 숫자를 넣은 것이다.",
      mentions: ["Sarathi", "요청 하나", "진행 중 요청"],
    },
    {
      label: "한계",
      title: "배정량 1만으로는 단계를 알 수 없다",
      subtitle: "16절 · 수와 시간은 다르다",
      diagram: diagram([REQ("입력 마지막 1"), LIST("배정 1"), OTHER("다음 출력 1"), Z("stage", "단계 구분", "위치·상태까지", "warn")], "other", "stage", ["stage"]),
      takeaway: "**단계 구분**은 위치와 출력 상태까지 읽는다",
      narration: "요청 하나의 마지막 입력도 진행 중 요청의 다음 출력도 배정 1이다. 단계 구분에는 입력 길이와 위치, 출력 상태가 필요하고 시간은 재야 안다.",
      mentions: ["요청 하나", "진행 중 요청", "단계 구분"],
    },
  ],
};
