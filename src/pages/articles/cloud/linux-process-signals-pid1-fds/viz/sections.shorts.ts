// 절 머리의 작은 흐름 그림. 숫자는 모두 본문에 있는 값이다.
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
/** from → to 선과 그 위를 가는 요청 점. 마지막 선이 이번 장면의 움직임이다. */
const D = (nodes: ShortNode[], links: [string, string][] = [], highlight: string[] = []): ShortDiagram => ({
  nodes,
  edges: links.map(([from, to]) => ({ from, to })),
  pulses: links.slice(-1).map(([from, to]) => ({ from, to, kind: "request" as const })),
  highlight,
});

// 1절
const stopA = (role = "SIGTERM 보냄", tone: Tone = "base") => N("stop", "docker stop", role, 0, 0, tone);
const shA = (role: string, tone: Tone = "base") => N("sh", "start.sh", role, 0, 1, tone);
const pyA = (role: string, tone: Tone = "base") => N("py", "python", role, 0, 2, tone);
export const SIG_OVERVIEW: ShortExplainerSpec = {
  id: "sig-overview",
  tag: "증상",
  question: "신호는 어디서 멈췄나?",
  scenes: [
    {
      label: "보냄",
      title: "docker stop의 SIGTERM은 PID 1로 간다",
      subtitle: "(가정) shop-api 컨테이너",
      diagram: D([stopA(undefined, "accent"), shA("PID 1")], [["stop", "sh"]], ["stop"]),
      takeaway: "**docker stop**의 첫 신호는 **start.sh**가 받는 자리에 온다",
      narration: "docker stop이 컨테이너의 PID 1인 start.sh에 SIGTERM을 보낸다.",
      mentions: ["docker stop", "start.sh", "PID 1"],
    },
    {
      label: "버림",
      title: "trap 없는 PID 1에서 신호가 버려진다",
      subtitle: "python은 받은 적이 없다",
      diagram: D([stopA(), shA("신호 버려짐", "warn"), pyA("못 받음")], [["stop", "sh"], ["sh", "py"]], ["sh"]),
      takeaway: "**python**은 SIGTERM을 받지 못해 정리를 시작하지 않는다",
      narration: "start.sh에는 trap이 없어 커널이 신호를 버린다. python은 아무것도 받지 못한다.",
      mentions: ["start.sh", "python"],
    },
    {
      label: "강제",
      title: "10초 뒤 SIGKILL이 와서 137이 남는다",
      subtitle: "128 + 9",
      diagram: D([stopA("10초 뒤 KILL", "accent"), shA("137로 종료", "warn"), pyA("함께 종료", "warn")], [["stop", "sh"], ["sh", "py"]], ["stop"]),
      takeaway: "**10초 뒤 KILL**로 둘 다 끝나고 137이 남는다",
      narration: "유예가 끝나는 10초 뒤 KILL이 온다. start.sh가 끝나면 python도 함께 끝난다.",
      mentions: ["10초 뒤 KILL", "start.sh", "python"],
    },
  ],
};

