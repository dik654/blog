import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * cloud/linux-systemd-boot-change-incidents의 절 머리 흐름 그림. 절 안의 기존 그림이 절 전체를 보이지 않는 절에만 둔다.
 * 숫자와 행 번호는 모두 해당 절 본문의 값이다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });

/* 1절 overview */
const WORK = (role: string, tone: Tone = "accent") => N("nd", "networkd", role, C[0], R[0], tone);
const RULE = (role: string, tone: Tone = "store") => N("rules", "남의 규칙", role, C[1], R[0], tone);
export const SB_OVERVIEW: ShortExplainerSpec = {
  id: "sb-overview",
  tag: "1절 두 상태",
  question: "왜 재시작만 끊겼나?",
  scenes: [
    {
      label: "부팅",
      title: "부팅 때는 지울 것이 없다",
      subtitle: "같은 프로그램, 첫 상태",
      diagram: { nodes: [WORK("부팅 때 시작"), RULE("아직 없음", "muted"), N("up", "자동 업데이트", "아직 안 돎", C[0], R[1], "muted")], edges: [{ from: "nd", to: "rules" }], highlight: ["nd"] },
      takeaway: "**networkd**가 부팅에서 시작할 때 **남의 규칙**은 아직 없다",
      narration: "부팅 때라면 networkd가 지울 남의 규칙이 없다. 그래서 아무 일도 일어나지 않는다.",
      mentions: ["networkd", "남의 규칙"],
    },
    {
      label: "재시작",
      title: "자동 업데이트가 networkd를 다시 띄운다",
      subtitle: "만나는 상태가 다르다",
      diagram: { nodes: [WORK("재시작"), RULE("5줄 있음"), N("up", "자동 업데이트", "보안 패치", C[0], R[1], "warn")], edges: [{ from: "up", to: "nd" }, { from: "nd", to: "rules" }], pulses: [{ from: "up", to: "nd", kind: "request" }], highlight: ["up", "rules"] },
      takeaway: "**자동 업데이트** 뒤의 재시작은 **5줄 있음** 상태를 만난다",
      narration: "자동 업데이트가 실행 중인 노드의 networkd를 재시작하면, Datadog이 예로 든 노드에는 남의 규칙이 5줄 있음 상태다.",
      mentions: ["자동 업데이트", "networkd", "남의 규칙", "5줄 있음"],
    },
    {
      label: "끊김",
      title: "지워진 규칙 때문에 노드가 떨어진다",
      subtitle: "수만 대, 한 시간 안",
      diagram: { nodes: [WORK("재시작"), RULE("5줄 삭제", "warn"), N("up", "자동 업데이트", "보안 패치", C[0], R[1], "muted"), N("off", "노드 단절", "망에서 사라짐", C[1], R[1], "warn")], edges: [{ from: "up", to: "nd" }, { from: "nd", to: "rules" }, { from: "rules", to: "off" }], highlight: ["off"] },
      takeaway: "**5줄 삭제**가 **노드 단절**로 이어진다",
      narration: "networkd가 남의 규칙을 지우면서 5줄 삭제가 일어났고, 그 결과가 노드 단절이다. 수만 대의 노드가 한 시간 안에 네트워크에서 떨어졌다.",
      mentions: ["5줄 삭제", "노드 단절"],
    },
  ],
};

