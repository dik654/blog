import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수와 도우미는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "./grow.ts";

/**
 * 본문 대응: commands(확인 명령) → failure-trace(신고 추적) → limits(못 보는 것).
 * 값은 본문의 것이다: 20억·132.5억, 18,342, CRC 0, <187>, 30%, 14:30, 서버 세 대, 20분, 100개·10분, 10밀리초.
 */

// ── commands ────────────────────────────────────────────────────
const CMD_NODES: readonly ShortNode[] = [
  { id: "mon", label: "감시 서버", role: "snmpget", x: C[0], y: R[0] },
  { id: "dev", label: "장비", role: "UDP 161", x: C[1], y: R[0] },
  { id: "val", label: "Counter64", role: "20억→132.5억", x: C[0], y: R[1], tone: "accent" },
  { id: "show", label: "show 출력", role: "drops 18,342", x: C[1], y: R[1], tone: "warn" },
  { id: "linux", label: "Linux 서버", role: "ip·ethtool", x: C[1], y: R[2] },
  { id: "col", label: "수집 서버", role: "tcpdump", x: C[0], y: R[2], tone: "store" },
];
const CMD_EDGES: readonly ShortEdge[] = [
  { from: "mon", to: "dev", dir: "both" },
  { from: "mon", to: "val" },
  { from: "dev", to: "show" },
];

export const COMMAND_SHORT: ShortExplainerSpec = {
  id: "netwatch-command",
  tag: "확인 명령",
  question: "손으로 무엇을 확인할까?",
  scenes: [
    {
      label: "묻기",
      title: "감시 서버의 일을 손으로 해 본다",
      subtitle: "v3 authPriv로 값 하나를 묻는다",
      diagram: grow(CMD_NODES, CMD_EDGES, 3, {
        swap: { val: { role: "답을 기다림", tone: "muted" } },
        pulses: [{ from: "mon", to: "dev", kind: "request" }],
        highlight: ["dev"],
      }),
      takeaway: "**snmpget**으로 장비의 UDP 161에 값 요청을 보낸다",
      narration: "감시 서버에서 snmpget 명령으로 장비의 UDP 161에 값 요청을 보낸다.",
      mentions: ["감시 서버", "snmpget", "장비", "UDP 161"],
    },
    {
      label: "두 값",
      title: "값의 형식과 차이를 본다",
      subtitle: "5분 간격으로 같은 값을 두 번 읽는다(예시 출력)",
      diagram: grow(CMD_NODES, CMD_EDGES, 3),
      takeaway: "**Counter64**인지, 20억→132.5억의 차이가 맞는지 본다",
      narration: "답이 Counter64 형식인지 확인하고, 20억→132.5억으로 늘어난 차이가 앞에서 한 계산과 맞는지 본다.",
      mentions: ["Counter64", "20억→132.5억"],
    },
    {
      label: "장비 안",
      title: "장비 안 명령도 같은 카운터를 보여 준다",
      subtitle: "IOS 계열 형식의 예",
      diagram: grow(CMD_NODES, CMD_EDGES, 4),
      takeaway: "**show 출력**의 drops 18,342가 늘고 있는지 다시 본다",
      narration: "show 출력에는 버린 패킷 drops 18,342가 보인다. 몇 분 뒤 다시 실행해 늘고 있는지 확인한다.",
      mentions: ["show 출력", "drops 18,342"],
    },
    {
      label: "서버 쪽",
      title: "상대가 Linux라면 다른 명령을 쓴다",
      subtitle: "같은 종류의 숫자를 서버에서 읽는다",
      diagram: grow(CMD_NODES, CMD_EDGES, 5),
      takeaway: "**Linux 서버**에서는 ip·ethtool로 오류와 드롭을 본다",
      narration: "Linux 서버에서는 ip·ethtool 명령으로 받은 양, 오류, 버린 패킷, 협상된 속도를 본다.",
      mentions: ["Linux 서버", "ip·ethtool"],
    },
    {
      label: "로그 길",
      title: "시험 메시지를 보내 끝까지 따라간다",
      subtitle: "logger로 보내고 수집 쪽에서 잡는다",
      diagram: grow(CMD_NODES, CMD_EDGES, 6),
      takeaway: "**수집 서버**의 tcpdump로 메시지가 도착하는지 본다",
      narration: "logger로 시험 메시지를 보낸 뒤 수집 서버에서 tcpdump를 걸어 514번과 162번 포트에 도착하는지 본다.",
      mentions: ["수집 서버", "tcpdump"],
    },
  ],
};

// ── failure-trace ───────────────────────────────────────────────
const TRACE_NODES: readonly ShortNode[] = [
  { id: "sym", label: "증상", role: "사용률 30%", x: C[0], y: R[0] },
  { id: "drop", label: "버린 패킷", role: "0 → 수천 개", x: C[0], y: R[1], tone: "warn" },
  { id: "one", label: "1분 주기", role: "정각 직후 80%", x: C[1], y: R[1] },
  { id: "log", label: "설정 변경", role: "14:30 로그", x: C[1], y: R[2], tone: "store" },
  { id: "bak", label: "백업 시각", role: "세 대가 정각", x: C[0], y: R[2], tone: "accent" },
  { id: "fix", label: "흩어 놓기", role: "20분씩", x: C[0], y: R[3] },
  { id: "alarm", label: "새 경보", role: "100개·10분", x: C[1], y: R[3], tone: "warn" },
];
const TRACE_EDGES: readonly ShortEdge[] = [
  { from: "sym", to: "drop" },
  { from: "drop", to: "one" },
  { from: "one", to: "log" },
  { from: "log", to: "bak" },
  { from: "bak", to: "fix" },
  { from: "fix", to: "alarm" },
];