// 2절
const parent = (role: string, tone: Tone = "base") => N("parent", "부모", role, 0, 0, tone);
const child = (role: string, tone: Tone = "base") => N("child", "자식", role, 0, 1, tone);
const slot = (role: string, tone: Tone = "store") => N("slot", "남은 흔적", role, 1, 1, tone);
export const SIG_LIFE: ShortExplainerSpec = {
  id: "sig-life",
  tag: "생애",
  question: "프로세스는 어떻게 끝날까?",
  scenes: [
    { label: "만들기", title: "부모가 자기를 복제해 자식을 만든다", subtitle: "첫 번째", diagram: D([parent("복제", "accent"), child("새로 생김")], [["parent", "child"]], ["child"]), takeaway: "**부모**가 **자식**을 만든다", narration: "실행 중인 부모가 자기를 복제해 자식을 만든다.", mentions: ["부모", "자식"] },
    { label: "바꾸기", title: "자식은 다른 프로그램으로 갈아 끼운다", subtitle: "두 번째", diagram: D([parent("기다림"), child("새 프로그램", "accent")], [["parent", "child"]], ["child"]), takeaway: "**자식**의 내용만 **새 프로그램**으로 바뀐다", narration: "자식은 복제된 몸을 새 프로그램으로 갈아 끼우고 일을 한다.", mentions: ["자식", "새 프로그램"] },
    { label: "끝내기", title: "일을 마치면 종료 결과가 남는다", subtitle: "세 번째", diagram: D([parent("아직 안 읽음"), child("종료"), slot("종료 결과", "accent")], [["parent", "child"], ["child", "slot"]], ["slot"]), takeaway: "끝난 **자식**은 **남은 흔적**을 둔다", narration: "자식이 끝나면 종료 결과가 남은 흔적으로 보관된다.", mentions: ["자식", "남은 흔적", "종료 결과"] },
    { label: "거두기", title: "부모가 결과를 읽으면 흔적이 사라진다", subtitle: "네 번째", diagram: D([parent("결과를 읽음", "accent"), child("종료"), slot("비워짐", "muted")], [["slot", "parent"]], ["parent"]), takeaway: "**부모**가 읽어야 **남은 흔적**이 사라진다", narration: "부모가 결과를 읽어 가면 남은 흔적까지 완전히 사라진다.", mentions: ["부모", "남은 흔적"] },
  ],
};

// 3절
const stopC = (role: string, tone: Tone = "base") => N("stop", "docker stop", role, 0, 0, tone);
const wait = (role: string, tone: Tone = "base") => N("wait", "유예", role, 0, 1, tone);
const code = (role: string, tone: Tone = "base") => N("code", "종료 코드", role, 0, 2, tone);
export const SIG_CASE: ShortExplainerSpec = {
  id: "sig-case",
  tag: "두 숫자",
  question: "10초와 137의 관계는?",
  scenes: [
    { label: "첫 신호", title: "먼저 SIGTERM을 보낸다", subtitle: "Docker 문서", diagram: D([stopC("SIGTERM", "accent"), wait("10초 시작")], [["stop", "wait"]], ["stop"]), takeaway: "**docker stop**은 **SIGTERM**부터 보낸다", narration: "docker stop은 주 프로세스에 SIGTERM을 보내고 유예를 센다.", mentions: ["docker stop", "SIGTERM", "유예"] },
    { label: "유예", title: "10초를 다 채웠다는 것의 뜻", subtitle: "Linux 컨테이너 기본값", diagram: D([stopC("SIGKILL", "accent"), wait("10초 경과", "warn")], [["stop", "wait"]], ["wait"]), takeaway: "**10초 경과**는 SIGTERM이 효과가 없었다는 뜻이다", narration: "유예로 준 10초 경과 뒤에야 SIGKILL이 온다.", mentions: ["10초 경과", "SIGKILL"] },
    { label: "코드", title: "128에 신호 번호를 더한다", subtitle: "SIGKILL 9 → 137", diagram: D([stopC("SIGKILL"), wait("10초 경과"), code("128+9=137", "accent")], [["stop", "wait"], ["wait", "code"]], ["code"]), takeaway: "**128+9=137**, SIGTERM이었다면 143이다", narration: "종료 코드는 128+9=137이다. SIGTERM으로 끝났다면 143이 남았을 것이다.", mentions: ["종료 코드", "128+9=137"] },
  ],
};

