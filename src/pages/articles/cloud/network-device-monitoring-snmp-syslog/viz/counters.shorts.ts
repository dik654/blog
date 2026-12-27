import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수와 도우미는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "./grow.ts";

/**
 * 본문 대응: counter-rate(두 표본으로 속도) → counter-wrap(32비트 한 바퀴) → thresholds(선 긋기)
 *           → microburst(평균 30%의 드롭) → four-numbers(대역폭·처리량·지연·지터).
 * 숫자: 20억 → 132.5억 바이트(가정), 차이 112.5억 × 8 = 900억 비트 ÷ 300초 = 300 Mbps = 1G의 30%.
 *       2^32바이트 = 약 42.9억 바이트 = 343.6억 비트 → 1G에서 34초, 100M에서 5.7분(RFC 2863), 2^64바이트는 100G에서 약 46년.
 *       3G 유입 − 1G 유출 = 2G × 10ms = 2,000만 비트 = 2.5 MB, 버퍼 1 MB(가정) → 1.5 MB 버림.
 *       지연 20·22·20·45ms(가정) → 이웃 차이 2·2·25ms.
 */

// ── b. 두 표본으로 속도 ──────────────────────────────────────────
const RATE_NODES: readonly ShortNode[] = [
  { id: "t0", label: "10:00 표본", role: "20억 바이트", x: C[0], y: R[0] },
  { id: "t1", label: "10:05 표본", role: "132.5억 바이트", x: C[0], y: R[1] },
  { id: "diff", label: "차이", role: "112.5억 바이트", x: C[1], y: R[1], tone: "store" },
  { id: "bits", label: "× 8", role: "900억 비트", x: C[1], y: R[2] },
  { id: "rate", label: "÷ 300초", role: "300 Mbps", x: C[1], y: R[3], tone: "accent" },
  { id: "util", label: "사용률", role: "1G의 30%", x: C[0], y: R[3], tone: "accent" },
];
const RATE_EDGES: readonly ShortEdge[] = [
  { from: "t0", to: "t1", label: "5분 뒤" },
  { from: "t1", to: "diff" },
  { from: "diff", to: "bits" },
  { from: "bits", to: "rate" },
  { from: "rate", to: "util" },
];

export const RATE_SHORT: ShortExplainerSpec = {
  id: "netwatch-rate",
  tag: "속도 계산",
  question: "카운터에서 속도를 어떻게 구할까?",
  scenes: [
    {
      label: "두 표본",
      title: "같은 카운터를 두 번 읽는다",
      subtitle: "받은 바이트 수는 켜진 뒤로 쌓인 누적값이다",
      diagram: grow(RATE_NODES, RATE_EDGES, 2, {
        pulses: [{ from: "t0", to: "t1", kind: "payload" }],
      }),
      takeaway: "5분 뒤 다시 읽으니 **20억 → 132.5억 바이트**",
      footnote: "두 표본의 값은 계산을 보이기 위한 가정이다",
      narration: "10:00 표본은 20억 바이트였고, 5분 뒤 10:05 표본은 132.5억 바이트다. 둘 다 장비가 켜진 뒤로 쌓인 값이다.",
      mentions: ["10:00 표본", "20억 바이트", "5분 뒤", "10:05 표본", "132.5억 바이트"],
    },
    {
      label: "빼기",
      title: "뒤 값에서 앞 값을 뺀다",
      subtitle: "그 5분 동안 지나간 양만 남는다",
      diagram: grow(RATE_NODES, RATE_EDGES, 3, {
        pulses: [{ from: "t1", to: "diff", kind: "payload" }],
      }),
      takeaway: "차이 **112.5억 바이트**가 5분 동안 받은 양이다",
      narration: "10:05 표본에서 10:00 표본을 빼면 차이는 112.5억 바이트, 그 사이에 실제로 받은 양이다.",
      mentions: ["10:05 표본", "10:00 표본", "차이", "112.5억 바이트"],
    },
    {
      label: "비트로",
      title: "바이트를 비트로 바꾼다",
      subtitle: "선의 속도는 초당 비트로 말하기 때문이다",
      diagram: grow(RATE_NODES, RATE_EDGES, 4, {
        pulses: [{ from: "diff", to: "bits", kind: "payload" }],
      }),
      takeaway: "112.5억 바이트 **× 8 = 900억 비트**",
      narration: "카운터는 바이트로 세고 선의 속도는 비트로 말한다. 차이에 × 8을 하면 900억 비트가 된다.",
      mentions: ["차이", "× 8", "900억 비트"],
    },
    {
      label: "시간으로",
      title: "지나간 시간으로 나눈다",
      subtitle: "5분은 300초다",
      diagram: grow(RATE_NODES, RATE_EDGES, 5, {
        pulses: [{ from: "bits", to: "rate", kind: "payload" }],
      }),
      takeaway: "900억 비트 **÷ 300초 = 300 Mbps**",
      narration: "900억 비트를 ÷ 300초 하면 초당 3억 비트, 곧 300 Mbps다. 이 값은 5분 동안의 평균이다.",
      mentions: ["900억 비트", "÷ 300초", "300 Mbps"],
    },
    {
      label: "사용률",
      title: "선의 속도와 견주면 사용률",
      subtitle: "1 Gbps 포트에서 300 Mbps",
      diagram: grow(RATE_NODES, RATE_EDGES, 6, {
        pulses: [{ from: "rate", to: "util", kind: "payload" }],
      }),
      takeaway: "사용률은 **1G의 30%**: 그래프의 한 점이 이렇게 나온다",
      narration: "300 Mbps를 포트 속도 1G로 나누면 사용률은 1G의 30%다. 그래프의 점 하나가 이 계산 한 번이다.",
      mentions: ["300 Mbps", "사용률", "1G의 30%"],
    },
  ],
};

