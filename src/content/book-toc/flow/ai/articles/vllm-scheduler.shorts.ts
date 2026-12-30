import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-scheduler, 장면 5 why-scheduler,
// 장면 6 queue-batching, 장면 7 schedule-method, 장면 8 scheduler-source, 장면 9 prefill-decode,
// 장면 10 priority-order, 장면 11 scheduler-fairness, 장면 12 preemption, 장면 13 scheduler-overhead,
// 장면 14 scheduler-limits
/**
 * 글 머리 큰 그림: ai/vllm-scheduler (2권 1부 한 스텝 안 2.1).
 * 질문 하나: 한 번의 계산에 누가 얼마를 쓸까?
 * 구체물: 요청 하나(글의 새 요청 P, 입력 12조각). 장 그림과 같은 분홍 원·C0·R0이고, 진행 중 요청(R1·R2)은 C1·R2에 흐리게 둔다.
 * 장 그림의 칸 "토큰 예산"(C1·R0)을 확대한 것이라 zoom.origin이 그 칸 가운데(222, 25)다.
 * 숫자는 모두 글의 설명용 가정 값이다.
 */
const ZOOM = { path: ["2권 추론", "서버 한 대", "한 스텝 안", "토큰 예산"], origin: { x: 222, y: 25 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const P = (role: string): ShortNode => N("req", "요청 하나", role, C[0], R[0], "accent");
const BUDGET = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => N("budget", "토큰 예산", role, C[1], R[0], tone);
const PLAN = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => N("plan", "이번 목록", role, C[0], R[1], tone);
const OTHER = (role: string): ShortNode => N("other", "진행 중 요청", role, C[1], R[2], "muted");
const SIDE = (id: string, label: string, role: string, tone: ShortNode["tone"] = "accent"): ShortNode => N(id, label, role, C[1], R[1], tone);
const LOW = (id: string, label: string, role: string, tone: ShortNode["tone"] = "accent"): ShortNode => N(id, label, role, C[0], R[2], tone);
const D = (d: ShortDiagram): ShortDiagram => ({ ...d, zoom: ZOOM });
/** 요청 하나 → 토큰 예산 → 이번 목록으로 가는 기본 길 */
const MAIN = [{ from: "req", to: "budget" }, { from: "req", to: "plan" }] as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-vllm-sched",
  tag: "2.1 스케줄러",
  question: "한 번에 누가 얼마를 쓸까?",
  scenes: [
    {
      label: "긴 입력",
      title: "답을 쓰는 사이에 긴 입력이 온다",
      subtitle: "어느 한쪽만 붙들 수 없다",
      diagram: D({ nodes: [P("긴 입력"), OTHER("답을 쓰는 중")], highlight: ["req"] }),
      takeaway: "**요청 하나**와 **진행 중 요청**이 함께 가야 한다",
      narration: "진행 중 요청이 답을 받고 있는데 긴 문서를 든 요청 하나가 도착한다. 문서만 끝까지 읽으면 답이 끊기고, 답만 이어 쓰면 새 문서는 시작하지 못한다.",
      mentions: ["요청 하나", "진행 중 요청"],
    },
    {
      label: "입력·출력",
      title: "상태와 예산을 받아 이번 목록을 만든다",
      subtitle: "계획은 아직 결과가 아니다",
      diagram: D({ nodes: [P("남은 위치"), BUDGET("계산·공간"), PLAN("몫·저장 위치", "accent"), OTHER("남은 위치")], edges: [...MAIN], pulses: [{ from: "req", to: "plan", kind: "request" }], highlight: ["budget", "plan"] }),
      takeaway: "**토큰 예산** 안에서 **이번 목록**이 나온다",
      narration: "각 요청의 위치와 순서, 토큰 예산을 읽어 이번 목록을 만든다. 이 예에서는 결과가 돌아올 때마다 실제로 처리한 위치를 확인하고 다음 몫을 고른다.",
      mentions: ["토큰 예산", "이번 목록"],
    },
    {
      label: "작은 사례",
      title: "5조각에서 1·1을 빼면 3조각이 남는다",
      subtitle: "새 입력 12조각, 상한 4",
      diagram: D({ nodes: [P("입력 12조각"), BUDGET("5조각"), PLAN("1·1·3", "accent"), OTHER("1조각씩")], edges: [...MAIN], pulses: [{ from: "req", to: "plan", kind: "request" }], highlight: ["plan"] }),
      takeaway: "**요청 하나**는 상한이 4여도 이번에 3만 받는다",
      narration: "토큰 예산 5조각에서 진행 중 요청 둘이 1조각씩 쓰면 3조각이 남는다. 새 요청 하나는 입력 12조각 중 3조각을 배정받는다. 이번 목록은 1·1·3이고 계산을 마치면 새 입력을 3조각 읽은 셈이다. 모두 가정이다.",
      mentions: ["토큰 예산", "요청 하나", "진행 중 요청", "이번 목록"],
    },
    {
      label: "함께 기록",
      title: "몫과 저장 위치를 같은 번호로 적는다",
      subtitle: "계획·진행·출력을 잇는다",
      diagram: D({ nodes: [P("같은 식별자"), BUDGET("5조각"), PLAN("1·1·3"), SIDE("book", "위치 기록", "계획과 진행"), OTHER("먼저 검토")], edges: [...MAIN, { from: "plan", to: "book" }], pulses: [{ from: "plan", to: "book", kind: "payload" }], highlight: ["book"] }),
      takeaway: "**위치 기록**이 어긋나면 입력 9개를 건너뛴다",
      narration: "진행 중 요청을 먼저 보고 남은 예산을 새 요청에 준다. 요청 하나의 입력 12개를 다 넣었다고 적고 실제로 3개만 처리하면 위치 기록이 틀려 다음 계획이 9개를 건너뛴다.",
      mentions: ["진행 중 요청", "요청 하나", "위치 기록"],
    },
    {
      label: "상한 셋",
      title: "순서만으로는 긴 작업의 독점이 남는다",
      subtitle: "순서·요청별 상한·전체 상한",
      diagram: D({ nodes: [P("긴 입력"), BUDGET("전체 5"), PLAN("몫 3"), LOW("cap", "요청별 상한", "4"), SIDE("space", "저장 공간", "모자랄 수 있음", "warn"), OTHER("1씩 먼저")], edges: [...MAIN, { from: "plan", to: "cap", dir: "none" }], highlight: ["cap", "space"] }),
      takeaway: "**요청별 상한**과 **토큰 예산**을 함께 본다",
      narration: "긴 입력을 4개로 막아도 기존 요청을 먼저 배정하면 남는 몫은 3개다. 여기에 저장 공간까지 모자라면, 순서를 지켜 멈출지 뒤의 작은 요청을 들일지 정책이 정해야 한다. 요청별 상한만으로 토큰 예산이 정해지지는 않는다.",
      mentions: ["요청별 상한", "토큰 예산", "저장 공간"],
    },
    {
      label: "묶음·순서",
      title: "언제 바꾸느냐와 누구를 보느냐는 다르다",
      subtitle: "실행 경계와 대기 순서",
      diagram: D({ nodes: [P("대기에서 시작"), BUDGET("실행마다"), PLAN("RUNNING"), SIDE("wait", "대기열", "WAITING"), LOW("edge", "실행 경계", "묶음을 바꿈"), OTHER("RUNNING")], edges: [...MAIN, { from: "wait", to: "plan", label: "순서" }, { from: "plan", to: "edge" }], pulses: [{ from: "wait", to: "plan", kind: "request" }], highlight: ["wait", "edge"] }),
      takeaway: "**실행 경계**는 때를, **대기열**은 순서를 정한다",
      narration: "RUNNING은 진행 대상이고 WAITING은 수용을 기다리는 대기열이다. 실행 경계마다 묶음을 새로 짜는 것과 대기열에서 누구를 먼저 보는지는 서로 다른 결정이다.",
      mentions: ["대기열", "실행 경계"],
    },
    {
      label: "1·1·3",
      title: "실행 결과를 보니 입력 12조각 중 3조각을 읽었다",
      subtitle: "3→6→9→12",
      diagram: D({ nodes: [P("위치 0→3"), BUDGET("5"), PLAN("1+1+3=5"), SIDE("result", "실행 결과", "3조각 처리 확인"), OTHER("9−8=1")], edges: [...MAIN, { from: "plan", to: "result" }], pulses: [{ from: "plan", to: "result", kind: "payload" }], highlight: ["result"] }),
      takeaway: "**실행 결과**가 **요청 하나**의 다음 몫을 정한다",
      narration: "요청 하나는 3을 받아 읽은 위치가 3, 남은 입력이 9가 된다. 같은 조건이면 3→6→9→12로 나아가며, 마지막 입력을 읽고 나서 첫 출력을 고른다. 다음 계획의 출발점이 실행 결과다.",
      mentions: ["요청 하나", "실행 결과"],
    },
    {
      label: "원문",
      title: "실행 중인 요청의 남은 9조각 중 3조각을 배정한다",
      subtitle: "vLLM v0.27.1 scheduler.py",
      diagram: D({ nodes: [P("남은 9"), BUDGET("잔여 3"), PLAN("기록·차감"), SIDE("code", "원문 516행", "9→4→3"), OTHER("1씩 차감")], edges: [...MAIN, { from: "code", to: "plan" }], highlight: ["code"] }),
      takeaway: "**원문 516행**에서 상한과 잔여가 차례로 걸린다",
      narration: "다음 실행에선 이 요청이 RUNNING 상태다. 원문 516행 부근에서 남은 9조각에 요청당 상한 4와 잔여 예산 3을 차례로 적용한다. 배정량을 기록한 뒤에도 GPU가 실제로 계산을 마쳤는지 따로 확인한다.",
      mentions: ["원문 516행"],
    },
    {
      label: "네 번",
      title: "최소 세 조각이지만 실제로는 네 번이다",
      subtitle: "12를 3씩 읽는다",
      diagram: D({ nodes: [P("12조각"), BUDGET("5 중 3"), PLAN("decode+조각"), SIDE("chunks", "조각 4번", "3·3·3·3"), OTHER("decode 2개")], edges: [...MAIN, { from: "plan", to: "chunks" }], pulses: [{ from: "plan", to: "chunks", kind: "payload" }], highlight: ["chunks"] }),
      takeaway: "**조각 4번**이 걸려야 12조각을 다 읽는다",
      narration: "상한이 4면 조각 수의 하한은 3이다. 그러나 답을 쓰는 decode 둘이 매번 2를 먼저 쓰니 요청 하나는 3씩 받아 조각 4번이 든다. 쪼갠 만큼 준비 비용도 반복된다.",
      mentions: ["요청 하나", "조각 4번"],
    },
    {
      label: "순서",
      title: "앞서도 공간 검사는 통과해야 한다",
      subtitle: "priority와 도착 시각",
      diagram: D({ nodes: [P("priority 1"), BUDGET("남은 예산"), PLAN("수용 검사"), SIDE("order", "검토 순서", "작은 값 먼저"), LOW("space", "저장 공간", "500>200 실패", "warn"), OTHER("자리 점유")], edges: [...MAIN, { from: "order", to: "plan" }, { from: "plan", to: "space" }], highlight: ["order", "space"] }),
      takeaway: "**검토 순서**가 빨라도 **저장 공간**이 없으면 못 든다",
      narration: "priority 값이 작으면 늦게 와도 먼저 검토 순서에 오르고, 값이 같으면 먼저 온 쪽이 앞선다. 그래도 500블록이 필요한데 빈칸이 200이면 저장 공간 검사에서 막힌다.",
      mentions: ["검토 순서", "저장 공간"],
    },
    {
      label: "몫",
      title: "요청 2개가 곧 두 배의 서비스는 아니다",
      subtitle: "입력 비용 1, 출력 비용 2",
      diagram: D({ nodes: [P("사용자 Y"), BUDGET("한 실행"), PLAN("출력 2·입력 3"), SIDE("unit", "서비스 몫", "X 4 : Y 3"), OTHER("사용자 X")], edges: [...MAIN, { from: "plan", to: "unit" }], highlight: ["unit"] }),
      takeaway: "**서비스 몫**은 단위를 정해야 비교된다",
      narration: "X의 요청 둘이 출력 2개를 받고 요청 하나인 Y가 입력 3개를 처리하면 서비스 몫은 4 대 3이다. 요청 수 2 대 1과는 다르며, GPU 시간의 비율이라고 말할 수도 없다.",
      mentions: ["요청 하나", "서비스 몫"],
    },
    {
      label: "선점",
      title: "8을 읽고 쫓겨나면 5를 다시 계산한다",
      subtitle: "재사용한 3만 건너뛴다",
      diagram: D({ nodes: [P("읽은 위치 8"), BUDGET("남은 예산"), PLAN("잠시 빠짐"), SIDE("free", "KV 해제", "위치 0으로", "warn"), LOW("redo", "다시 계산", "8−3=5"), OTHER("자리를 씀")], edges: [...MAIN, { from: "plan", to: "free" }, { from: "plan", to: "redo" }], pulses: [{ from: "plan", to: "redo", kind: "request" }], highlight: ["free", "redo"] }),
      takeaway: "**KV 해제** 뒤에는 **다시 계산** 5가 남는다",
      narration: "공간이 모자라 요청 하나가 KV 해제를 당하면 계산 위치는 0이 된다. 재개할 때 3개를 재사용할 수 있으면 8−3=5를 다시 계산하며, 새 입력은 따로 더해진다.",
      mentions: ["요청 하나", "KV 해제", "다시 계산"],
    },
    {
      label: "자체 시간",
      title: "선택이 겹쳐도 CPU는 계속 쓴다",
      subtitle: "CPU 5ms, GPU 20ms",
      diagram: D({ nodes: [P("다음 차례"), BUDGET("다음 선택"), PLAN("실행 대기"), SIDE("cpu", "CPU 선택", "5ms"), LOW("gpu", "GPU 계산", "20ms"), OTHER("함께 실행")], edges: [...MAIN, { from: "plan", to: "cpu" }, { from: "plan", to: "gpu" }], highlight: ["cpu", "gpu"] }),
      takeaway: "**CPU 선택**은 겹쳐도 사라지지 않는다",
      narration: "직렬이면 CPU 선택 5ms와 GPU 계산 20ms가 더해져 25ms고 GPU가 일한 비율은 80%다. 완전히 겹치면 이상적으로 20ms지만 CPU 자원은 그대로 쓰며, 측정값은 아니다.",
      mentions: ["CPU 선택", "GPU 계산"],
    },
    {
      label: "설정",
      title: "평균 길이와 횟수만 보고 고르지 않는다",
      subtitle: "같은 부하로 비교한다",
      diagram: D({ nodes: [P("오래 대기"), BUDGET("상한 값"), PLAN("같은 부하"), SIDE("watch", "함께 볼 값", "지연·KV·CPU"), LOW("dist", "길이 분포", "몰림에 주의"), OTHER("사용자별 대기")], edges: [...MAIN, { from: "plan", to: "watch" }, { from: "dist", to: "plan" }], highlight: ["watch", "dist"] }),
      takeaway: "**길이 분포**를 지키고 **함께 볼 값**을 남긴다",
      narration: "평균이 같아도 긴 입력이 몰리면 지연과 공간 압박이 달라진다. 길이 분포와 도착 간격을 보존한 부하에서 설정을 바꾸고, 함께 볼 값을 요청별로 남겨야 한다.",
      mentions: ["길이 분포", "함께 볼 값"],
    },
  ],
};