// 5절
const sig = (role: string, tone: Tone = "base") => N("sig", "신호 도착", role, 0, 0, tone);
const handler = (role: string, tone: Tone = "base") => N("handler", "처리기", role, 0, 1, tone);
const kill = (role: string, tone: Tone = "base") => N("kill", "SIGKILL", role, 1, 1, tone);
const mask = (role: string, tone: Tone = "store") => N("mask", "마스크", role, 1, 0, tone);
export const SIG_KINDS: ShortExplainerSpec = {
  id: "sig-kinds",
  tag: "신호",
  question: "신호를 어떻게 다룰까?",
  scenes: [
    { label: "처리기", title: "SIGTERM은 처리기로 정리할 수 있다", subtitle: "기본 동작은 종료", diagram: D([sig("SIGTERM", "accent"), handler("정리 뒤 종료")], [["sig", "handler"]], ["handler"]), takeaway: "**처리기**가 있으면 **SIGTERM**에 정리할 기회가 생긴다", narration: "SIGTERM을 처리기가 받으면 진행 중인 요청을 끝내고 나갈 수 있다.", mentions: ["SIGTERM", "처리기"] },
    { label: "SIGKILL", title: "SIGKILL은 처리기를 거치지 않는다", subtitle: "막기·무시도 불가", diagram: D([sig("9번"), handler("거치지 않음", "muted"), kill("바로 종료", "warn")], [["sig", "kill"]], ["kill"]), takeaway: "**SIGKILL**은 정리할 틈 없이 끝낸다", narration: "SIGKILL은 처리기를 둘 수도 막을 수도 없어 바로 종료한다.", mentions: ["SIGKILL", "처리기"] },
    { label: "막기", title: "막은 신호는 pending으로 남는다", subtitle: "버리는 것과 다르다", diagram: D([sig("SIGTERM"), handler("나중에 실행"), mask("pending 보관", "accent")], [["sig", "mask"], ["mask", "handler"]], ["mask"]), takeaway: "**마스크**는 신호를 버리지 않고 **pending**으로 둔다", narration: "마스크로 막은 신호는 pending으로 남아 있다가 막기를 풀면 처리기에 전달된다.", mentions: ["마스크", "pending", "처리기"] },
  ],
};

// 6절
const reaper = (role: string, tone: Tone = "base") => N("reaper", "reaper", role, 0, 0, tone);
const init = (role: string, tone: Tone = "base") => N("init", "PID 1", role, 0, 1, tone);
const emfile = (role: string, tone: Tone = "base") => N("emfile", "EMFILE", role, 0, 2, tone);
const enfile = (role: string, tone: Tone = "base") => N("enfile", "ENFILE", role, 1, 2, tone);
export const SIG_NAMES: ShortExplainerSpec = {
  id: "sig-names",
  tag: "이름",
  question: "누가 거두고 누가 버릴까?",
  scenes: [
    { label: "reaper", title: "고아를 넘겨받아 거두는 쪽", subtitle: "namespace마다 하나", diagram: D([reaper("고아를 wait", "accent"), init("child_reaper")], [["init", "reaper"]], ["reaper"]), takeaway: "**PID 1**이 그 namespace의 **reaper**다", narration: "고아가 된 자식을 wait해 주는 reaper는 namespace에서는 PID 1이다.", mentions: ["reaper", "PID 1"] },
    { label: "보호", title: "PID 1에는 UNKILLABLE이 붙는다", subtitle: "처리기 없는 신호를 버린다", diagram: D([reaper("고아를 wait"), init("UNKILLABLE", "accent")], [["init", "reaper"]], ["init"]), takeaway: "**UNKILLABLE**은 처리기 없는 신호를 막는다", narration: "커널은 PID 1에 UNKILLABLE을 붙여 처리기를 등록하지 않은 신호를 넘기지 않는다.", mentions: ["PID 1", "UNKILLABLE"] },
    { label: "fd 이름", title: "Too many open files를 일으키는 두 가지 한도", subtitle: "프로세스와 서버 전체", diagram: D([reaper("고아를 wait", "muted"), init("UNKILLABLE", "muted"), emfile("프로세스", "accent"), enfile("서버 전체", "accent")], [], ["emfile", "enfile"]), takeaway: "**EMFILE**은 프로세스, **ENFILE**은 서버 전체 한도다", narration: "프로세스 한도를 넘으면 EMFILE, 서버 전체의 file-max를 넘으면 ENFILE이 난다.", mentions: ["EMFILE", "ENFILE"] },
  ],
};