// ── c. 32비트 카운터의 한 바퀴 ───────────────────────────────────
const WRAP_NODES: readonly ShortNode[] = [
  { id: "max", label: "32비트 상한", role: "42.9억 바이트", x: C[0], y: R[0] },
  { id: "fast", label: "1G 가득", role: "34초에 한 바퀴", x: C[0], y: R[1], tone: "warn" },
  { id: "slow", label: "100M 가득", role: "5.7분에 한 바퀴", x: C[1], y: R[1] },
  { id: "poll", label: "5분 주기", role: "8바퀴를 못 봄", x: C[0], y: R[2], tone: "warn" },
  { id: "hc", label: "64비트", role: "100G도 46년", x: C[1], y: R[2], tone: "store" },
];
const WRAP_EDGES: readonly ShortEdge[] = [
  { from: "max", to: "fast" },
  { from: "max", to: "slow" },
  { from: "fast", to: "poll" },
  { from: "poll", to: "hc" },
];

export const WRAP_SHORT: ShortExplainerSpec = {
  id: "netwatch-wrap",
  tag: "32·64비트",
  question: "빠른 선에서 왜 속도가 틀릴까?",
  scenes: [
    {
      label: "한 바퀴",
      title: "32비트 칸은 끝까지 차면 0으로 돈다",
      subtitle: "자동차 주행 거리계가 한 바퀴 도는 것과 같다",
      diagram: grow(WRAP_NODES, WRAP_EDGES, 2),
      takeaway: "1G 가득이면 32비트 상한까지 **34초에 한 바퀴**",
      narration: "32비트 상한은 42.9억 바이트라서, 1G 가득으로 받으면 34초에 한 바퀴를 돌아 다시 0부터 센다.",
      mentions: ["32비트 상한", "42.9억 바이트", "1G 가득", "34초에 한 바퀴"],
    },
    {
      label: "느린 선",
      title: "느린 선에서는 문제가 안 보였다",
      subtitle: "이 카운터가 정해진 시절의 속도다",
      diagram: grow(WRAP_NODES, WRAP_EDGES, 3),
      takeaway: "100M 가득이어도 **5.7분에 한 바퀴**라 5분마다 읽으면 버틴다",
      narration: "100M 가득이면 5.7분에 한 바퀴다. 5분마다 읽으면 한 바퀴를 넘지 않으니 차이를 바로잡을 수 있다.",
      mentions: ["100M 가득", "5.7분에 한 바퀴"],
    },
    {
      label: "놓친 바퀴",
      title: "1G에서 5분 주기는 바퀴를 놓친다",
      subtitle: "몇 바퀴 돌았는지는 두 값만으로 알 수 없다",
      diagram: grow(WRAP_NODES, WRAP_EDGES, 4),
      takeaway: "5분 주기 사이의 **8바퀴를** 못 봐서 속도가 훨씬 낮게 나온다",
      narration: "1G 가득이면 5분 주기 한 번 사이에 여덟 번 넘게 돈다. 감시 서버는 지나간 8바퀴를 보지 못한 채 마지막 한 바퀴 안의 차이만 계산하니 속도가 실제보다 훨씬 낮게 나온다.",
      mentions: ["1G 가득", "5분 주기", "8바퀴를"],
    },
    {
      label: "64비트",
      title: "그래서 64비트 카운터를 읽는다",
      subtitle: "같은 값을 더 넓은 칸에 세는 별도 항목이다",
      diagram: grow(WRAP_NODES, WRAP_EDGES, 5),
      takeaway: "64비트 카운터는 **100G도 46년**이 걸려야 한 바퀴다",
      footnote: "IF-MIB의 ifHCInOctets·ifHCOutOctets가 64비트 항목이다",
      narration: "64비트 카운터는 100G도 46년을 가득 받아야 한 바퀴다. 빠른 포트는 5분 주기를 줄이는 대신 이 항목을 읽는다.",
      mentions: ["64비트", "100G도 46년", "5분 주기"],
    },
  ],
};