/* 8절 networkd-source */
const CONF = (role: string, tone: Tone = "base") => N("conf", "설정 읽기", role, C[0], R[0], tone);
const ENUM = (role: string, tone: Tone = "base") => N("enum", "규칙 열거", role, C[1], R[0], tone);
const SORT = (role: string, tone: Tone = "base") => N("sort", "출처 분류", role, C[1], R[1], tone);
const LINK = (role: string, tone: Tone = "base") => N("link", "link 설정", role, C[0], R[1], tone);
const DEL = (role: string, tone: Tone = "warn") => N("del", "규칙 삭제", role, C[0], R[2], tone);
export const SB_NETWORKD: ShortExplainerSpec = {
  id: "sb-netd-src",
  tag: "8절 원문 경로",
  question: "어느 코드가 지우나?",
  scenes: [
    {
      label: "시작",
      title: "설정을 읽고 커널의 규칙을 모두 받는다",
      subtitle: "기본값은 관리(true)",
      diagram: { nodes: [CONF("기본 true", "accent"), ENUM("7줄 받음"), SORT("아직 전", "muted")], edges: [{ from: "conf", to: "enum" }], pulses: [{ from: "conf", to: "enum", kind: "request" }], highlight: ["conf", "enum"] },
      takeaway: "**설정 읽기** 뒤의 **규칙 열거**가 일곱 줄을 받는다",
      narration: "설정 읽기에서 남의 규칙을 관리하는 값이 기본 true로 남으면, 규칙 열거가 RTM_GETRULE로 7줄 받음 상태를 만든다.",
      mentions: ["설정 읽기", "규칙 열거", "7줄 받음"],
    },
    {
      label: "분류",
      title: "protocol이 kernel인 줄만 커널 것이다",
      subtitle: "나머지는 남의 규칙",
      diagram: { nodes: [CONF("기본 true"), ENUM("7줄 받음"), SORT("남의 것 5줄", "accent")], edges: [{ from: "conf", to: "enum" }, { from: "enum", to: "sort" }], pulses: [{ from: "enum", to: "sort", kind: "payload" }], highlight: ["sort"] },
      takeaway: "**출처 분류**에서 7줄 중 **남의 것 5줄**이 나온다",
      narration: "출처 분류는 커널이 붙인 protocol을 보고 kernel인 2줄을 빼고 남의 것 5줄을 기억한다.",
      mentions: ["출처 분류", "남의 것 5줄"],
    },
    {
      label: "삭제",
      title: "link를 설정할 때 노드 전체를 정리한다",
      subtitle: "지운 뒤 2줄만 남음",
      diagram: { nodes: [CONF("기본 true"), ENUM("7줄 받음"), SORT("남의 것 5줄"), LINK("정리 함수 호출", "accent"), DEL("5번 실행")], edges: [{ from: "conf", to: "enum" }, { from: "enum", to: "sort" }, { from: "sort", to: "link" }, { from: "link", to: "del" }], pulses: [{ from: "link", to: "del", kind: "request" }], highlight: ["link", "del"] },
      takeaway: "**link 설정**에서 **규칙 삭제**가 5번 돈다",
      narration: "link 설정이 정리 함수를 부르면 규칙 삭제가 남의 규칙마다 RTM_DELRULE을 보내 5번 실행된다.",
      mentions: ["link 설정", "규칙 삭제", "5번 실행"],
    },
  ],
};

/* 9절 unit-source */
const DIE = (role: string, tone: Tone = "warn") => N("die", "프로세스 종료", role, C[0], R[0], tone);
const TIMER = (role: string, tone: Tone = "base") => N("timer", "타이머", role, C[1], R[0], tone);
const REQUEST = (role: string, tone: Tone = "base") => N("start", "시작 요청", role, C[1], R[1], tone);
const COUNT = (role: string, tone: Tone = "store") => N("count", "창과 횟수", role, C[0], R[1], tone);
const STOP = (role: string, tone: Tone = "warn") => N("stop", "거절", role, C[0], R[2], tone);
export const SB_UNIT: ShortExplainerSpec = {
  id: "sb-unit-src",
  tag: "9절 원문 경로",
  question: "한도는 어디서 세나?",
  scenes: [
    {
      label: "예약",
      title: "프로세스가 죽으면 타이머를 건다",
      subtitle: "Restart= 설정을 본다",
      diagram: { nodes: [DIE("실패 결과"), TIMER("RestartSec 뒤", "accent"), REQUEST("아직 전", "muted")], edges: [{ from: "die", to: "timer" }], pulses: [{ from: "die", to: "timer", kind: "request" }], highlight: ["timer"] },
      takeaway: "**프로세스 종료** 뒤 **타이머**가 다음 시작을 예약한다",
      narration: "프로세스 종료의 결과가 성공이 아니면 on-failure는 타이머를 RestartSec 뒤로 건다.",
      mentions: ["프로세스 종료", "타이머", "RestartSec"],
    },
    {
      label: "셈",
      title: "모든 시작 요청이 같은 검사를 지난다",
      subtitle: "시각과 횟수만 기억",
      diagram: { nodes: [DIE("실패 결과"), TIMER("RestartSec 뒤"), REQUEST("자동도 포함", "accent"), COUNT("10초·5번", "accent")], edges: [{ from: "die", to: "timer" }, { from: "timer", to: "start" }, { from: "start", to: "count" }], pulses: [{ from: "start", to: "count", kind: "request" }], highlight: ["start", "count"] },
      takeaway: "**시작 요청**마다 **창과 횟수**를 확인한다",
      narration: "타이머가 울리면 시작 요청이 되고, 창과 횟수를 보는 검사를 거친다. 기본은 10초·5번이다.",
      mentions: ["시작 요청", "창과 횟수", "10초·5번"],
    },
    {
      label: "거절",
      title: "7.5초의 여섯째 요청은 거절된다",
      subtitle: "start-limit-hit",
      diagram: { nodes: [DIE("실패 결과"), TIMER("RestartSec 뒤"), REQUEST("7.5초 여섯째"), COUNT("5번 이미 참"), STOP("failed 상태")], edges: [{ from: "die", to: "timer" }, { from: "timer", to: "start" }, { from: "start", to: "count" }, { from: "count", to: "stop" }], pulses: [{ from: "count", to: "stop", kind: "request" }], highlight: ["stop"] },
      takeaway: "**7.5초 여섯째**는 **거절**되고 failed가 된다",
      narration: "7.5초 여섯째 요청은 창이 열린 지 10초가 안 됐고 이미 5번을 셌으므로 거절된다. 서비스는 failed 상태로 멈춘다.",
      mentions: ["7.5초 여섯째", "거절", "failed 상태"],
    },
  ],
};