// 8절
const born = (role: string, tone: Tone = "base") => N("born", "첫 프로세스", role, 0, 0, tone);
const send = (role: string, tone: Tone = "base") => N("send", "보낼 때", role, 0, 1, tone);
const drop = (role: string, tone: Tone = "base") => N("drop", "버림 판정", role, 0, 2, tone);
const recv = (role: string, tone: Tone = "base") => N("recv", "받을 때", role, 0, 3, tone);
export const SIG_KERNEL: ShortExplainerSpec = {
  id: "sig-kernel",
  tag: "커널",
  question: "규칙은 어디에 있나?",
  scenes: [
    { label: "표시", title: "첫 프로세스에 표시를 켠다", subtitle: "fork.c 2558~2561행", diagram: D([born("UNKILLABLE", "accent"), send("다음 관문", "muted"), drop("그다음", "muted")], [], ["born"]), takeaway: "**첫 프로세스**에 **UNKILLABLE**이 켜진다", narration: "새 PID namespace의 첫 프로세스는 child_reaper가 되고 UNKILLABLE이 켜진다.", mentions: ["첫 프로세스", "UNKILLABLE"] },
    { label: "force", title: "보낸 쪽을 보고 force를 정한다", subtitle: "signal.c 1241~1245행", diagram: D([born("UNKILLABLE"), send("force 결정", "accent")], [["born", "send"]], ["send"]), takeaway: "조상 namespace에서 왔으면 **force**가 참이다", narration: "send_signal_locked는 보낼 때 보낸 쪽이 조상 namespace인지 보고 force를 정한다.", mentions: ["보낼 때", "force"] },
    { label: "버림", title: "세 조건이 맞으면 대기열에 넣지 않는다", subtitle: "signal.c 92~94행", diagram: D([born("UNKILLABLE"), send("force 결정"), drop("SIGTERM 탈락", "warn")], [["born", "send"], ["send", "drop"]], ["drop"]), takeaway: "**SIGTERM 탈락**: 처리기 없는 PID 1의 신호는 사라진다", narration: "버림 판정에서 UNKILLABLE, SIG_DFL, kernel_only 아님 세 조건이 모두 맞으면 SIGTERM 탈락으로 끝난다.", mentions: ["버림 판정", "SIGTERM 탈락"] },
    { label: "받을 때", title: "받는 쪽에서도 init을 한 번 더 지킨다", subtitle: "signal.c 2843~2845행", diagram: D([born("UNKILLABLE"), send("force 결정"), drop("SIGTERM 탈락"), recv("기본 동작 생략", "accent")], [["born", "send"], ["send", "drop"], ["drop", "recv"]], ["recv"]), takeaway: "**받을 때**도 init의 기본 동작을 건너뛴다", narration: "get_signal은 받을 때 init이면 kernel_only가 아닌 신호의 기본 동작을 건너뛴다.", mentions: ["받을 때", "기본 동작"] },
  ],
};

// 9절
const helper = (role: string, tone: Tone = "base") => N("helper", "helper", role, 0, 0, tone);
const zombie = (role: string, tone: Tone = "store") => N("zombie", "좀비", role, 0, 1, tone);
const owner = (role: string, tone: Tone = "base") => N("owner", "부모", role, 0, 2, tone);
const next = (role: string, tone: Tone = "base") => N("next", "새 부모", role, 1, 2, tone);
export const SIG_REAPER: ShortExplainerSpec = {
  id: "sig-reaper",
  tag: "거두기",
  question: "좀비는 누가 거둘까?",
  scenes: [
    { label: "남김", title: "exit_notify가 좀비로 표시한다", subtitle: "exit.c 731~778행", diagram: D([helper("종료"), zombie("EXIT_ZOMBIE", "accent"), owner("SIGCHLD 받음")], [["helper", "zombie"], ["zombie", "owner"]], ["zombie"]), takeaway: "**helper**는 끝나면 **좀비**가 되고 부모에게 알린다", narration: "helper가 끝나면 좀비로 표시되고 부모에게 SIGCHLD가 간다.", mentions: ["helper", "좀비", "부모"] },
    { label: "거둠", title: "부모의 wait가 PID를 놓는다", subtitle: "wait_task_zombie", diagram: D([helper("종료"), zombie("release_task", "muted"), owner("wait 호출", "accent")], [["owner", "zombie"]], ["owner"]), takeaway: "**wait 호출**이 있어야 PID 칸이 비워진다", narration: "부모의 wait 호출이 EXIT_ZOMBIE를 거두고 release_task가 PID를 놓는다.", mentions: ["부모", "wait 호출", "release_task"] },
    { label: "자동", title: "SIG_IGN이면 좀비를 남기지 않는다", subtitle: "do_notify_parent", diagram: D([helper("종료"), zombie("남지 않음", "muted"), owner("SIG_IGN", "accent")], [["helper", "zombie"]], ["owner"]), takeaway: "부모가 **SIG_IGN**이면 자동으로 거둔다", narration: "부모가 SIGCHLD를 SIG_IGN으로 두면 POSIX 규칙에 따라 좀비가 남지 않는다.", mentions: ["부모", "SIG_IGN", "남지 않"] },
    { label: "입양", title: "부모가 먼저 끝나면 고아를 넘긴다", subtitle: "find_new_reaper", diagram: D([helper("고아"), zombie("넘겨짐"), owner("먼저 종료", "warn"), next("subreaper·1번", "accent")], [["zombie", "next"]], ["next"]), takeaway: "고아는 subreaper나 PID 1인 **새 부모**에게 간다", narration: "부모가 먼저 종료하면 같은 스레드 그룹, subreaper, PID 1 순서로 새 부모를 고른다.", mentions: ["새 부모", "subreaper"] },
  ],
};

