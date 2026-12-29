// 장면 1 overview, 2 boot-chain, 3 rule-case, 4 boot-vs-restart, 5 ordering, 6 restart-limit,
// 장면 7 timeline, 8 networkd-source, 9 unit-source, 10 diagnose, 11 change-path, 12 boundary, 13 review-questions
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/linux-systemd-boot-change-incidents. 장 흐름의 "부팅·재시작" 칸(C1·R3)을 확대한 그림이다.
 * 주인공은 장 흐름과 같은 요청 하나(C0·R0)이고, 요청이 닿으려던 노드의 상태가 절을 지나며 바뀐다.
 * 숫자(7줄, 2줄, 0줄, 5줄, 10초 5번, 06시, v249)는 모두 글에 있는 값이다. 계약: .ops-logs/flow_cloud_linux-incidents_contract.md
 */
const ZOOM = { path: ["Cloud", "장애 좁히기", "부팅·재시작"], origin: { x: 222, y: 247 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "요청 하나", role, C[0], R[0], tone);
const BOOT = (role: string, tone: Tone = "base") => N("boot", "부팅 사슬", role, C[1], R[0], tone);
const NETD = (role: string, tone: Tone = "base") => N("netd", "networkd", role, C[0], R[1], tone);
const RULES = (role: string, tone: Tone = "store") => N("rules", "규칙 목록", role, C[1], R[1], tone);
const UPD = (role: string, tone: Tone = "warn") => N("upd", "자동 업데이트", role, C[0], R[2], tone);
const ORDER = (role: string, tone: Tone = "base") => N("order", "순서·요구", role, C[1], R[2], tone);
const LIMIT = (role: string, tone: Tone = "base") => N("limit", "시작 한도", role, C[1], R[3], tone);
const LOG = (role: string, tone: Tone = "base") => N("log", "세 곳 확인", role, C[0], R[3], tone);

const E_BOOT: ShortEdge = { from: "req", to: "boot", dashed: true, dir: "none" };
const E_NETD: ShortEdge = { from: "netd", to: "rules" };
const E_UPD: ShortEdge = { from: "upd", to: "netd" };
const E_ORDER: ShortEdge = { from: "order", to: "limit" };
const E_LOG: ShortEdge = { from: "log", to: "limit", dashed: true, dir: "none" };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-systemd-boot",
  tag: "부팅·재시작",
  question: "왜 재시작이 노드를 끊었나?",
  scenes: [
    {
      label: "증상",
      title: "패치 뒤 요청이 노드에 닿지 않는다",
      subtitle: "1절 · 두 상태",
      diagram: {
        nodes: [REQ("재시작 뒤 끊김", "warn"), NETD("재시작", "accent"), RULES("5줄 삭제")],
        edges: [E_NETD],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**요청 하나**의 끊김은 **networkd**의 재시작에서 시작한다",
      narration: "요청 하나가 노드에 닿지 않는다. 자동 보안 업데이트가 networkd를 재시작하자 규칙 목록에서 5줄 삭제가 일어났기 때문이다.",
      mentions: ["요청 하나", "networkd", "규칙 목록", "5줄 삭제"],
    },
    {
      label: "부팅",
      title: "전원에서 PID 1까지 넘긴 뒤 그래프가 돈다",
      subtitle: "2절 · 부팅 사슬",
      diagram: {
        nodes: [REQ("노드를 향함"), BOOT("PID 1까지", "accent"), NETD("unit 하나"), RULES("아직 모름")],
        edges: [E_BOOT, E_NETD],
        zoom: ZOOM,
        highlight: ["boot"],
      },
      takeaway: "**부팅 사슬** 끝의 PID 1이 unit 그래프로 순서를 정한다",
      narration: "부팅 사슬은 펌웨어, boot loader, 커널, initramfs를 거쳐 PID 1까지 간다. 그 뒤의 순서는 unit 그래프가 정하고, networkd도 그 unit 하나다.",
      mentions: ["부팅 사슬", "networkd", "PID 1까지"],
    },
    {
      label: "규칙",
      title: "7줄 가운데 커널이 만든 2줄만 남는다",
      subtitle: "3절 · 규칙 계산",
      diagram: {
        nodes: [REQ("응답이 헤맴"), BOOT("PID 1까지"), NETD("삭제를 실행"), RULES("7줄→2줄", "accent")],
        edges: [E_BOOT, E_NETD],
        pulses: [{ from: "netd", to: "rules", kind: "request" }],
        zoom: ZOOM,
        highlight: ["rules"],
      },
      takeaway: "**규칙 목록**이 **7줄→2줄**이 되면 응답이 길을 잃는다",
      narration: "Datadog이 예로 든 노드의 규칙 목록은 7줄→2줄이 된다. local 표를 못 만난 응답은 main 표를 타고 밖으로 다시 나간다.",
      mentions: ["규칙 목록", "7줄→2줄"],
    },
    {
      label: "두 노드",
      title: "같은 코드가 부팅에선 0줄, 재시작에선 5줄",
      subtitle: "4절 · 시작 순간의 차이",
      diagram: {
        nodes: [REQ("재시작 쪽만"), BOOT("PID 1까지"), NETD("0줄 / 5줄", "accent"), RULES("3줄 / 7줄")],
        edges: [E_BOOT, E_NETD],
        zoom: ZOOM,
        highlight: ["netd", "rules"],
      },
      takeaway: "**networkd**가 시작하는 순간의 규칙 수가 결과를 바꾼다",
      narration: "부팅 직후에는 커널 규칙 3줄뿐이라 networkd가 0줄을 지우고, 실행 중 재시작에서는 7줄 가운데 5줄을 지운다.",
      mentions: ["networkd", "0줄", "3줄", "7줄"],
    },
    {
      label: "순서",
      title: "순서와 요구는 서로 다른 두 줄이다",
      subtitle: "5절 · After와 Wants",
      diagram: {
        nodes: [REQ("서비스가 필요"), BOOT("PID 1까지"), NETD("부팅 때 먼저"), RULES("뒤에 깔림"), ORDER("After·Wants", "accent")],
        edges: [E_BOOT, E_NETD],
        zoom: ZOOM,
        highlight: ["order"],
      },
      takeaway: "**순서·요구**를 따로 적지 않으면 기다림이 보장되지 않는다",
      narration: "순서·요구는 After와 Wants처럼 다른 줄이다. 부팅 때 networkd가 먼저 뜬 것은 선언이 아니라 흐름의 결과였다.",
      mentions: ["순서·요구", "networkd"],
    },
    {
      label: "한도",
      title: "빨리 재시작할수록 먼저 멈춘다",
      subtitle: "6절 · 10초에 5번",
      diagram: {
        nodes: [REQ("서비스가 없음"), BOOT("PID 1까지"), NETD("부팅 때 먼저"), RULES("뒤에 깔림"), ORDER("After·Wants"), LIMIT("10초에 5번", "accent")],
        edges: [E_BOOT, E_NETD, E_ORDER],
        pulses: [{ from: "order", to: "limit", kind: "request" }],
        zoom: ZOOM,
        highlight: ["limit"],
      },
      takeaway: "**시작 한도**를 넘으면 서비스는 failed로 멈춘다",
      narration: "시작 한도는 10초에 5번이다. 기다림을 적지 않고 재시작으로 대신하면 1초 간격의 서비스는 주소가 생기기 전에 멈춘다(가정).",
      mentions: ["시작 한도", "10초에 5번"],
    },
    {
      label: "사건",
      title: "2020년의 기본값이 2023년 06시에 터진다",
      subtitle: "7절 · 사건 순서",
      diagram: {
        nodes: [REQ("지역이 끊김", "warn"), BOOT("PID 1까지"), NETD("재시작"), RULES("5줄 삭제"), UPD("06시 설치"), ORDER("After·Wants"), LIMIT("10초에 5번")],
        edges: [E_BOOT, E_NETD, E_UPD, E_ORDER],
        pulses: [{ from: "upd", to: "netd", kind: "request" }],
        zoom: ZOOM,
        highlight: ["upd"],
      },
      takeaway: "**자동 업데이트**가 여러 지역에서 한 시간 안에 실행됐다.",
      narration: "2023년 3월 8일 06시부터 한 시간 동안 여러 지역에서 같은 패치가 설치됐다. 이때 networkd가 재시작되면서 서로 연결되지 않은 지역들에서도 통신이 끊겼다.",
      mentions: ["자동 업데이트", "networkd", "06시"],
    },
    {
      label: "원문",
      title: "시작 때 읽고 link를 설정할 때 지운다",
      subtitle: "8절 · networkd 코드",
      diagram: {
        nodes: [REQ("지역이 끊김"), BOOT("PID 1까지"), NETD("RTM_DELRULE", "accent"), RULES("남의 것 5줄"), UPD("06시 설치"), ORDER("After·Wants"), LIMIT("10초에 5번")],
        edges: [E_BOOT, E_NETD, E_UPD, E_ORDER],
        pulses: [{ from: "netd", to: "rules", kind: "request" }],
        zoom: ZOOM,
        highlight: ["netd"],
      },
      takeaway: "**networkd**는 남의 규칙마다 **RTM_DELRULE**을 보낸다",
      narration: "v249의 networkd는 protocol이 kernel이 아닌 남의 것 5줄에 RTM_DELRULE을 보낸다.",
      mentions: ["networkd", "RTM_DELRULE", "남의 것 5줄"],
    },
    {
      label: "한도 원문",
      title: "타이머와 고정 창이 시작을 센다",
      subtitle: "9절 · 시작 한도 코드",
      diagram: {
        nodes: [REQ("서비스가 없음"), BOOT("PID 1까지"), NETD("RTM_DELRULE"), RULES("남의 것 5줄"), UPD("06시 설치"), ORDER("After·Wants"), LIMIT("창과 횟수", "accent")],
        edges: [E_BOOT, E_NETD, E_UPD, E_ORDER],
        zoom: ZOOM,
        highlight: ["limit"],
      },
      takeaway: "**시작 한도**는 **창과 횟수** 두 값만 기억한다",
      narration: "시작 한도는 시작 요청이 올 때마다 창과 횟수를 확인한다. 자동 재시작도 같은 검사를 지난다.",
      mentions: ["시작 한도", "창과 횟수"],
    },
    {
      label: "진단",
      title: "상태·로그·순서 세 곳을 본다",
      subtitle: "10절 · 확인 순서",
      diagram: {
        nodes: [REQ("안 뜨는 서비스"), BOOT("PID 1까지"), NETD("RTM_DELRULE"), RULES("남의 것 5줄"), UPD("06시 설치"), ORDER("After·Wants"), LIMIT("창과 횟수"), LOG("상태·로그", "accent")],
        edges: [E_BOOT, E_NETD, E_UPD, E_ORDER, E_LOG],
        zoom: ZOOM,
        highlight: ["log"],
      },
      takeaway: "**세 곳 확인**으로 멈춘 이유를 좁힌다",
      narration: "세 곳 확인은 지금 상태, 이번 부팅 로그, 기다린 순서다. 패치 뒤 끊긴 노드라면 ip rule 출력을 정상 노드와도 견준다.",
      mentions: ["세 곳 확인"],
    },
    {
      label: "두 경로",
      title: "업데이트도 배포 도구로 천천히 넓힌다",
      subtitle: "11절 · 둘째 변경 경로",
      diagram: {
        nodes: [REQ("살아 있어야"), BOOT("PID 1까지"), NETD("설정으로 보존"), RULES("남의 것 유지"), UPD("배포로 편입", "accent"), ORDER("After·Wants"), LIMIT("창과 횟수"), LOG("상태·로그")],
        edges: [E_BOOT, E_NETD, E_UPD, E_ORDER, E_LOG],
        zoom: ZOOM,
        highlight: ["upd"],
      },
      takeaway: "**자동 업데이트**를 배포로 세어 같은 도구에 태운다",
      narration: "배포 도구를 거치지 않던 자동 업데이트를 배포로 편입한다. 일하고 있는 노드에서 데몬만 재시작하는 시험도 넣는다.",
      mentions: ["자동 업데이트", "배포로 편입"],
    },
    {
      label: "한계",
      title: "근거는 v249 원문과 사후 보고서까지다",
      subtitle: "12절 · 말하는 범위",
      diagram: {
        nodes: [REQ("살아 있어야"), BOOT("PID 1까지"), NETD("v249까지", "warn"), RULES("AWS 예시"), UPD("배포로 편입"), ORDER("After·Wants"), LIMIT("0.5초 가정"), LOG("상태·로그")],
        edges: [E_BOOT, E_NETD, E_UPD, E_ORDER, E_LOG],
        zoom: ZOOM,
        highlight: ["netd", "limit"],
      },
      takeaway: "**v249까지** 읽은 결과이고 시각 계산은 가정이다",
      narration: "networkd 동작은 v249까지의 원문으로 확인했고, 규칙은 AWS 예시다. 0.5초 가정은 측정값이 아니다.",
      mentions: ["v249까지", "AWS 예시", "0.5초 가정"],
    },
    {
      label: "복습",
      title: "조건을 바꾸면 결과는 어떻게 될까",
      subtitle: "13절 · 다음 경계",
      diagram: {
        nodes: [REQ("다음 경계?"), BOOT("PID 1까지"), NETD("규칙 99번이면?"), RULES("0번 유지면?"), UPD("시험을 바꾸면?"), ORDER("After·Wants"), LIMIT("1.5초면?"), LOG("상태·로그")],
        edges: [E_BOOT, E_NETD, E_UPD, E_ORDER, E_LOG],
        zoom: ZOOM,
        highlight: ["netd", "limit"],
      },
      takeaway: "**요청 하나**의 운명을 바꾸는 조건을 직접 세어 본다",
      narration: "요청 하나를 두고 세 조건을 바꿔 본다. 0번 유지면? 1.5초면? 시험을 바꾸면?",
      mentions: ["요청 하나", "0번 유지면?", "1.5초면?", "시험을 바꾸면?"],
    },
  ],
};