export const TRACE_SHORT: ShortExplainerSpec = {
  id: "netwatch-trace",
  tag: "신고 추적",
  question: "느리다는 신고, 어떻게 좁힐까?",
  scenes: [
    {
      label: "증상",
      title: "사용률만 보면 망은 정상이다",
      subtitle: "지난 몇 주의 20~35% 범위 안",
      diagram: grow(TRACE_NODES, [], 3, {
        swap: { drop: { role: "아직 안 봄", tone: "muted" }, one: { role: "5분 평균뿐", tone: "muted" } },
        highlight: ["sym"],
      }),
      takeaway: "**증상**은 느림인데 사용률 30%는 평소와 같다",
      narration: "오후 세 시에 한 층이 느리다는 증상이 신고되지만 사용률 30%는 평소 범위 안이다.",
      mentions: ["증상", "사용률 30%"],
    },
    {
      label: "격리",
      title: "다른 카운터를 지난 값과 견준다",
      subtitle: "CRC 오류는 0이라 물리 문제는 아니다",
      diagram: grow(TRACE_NODES, TRACE_EDGES, 3),
      takeaway: "**버린 패킷**이 늘고, 1분 주기로 보면 정각 직후 80%다",
      narration: "버린 패킷이 0 → 수천 개로 늘었다. 1분 주기로 줄여 보면 정각 직후 80%까지 오른다.",
      mentions: ["버린 패킷", "0 → 수천 개", "1분 주기", "정각 직후 80%"],
    },
    {
      label: "원인",
      title: "그 시각의 로그와 백업을 맞춘다",
      subtitle: "서버 세 대의 백업 시각이 바뀌어 있었다",
      diagram: grow(TRACE_NODES, TRACE_EDGES, 5),
      takeaway: "**설정 변경** 뒤 세 대의 백업 시각이 정각으로 겹쳤다",
      narration: "14:30 로그에 설정 변경이 있고, 설정 백업을 비교해 백업 시각을 보니 세 대가 정각으로 바뀌어 있었다. 그래서 버퍼가 넘쳤다.",
      mentions: ["설정 변경", "14:30 로그", "백업 시각", "세 대가 정각"],
    },
    {
      label: "복구",
      title: "시작 시각을 흩고 경보를 건다",
      subtitle: "경보 숫자는 이 선의 평소 0을 기준으로 한 가정",
      diagram: grow(TRACE_NODES, TRACE_EDGES, 7),
      takeaway: "**흩어 놓기**로 드롭이 0이 되고, 드롭에 **새 경보**를 건다",
      narration: "흩어 놓기는 시작 시각을 20분씩 띄우는 것이다. 새 경보는 버린 패킷이 5분에 100개 넘게 10분 이어질 때, 곧 100개·10분에 울린다.",
      mentions: ["흩어 놓기", "20분씩", "새 경보", "100개·10분", "버린 패킷"],
    },
  ],
};

// ── limits ──────────────────────────────────────────────────────
const LIMIT_NODES: readonly ShortNode[] = [
  { id: "poll", label: "주기 polling", role: "1분도 긴 시간", x: C[0], y: R[0] },
  { id: "short", label: "10밀리초", role: "안 보인다", x: C[1], y: R[1], tone: "warn" },
  { id: "flow", label: "흐름 기록", role: "누가 누구에게", x: C[0], y: R[2], tone: "store" },
  { id: "active", label: "능동 측정", role: "체감 지연·손실", x: C[1], y: R[2] },
  { id: "stream", label: "스트리밍", role: "초 단위 전송", x: C[0], y: R[3] },
];
const LIMIT_EDGES: readonly ShortEdge[] = [];

export const LIMIT_SHORT: ShortExplainerSpec = {
  id: "netwatch-limits",
  tag: "방법의 한계",
  question: "이 방법은 무엇을 못 볼까?",
  scenes: [
    {
      label: "주기",
      title: "주기보다 짧은 일은 보이지 않는다",
      subtitle: "1분으로 줄여도 마찬가지다",
      diagram: grow(LIMIT_NODES, LIMIT_EDGES, 2),
      takeaway: "**주기 polling**은 10밀리초의 몰림을 놓친다",
      narration: "주기 polling은 1분으로 줄여도 10밀리초의 몰림을 보지 못한다.",
      mentions: ["주기 polling", "10밀리초"],
    },
    {
      label: "누가",
      title: "카운터는 양만 센다",
      subtitle: "누가 보냈는지, 사용자가 무엇을 느끼는지는 따로 잰다",
      diagram: grow(LIMIT_NODES, LIMIT_EDGES, 4),
      takeaway: "**흐름 기록**과 **능동 측정**이 빈칸을 메운다",
      narration: "흐름 기록은 누가 누구에게 보냈는지를, 능동 측정은 체감 지연·손실을 보여 준다.",
      mentions: ["흐름 기록", "능동 측정", "누가 누구에게", "체감 지연·손실"],
    },
    {
      label: "초 단위",
      title: "장비가 값을 밀어 보낼 수도 있다",
      subtitle: "지원 범위는 제조사와 버전에 따라 크게 다르다",
      diagram: grow(LIMIT_NODES, LIMIT_EDGES, 5),
      takeaway: "**스트리밍**은 주기의 한계를 줄일 뿐 장비마다 다르다",
      narration: "스트리밍 방식은 장비의 초 단위 전송으로 주기의 한계를 줄인다.",
      mentions: ["스트리밍", "초 단위 전송"],
    },
  ],
};