// 10절
const term = (role = "PID 1에 도착", tone: Tone = "base") => N("term", "SIGTERM", role, 0, 0, tone);
const mid = (label: string, role: string, tone: Tone = "base") => N("mid", label, role, 0, 1, tone);
const app = (role: string, tone: Tone = "base") => N("app", "python", role, 0, 2, tone);
const hz = (role: string, tone: Tone = "store") => N("hz", "helper 좀비", role, 0, 3, tone);
export const SIG_FIXES: ShortExplainerSpec = {
  id: "sig-fixes",
  tag: "고침",
  question: "어느 고침이 무엇을 막나?",
  scenes: [
    { label: "exec만", title: "python이 PID 1이 되면 다시 버려진다", subtitle: "exec만", diagram: D([term(undefined, "accent"), mid("exec", "PID 1 교체"), app("버려짐 137", "warn")], [["term", "mid"], ["mid", "app"]], ["app"]), takeaway: "**exec**만으로는 처리기 없는 **python**이 못 받는다", narration: "exec 뒤 python이 PID 1이 되고 처리기가 없어 SIGTERM이 버려지고 137이 남는다.", mentions: ["exec", "python", "SIGTERM"] },
    { label: "tini만", title: "tini만 붙이면 sh에서 멈춘다", subtitle: "start.sh 그대로", diagram: D([term(), mid("tini·sh", "sh만 받음", "warn"), app("못 받음 143")], [["term", "mid"]], ["mid"]), takeaway: "**tini·sh** 구성은 python에 신호가 닿지 않는다", narration: "tini·sh 구성에서는 tini가 직계 자식인 sh에게만 신호를 보내고, python은 SIGTERM을 받지 못한 채 죽는다.", mentions: ["tini·sh", "python", "SIGTERM"] },
    { label: "함께", title: "tini와 exec를 함께 쓰면 닿는다", subtitle: "또는 tini -g", diagram: D([term(), mid("tini·exec", "신호 전달", "accent"), app("받고 143")], [["term", "mid"], ["mid", "app"]], ["mid"]), takeaway: "**tini·exec**는 닿게 하지만 정리는 못 한다", narration: "tini·exec면 python에 SIGTERM이 닿는다. 처리기가 없으면 요청은 마무리되지 않는다.", mentions: ["tini·exec", "python", "SIGTERM"] },
    { label: "처리기", title: "앱의 처리기와 wait가 남은 구멍을 막는다", subtitle: "앱 코드 수정", diagram: D([term(), mid("tini·exec", "신호 전달"), app("처리기 정리", "accent"), hz("앱이 wait", "accent")], [["term", "mid"], ["mid", "app"], ["app", "hz"]], ["app", "hz"]), takeaway: "**처리기**로 요청을 마치고 **helper 좀비**는 wait한다", narration: "앱에 처리기를 넣어 요청을 정리하고, helper 좀비는 앱이 wait해야 사라진다.", mentions: ["처리기", "helper 좀비"] },
  ],
};