// ── g. 임계치 ───────────────────────────────────────────────────
const THR_NODES: readonly ShortNode[] = [
  { id: "val", label: "지금 값", role: "사용률 30%", x: C[0], y: R[0] },
  { id: "base", label: "평소 범위", role: "20~35%", x: C[0], y: R[1], tone: "store" },
  { id: "line", label: "임계치", role: "80%가 10분", x: C[0], y: R[2], tone: "warn" },
  { id: "page", label: "호출", role: "지금 조치할 것", x: C[1], y: R[2], tone: "accent" },
  { id: "dash", label: "대시보드", role: "기록만 남김", x: C[1], y: R[1], tone: "muted" },
];
const THR_EDGES: readonly ShortEdge[] = [
  { from: "val", to: "base" },
  { from: "base", to: "line" },
  { from: "line", to: "page" },
  { from: "base", to: "dash" },
];

export const THRESHOLD_SHORT: ShortExplainerSpec = {
  id: "netwatch-threshold",
  tag: "임계치",
  question: "선은 어디에 긋고 누가 받을까?",
  scenes: [
    {
      label: "평소",
      title: "먼저 평소 범위를 안다",
      subtitle: "선은 평소 값에서 떨어진 곳에 긋는다",
      diagram: grow(THR_NODES, THR_EDGES, 2),
      takeaway: "지금 값 30%는 평소 범위 **20~35%** 안이다",
      footnote: "평소 범위와 선의 숫자는 예로 든 가정이다",
      narration: "지금 값은 사용률 30%다. 몇 주 치 기록으로 본 평소 범위가 20~35%라면 정상이다.",
      mentions: ["지금 값", "사용률 30%", "평소 범위", "20~35%"],
    },
    {
      label: "선",
      title: "값과 지속 시간을 함께 정한다",
      subtitle: "한 번 튄 값에 울리면 경보가 믿음을 잃는다",
      diagram: grow(THR_NODES, THR_EDGES, 3),
      takeaway: "임계치는 **80%가 10분**처럼 값과 시간을 묶는다",
      narration: "임계치는 평소 범위 위에 긋되, 80%가 10분 이어질 때처럼 지속 시간을 함께 정한다.",
      mentions: ["임계치", "평소 범위", "80%가 10분"],
    },
    {
      label: "호출",
      title: "사람을 부를 것은 좁게 고른다",
      subtitle: "받은 사람이 바로 할 일이 있어야 한다",
      diagram: grow(THR_NODES, THR_EDGES, 4),
      takeaway: "임계치를 넘은 것 중 **지금 조치할 것**만 호출한다",
      narration: "임계치를 넘은 것 가운데 지금 조치할 것만 호출로 보낸다. 링크 끊김, 전원 한쪽 꺼짐, 오류 급증이 여기에 든다.",
      mentions: ["임계치", "호출", "지금 조치할 것"],
    },
    {
      label: "나머지",
      title: "나머지는 보이는 곳에 둔다",
      subtitle: "버리는 것이 아니라 깨우지 않는 것이다",
      diagram: grow(THR_NODES, THR_EDGES, 5),
      takeaway: "평소 범위를 벗어났지만 급하지 않으면 **대시보드**에 둔다",
      narration: "평소 범위를 조금 벗어났지만 급하지 않은 값은 대시보드에 두고 기록만 남겼다가, 정기 점검 때 지난 값과 견준다.",
      mentions: ["평소 범위", "대시보드", "기록만"],
    },
  ],
};

