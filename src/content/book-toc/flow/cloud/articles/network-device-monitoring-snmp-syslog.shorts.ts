// 장면 1 overview, 장면 2 baseline, 장면 3 counter-rate, 장면 4 counter-wrap, 장면 5 snmp, 장면 6 snmp-versions, 장면 7 syslog,
// 장면 8 thresholds, 장면 9 microburst, 장면 10 four-numbers, 장면 11 commands, 장면 12 failure-trace, 장면 13 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/network-device-monitoring-snmp-syslog. 장 흐름의 "장비 감시" 칸(C0·R1)을 확대한 그림이다.
 * 장의 주인공 "요청 하나"가 지나가는 1G 선 하나를 끝까지 따라간다. 받는 것은 장비의 카운터, 넘기는 것은 평소와 달라진 값과 시각이다.
 * 숫자(30%, 4,620, 120, 20억, 132.5억, 34초, 161·162, <187>, 80%·10분, 1.5 MB, 2·2·25ms, 18,342, 14:30, 10밀리초)는 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_servers-into-operation_contract.md
 */
const ZOOM = { path: ["Cloud", "서버 운영", "장비 감시"], origin: { x: 66, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role = "1G 선을 지남") => N("req", "요청 하나", role, C[0], R[0], "muted");
const PORT = (role: string, tone: Tone = "base") => N("port", "1G 포트", role, C[1], R[0], tone);
const LOCK = (role: string, tone: Tone = "base") => N("lock", "v3 계정", role, C[0], R[1], tone);
const LOG = (role: string, tone: Tone = "store") => N("log", "로그 서버", role, C[0], R[1], tone);
const MON = (role: string, tone: Tone = "base") => N("mon", "감시 서버", role, C[1], R[1], tone);
const PAST = (role: string, tone: Tone = "store") => N("past", "지난 값", role, C[0], R[2], tone);
const RATE = (role: string, tone: Tone = "base") => N("rate", "평균 속도", role, C[1], R[2], tone);
const THR = (role: string, tone: Tone = "warn") => N("thr", "임계치", role, C[0], R[3], tone);
const DROP = (role: string, tone: Tone = "warn") => N("drop", "버린 패킷", role, C[1], R[3], tone);
const FOUR = (role: string, tone: Tone = "base") => N("four", "네 숫자", role, C[0], R[3], tone);
const BLIND = (role: string, tone: Tone = "warn") => N("blind", "못 보는 것", role, C[1], R[3], tone);

const E_REQ: ShortEdge = { from: "req", to: "port" };
const E_ASK: ShortEdge = { from: "mon", to: "port", dir: "both" };
const E_RATE: ShortEdge = { from: "mon", to: "rate" };
const E_PAST: ShortEdge = { from: "rate", to: "past", dir: "none" };
const E_THR: ShortEdge = { from: "past", to: "thr" };
const req = (from: string, to: string) => ({ from, to, kind: "request" as const });
const load = (from: string, to: string) => ({ from, to, kind: "payload" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-netwatch",
  tag: "장비 감시",
  question: "달라진 걸 어떻게 알까?",
  scenes: [
    {
      label: "신고",
      title: "느리다는데 어제 값이 없다",
      subtitle: "1절 · 문제",
      diagram: {
        nodes: [REQ("느리다는 신고"), PORT("30%·오류 4,620", "accent"), PAST("적어 둔 것 없음", "warn")],
        edges: [E_REQ],
        pulses: [req("req", "port")],
        zoom: ZOOM,
        highlight: ["port"],
      },
      takeaway: "**1G 포트**의 숫자는 **지난 값**이 있어야 읽힌다",
      narration: "요청 하나가 느리다는 신고가 온다. 1G 포트에는 30%·오류 4,620이 있지만 지난 값이 없어 평소와 같은지 알 수 없다.",
      mentions: ["요청 하나", "1G 포트", "30%·오류 4,620", "지난 값"],
    },
    {
      label: "점검",
      title: "항목을 적고 지난 값과 견준다",
      subtitle: "2절 · 지난 점검",
      diagram: {
        nodes: [REQ(), PORT("CRC 4,620", "accent"), PAST("CRC 120", "accent")],
        edges: [E_REQ],
        zoom: ZOOM,
        highlight: ["past"],
      },
      takeaway: "**지난 값** CRC 120과의 차이가 신호다",
      narration: "지난 값이 CRC 120이었다면 1G 포트의 CRC 4,620은 7일 사이에 늘어난 것이다(가정).",
      mentions: ["지난 값", "CRC 120", "1G 포트", "CRC 4,620"],
    },
    {
      label: "속도",
      title: "두 번 읽어 빼면 속도가 된다",
      subtitle: "3절 · 카운터 계산",
      diagram: {
        nodes: [REQ(), PORT("받은 바이트 누적"), MON("5분마다 읽음"), PAST("20억 바이트"), RATE("300 Mbps", "accent")],
        edges: [E_REQ, E_ASK, E_RATE, E_PAST],
        pulses: [load("port", "mon"), load("mon", "rate")],
        zoom: ZOOM,
        highlight: ["mon", "rate"],
      },
      takeaway: "**감시 서버**가 두 값을 빼 **평균 속도** 300 Mbps를 만든다",
      narration: "감시 서버가 5분마다 읽음 방식으로 20억 바이트 뒤에 132.5억 바이트를 얻어 빼면 평균 속도 300 Mbps가 나온다.",
      mentions: ["감시 서버", "5분마다 읽음", "20억 바이트", "평균 속도", "300 Mbps"],
      textOnly: ["132.5억 바이트"],
    },
    {
      label: "한 바퀴",
      title: "32비트 칸은 34초에 한 바퀴",
      subtitle: "4절 · 카운터 크기",
      diagram: {
        nodes: [REQ(), PORT("32비트는 34초", "warn"), MON("64비트를 읽음", "accent"), PAST("20억 바이트"), RATE("300 Mbps")],
        edges: [E_REQ, E_ASK, E_RATE, E_PAST],
        zoom: ZOOM,
        highlight: ["port", "mon"],
      },
      takeaway: "**1G 포트**의 속도는 64비트 항목으로 읽어야 믿는다",
      narration: "1G 포트가 가득 차면 32비트는 34초에 한 바퀴를 돈다. 감시 서버는 64비트를 읽음 방식으로 바꾼다.",
      mentions: ["1G 포트", "34초", "감시 서버", "64비트를 읽음"],
    },
    {
      label: "두 길",
      title: "묻는 길과 장비가 알리는 길",
      subtitle: "5절 · SNMP",
      diagram: {
        nodes: [REQ(), PORT("trap은 162로", "accent"), MON("polling은 161로", "accent"), PAST("20억 바이트"), RATE("300 Mbps")],
        edges: [E_REQ, E_ASK, E_RATE, E_PAST],
        pulses: [{ ...req("mon", "port") }, { ...load("port", "mon"), delay: 0.9 }],
        zoom: ZOOM,
        highlight: ["port", "mon"],
      },
      takeaway: "**감시 서버**는 묻고, 급한 일은 장비가 trap으로 먼저 알린다",
      narration: "감시 서버의 polling은 161로 묻고, 1G 포트가 끊기면 장비의 trap은 162로 먼저 간다.",
      mentions: ["감시 서버", "polling은 161로", "1G 포트", "trap은 162로"],
    },
    {
      label: "확인",
      title: "묻는 쪽이 누구인지 확인한다",
      subtitle: "6절 · v2c와 v3",
      diagram: {
        nodes: [REQ(), PORT("v2c는 평문", "warn"), LOCK("authPriv", "accent"), MON("v3로 묻는다"), PAST("20억 바이트"), RATE("300 Mbps")],
        edges: [E_REQ, E_ASK, E_RATE, E_PAST, { from: "lock", to: "mon" }],
        zoom: ZOOM,
        highlight: ["lock"],
      },
      takeaway: "**v3 계정**의 authPriv는 인증하고 내용까지 가린다",
      narration: "v2c는 평문이라 캡처하면 보인다. v3 계정의 authPriv로 v3로 묻는다.",
      mentions: ["v2c는 평문", "v3 계정", "authPriv", "v3로 묻는다"],
    },
    {
      label: "로그",
      title: "사건의 글을 한곳에 모은다",
      subtitle: "7절 · syslog",
      diagram: {
        nodes: [REQ(), PORT("<187> 메시지", "accent"), LOG("시각순 저장", "accent"), MON("v3로 묻는다"), PAST("20억 바이트"), RATE("300 Mbps")],
        edges: [E_REQ, E_ASK, E_RATE, E_PAST],
        zoom: ZOOM,
        highlight: ["log"],
      },
      takeaway: "**로그 서버**에는 무슨 일이 언제였는지가 남는다",
      narration: "1G 포트의 장비가 남긴 <187> 메시지를 로그 서버에 시각순 저장한다. 8로 나눈 나머지 3이 심각도다.",
      mentions: ["1G 포트", "<187> 메시지", "로그 서버", "시각순 저장"],
    },
    {
      label: "선",
      title: "평소 범위 위에 선을 긋는다",
      subtitle: "8절 · 임계치",
      diagram: {
        nodes: [REQ(), PORT("사용률 30%"), LOG("시각순 저장"), MON("경보를 판정"), PAST("평소 20~35%", "accent"), RATE("300 Mbps"), THR("80%가 10분", "accent")],
        edges: [E_REQ, E_ASK, E_RATE, E_PAST, E_THR],
        zoom: ZOOM,
        highlight: ["thr"],
      },
      takeaway: "**임계치**는 지난 값의 평소 범위 위에 지속 시간과 긋는다",
      narration: "지난 값이 평소 20~35%면 사용률 30%는 정상이다. 임계치는 80%가 10분처럼 정한다.",
      mentions: ["지난 값", "평소 20~35%", "사용률 30%", "임계치", "80%가 10분"],
    },
    {
      label: "버림",
      title: "평균은 30%인데 패킷이 버려진다",
      subtitle: "9절 · 짧은 몰림",
      diagram: {
        nodes: [REQ("몰려서 버려짐"), PORT("평균은 30%"), LOG("시각순 저장"), MON("드롭을 읽음"), PAST("평소 20~35%"), RATE("300 Mbps"), THR("80%가 10분", "muted"), DROP("10ms에 1.5 MB", "accent")],
        edges: [E_REQ, E_ASK, E_RATE, E_PAST, E_THR],
        zoom: ZOOM,
        highlight: ["drop"],
      },
      takeaway: "**버린 패킷**은 평균 속도에 안 보인다",
      narration: "서버 셋이 몰리면 10ms에 1.5 MB가 버려지지만(가정) 1G 포트의 평균은 30%다. 버린 패킷을 따로 봐야 평균 속도의 빈틈이 메워진다.",
      mentions: ["10ms에 1.5 MB", "1G 포트", "평균은 30%", "버린 패킷", "평균 속도"],
    },
    {
      label: "네 숫자",
      title: "느리다는 말을 숫자로 나눈다",
      subtitle: "10절 · 네 숫자",
      diagram: {
        nodes: [REQ("지연·지터를 겪음"), PORT("대역폭 1G"), LOG("시각순 저장"), MON("드롭을 읽음"), PAST("평소 20~35%"), RATE("처리량 300 Mbps"), FOUR("지터 2·2·25ms", "accent"), DROP("10ms에 1.5 MB")],
        edges: [E_REQ, E_ASK, E_RATE, E_PAST],
        zoom: ZOOM,
        highlight: ["four"],
      },
      takeaway: "**네 숫자**는 신고마다 다른 것을 답한다",
      narration: "네 숫자는 대역폭 1G, 처리량 300 Mbps, 지연, 지터 2·2·25ms다. 통화가 끊기면 지터를 본다.",
      mentions: ["네 숫자", "대역폭 1G", "처리량 300 Mbps", "지터 2·2·25ms"],
    },
    {
      label: "명령",
      title: "같은 숫자를 손으로 꺼내 본다",
      subtitle: "11절 · 확인 명령",
      diagram: {
        nodes: [REQ(), PORT("drops 18,342", "accent"), LOG("시험 로그 도착"), MON("snmpget·show", "accent"), PAST("평소 20~35%"), RATE("5분 300 Mbps"), FOUR("지터 2·2·25ms", "muted"), DROP("CRC는 0")],
        edges: [E_REQ, E_ASK, E_RATE, E_PAST],
        pulses: [req("mon", "port")],
        zoom: ZOOM,
        highlight: ["port", "mon"],
      },
      takeaway: "**감시 서버**의 값을 명령으로 직접 확인한다",
      narration: "감시 서버에서 snmpget·show 명령을 쓰면 drops 18,342와 CRC는 0이 보인다(예시 출력).",
      mentions: ["감시 서버", "snmpget·show", "drops 18,342", "CRC는 0"],
    },
    {
      label: "추적",
      title: "달라진 값과 시각이 원인을 잇는다",
      subtitle: "12절 · 좁히는 순서",
      diagram: {
        nodes: [REQ("다시 제 속도"), PORT("드롭이 다시 0"), LOG("14:30 설정 변경", "accent"), MON("드롭에 경보"), PAST("드롭 0개였음", "accent"), RATE("정각 직후 80%"), FOUR("지터 2·2·25ms", "muted"), DROP("14:30부터 증가", "accent")],
        edges: [E_REQ, E_ASK, E_RATE, E_PAST],
        zoom: ZOOM,
        highlight: ["log", "drop"],
      },
      takeaway: "**버린 패킷**이 는 시각과 **로그 서버**의 변경이 맞는다",
      narration: "지난 값은 드롭 0개였음을 말한다. 14:30부터 증가한 버린 패킷이 로그 서버의 14:30 설정 변경과 맞고, 백업 시각을 흩자 드롭이 다시 0이 된다.",
      mentions: ["지난 값", "드롭 0개였음", "14:30부터 증가", "버린 패킷", "로그 서버", "14:30 설정 변경", "드롭이 다시 0"],
    },
    {
      label: "한계",
      title: "주기와 카운터가 못 보는 것",
      subtitle: "13절 · 한계",
      diagram: {
        nodes: [REQ("누구인지 모름"), PORT("10밀리초 몰림"), LOG("시각순 저장"), MON("주기 polling"), PAST("평소 20~35%"), RATE("분 단위 평균"), BLIND("흐름·체감 지연", "accent")],
        edges: [E_REQ, E_ASK, E_RATE, E_PAST],
        zoom: ZOOM,
        highlight: ["blind"],
      },
      takeaway: "**못 보는 것**은 흐름 기록과 능동 측정으로 메운다",
      narration: "주기 polling은 10밀리초 몰림을 못 본다. 못 보는 것인 흐름·체감 지연은 다른 도구를 더해 잰다.",
      mentions: ["주기 polling", "10밀리초 몰림", "못 보는 것", "흐름·체감 지연"],
    },
  ],
};