// 11절
const conn = (role: string, tone: Tone = "base") => N("conn", "새 연결", role, 0, 0, tone);
const table = (role: string, tone: Tone = "store") => N("table", "fd 표", role, 0, 1, tone);
const sys = (role: string, tone: Tone = "store") => N("sys", "시스템 전체", role, 0, 2, tone);
export const SIG_FD: ShortExplainerSpec = {
  id: "sig-fd",
  tag: "fd 한도",
  question: "어느 한도에 걸렸나?",
  scenes: [
    { label: "남은 칸", title: "soft 1,024에서 24칸을 이미 썼다", subtitle: "(가정)", diagram: D([conn("accept"), table("남은 1,000칸", "accent")], [["conn", "table"]], ["table"]), takeaway: "**fd 표**에는 연결용 **1,000칸**이 남는다", narration: "soft 1,024인 fd 표에서 24칸을 쓰면 연결에는 1,000칸이 남는다.", mentions: ["fd 표", "1,000칸"] },
    { label: "프로세스", title: "1,001번째 연결은 EMFILE이다", subtitle: "번호 1,024 ≥ 1,024", diagram: D([conn("1,001번째", "accent"), table("EMFILE", "warn")], [["conn", "table"]], ["conn"]), takeaway: "**1,001번째** 연결에서 **EMFILE**이 난다", narration: "1,001번째 연결의 번호 1,024는 soft 값에 걸려 EMFILE이 된다.", mentions: ["1,001번째", "EMFILE"] },
    { label: "서버", title: "file-max에 닿으면 ENFILE이다", subtitle: "다른 검사 위치", diagram: D([conn("accept"), table("프로세스 표"), sys("file-max", "accent")], [["conn", "table"], ["table", "sys"]], ["sys"]), takeaway: "**시스템 전체** 한도를 넘으면 ENFILE이 난다", narration: "프로세스 표에 여유가 있어도 시스템 전체의 file-max에 닿으면 ENFILE이 난다.", mentions: ["시스템 전체", "file-max"] },
  ],
};

// 12절
const mask12 = (role: string, tone: Tone = "base") => N("sigcgt", "SigCgt", role, 0, 0, tone);
const tree = (role: string, tone: Tone = "base") => N("tree", "트리", role, 0, 1, tone);
const trace = (role: string, tone: Tone = "base") => N("trace", "strace", role, 0, 2, tone);
export const SIG_PROOF: ShortExplainerSpec = {
  id: "sig-proof",
  tag: "확인",
  question: "원인을 무엇으로 보일까?",
  scenes: [
    { label: "마스크", title: "PID 1에 SIGTERM 처리기가 있는가", subtitle: "/proc/1/status", diagram: D([mask12("0x4000 자리", "accent"), tree("다음에 확인", "muted"), trace("마지막 확인", "muted")], [], ["sigcgt"]), takeaway: "**SigCgt**의 0x4000 비트가 없으면 처리기가 없다", narration: "SigCgt에서 SIGTERM의 0x4000 자리가 비었는지 본다.", mentions: ["SigCgt", "0x4000"] },
    { label: "트리", title: "PID 1이 누구이고 좀비가 있는가", subtitle: "docker top", diagram: D([mask12("처리기 확인"), tree("PID와 상태", "accent")], [["sigcgt", "tree"]], ["tree"]), takeaway: "**트리**에서 PID 1과 Z 상태를 확인한다", narration: "프로세스 트리에서 PID 1이 sh인지, 좀비(Z)가 있는지 본다.", mentions: ["트리"] },
    { label: "추적", title: "신호가 실제로 어디에 닿는가", subtitle: "host에서 붙인다", diagram: D([mask12("처리기 확인"), tree("PID와 상태"), trace("신호 관찰", "accent")], [["sigcgt", "tree"], ["tree", "trace"]], ["trace"]), takeaway: "**strace**로 SIGTERM 도착과 처리기 실행을 본다", narration: "strace를 붙여 SIGTERM이 오는지, 처리기가 도는지 확인한다.", mentions: ["strace"] },
  ],
};

