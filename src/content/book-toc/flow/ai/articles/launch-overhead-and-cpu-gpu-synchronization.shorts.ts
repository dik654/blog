// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 async-trace,
// 장면 8 waiting-trace, 장면 9 graph-comparison, 장면 10 finite-and-steady, 장면 11 measurement, 장면 12 source-item,
// 장면 13 source-scope, 장면 14 source-events, 장면 15 source-numpy, 장면 16 copy-overlap, 장면 17 source-observation,
// 장면 18 queue-capacity, 장면 19 eos, 장면 20 replay-diagnosis, 장면 21 limits, 장면 22 review
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 장 흐름의 `제출과 대기` 칸(C1·R1)을 확대한 무대. 위 두 줄은 모든 장면에서 같고, 아래 줄만 절마다 바뀐다. */
const ZOOM = { path: ["2권 추론", "제출·커널", "제출과 대기"], origin: { x: 222, y: 99 } } as const;
type Cell = readonly [label: string, role: string];
const N = (id: string, [label, role]: Cell, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"]): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

interface Step {
  label: string;
  title: string;
  section: string;
  req: string;
  cpu: string;
  gpu: string;
  left: Cell;
  right: Cell;
  takeaway: string;
  narration: string;
  mentions: readonly string[];
}

function scene(step: Step): ShortScene {
  return {
    label: step.label,
    title: step.title,
    subtitle: step.section,
    diagram: {
      nodes: [
        N("req", ["반복 작업", step.req], 0, 0, "accent"),
        N("cpu", ["CPU", step.cpu], 1, 0, "base"),
        N("gpu", ["GPU", step.gpu], 1, 1, "base"),
        N("l", step.left, 0, 2, "store"),
        N("r", step.right, 1, 2, "store"),
      ],
      edges: [{ from: "req", to: "cpu" }, { from: "cpu", to: "gpu" }],
      pulses: [{ from: "cpu", to: "gpu", kind: "request" }],
      zoom: ZOOM,
      highlight: ["l", "r"],
    },
    takeaway: step.takeaway,
    narration: step.narration,
    mentions: step.mentions,
  };
}

const STEPS: readonly Step[] = [
  { label: "빈 시간", title: "계산이 빨라도 다음 일이 늦으면 GPU는 빈다", section: "1절 · 누가 기다리나", req: "같은 계산 세 회", cpu: "일을 정해 전달", gpu: "전달받아 계산",
    left: ["전달 빠름?", "마지막 시각"], right: ["긴 계산", "거의 같은 끝"],
    takeaway: "**CPU**와 **GPU** 가운데 누가 기다리는지부터 본다",
    narration: "반복 작업에서 CPU가 연산을 넘기고 GPU가 실행한다. 다음 지시 준비가 늦으면 GPU가 빈다. 반대로 긴 계산에서는 전달이 빨라도 거의 같은 끝에 닿는다.", mentions: ["반복 작업", "CPU", "GPU", "긴 계산"] },
  { label: "두 기록", title: "지시가 갔다고 답이 생긴 것은 아니다", section: "2절 · 전달과 완료", req: "세 부분을 지남", cpu: "다음 작업 전달", gpu: "순서대로 실행",
    left: ["전달한 일", "지시만 받음"], right: ["끝난 일", "답까지 계산"],
    takeaway: "답을 읽으려면 **끝난 일**인지 확인해야 한다",
    narration: "전달한 일은 순서를 기다리는 지시일 뿐이다. 그 답을 만드는 계산까지 마쳐야 끝난 일이 된다.", mentions: ["전달한 일", "끝난 일"] },
  { label: "사례", title: "3에서 시작해 ‘1을 더하고 두 배로’를 세 번 하면 38이다", section: "3절 · 두 연산 세 회(가정)", req: "3에서 시작", cpu: "회마다 2 μs 준비", gpu: "계산마다 2 μs",
    left: ["첫 회", "3 → 4 → 8"], right: ["셋째 회", "18 → 19 → 38"],
    takeaway: "**첫 회**의 답 8이 다시 들어가 **셋째 회**에 38이 된다",
    narration: "(가정) 반복 작업은 +1과 ×2 두 연산을 세 회 실행한다. 첫 회는 3 → 4 → 8이고 셋째 회는 18 → 19 → 38이다. 지시 하나의 전달에는 3 μs가 든다.", mentions: ["반복 작업", "첫 회", "셋째 회"] },
  { label: "시간표", title: "같은 답이 26 μs에도, 30 μs에도 나온다", section: "4절 · 빈 구간", req: "마지막 답 38", cpu: "지시를 보냄", gpu: "계산 합 12 μs",
    left: ["미리 전달", "10·18·26 μs"], right: ["매회 확인", "10·20·30 μs"],
    takeaway: "**매회 확인**하면 마지막 답이 4 μs 늦다",
    narration: "지시를 미리 전달하면 답은 10·18·26 μs에 나온다. 매회 확인한 뒤 다음을 준비하면 10·20·30 μs다. 연산과 답은 같다.", mentions: ["미리 전달", "매회 확인"] },
  { label: "시작 규칙", title: "지시와 앞 결과 중 늦은 쪽이 시작을 정한다", section: "5절 · 두 시계", req: "첫 회 ×2", cpu: "지시를 보냄", gpu: "둘 다 기다림",
    left: ["앞 결과", "7 μs에 준비"], right: ["둘째 지시", "8 μs에 도착"],
    takeaway: "**둘째 지시**가 늦으므로 ×2는 8 μs에 시작한다",
    narration: "첫 회 ×2는 앞 결과가 7 μs에 있어도 둘째 지시가 8 μs에 도착해야 시작한다. 늦은 쪽을 기다리는 규칙이 답을 올바르게 만든다.", mentions: ["앞 결과", "둘째 지시"] },
  { label: "이름", title: "전달하는 쪽이 CPU, 실행하는 쪽이 GPU다", section: "6절 · 역할에 이름", req: "kernel 여섯 개", cpu: "launch 호출", gpu: "kernel 실행",
    left: ["호출 반환", "CPU의 사건"], right: ["kernel 완료", "GPU의 사건"],
    takeaway: "**호출 반환**과 **kernel 완료**는 다른 사건이다",
    narration: "GPU에 전달하는 실행 단위가 kernel이다. CPU에서 호출 반환이 일어났어도 kernel 완료는 아직일 수 있다.", mentions: ["CPU", "GPU", "호출 반환", "kernel 완료"] },
  { label: "추적", title: "CPU는 한 회에 8 μs, GPU는 4 μs만 계산한다", section: "7절 · 같은 세 회 추적", req: "세 회 모두 제출", cpu: "한 회에 8 μs", gpu: "한 회에 4 μs",
    left: ["완료 간격", "8 μs"], right: ["마지막 완료", "26 μs"],
    takeaway: "**완료 간격**은 CPU 제출 8 μs를 따른다",
    narration: "CPU는 준비 한 번에 2 μs, 제출 두 번에 각각 3 μs를 써서 모두 8 μs가 걸린다. GPU 계산은 4 μs뿐이라 다음 지시를 기다린다. 완료 간격은 8 μs, 마지막 완료는 26 μs다.", mentions: ["CPU", "GPU", "완료 간격", "마지막 완료"] },
  { label: "값 읽기", title: "답을 읽으러 멈추면 다음 준비가 밀린다", section: "8절 · 읽는 위치", req: "매회 답 확인", cpu: "10 μs까지 대기", gpu: "지시를 기다림",
    left: ["다음 준비", "10–12 μs"], right: ["마지막 결과", "30 μs"],
    takeaway: "**다음 준비**가 계산과 겹치지 못해 30 μs가 된다",
    narration: "첫 답을 읽는 CPU는 10 μs까지 멈춘다. 다음 준비가 10–12 μs로 밀려 마지막 결과는 30 μs에 나온다.", mentions: ["CPU", "다음 준비", "마지막 결과"] },
  { label: "묶음 제출", title: "두 kernel을 1 μs에 함께 넘긴다", section: "9절 · CUDA Graph", req: "두 kernel 묶음", cpu: "제출 1 μs", gpu: "계산은 두 개",
    left: ["미리 제출", "7·11·15 μs"], right: ["매회 대기", "7·14·21 μs"],
    takeaway: "**매회 대기**해도 30 μs보다 빠른 21 μs다",
    narration: "두 kernel의 목록을 1 μs에 제출한다고 둔다. 미리 제출하면 7·11·15 μs, 매회 대기하면 7·14·21 μs에 끝난다. 계산 자체는 합쳐지지 않는다.", mentions: ["kernel", "미리 제출", "매회 대기"] },
  { label: "두 식", title: "첫 결과와 반복 간격은 따로 셈한다", section: "10절 · 첫 완료와 간격", req: "S 2 · L 3 · E 2", cpu: "회당 8 μs", gpu: "회당 4 μs",
    left: ["첫 완료", "10 μs"], right: ["반복 간격", "8 μs"],
    takeaway: "**첫 완료** 10 μs와 **반복 간격** 8 μs는 다른 값이다",
    narration: "첫 완료는 준비·제출·계산을 거친 10 μs다. 충분히 앞서 제출하는 모형의 반복 간격은 8 μs와 4 μs 중 긴 8 μs다.", mentions: ["첫 완료", "반복 간격"] },
  { label: "측정", title: "24·26·12는 같은 실행의 다른 구간이다", section: "11절 · 시작과 끝", req: "기본 eager 세 회", cpu: "반환까지 24 μs", gpu: "kernel 합 12 μs",
    left: ["완료까지", "26 μs"], right: ["계산 비율", "12/26"],
    takeaway: "**완료까지** 기다려야 26 μs가 잡힌다",
    narration: "CPU 타이머를 마지막 호출이 돌아올 때 끊으면 24 μs, 완료까지 기다리면 26 μs다. kernel 합은 12 μs라서 전체 구간의 계산 비율은 12/26이다. 모두 설명용 값이다.", mentions: ["CPU", "완료까지", "계산 비율"] },
  { label: "한 값", title: ".item()은 복사를 넣고 곧바로 기다린다", section: "12절 · PyTorch 원문", req: "답 8을 읽기", cpu: "한 칸에 받음", gpu: "8은 10 μs에",
    left: ["비동기 복사", "pinned 한 칸"], right: ["stream 대기", "완료 뒤 읽기"],
    takeaway: "**비동기 복사** 바로 뒤에 **stream 대기**가 온다",
    narration: ".item()은 CPU의 pinned 한 칸으로 비동기 복사를 넣고 stream 대기를 거친다. 값 8은 10 μs에 만들어지므로 그 전에는 읽지 못한다.", mentions: ["CPU", "비동기 복사", "stream 대기"] },
  { label: "범위", title: "A만 기다리면 26, 장치 전체면 50 μs다", section: "13절 · 누가 무엇을", req: "실행열 A의 답", cpu: "어디까지 대기?", gpu: "A와 B 실행열",
    left: ["A 대기", "26 μs"], right: ["장치 대기", "50 μs"],
    takeaway: "같은 wait라도 **장치 대기**는 B까지 본다",
    narration: "(가정) 요청의 A는 26 μs, 독립 실행열 B는 50 μs에 끝난다. A 대기는 26 μs, 장치 대기는 50 μs에 풀린다.", mentions: ["A 대기", "장치 대기"] },
  { label: "event", title: "wait는 GPU의 순서를, synchronize는 CPU를 세운다", section: "14절 · 두 native 함수", req: "A의 뒤 작업", cpu: "synchronize 대기", gpu: "wait로 순서 연결",
    left: ["event.wait", "실행열 의존성"], right: ["synchronize", "host 대기"],
    takeaway: "**event.wait**는 CPU가 답을 읽는 호출이 아니다",
    narration: "event.wait(A)는 A의 뒤 작업에 의존성을 연결한다. event의 synchronize는 CPU가 그 지점까지 기다리게 한다.", mentions: ["CPU", "event.wait", "synchronize"] },
  { label: "numpy", title: "CUDA tensor의 기본 .numpy()는 오류다", section: "15절 · 값을 읽는 분기", req: "GPU 값 38", cpu: "CPU 복사 필요", gpu: "38이 있는 곳",
    left: ["force=False", "오류"], right: ["force=True", "CPU로 옮김"],
    takeaway: "**force=True**여야 **CPU** 복사를 거쳐 읽는다",
    narration: "GPU에 있는 38을 NumPy로 읽으려 하면 force=False는 오류를 낸다. force=True는 CPU로 옮긴 뒤 배열을 만든다.", mentions: ["GPU", "force=False", "force=True"] },
  { label: "복사", title: "호출이 돌아와도 복사는 끝나지 않았을 수 있다", section: "16절 · 예약과 완료", req: "입력 버퍼", cpu: "일찍 돌아옴", gpu: "복사를 받는 중",
    left: ["호출 반환", "복사 예약"], right: ["복사 완료", "이제 안전"],
    takeaway: "**복사 완료** 전에는 원본을 덮어쓰지 않는다",
    narration: "non_blocking 복사는 호출 반환이 먼저 올 수 있다. 복사 완료를 확인하기 전에는 CPU 원본을 덮어쓰거나 결과를 읽지 않는다.", mentions: ["CPU", "호출 반환", "복사 완료"] },
  { label: "관찰", title: "대체 객체로 Python 호출만 기록해 본다", section: "17절 · 원문 관찰", req: "wait_stream(B)", cpu: "Python 3.12.13", gpu: "실행하지 않음",
    left: ["기록한 호출", "record → wait"], right: ["잰 시간", "없음"],
    takeaway: "**기록한 호출**은 GPU 완료 시각을 검증하지 않는다",
    narration: "원문 class를 그대로 실행해 A.wait_stream(B)가 record와 wait를 부르는 것을 기록한 호출로 남겼다. GPU를 실행하지 않아 잰 시간은 없다.", mentions: ["GPU", "기록한 호출", "잰 시간"] },
  { label: "한도", title: "미완료 회를 D개로 막으면 제출이 늦어진다", section: "18절 · 몇 회까지", req: "graph 세 회", cpu: "D를 검사", gpu: "4 μs씩 계산",
    left: ["D = 1", "7·14·21 μs"], right: ["D = 2", "15 μs 그대로"],
    takeaway: "**D = 2**는 CPU만 늦고 완료는 그대로다",
    narration: "(별도 가정) D = 1이면 매회 기다리는 것처럼 7·14·21 μs다. D = 2이면 CPU 제출 종료가 9에서 10 μs로 늦지만 GPU 완료는 15 μs다.", mentions: ["CPU", "GPU", "D = 1", "D = 2"] },
  { label: "종료", title: "18에서 끝내야 하는데 38이 계산된다", section: "19절 · 늦은 판정", req: "18이면 종료", cpu: "늦게 읽음", gpu: "셋째 회 실행",
    left: ["내보낼 답", "18까지"], right: ["남는 일", "38 계산"],
    takeaway: "38을 숨겨도 **남는 일**의 영향은 남는다",
    narration: "(가정) 둘째 답 18에서 끝내야 한다. 이미 제출한 셋째 회는 38을 계산한다. 내보낼 답은 18까지지만 남는 일이 상태와 메모리를 건드릴 수 있다.", mentions: ["내보낼 답", "남는 일"] },
  { label: "같은 끝", title: "graph를 켜도 9·15·21 μs 그대로인 경우", section: "20절 · 다른 가정의 반례", req: "계산 3 μs", cpu: "제출 12 → 9", gpu: "속도를 제한",
    left: ["eager", "9·15·21 μs"], right: ["graph", "9·15·21 μs"],
    takeaway: "시간이 같다고 **graph**가 꺼졌다고 할 수 없다",
    narration: "(다른 가정) 계산이 3 μs로 길면 eager와 graph의 완료가 같다. CPU 제출은 12에서 9 μs로 줄지만 GPU가 속도를 제한한다.", mentions: ["CPU", "GPU", "eager", "graph"] },
  { label: "원인", title: "빈 구간 앞에서 무엇이 덜 준비됐는지 본다", section: "21절 · 원인과 비용", req: "같은 시간축", cpu: "호출 시각", gpu: "실행 시각",
    left: ["빈 구간", "원인 확인"], right: ["바꿀 비용", "추가 비용도"],
    takeaway: "**빈 구간**의 원인이 제출 하나뿐은 아니다",
    narration: "GPU의 빈 구간은 제출, 데이터 의존성, 통신, 메모리 준비, 자원 경쟁에서 생길 수 있다. 원인을 확인한 뒤 바꿀 비용을 고른다.", mentions: ["GPU", "빈 구간", "바꿀 비용"] },
  { label: "예측", title: "시간표를 가리고 답을 먼저 짐작해 본다", section: "22절 · 다음 실행", req: "새 조건에서", cpu: "무엇을 기다리나", gpu: "언제 끝나나",
    left: ["묶음 30→21", "9절"], right: ["A 26, B 50", "13절"],
    takeaway: "기다리는 **CPU**와 끝나는 **GPU** 시각을 따로 적는다",
    narration: "매회 기다려도 묶음 30→21이 되는 까닭과 A 26, B 50에서 대기 범위가 갈리는 까닭을 먼저 짐작해 본다. CPU가 무엇을 기다리고 GPU가 언제 끝나는지 따로 적는다.", mentions: ["CPU", "GPU", "묶음 30→21", "A 26, B 50"] },
];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-launch-sync",
  tag: "4.2 제출과 대기",
  question: "GPU는 왜 기다릴까?",
  scenes: STEPS.map(scene),
};
