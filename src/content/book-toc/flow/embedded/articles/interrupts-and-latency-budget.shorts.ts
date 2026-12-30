// 장면 1 overview, 장면 2 outside, 장면 3 case, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 route, 장면 8 handler,
// 장면 9 source-enable, 장면 10 source-dispatch, 장면 11 budget, 장면 12 stress, 장면 13 limits
import type { ShortExplainerSpec, ShortNode, ShortPulseKind } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: embedded/interrupts-and-latency-budget(전자공학 4권 1장 "센서 읽기"의 "응답 시간" 칸).
 * 주인공 "GPIO2 사건"(상승 에지 한 번)은 왼쪽 위에 있고 역할 문구만 바뀐다. 시간값은 모두 글의 가정값이다.
 */
const ZOOM = { path: ["4권 임베디드", "센서 읽기", "응답 시간"], origin: { x: 222, y: 99 } } as const;
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
] as const;
/** [id, 이름, 역할, 색, 앞 상자에서 선을 잇지 않음] */
type Box = readonly [id: string, label: string, role: string, tone?: ShortNode["tone"], apart?: boolean];

function scene(
  label: string,
  title: string,
  subtitle: string,
  eventRole: string,
  boxes: readonly Box[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  kind: ShortPulseKind = "payload",
) {
  const nodes: ShortNode[] = [{ id: "ev", label: "GPIO2 사건", role: eventRole, ...SLOTS[0], tone: "accent" }];
  boxes.forEach(([id, name, role, tone], i) => nodes.push({ id, label: name, role, ...SLOTS[i + 1], tone: tone ?? "base" }));
  const edges = boxes.flatMap(([id, , , , apart], i) => (apart ? [] : [{ from: nodes[i].id, to: id }]));
  const last = edges[edges.length - 1];
  // 상자가 두 개뿐인 장면은 한 줄이라 무대가 비므로 상자를 키운다.
  if (nodes.length <= 2) nodes.forEach((node) => (node.h = 96));
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: last ? [{ ...last, kind }] : [], zoom: ZOOM, highlight: [nodes[nodes.length - 1].id] },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "el-int-head",
  tag: "4권 응답 시간",
  question: "1 ms 안에 값을 쓸까?",
  scenes: [
    scene("알림", "센서의 신호는 바쁜 중에도 온다", "1절 · 어디까지 셀까", "새 값 준비",
      [["busy", "다른 일 중", "프로그램"]],
      "**GPIO2 사건**은 **다른 일 중**인 프로그램에도 도착한다",
      "센서가 새 값을 준비했다고 알리는 GPIO2 사건 하나를 따라간다. 프로그램은 그 순간 다른 일 중일 수 있다.",
      ["GPIO2 사건", "다른 일 중"], "request"),
    scene("목표", "알림이 아니라 값을 써야 끝난다", "2절 · 입력과 출력", "낮음→높음",
      [["read", "접수와 읽기", "두 가지 일"], ["use", "값 사용", "1 ms 안에"]],
      "**값 사용**까지 1 ms 안에 끝나야 한다",
      "GPIO2 사건은 접수와 읽기를 거쳐 계산이 된다. 값 사용이 가능한 시점이 입력 뒤 1 ms 안이어야 한다.",
      ["GPIO2 사건", "접수와 읽기", "값 사용"]),
    scene("493 µs", "일곱 구간의 합은 493 µs다", "3절 · 모두 가정값", "시각 0",
      [["isr", "접수 함수", "73 µs에 접수"], ["read", "읽기와 계산", "493 µs 완료"], ["use", "마감 1000", "507 µs 남음"]],
      "**493 µs 완료**라서 **507 µs 남음**이 된다",
      "GPIO2 사건은 접수 함수에서 73 µs에 접수된다. 읽기와 계산까지 493 µs 완료이고 1000 µs 마감에는 507 µs 남음이다(가정).",
      ["GPIO2 사건", "접수 함수", "읽기와 계산", "493 µs 완료", "507 µs 남음"]),
    scene("두 기록", "핀의 기록과 대기 요청은 따로다", "4절 · 서로 다른 위치", "핀 비트 1",
      [["req", "대기 요청", "차례를 기다림"], ["isr", "접수 함수", "원인 확인"], ["read", "일반 작업", "읽기와 계산"]],
      "**핀 비트 1**과 **대기 요청**은 서로 다른 기록이다",
      "GPIO2 사건은 핀 비트 1로 남고 대기 요청이 따로 생긴다. 차례가 오면 접수 함수가 원인을 확인하고 일반 작업에 넘긴다.",
      ["GPIO2 사건", "핀 비트 1", "대기 요청", "접수 함수", "일반 작업"], "request"),
    scene("나눔", "함수는 20 µs만 잡고 넘긴다", "5절 · 접수와 읽기 분리", "핀 비트 1",
      [["isr", "접수 함수", "20 µs만"], ["read", "일반 작업", "거래 300 µs"], ["bad", "안에서 읽기", "320 µs 점유", "warn", true]],
      "**안에서 읽기**를 하면 함수가 **320 µs 점유**한다",
      "GPIO2 사건을 받은 접수 함수는 20 µs만 쓰고 일반 작업에 거래 300 µs를 넘긴다. 안에서 읽기를 하면 320 µs 점유가 된다.",
      ["GPIO2 사건", "접수 함수", "일반 작업", "안에서 읽기", "320 µs 점유"], "request"),
    scene("이름", "에지, NVIC, ISR, I²C로 부른다", "6절 · 실제 이름", "상승 에지",
      [["req", "NVIC", "pending"], ["isr", "ISR", "짧은 접수"], ["read", "I²C 거래", "센서 값 읽기"]],
      "**상승 에지**, **NVIC**, **ISR**이 앞 그림의 이름이다",
      "GPIO2 사건의 전압 변화는 상승 에지다. 차례를 고르는 곳은 NVIC, 짧은 접수 경로는 ISR, 센서 읽기는 I²C 거래다.",
      ["GPIO2 사건", "상승 에지", "NVIC", "ISR", "I²C 거래"], "request"),
    scene("경로", "에지 상태가 13번 요청으로 간다", "7절 · RP2040의 길", "에지 상태",
      [["irq", "IO_IRQ_BANK0", "번호 13"], ["req", "NVIC", "pending"], ["isr", "ISR", "처리 함수"]],
      "**IO_IRQ_BANK0** 신호를 **NVIC**가 pending으로 둔다",
      "GPIO2 사건은 에지 상태에 남고, 허용돼 있으면 IO_IRQ_BANK0 신호가 NVIC에 간다. 차례가 오면 ISR에 진입한다.",
      ["GPIO2 사건", "에지 상태", "IO_IRQ_BANK0", "NVIC", "ISR"], "request"),
    scene("접수", "ISR은 표시만 남기고 돌아온다", "8절 · 20 µs와 300 µs", "원인 소거",
      [["isr", "ISR", "20 µs"], ["queue", "큐 항목", "읽을 일"], ["read", "일반 작업", "I²C 300 µs"]],
      "**ISR**은 **큐 항목**을 남기고 읽기는 뒤에서 한다",
      "GPIO2 사건의 원인 소거를 마친 ISR은 읽을 일을 큐 항목으로 남긴다. I²C 300 µs는 일반 작업이 맡는다.",
      ["GPIO2 사건", "원인 소거", "ISR", "큐 항목", "일반 작업"], "request"),
    scene("켜기", "콜백 등록이 먼저, 허용이 나중이다", "9절 · SDK의 켜는 순서", "사건 비트 11",
      [["cb", "콜백 등록", "먼저"], ["irq", "허용 켜기", "핀 다음 IRQ 13"]],
      "**콜백 등록** 뒤에 **허용 켜기**가 이어진다",
      "GPIO2 사건의 상승 에지는 사건 비트 11이다. SDK는 콜백 등록을 먼저 하고 핀의 사건과 IRQ 13 순서로 허용 켜기를 한다.",
      ["GPIO2 사건", "사건 비트 11", "콜백 등록", "허용 켜기"], "request"),
    scene("전달", "비트를 지운 다음 콜백을 부른다", "10절 · 기본 처리기", "events=8",
      [["ack", "비트 소거", "0x800 쓰기"], ["cb", "콜백 호출", "callback(2,8)"]],
      "**비트 소거**가 **콜백 호출**보다 앞선다",
      "GPIO2 사건의 상태를 읽어 events=8을 얻으면 비트 소거를 먼저 한다. 0x800 쓰기 뒤에 콜백 호출이 온다.",
      ["GPIO2 사건", "events=8", "비트 소거", "0x800 쓰기", "콜백 호출"]),
    scene("여유", "접수 시각이 아니라 완료 시각을 뺀다", "11절 · 1000−493", "시각 0",
      [["isr", "접수 함수", "73 µs에 접수"], ["read", "읽기와 계산", "완료 493 µs"], ["use", "남는 시간", "507 µs"]],
      "**남는 시간**은 **완료 493 µs**를 뺀 507 µs다",
      "GPIO2 사건은 73 µs에 접수되지만 완료 493 µs까지 세어야 한다. 1000 µs에서 빼면 남는 시간은 507 µs다(가정).",
      ["GPIO2 사건", "73 µs에 접수", "완료 493 µs", "남는 시간"]),
    scene("초과", "대기만 늘어도 마감을 넘는다", "12절 · 40→600 µs", "시각 0",
      [["wait", "긴 대기", "40→600 µs", "warn"], ["read", "읽기와 계산", "완료 1053 µs"], ["use", "마감 초과", "53 µs", "warn"]],
      "**긴 대기** 하나로 **마감 초과** 53 µs가 된다",
      "GPIO2 사건의 처리 코드는 그대로인데 긴 대기가 40→600 µs가 되면 완료 1053 µs다. 마감 초과는 53 µs다(가정).",
      ["GPIO2 사건", "긴 대기", "완료 1053 µs", "마감 초과"]),
    scene("한계", "비트 하나는 횟수를 세지 못한다", "13절 · 합쳐진 에지", "에지 3번",
      [["bit", "에지 비트", "그대로 1", "warn"], ["fifo", "순번·FIFO", "모두 셀 때", "store"]],
      "**에지 3번**도 **에지 비트**는 1로 남을 수 있다",
      "GPIO2 사건이 에지 3번 겹쳐도(가정) 에지 비트는 그대로 1일 수 있다. 모두 세어야 하면 순번·FIFO 같은 다른 기록을 고려한다.",
      ["GPIO2 사건", "에지 3번", "에지 비트", "순번·FIFO"]),
  ],
};
