import type { ShortExplainerSpec, ShortNode, ShortPulseKind } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * embedded/interrupts-and-latency-budget의 절 머리 흐름 그림. 절 안의 기존 그림이 절 전체를 보이지 않는 절에만 둔다.
 * 구체물은 글 머리 그림과 같은 "GPIO2 사건" 하나다. 시간값은 해당 절 본문의 가정값이다.
 */
const SLOTS = [
  [C[0], R[0]],
  [C[1], R[0]],
  [C[1], R[1]],
  [C[0], R[1]],
  [C[0], R[2]],
] as const;
/** [이름, 역할, 색]. 순서대로 ㄹ자 모양 자리에 놓고 앞 상자에서 선을 잇는다. */
type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];

function flow(boxes: readonly Box[], kind: ShortPulseKind = "request") {
  const nodes: ShortNode[] = boxes.map(([label, role, tone], i) => ({
    id: `b${i}`,
    label,
    role,
    x: SLOTS[i][0],
    y: SLOTS[i][1],
    tone: tone ?? (i === boxes.length - 1 ? "accent" : "base"),
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  const last = edges[edges.length - 1];
  // 상자가 두 개뿐인 장면은 한 줄이라 무대가 비므로 상자를 키운다.
  if (nodes.length <= 2) nodes.forEach((node) => (node.h = 96));
  return { nodes, edges, pulses: last ? [{ ...last, kind }] : [], highlight: [nodes[nodes.length - 1].id] };
}

/* 1절 overview */
const O_EVENT: Box = ["GPIO2 사건", "새 값 준비"];
const O_BUSY: Box = ["프로그램", "다른 일 중"];
const O_NOTE: Box = ["기록과 알림", "칩이 맡음"];
export const INT_OVERVIEW: ShortExplainerSpec = {
  id: "el-int-overview",
  tag: "1절 알림",
  question: "언제까지 세나?",
  scenes: [
    {
      label: "신호",
      title: "프로그램이 다른 일을 할 때 신호가 온다",
      subtitle: "입력만 보고 있을 수는 없다",
      diagram: flow([O_EVENT, O_BUSY]),
      takeaway: "**GPIO2 사건**은 센서가 새 값을 준비했다는 신호다",
      narration: "센서가 새 값을 준비하면 GPIO2 사건이 생긴다. 프로그램은 그 순간 다른 일을 하고 있을 수 있다.",
      mentions: ["GPIO2 사건"],
    },
    {
      label: "기록",
      title: "칩이 변화를 기록하고 할 일을 알린다",
      subtitle: "그동안 다른 작업도 한다",
      diagram: flow([O_EVENT, O_BUSY, O_NOTE]),
      takeaway: "**기록과 알림**이 있으면 계속 읽지 않아도 된다",
      narration: "칩의 기록과 알림이 변화를 붙잡아 둔다. 입력만 계속 읽지 않아도 되지만 제시간에 끝난다는 보장은 아니다.",
      mentions: ["기록과 알림"],
    },
    {
      label: "끝",
      title: "값을 읽어 계산해야 끝이다",
      subtitle: "같은 사건 하나를 끝까지",
      diagram: flow([O_EVENT, O_BUSY, O_NOTE, ["접수와 읽기", "차례대로"], ["계산 완료", "여기까지 셈"]], "payload"),
      takeaway: "**계산 완료**까지가 세어야 할 시간이다",
      narration: "접수와 읽기를 지나 계산 완료까지 같은 GPIO2 사건 하나를 따라간다.",
      mentions: ["접수와 읽기", "계산 완료", "GPIO2 사건"],
    },
  ],
};

/* 6절 names */
const N_EDGE: Box = ["상승 에지", "낮음→높음"];
const N_BIT: Box = ["GPIO 이벤트", "핀 쪽 비트"];
const N_NVIC: Box = ["NVIC", "pending"];
const N_ISR: Box = ["ISR", "짧은 접수"];
export const INT_NAMES: ShortExplainerSpec = {
  id: "el-int-names",
  tag: "6절 이름",
  question: "실제 이름은 뭘까?",
  scenes: [
    {
      label: "에지",
      title: "낮음에서 높음으로 바뀌는 순간",
      subtitle: "RP2040은 비트에 남긴다",
      diagram: flow([N_EDGE, N_BIT]),
      takeaway: "**상승 에지**는 **GPIO 이벤트** 비트에 남는다",
      narration: "입력 전압이 낮음에서 높음으로 바뀌는 순간이 상승 에지다. RP2040은 이를 GPIO 이벤트 비트에 남긴다.",
      mentions: ["상승 에지", "GPIO 이벤트"],
    },
    {
      label: "대기",
      title: "차례를 고르는 블록이 있다",
      subtitle: "기다리는 상태에도 이름이 있다",
      diagram: flow([N_EDGE, N_BIT, N_NVIC]),
      takeaway: "**NVIC**에서 차례를 기다리면 **pending**이다",
      narration: "프로세서가 처리할 요청을 고르는 블록은 NVIC이고, 차례를 기다리는 상태가 pending이다.",
      mentions: ["NVIC", "pending"],
    },
    {
      label: "접수",
      title: "접수 함수 다음에 센서를 읽는다",
      subtitle: "폴링과 다른 점은 기록 주체",
      diagram: flow([N_EDGE, N_BIT, N_NVIC, N_ISR, ["I²C 전송", "값 읽기"]]),
      takeaway: "**ISR**이 접수하고 **I²C 전송**이 값을 읽는다",
      narration: "짧은 접수 경로는 ISR이고 이 예의 센서 읽기는 I²C 전송이다. 폴링과 달리 하드웨어가 사건을 기록해 요청을 보낸다.",
      mentions: ["ISR", "I²C 전송"],
    },
  ],
};

/* 7절 route */
const T_PIN: Box = ["GPIO2 핀", "상승 에지"];
const T_EVENT: Box = ["에지 상태", "IO_BANK0"];
const T_EN: Box = ["코어별 허용", "상승 에지만"];
const T_IRQ: Box = ["IO_IRQ_BANK0", "IRQ 13"];
const T_NVIC: Box = ["NVIC", "pending"];
export const INT_ROUTE: ShortExplainerSpec = {
  id: "el-int-route",
  tag: "7절 경로",
  question: "에지는 어디로 가나?",
  scenes: [
    {
      label: "기록",
      title: "GPIO2 에지가 상태에 남는다",
      subtitle: "핀 쪽 이벤트 상태",
      diagram: flow([T_PIN, T_EVENT]),
      takeaway: "**에지 상태**는 **IO_BANK0**에 있다",
      narration: "RP2040의 GPIO 입력 에지는 IO_BANK0의 에지 상태에 기록된다.",
      mentions: ["에지 상태", "IO_BANK0"],
    },
    {
      label: "허용",
      title: "허용한 에지만 신호가 된다",
      subtitle: "코어마다 고른다",
      diagram: flow([T_PIN, T_EVENT, T_EN, T_IRQ]),
      takeaway: "**코어별 허용**을 지나 **IO_IRQ_BANK0**가 나간다",
      narration: "코어별 허용에서 GPIO2 상승 에지를 켜 두면 IO_IRQ_BANK0 신호가 코어 쪽으로 향한다.",
      mentions: ["코어별 허용", "IO_IRQ_BANK0"],
    },
    {
      label: "대기",
      title: "NVIC가 pending으로 두었다가 부른다",
      subtitle: "우선순위와 마스킹을 본다",
      diagram: flow([T_PIN, T_EVENT, T_EN, T_IRQ, T_NVIC]),
      takeaway: "**NVIC**의 pending과 **에지 상태**는 다른 레지스터다",
      narration: "NVIC는 요청을 pending으로 두었다가 허락될 때 처리 함수로 진입한다. 그 호출만으로 에지 상태가 지워지지는 않는다.",
      mentions: ["NVIC", "pending", "에지 상태"],
    },
  ],
};

/* 8절 handler */
const H_EV: Box = ["GPIO2 사건", "상승 에지"];
const H_PEND: Box = ["pending", "차례 대기"];
const H_ISR: Box = ["ISR", "20 µs"];
const H_QUEUE: Box = ["큐 항목", "읽을 일"];
export const INT_HANDLER: ShortExplainerSpec = {
  id: "el-int-handler",
  tag: "8절 접수",
  question: "ISR은 뭘 남기나?",
  scenes: [
    {
      label: "대기",
      title: "차례가 올 때까지 요청이 기다린다",
      subtitle: "높은 우선순위나 마스킹",
      diagram: flow([H_EV, H_PEND]),
      takeaway: "**pending** 대기는 우선순위를 높여도 0초가 아니다",
      narration: "더 높은 우선순위 함수가 돌거나 인터럽트가 가려져 있으면 요청은 pending에서 기다린다.",
      mentions: ["pending"],
    },
    {
      label: "접수",
      title: "원인을 확인하고 지운 뒤 표시를 남긴다",
      subtitle: "기본 콜백은 SDK가 먼저 지운다",
      diagram: flow([H_EV, H_PEND, H_ISR, H_QUEUE]),
      takeaway: "**ISR**은 **큐 항목** 하나를 남기고 끝난다",
      narration: "ISR은 GPIO2 원인을 접수하고 읽을 일을 큐 항목으로 남긴다. 예제에서는 20 µs다.",
      mentions: ["ISR", "큐 항목", "20 µs"],
    },
    {
      label: "읽기",
      title: "센서 트랜잭션은 일반 작업이 한다",
      subtitle: "300 µs를 ISR 밖으로",
      diagram: flow([H_EV, H_PEND, H_ISR, H_QUEUE, ["일반 작업", "I²C 300 µs"]], "payload"),
      takeaway: "**일반 작업**이 **I²C 300 µs**를 맡는다",
      narration: "I²C 300 µs는 일반 작업에서 한다. ISR 안에 넣으면 낮은 우선순위의 다른 일을 오래 막을 수 있다.",
      mentions: ["일반 작업", "I²C 300 µs", "ISR"],
    },
  ],
};

/* 9절 source-enable */
const E_EV: Box = ["GPIO2 사건", "상승 에지"];
const E_CB: Box = ["콜백 정함", "현재 코어"];
const E_CLR: Box = ["옛 상태 소거", "남은 에지"];
const E_PIN: Box = ["핀 사건 허용", "GPIO2, 값 8"];
export const INT_ENABLE: ShortExplainerSpec = {
  id: "el-int-enable",
  tag: "9절 켜는 순서",
  question: "무엇부터 켜나?",
  scenes: [
    {
      label: "콜백",
      title: "부를 함수부터 정한다",
      subtitle: "gpio.c 198–203행",
      diagram: flow([E_EV, E_CB]),
      takeaway: "**콜백 정함**이 맨 먼저다",
      narration: "gpio_set_irq_enabled_with_callback의 첫 단계는 현재 코어의 콜백 정함이다.",
      mentions: ["콜백 정함", "현재 코어"],
    },
    {
      label: "핀",
      title: "남은 에지를 지우고 핀의 사건을 켠다",
      subtitle: "옛 사건은 이어받지 않는다",
      diagram: flow([E_EV, E_CB, E_CLR, E_PIN]),
      takeaway: "**옛 상태 소거** 뒤에 **핀 사건 허용**이 온다",
      narration: "허용을 켜는 내부 함수는 옛 상태 소거를 먼저 하고 GPIO2 핀 사건 허용을 켠다.",
      mentions: ["옛 상태 소거", "핀 사건 허용", "GPIO2"],
    },
    {
      label: "IRQ",
      title: "마지막에 IO_IRQ_BANK0를 켠다",
      subtitle: "핀 2 · 비트 11 · IRQ 13",
      diagram: flow([E_EV, E_CB, E_CLR, E_PIN, ["IRQ 켜기", "번호 13"]]),
      takeaway: "**IRQ 켜기**의 **번호 13**은 사건 비트 11과 다르다",
      narration: "마지막이 IRQ 켜기이고 IO_IRQ_BANK0의 번호 13을 고른다. 핀 번호 2, 사건 비트 11과는 다른 위치다.",
      mentions: ["IRQ 켜기", "번호 13"],
    },
  ],
};

/* 10절 source-dispatch */
const D_EV: Box = ["GPIO2 사건", "비트 11"];
const D_READ: Box = ["상태 읽기", "events=8"];
const D_ACK: Box = ["비트 소거", "0x800 쓰기"];
const D_CB: Box = ["콜백 호출", "callback(2,8)"];
export const INT_DISPATCH: ShortExplainerSpec = {
  id: "el-int-dispatch",
  tag: "10절 전달",
  question: "누가 먼저 지우나?",
  scenes: [
    {
      label: "읽기",
      title: "허용된 사건 상태를 읽는다",
      subtitle: "핀마다 네 비트",
      diagram: flow([D_EV, D_READ]),
      takeaway: "**상태 읽기**로 GPIO2에서 **events=8**을 얻는다",
      narration: "기본 처리기의 상태 읽기는 핀마다 네 비트씩 꺼낸다. GPIO2에서는 events=8이다.",
      mentions: ["상태 읽기", "events=8"],
    },
    {
      label: "소거",
      title: "1을 써서 그 비트를 지운다",
      subtitle: "8<<8 = 0x800",
      diagram: flow([D_EV, D_READ, D_ACK], "payload"),
      takeaway: "**비트 소거**는 0이 아니라 1을 써서 한다",
      narration: "비트 소거는 INTR[0]에 0x800 쓰기다. 1을 쓰면 지워지는 방식이다.",
      mentions: ["비트 소거", "0x800 쓰기"],
    },
    {
      label: "콜백",
      title: "지운 다음에 콜백을 부른다",
      subtitle: "다시 지우면 새 기록이 위험하다",
      diagram: flow([D_EV, D_READ, D_ACK, D_CB]),
      takeaway: "**콜백 호출** 안에서 같은 비트를 또 지우지 않는다",
      narration: "콜백 호출은 이미 접수된 사건을 건넨다. 안에서 다시 비트 소거를 하면 그 사이의 새 에지가 사라질 수 있다.",
      mentions: ["콜백 호출", "비트 소거"],
    },
  ],
};

/* 12절 stress */
const S_EV: Box = ["GPIO2 사건", "처리 코드 같음"];
const S_WAIT: Box = ["인터럽트 대기", "40→600 µs", "warn"];
const S_DONE: Box = ["완료 시각", "1053 µs"];
const S_LATE: Box = ["마감 초과", "53 µs", "warn"];
export const INT_STRESS: ShortExplainerSpec = {
  id: "el-int-stress",
  tag: "12절 늦어짐",
  question: "대기가 늘면?",
  scenes: [
    {
      label: "대기",
      title: "대기 한 구간만 길어진다(가정)",
      subtitle: "처리 코드는 그대로",
      diagram: flow([S_EV, S_WAIT]),
      takeaway: "**인터럽트 대기**만 40→600 µs가 된다",
      narration: "다른 작업 때문에 인터럽트 대기만 40→600 µs로 늘었다고 가정한다.",
      mentions: ["인터럽트 대기", "40→600 µs"],
    },
    {
      label: "초과",
      title: "1000 µs 마감을 53 µs 넘긴다",
      subtitle: "493−40+600",
      diagram: flow([S_EV, S_WAIT, S_DONE, S_LATE], "payload"),
      takeaway: "**완료 시각** 1053 µs는 **마감 초과** 53 µs다",
      narration: "나머지 구간이 그대로면 완료 시각은 493−40+600=1053 µs이고 마감 초과는 53 µs다.",
      mentions: ["완료 시각", "마감 초과"],
    },
    {
      label: "측정",
      title: "어디서 늦었는지 시각을 찍는다",
      subtitle: "겹친 부하에서 잰다",
      diagram: flow([S_EV, S_WAIT, S_DONE, S_LATE, ["시각 찍기", "에지·ISR·작업"]]),
      takeaway: "**시각 찍기**로 늦은 구간을 찾는다",
      narration: "사건 에지, ISR 진입·종료, 작업 시작·끝에 시각 찍기를 한다. 대기가 어디서 왔는지 모르면 I²C를 빠르게 해도 다시 실패할 수 있다.",
      mentions: ["시각 찍기", "ISR"],
    },
  ],
};