// ── h. 평균 30%의 드롭 ───────────────────────────────────────────
const BURST_NODES: readonly ShortNode[] = [
  { id: "a", label: "서버 A", role: "1G로 보냄", x: C[0], y: R[0] },
  { id: "b", label: "서버 B", role: "1G로 보냄", x: C[0], y: R[1] },
  { id: "c", label: "서버 C", role: "1G로 보냄", x: C[0], y: R[2] },
  { id: "out", label: "나가는 포트", role: "1G만 나감", x: C[1], y: R[1], tone: "accent" },
  { id: "buf", label: "버퍼", role: "1 MB까지 담음", x: C[1], y: R[2], tone: "store" },
  { id: "drop", label: "버림", role: "1.5 MB", x: C[1], y: R[3], tone: "warn" },
  { id: "avg", label: "5분 평균", role: "30%로 보임", x: C[1], y: R[0], tone: "muted" },
  { id: "crc", label: "CRC 오류", role: "케이블·광 모듈", x: C[0], y: R[3], tone: "warn" },
];
const BURST_EDGES: readonly ShortEdge[] = [
  { from: "a", to: "out" },
  { from: "b", to: "out" },
  { from: "c", to: "out" },
  { from: "out", to: "buf" },
  { from: "buf", to: "drop" },
  { from: "avg", to: "out", dir: "none", dashed: true },
];

export const BURST_SHORT: ShortExplainerSpec = {
  id: "netwatch-burst",
  tag: "평균 아래 드롭",
  question: "30%인데 왜 버려질까?",
  scenes: [
    {
      label: "몰림",
      title: "세 서버가 같은 순간에 보낸다",
      subtitle: "10밀리초 동안 한 포트로 몰린다",
      diagram: grow(BURST_NODES, BURST_EDGES, 4, {
        pulses: [
          { from: "a", to: "out", kind: "payload" },
          { from: "b", to: "out", kind: "payload" },
          { from: "c", to: "out", kind: "payload" },
        ],
        highlight: ["out"],
      }),
      takeaway: "들어오는 것은 3G, 나가는 포트는 **1G만** 내보낸다",
      narration: "서버 A, 서버 B, 서버 C가 같은 순간에 각자 1G로 보내 3G가 한곳에 몰리는데, 나가는 포트는 1G만 내보낼 수 있다.",
      mentions: ["서버 A", "서버 B", "서버 C", "1G로", "나가는 포트", "1G만"],
    },
    {
      label: "버퍼",
      title: "넘치는 만큼은 버퍼에 줄을 선다",
      subtitle: "초당 2G가 10밀리초 동안 남는다",
      diagram: grow(BURST_NODES, BURST_EDGES, 5, {
        pulses: [{ from: "out", to: "buf", kind: "payload" }],
        marks: [{ x: 234, y: 136, text: "2.5 MB", tone: "accent", anchor: "start" }],
      }),
      takeaway: "남는 2G × 10ms = **2.5 MB**가 버퍼로 간다",
      footnote: "2G × 0.01초 = 2,000만 비트 = 2.5 MB. 버퍼 1 MB는 가정",
      narration: "나가는 포트가 못 내보낸 2.5 MB는 버퍼에서 차례를 기다리는데, 이 버퍼는 1 MB까지 담는다.",
      mentions: ["나가는 포트", "2.5 MB", "버퍼", "1 MB까지"],
    },
    {
      label: "버림",
      title: "버퍼를 넘은 것은 사라진다",
      subtitle: "나가는 쪽 드롭 카운터가 오른다",
      diagram: grow(BURST_NODES, BURST_EDGES, 6, {
        pulses: [{ from: "buf", to: "drop", kind: "payload" }],
      }),
      takeaway: "2.5 MB − 1 MB = **1.5 MB**가 버려진다",
      narration: "버퍼가 담지 못한 1.5 MB는 버려진다. 보낸 쪽은 한참 뒤에야 잃은 것을 알고 다시 보낸다.",
      mentions: ["버퍼", "1.5 MB"],
    },
    {
      label: "평균",
      title: "5분 평균에는 흔적이 없다",
      subtitle: "10밀리초는 300초의 3만분의 1이다",
      diagram: grow(BURST_NODES, BURST_EDGES, 7),
      takeaway: "같은 포트의 5분 평균은 여전히 **30%**로 보인다",
      narration: "나가는 포트의 5분 평균은 여전히 30%로 보인다. 짧은 몰림은 긴 평균에 묻히니 사용률 그래프만으로는 드롭을 설명할 수 없다.",
      mentions: ["나가는 포트", "5분 평균", "30%로"],
    },
    {
      label: "다른 원인",
      title: "들어오는 쪽 오류는 다른 이야기",
      subtitle: "카운터 이름부터 가른다",
      diagram: grow(BURST_NODES, BURST_EDGES, 8),
      takeaway: "버림이 아니라 **CRC 오류**가 오르면 케이블·광 모듈이다",
      narration: "오르는 것이 버림이 아니라 CRC 오류라면 몰림과 상관없이 케이블·광 모듈 같은 물리 쪽을 본다.",
      mentions: ["버림", "CRC 오류", "케이블·광 모듈"],
    },
  ],
};