/* 10절 diagnose */
const NOW = (role: string, tone: Tone = "base") => N("st", "지금 상태", role, C[0], R[0], tone);
const LOG = (role: string, tone: Tone = "base") => N("lg", "이번 부팅 로그", role, C[0], R[1], tone);
const WAIT = (role: string, tone: Tone = "base") => N("or", "기다린 순서", role, C[0], R[2], tone);
const FIX = (role: string, tone: Tone = "warn") => N("fix", "빠진 줄", role, C[1], R[2], tone);
export const SB_DIAGNOSE: ShortExplainerSpec = {
  id: "sb-diagnose",
  tag: "10절 보는 순서",
  question: "무엇부터 보나?",
  scenes: [
    {
      label: "상태",
      title: "지금 상태와 마지막 결과를 본다",
      subtitle: "systemctl status",
      diagram: { nodes: [NOW("start-limit-hit", "accent"), LOG("다음에 볼 곳", "muted")], highlight: ["st"] },
      takeaway: "**지금 상태**에서 **start-limit-hit**가 보이면 재시작 한도다",
      narration: "지금 상태를 먼저 본다. api.service라면 failed 결과에 start-limit-hit가 적혀 있다.",
      mentions: ["지금 상태", "start-limit-hit"],
    },
    {
      label: "로그",
      title: "이번 부팅에 남긴 기록을 본다",
      subtitle: "journalctl -b",
      diagram: { nodes: [NOW("start-limit-hit"), LOG("bind 실패 5줄", "accent")], edges: [{ from: "st", to: "lg" }], pulses: [{ from: "st", to: "lg", kind: "request" }], highlight: ["lg"] },
      takeaway: "**이번 부팅 로그**가 앞선 다섯 번의 이유를 알려 준다",
      narration: "이번 부팅 로그에는 bind 실패 5줄과 너무 빨리 반복했다는 경고가 이어서 남는다.",
      mentions: ["이번 부팅 로그", "bind 실패 5줄"],
    },
    {
      label: "순서",
      title: "무엇을 기다리고 섰는지 본다",
      subtitle: "list-dependencies",
      diagram: { nodes: [NOW("start-limit-hit"), LOG("bind 실패 5줄"), WAIT("target 확인", "accent"), FIX("online 없음")], edges: [{ from: "st", to: "lg" }, { from: "lg", to: "or" }, { from: "or", to: "fix" }], pulses: [{ from: "or", to: "fix", kind: "request" }], highlight: ["or", "fix"] },
      takeaway: "**기다린 순서**에서 **online 없음**이면 두 줄이 빠졌다",
      narration: "기다린 순서를 보아 network.target만 있고 online 없음이면 5절의 빠진 줄, 곧 Wants=와 After=를 적는다.",
      mentions: ["기다린 순서", "online 없음", "빠진 줄"],
    },
  ],
};