// 13절
const lb = (role: string, tone: Tone = "base") => N("lb", "부하 분산", role, 0, 0, tone);
const hand = (role: string, tone: Tone = "base") => N("hand", "처리기", role, 0, 1, tone);
const limit = (role: string, tone: Tone = "base") => N("limit", "유예", role, 0, 2, tone);
export const SIG_LIMITS: ShortExplainerSpec = {
  id: "sig-limits",
  tag: "한계",
  question: "처리기면 충분할까?",
  scenes: [
    { label: "넘침", title: "정리가 10초를 넘으면 SIGKILL이 온다", subtitle: "137이 남는다", diagram: D([hand("정리 중"), limit("10초 초과", "warn")], [["hand", "limit"]], ["limit"]), takeaway: "**처리기**가 있어도 **유예**를 넘으면 137이다", narration: "처리기의 정리가 유예를 넘으면 10초 초과로 SIGKILL이 온다.", mentions: ["처리기", "유예", "10초 초과"] },
    { label: "흔적", title: "SIGKILL은 정리 코드를 돌리지 않는다", subtitle: "남는 파일들", diagram: D([hand("실행 안 됨", "muted"), limit("SIGKILL", "warn")], [["hand", "limit"]], ["hand"]), takeaway: "로그 버퍼·임시 파일·잠금 파일이 남을 수 있다", narration: "SIGKILL이 오면 처리기는 실행되지 못해 버퍼의 로그와 잠금 파일이 남을 수 있다.", mentions: ["SIGKILL", "처리기", "실행"] },
    { label: "먼저 빼기", title: "앞단에서 트래픽을 먼저 뺀다", subtitle: "유예는 재서 정한다", diagram: D([lb("요청 먼저 뺌", "accent"), hand("남은 요청"), limit("재서 정함")], [["lb", "hand"], ["hand", "limit"]], ["lb"]), takeaway: "**부하 분산**에서 빼고 **유예**를 처리 시간에 맞춘다", narration: "부하 분산에서 트래픽을 먼저 빼고, 요청 처리 시간을 재서 유예를 정한다.", mentions: ["부하 분산", "유예"] },
  ],
};

// 14절
const q = (id: string, label: string, role: string, row: 0 | 1 | 2, tone: Tone = "base") => N(id, label, role, 0, row, tone);
export const SIG_REVIEW: ShortExplainerSpec = {
  id: "sig-review",
  tag: "예측",
  question: "바꾸면 결과는 어떨까?",
  scenes: [
    { label: "trap", title: "trap만 더하면 몇 초 뒤 끝날까", subtitle: "python은 foreground", diagram: D([q("trap", "trap 추가", "몇 초? 몇 번?", 0, "accent"), q("def", "defunct", "다음 질문", 1, "muted"), q("fm", "file-max", "마지막 질문", 2, "muted")], [], ["trap"]), takeaway: "**trap 추가**만 했을 때의 시간과 코드를 예상한다", narration: "start.sh에 trap 추가만 하고 python은 그대로 둔 경우를 예상해 본다.", mentions: ["trap 추가"] },
    { label: "좀비", title: "tini 뒤에도 defunct가 늘어난다면", subtitle: "PPID를 본다", diagram: D([q("trap", "trap 추가", "몇 초? 몇 번?", 0), q("def", "defunct", "누가 부모?", 1, "accent")], [], ["def"]), takeaway: "**defunct** 줄의 PPID와 고칠 코드를 예상한다", narration: "defunct 줄이 계속 늘 때 누가 부모인지, 누구의 코드를 고칠지 따져 본다.", mentions: ["defunct", "누가 부모"] },
    { label: "file-max", title: "file-max 로그가 찍혔다면", subtitle: "한도를 올린 뒤", diagram: D([q("trap", "trap 추가", "몇 초? 몇 번?", 0), q("def", "defunct", "누가 부모?", 1), q("fm", "file-max", "어디를 볼까?", 2, "accent")], [], ["fm"]), takeaway: "**file-max** 로그는 프로세스 한도와 다른 문제다", narration: "soft를 올린 뒤에도 file-max 로그가 찍힌 경우, 어디를 볼지 생각해 본다.", mentions: ["file-max", "어디를 볼"] },
  ],
};