// ── i. 네 숫자 ──────────────────────────────────────────────────
const FOUR_NODES: readonly ShortNode[] = [
  { id: "bw", label: "대역폭", role: "선의 상한 1G", x: C[0], y: R[0] },
  { id: "tp", label: "처리량", role: "실제 300 Mbps", x: C[0], y: R[1], tone: "accent" },
  { id: "lat", label: "지연", role: "20·22·20·45ms", x: C[1], y: R[0] },
  { id: "jit", label: "지터", role: "차이 2·2·25ms", x: C[1], y: R[1], tone: "warn" },
  { id: "bulk", label: "파일 전송", role: "처리량에 민감", x: C[0], y: R[2], tone: "muted" },
  { id: "call", label: "음성 통화", role: "지터에 민감", x: C[1], y: R[2], tone: "muted" },
];
const FOUR_EDGES: readonly ShortEdge[] = [
  { from: "bw", to: "tp" },
  { from: "lat", to: "jit" },
  { from: "tp", to: "bulk" },
  { from: "jit", to: "call" },
];

export const FOUR_SHORT: ShortExplainerSpec = {
  id: "netwatch-four",
  tag: "네 숫자",
  question: "네 숫자는 각각 무엇을 잴까?",
  scenes: [
    {
      label: "상한과 실제",
      title: "대역폭은 상한, 처리량은 실제",
      subtitle: "1G 선이라고 1G가 나오지는 않는다",
      diagram: grow(FOUR_NODES, FOUR_EDGES, 2),
      takeaway: "대역폭은 **선의 상한**, 처리량은 **실제로 옮긴 속도**",
      narration: "대역폭은 선의 상한 1G처럼 낼 수 있는 최대이고, 처리량은 실제 300 Mbps처럼 그 시간에 정말로 옮긴 양이다.",
      mentions: ["대역폭", "선의 상한 1G", "처리량", "실제 300 Mbps"],
    },
    {
      label: "지연",
      title: "지연은 패킷 하나가 걸린 시간",
      subtitle: "양이 아니라 시간을 잰다",
      diagram: grow(FOUR_NODES, FOUR_EDGES, 3),
      takeaway: "지연은 패킷마다 다르다: **20·22·20·45ms**",
      footnote: "네 패킷의 지연 값은 가정이다",
      narration: "지연은 패킷 하나가 도착하기까지 걸린 시간이다. 패킷 네 개가 20·22·20·45ms로 저마다 다르게 걸렸다.",
      mentions: ["지연", "20·22·20·45ms"],
    },
    {
      label: "지터",
      title: "지터는 지연이 흔들린 폭",
      subtitle: "이웃한 패킷끼리 지연을 뺀다",
      diagram: grow(FOUR_NODES, FOUR_EDGES, 4),
      takeaway: "지터는 이웃한 지연의 **차이 2·2·25ms**다",
      narration: "지터는 이웃한 패킷의 지연을 서로 뺀 값이다. 차이 2·2·25ms에서 마지막 25가 튄 순간이다.",
      mentions: ["지터", "지연", "차이 2·2·25ms"],
    },
    {
      label: "양이 중요",
      title: "큰 파일은 처리량이 좌우한다",
      subtitle: "조금 늦어도 다 오면 된다",
      diagram: grow(FOUR_NODES, FOUR_EDGES, 5),
      takeaway: "파일 전송은 **처리량에 민감**하다",
      narration: "파일 전송은 처리량에 민감하다. 패킷 하나가 조금 늦는 것은 괜찮고, 정해진 시간에 얼마나 옮겼는지가 중요하다.",
      mentions: ["파일 전송", "처리량에 민감"],
    },
    {
      label: "때가 중요",
      title: "통화는 지터가 좌우한다",
      subtitle: "늦게 온 소리는 쓸 수 없다",
      diagram: grow(FOUR_NODES, FOUR_EDGES, 6),
      takeaway: "음성 통화는 대역폭이 남아도 **지터에 민감**하다",
      narration: "음성 통화는 지터에 민감하다. 대역폭이 넉넉해도 지연이 흔들리면 소리가 끊긴다.",
      mentions: ["음성 통화", "지터에 민감", "대역폭", "지연"],
    },
  ],
};