/* 12절 boundary */
export const SB_BOUNDARY: ShortExplainerSpec = {
  id: "sb-boundary",
  tag: "12절 근거 범위",
  question: "어디까지 말하나?",
  scenes: [
    {
      label: "원문",
      title: "코드는 systemd v249를 읽었다",
      subtitle: "배포판 패치는 안 읽음",
      diagram: { nodes: [N("src", "v249 원문", "코드 근거", C[0], R[0], "accent"), N("ubu", "Ubuntu 249.11", "패치 더 있음", C[1], R[0], "muted"), N("dd", "Datadog 예시", "다음 장면", C[0], R[1], "muted")], highlight: ["src"] },
      takeaway: "근거는 **v249 원문**이고 **Ubuntu 249.11**과 완전히 같지는 않다",
      narration: "networkd 코드는 v249 원문으로 읽었다. Ubuntu 249.11은 배포판 패치를 더 얹었다.",
      mentions: ["v249 원문", "Ubuntu 249.11"],
    },
    {
      label: "사례",
      title: "규칙 7줄은 AWS 노드 예시다",
      subtitle: "다른 CNI는 다른 규칙",
      diagram: { nodes: [N("src", "v249 원문", "코드 근거", C[0], R[0]), N("ubu", "Ubuntu 249.11", "패치 더 있음", C[1], R[0], "muted"), N("dd", "Datadog 예시", "규칙 7줄", C[0], R[1], "accent")], highlight: ["dd"] },
      takeaway: "**Datadog 예시**의 규칙은 모든 노드의 규칙이 아니다",
      narration: "Datadog 예시의 규칙 7줄은 AWS 노드의 것이다. Cilium의 다른 모드나 다른 CNI는 다른 규칙을 깐다.",
      mentions: ["Datadog 예시", "규칙 7줄"],
    },
    {
      label: "가정",
      title: "0.5초와 9초는 측정값이 아니다",
      subtitle: "6절의 계산용 가정",
      diagram: { nodes: [N("src", "v249 원문", "코드 근거", C[0], R[0]), N("ubu", "Ubuntu 249.11", "패치 더 있음", C[1], R[0], "muted"), N("dd", "Datadog 예시", "규칙 7줄", C[0], R[1]), N("as", "0.5초·9초", "손계산 가정", C[1], R[1], "warn")], highlight: ["as"] },
      takeaway: "**0.5초·9초**는 계산을 위한 가정이다",
      narration: "0.5초·9초는 6절을 위한 손계산 가정이며 호스트에서 측정한 값이 아니다.",
      mentions: ["0.5초·9초", "가정"],
    },
  ],
};

/* 13절 review-questions */
export const SB_REVIEW: ShortExplainerSpec = {
  id: "sb-review",
  tag: "13절 바꿔 보기",
  question: "조건을 바꾸면?",
  scenes: [
    {
      label: "규칙",
      title: "0번 local이 그대로라면",
      subtitle: "99번 규칙만 더한다",
      diagram: { nodes: [N("q1", "규칙 배치", "0번 유지·99번", C[0], R[0], "accent"), N("q2", "재시작 간격", "다음 물음", C[0], R[1], "muted")], highlight: ["q1"] },
      takeaway: "**규칙 배치**를 바꾸면 노드 연결은 어떻게 될까",
      narration: "첫째 물음은 규칙 배치다. 0번 local이 남고 99번만 더해진 상태에서 재시작 뒤를 예상해 본다.",
      mentions: ["규칙 배치"],
    },
    {
      label: "간격",
      title: "RestartSec을 1.5초로 바꾼다면",
      subtitle: "실행 시간은 0.5초",
      diagram: { nodes: [N("q1", "규칙 배치", "0번 유지·99번", C[0], R[0]), N("q2", "재시작 간격", "RestartSec 1.5", C[0], R[1], "accent")], highlight: ["q2"] },
      takeaway: "**재시작 간격**이 바뀌면 한도와 주소 중 무엇이 먼저일까",
      narration: "둘째 물음은 재시작 간격이다. 몇 초에 무엇이 생기고 9초의 주소를 볼 수 있는지 세어 본다.",
      mentions: ["재시작 간격"],
    },
    {
      label: "시험",
      title: "재부팅 시험만 하는 팀이라면",
      subtitle: "시험 하나를 바꾼다",
      diagram: { nodes: [N("q1", "규칙 배치", "0번 유지·99번", C[0], R[0]), N("q2", "재시작 간격", "RestartSec 1.5", C[0], R[1]), N("q3", "업데이트 시험", "무엇을 바꿀까", C[0], R[2], "accent")], highlight: ["q3"] },
      takeaway: "**업데이트 시험**은 어떤 상태에서 시작해야 할까",
      narration: "셋째 물음은 업데이트 시험이다. 데몬 업데이트의 위험을 잡는 시험의 시작 상태를 정해 본다.",
      mentions: ["업데이트 시험"],
    },
  ],
};
