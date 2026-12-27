// 장면 1 overview, 2 black-box, 3 small-case, 4 close-states, 5 why-time-wait, 6 names,
// 장면 7 port-search, 8 kernel-timers, 9 listen-queues, 10 fixes, 11 conntrack, 12 triage
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/linux-tcp-time-wait-ports-backlog. 장 흐름의 "포트·대기열" 칸(C1·R2)을 확대한 그림이다.
 * 주인공은 요청 하나(C0·R0)이고, 연결이 지나는 장부를 뱀 모양으로 놓는다.
 * 숫자(600, 60초, 28,232, 36,000, 48초, 14,116, 512, 1초, 120초)는 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_linux-incidents_contract.md
 */
const ZOOM = { path: ["Cloud", "장애 좁히기", "포트·대기열"], origin: { x: 222, y: 173 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "base") => N("req", "요청 하나", role, C[0], R[0], tone);
const CONN = (role: string, tone: Tone = "base") => N("conn", "connect()", role, C[1], R[0], tone);
const POOL = (role: string, tone: Tone = "store") => N("pool", "포트 28,232", role, C[1], R[1], tone);
const TW = (role: string, tone: Tone = "store") => N("tw", "TIME_WAIT", role, C[0], R[1], tone);
const SRV = (role: string, tone: Tone = "base") => N("srv", "서버 8080", role, C[0], R[2], tone);
const ACC = (role: string, tone: Tone = "store") => N("acc", "accept 줄", role, C[1], R[2], tone);
const CT = (role: string, tone: Tone = "store") => N("ct", "conntrack", role, C[1], R[3], tone);
const CMD = (role: string, tone: Tone = "accent") => N("cmd", "ss·nstat", role, C[0], R[3], tone);

const CHAIN: readonly ShortEdge[] = [
  { from: "req", to: "conn" },
  { from: "conn", to: "pool" },
  { from: "pool", to: "tw" },
  { from: "tw", to: "srv" },
  { from: "srv", to: "acc" },
  { from: "acc", to: "ct" },
  { from: "ct", to: "cmd" },
];
const chain = (nodes: readonly ShortNode[]) => CHAIN.filter((e) => nodes.some((n) => n.id === e.from) && nodes.some((n) => n.id === e.to));
const view = (nodes: readonly ShortNode[], highlight: readonly string[], extra: { marks?: ShortExplainerSpec["scenes"][number]["diagram"]["marks"]; pulse?: [string, string] } = {}) => ({
  nodes,
  edges: chain(nodes),
  pulses: extra.pulse ? [{ from: extra.pulse[0], to: extra.pulse[1], kind: "request" as const }] : undefined,
  marks: extra.marks,
  zoom: ZOOM,
  highlight,
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-tcp-ports",
  tag: "포트·대기열",
  question: "새 연결은 왜 안 열릴까?",
  scenes: [
    {
      label: "증상",
      title: "CPU는 한가한데 새 연결이 열리지 않는다",
      subtitle: "1절 · 증상",
      diagram: view([REQ("새 연결 필요"), CONN("48초째 실패", "warn"), SRV("upstream")], ["conn"], { pulse: ["req", "conn"] }),
      takeaway: "**요청 하나**마다 새 연결을 열면 **48초**째에 막힌다",
      narration: "(가정) API 서버가 요청 하나마다 새 연결을 초당 600개씩 연다. CPU와 메모리는 남는데 48초째부터 connect()가 실패한다.",
      mentions: ["요청 하나", "connect()", "48초"],
    },
    {
      label: "네 값",
      title: "연결 하나는 주소 네 값의 묶음이다",
      subtitle: "2절 · 4-tuple",
      diagram: view([REQ("새 연결 필요"), CONN("출발 포트", "accent"), SRV("목적지")], ["conn", "srv"], { marks: [{ x: 66, y: 99, text: "4-tuple", anchor: "middle" }] }),
      takeaway: "**4-tuple** 가운데 클라이언트가 고르는 값은 **출발 포트**뿐이다",
      narration: "커널은 연결을 출발 IP·출발 포트·목적 IP·목적 포트로 찾는다. 이 4-tuple에서 connect()가 고르는 값은 출발 포트 하나다.",
      mentions: ["4-tuple", "connect()", "출발 포트"],
    },
    {
      label: "장부",
      title: "60초 동안 붙잡으면 36,000칸이 필요하다",
      subtitle: "3절 · 작은 사례(가정)",
      diagram: view([REQ("초당 600개"), CONN("출발 포트"), POOL("48초에 소진", "warn"), TW("60초 붙잡음", "accent")], ["pool", "tw"], { pulse: ["conn", "pool"] }),
      takeaway: "**TIME_WAIT**가 60초 붙잡아 **포트 28,232**개가 바닥난다",
      narration: "600개씩 60초면 36,000칸이 필요하지만 기본 범위는 포트 28,232개다. TIME_WAIT로 묶인 칸은 60초 전에는 풀리지 않는다.",
      mentions: ["TIME_WAIT", "포트 28,232", "600개"],
    },
    {
      label: "종료",
      title: "먼저 끊은 쪽만 마지막에 남는다",
      subtitle: "4절 · 종료 handshake",
      diagram: view([REQ("응답 받음"), CONN("먼저 close()"), POOL("포트 1칸"), TW("먼저 끊은 쪽", "accent"), SRV("바로 CLOSED")], ["tw", "srv"], { pulse: ["srv", "tw"] }),
      takeaway: "**TIME_WAIT**는 FIN을 먼저 보낸 클라이언트에 남는다",
      narration: "FIN과 ACK가 방향마다 오간 뒤 서버 8080 쪽 연결은 바로 CLOSED가 되고, 먼저 끊은 클라이언트만 TIME_WAIT에 들어간다.",
      mentions: ["TIME_WAIT", "서버 8080", "CLOSED"],
    },
    {
      label: "이유",
      title: "잃어버린 ACK와 늦은 segment를 위한 60초",
      subtitle: "5절 · 남기는 이유",
      diagram: view([REQ("응답 받음"), CONN("재사용 늦춤"), POOL("포트 1칸"), TW("ACK 다시 보냄", "accent"), SRV("FIN 재전송")], ["tw", "srv"], { pulse: ["tw", "srv"] }),
      takeaway: "**TIME_WAIT**는 마지막 ACK를 다시 보내고 재사용을 늦춘다",
      narration: "마지막 ACK가 사라지면 FIN 재전송이 오고, TIME_WAIT가 있어야 ACK를 다시 보낸다. 같은 주소의 옛 segment가 새 연결에 섞이는 일도 막는다.",
      mentions: ["TIME_WAIT", "FIN 재전송", "ACK"],
    },
    {
      label: "이름",
      title: "묶인 수는 초당 여는 수 곱하기 60초",
      subtitle: "6절 · 이름과 식",
      diagram: view([REQ("초당 λ개"), CONN("포트 요청"), POOL("임시 포트 풀", "accent"), TW("λ × 60초", "accent"), SRV("목적지")], ["pool", "tw"], { marks: [{ x: 66, y: 62, text: "EADDRNOTAVAIL", anchor: "middle", tone: "warn" }] }),
      takeaway: "**λ × 60초**가 풀을 넘으면 **EADDRNOTAVAIL**이 난다",
      narration: "자동으로 받는 임시 포트 풀이 상한이다. TIME_WAIT에 쌓이는 수는 λ × 60초이고, 포트를 못 찾은 connect()는 EADDRNOTAVAIL을 받는다.",
      mentions: ["λ × 60초", "임시 포트", "EADDRNOTAVAIL"],
    },
    {
      label: "찾기",
      title: "짝수 포트를 다 훑고 나서 홀수로 간다",
      subtitle: "7절 · 포트 순회",
      diagram: view([REQ("새 연결 필요"), CONN("짝수부터", "accent"), POOL("홀수는 뒤에", "accent"), TW("겹치면 건너뜀"), SRV("목적지")], ["conn", "pool"], { pulse: ["conn", "pool"] }),
      takeaway: "**짝수부터** 훑어 4-tuple이 겹치지 않는 첫 포트를 고른다",
      narration: "connect()는 시작 위치를 hash로 정해 짝수부터 훑는다. 같은 4-tuple의 TIME_WAIT가 있으면 재사용 판정을 통과해야 넘겨받는다.",
      mentions: ["짝수부터", "connect()", "TIME_WAIT"],
    },
    {
      label: "타이머",
      title: "tcp_fin_timeout은 다른 상태의 시간이다",
      subtitle: "8절 · 커널 원문",
      diagram: view([REQ("응답 받음"), CONN("먼저 close()"), POOL("포트 1칸"), TW("상수 60초", "accent"), SRV("FIN 보냄")], ["tw"], { marks: [{ x: 66, y: 62, text: "FIN_WAIT_2 별도", anchor: "middle" }] }),
      takeaway: "설정을 낮춰도 **TIME_WAIT**는 **상수 60초** 그대로다",
      narration: "tcp_fin_timeout은 FIN_WAIT_2에서 기다리는 시간만 정한다. TIME_WAIT는 컴파일된 상수 60초라 sysctl로 바뀌지 않는다.",
      mentions: ["TIME_WAIT", "상수 60초", "FIN_WAIT_2"],
    },
    {
      label: "대기열",
      title: "받는 쪽 줄이 차면 SYN이 조용히 버려진다",
      subtitle: "9절 · listen 대기열(가정)",
      diagram: view([REQ("1초 늦음", "warn"), CONN("SYN 다시"), POOL("출발 포트"), TW("클라이언트 쪽"), SRV("listen 511"), ACC("512칸 가득", "warn")], ["acc", "srv"], { pulse: ["srv", "acc"] }),
      takeaway: "**accept 줄**이 차면 SYN을 버려 **1초**를 잃는다",
      narration: "(가정) accept()가 1초 멈추면 accept 줄 512칸이 차고 뒤에 온 SYN은 버려진다. 클라이언트는 1초 뒤에야 SYN을 다시 보낸다.",
      mentions: ["accept 줄", "512칸", "SYN"],
    },
    {
      label: "해법",
      title: "식의 네 자리 가운데 어디를 바꾸나",
      subtitle: "10절 · 해법과 비용",
      diagram: view([REQ("600개/초"), CONN("연결 재사용", "accent"), POOL("범위 확장", "accent"), TW("tw_reuse", "accent"), SRV("목적지 분산", "accent"), ACC("별도 확인")], ["conn", "srv"]),
      takeaway: "**연결 재사용**은 여는 수를 줄이고 나머지는 상한을 올린다",
      narration: "연결 재사용은 초당 여는 수를 줄인다. 목적지 분산, 범위 확장, tw_reuse는 상한을 올리는 대신 저마다 다른 비용과 조건이 붙는다.",
      mentions: ["연결 재사용", "목적지 분산", "범위 확장", "tw_reuse"],
    },
    {
      label: "NAT",
      title: "중간에 NAT가 있으면 장부가 하나 더 생긴다",
      subtitle: "11절 · conntrack",
      diagram: view([REQ("NAT 통과"), CONN("연결 요청"), POOL("출발 포트"), TW("60초"), SRV("목적지"), ACC("accept 대기"), CT("120초 남음", "accent")], ["ct"], { pulse: ["acc", "ct"] }),
      takeaway: "**conntrack**은 TIME_WAIT 항목을 **120초** 동안 들고 있다",
      narration: "NAT 호스트는 연결마다 conntrack 항목을 만든다. 이 장부의 TIME_WAIT 기본값은 120초이고, 상한에 닿으면 새 packet이 버려질 수 있다.",
      mentions: ["conntrack", "120초", "TIME_WAIT"],
    },
    {
      label: "판정",
      title: "오류인지 지연인지에서 갈라 들어간다",
      subtitle: "12절 · 좁히는 순서",
      diagram: view([REQ("오류? 지연?"), CONN("오류 쪽"), POOL("목적지 분포"), TW("개수 세기"), SRV("지연 쪽"), ACC("Recv-Q"), CT("table full"), CMD("어느 장부?")], ["cmd"], { pulse: ["ct", "cmd"] }),
      takeaway: "**ss·nstat**로 어느 장부가 찼는지 가른 뒤에 설정을 바꾼다",
      narration: "connect() 오류면 TIME_WAIT 분포를, 서버 지연이면 accept 줄의 Recv-Q와 누적 counter를 ss·nstat로 본다. dmesg도 함께 확인한다.",
      mentions: ["ss·nstat", "accept 줄", "Recv-Q", "TIME_WAIT"],
    },
    {
      label: "예상",
      title: "조건을 하나 바꾸면 어느 장부가 먼저 찰까?",
      subtitle: "13절 · 복습 문제",
      diagram: view([REQ("다음 사례", "muted"), CONN("연결 수 변경", "accent"), POOL("출발 포트"), TW("60초"), SRV("목적지"), ACC("accept 대기"), CT("conntrack"), CMD("어느 장부?")], ["conn", "cmd"], { pulse: ["conn", "cmd"] }),
      takeaway: "**연결 수**를 바꿔 어느 장부가 먼저 차는지 예상한다",
      narration: "여는 연결 수나 목적지 수를 바꾸면 출발 포트, accept 줄, conntrack 가운데 어느 장부가 먼저 차는지 계산해 본다.",
      mentions: ["연결 수", "출발 포트", "accept 줄", "conntrack"],
    },
  ],
};
