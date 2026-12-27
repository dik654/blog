// 장면 1 overview, 2 black-box, 3 case, 4 lifecycle, 5 signals, 6 names, 7 pid1-trace,
// 장면 8 kernel-signal, 9 reaper, 10 fixes, 11 fd-limits, 12 evidence, 13 boundary, 14 review-questions
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/linux-process-signals-pid1-fds. 장 흐름의 "신호·PID 1" 칸(C0·R2)을 확대한 그림이다.
 * 주인공은 장 흐름과 같은 "요청 하나"(C0·R0)다. 숫자(10초, 137, 143, 3시간 2분, 1,001번째)는 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_linux-incidents_contract.md
 */
const ZOOM = { path: ["Cloud", "장애 좁히기", "신호·PID 1"], origin: { x: 66, y: 173 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "base") => N("req", "요청 하나", role, C[0], R[0], tone);
const STOP = (role: string, tone: Tone = "base") => N("stop", "docker stop", role, C[1], R[0], tone);
const INIT = (role: string, tone: Tone = "base") => N("pid1", "PID 1", role, C[0], R[1], tone);
const PY = (role: string, tone: Tone = "base") => N("py", "python", role, C[1], R[1], tone);
const KERNEL = (role: string, tone: Tone = "base") => N("kernel", "커널 판정", role, C[0], R[2], tone);
const ZOMBIE = (role: string, tone: Tone = "store") => N("zombie", "좀비 칸", role, C[1], R[2], tone);
const FD = (role: string, tone: Tone = "store") => N("fd", "fd 표", role, C[1], R[3], tone);

const STOP_PID1: ShortEdge = { from: "stop", to: "pid1" };
const PID1_PY: ShortEdge = { from: "pid1", to: "py" };
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-sig-pid1",
  tag: "신호·PID 1",
  question: "왜 10초 뒤 137일까?",
  scenes: [
    {
      label: "증상",
      title: "docker stop이 10초를 채우고 137로 끝난다",
      subtitle: "1절 · 증상(가정)",
      diagram: {
        nodes: [REQ("내릴 때 끊김", "warn"), STOP("10초 뒤 137", "accent"), INIT("sh start.sh")],
        edges: [STOP_PID1],
        pulses: [ask("stop", "pid1")],
        zoom: ZOOM,
        highlight: ["req", "stop"],
      },
      takeaway: "**요청 하나**가 끊기고 **docker stop**은 10초를 다 쓴다",
      narration: "(가정) 배포 때 shop-api를 내리면 docker stop이 10초를 채우고 137로 끝나며, 처리 중이던 요청 하나가 응답 없이 끊긴다. 컨테이너의 PID 1은 start.sh를 도는 셸이다.",
      mentions: ["docker stop", "요청 하나", "PID 1"],
    },
    {
      label: "생애",
      title: "프로세스를 만들고 바꾸고 끝내고 거둔다",
      subtitle: "2절 · 이름 없는 흐름",
      diagram: {
        nodes: [REQ("처리 중"), STOP("알림 보냄"), INIT("자식을 만듦", "accent"), PY("갈아 끼움", "accent"), ZOMBIE("읽기 전 흔적")],
        edges: [STOP_PID1, PID1_PY, { from: "py", to: "zombie" }],
        pulses: [ask("pid1", "py")],
        zoom: ZOOM,
        highlight: ["py", "zombie"],
      },
      takeaway: "끝난 자식의 결과를 부모가 읽어야 흔적이 사라진다",
      narration: "PID 1이 자식을 만들고 자식은 python으로 갈아 끼운다. 끝난 자식은 부모가 결과를 읽을 때까지 좀비 칸에 남는다.",
      mentions: ["PID 1", "python", "좀비 칸"],
    },
    {
      label: "두 숫자",
      title: "10초는 유예, 137은 128 더하기 9",
      subtitle: "3절 · 작은 사례",
      diagram: {
        nodes: [REQ("응답 없음", "warn"), STOP("유예 10초", "accent"), INIT("128+9=137", "accent"), PY("PID 7")],
        edges: [STOP_PID1, PID1_PY],
        pulses: [ask("stop", "pid1")],
        zoom: ZOOM,
        highlight: ["stop", "pid1"],
      },
      takeaway: "**유예 10초**를 다 쓰고 9번 신호로 죽었다",
      narration: "docker stop의 유예 10초가 지나야 SIGKILL이 온다. PID 1의 종료 코드 128+9=137은 SIGTERM이 아무 효과도 내지 못했다는 뜻이다.",
      mentions: ["유예 10초", "PID 1", "128+9=137"],
    },
    {
      label: "좀비",
      title: "wait하지 않으면 PID 칸이 쌓인다",
      subtitle: "4절 · 좀비",
      diagram: {
        nodes: [REQ("처리 중"), STOP("대기"), INIT("부모 셸"), PY("wait 안 함", "warn"), ZOMBIE("3시간 2분", "accent")],
        edges: [PID1_PY, { from: "py", to: "zombie" }],
        pulses: [ask("py", "zombie")],
        zoom: ZOOM,
        highlight: ["zombie"],
      },
      takeaway: "초당 3개면 **3시간 2분** 뒤 PID 칸이 모두 찬다",
      narration: "(가정) python 서버가 helper를 wait하지 않으면 끝난 helper가 좀비 칸에 남는다. 초당 3개씩이면 3시간 2분 뒤 fork가 실패한다.",
      mentions: ["python", "좀비 칸", "3시간 2분"],
    },
    {
      label: "신호",
      title: "SIGTERM은 기회를 주고 SIGKILL은 주지 않는다",
      subtitle: "5절 · 두 신호",
      diagram: {
        nodes: [REQ("처리 중"), STOP("SIGTERM", "accent"), INIT("trap 없음", "warn"), PY("처리기 없음"), ZOMBIE("PID 점유")],
        edges: [STOP_PID1, PID1_PY],
        pulses: [ask("stop", "pid1")],
        zoom: ZOOM,
        highlight: ["stop"],
      },
      takeaway: "**SIGTERM**은 처리기로 받고 SIGKILL은 받을 수 없다",
      narration: "docker stop이 먼저 보내는 SIGTERM은 처리기를 등록해 정리할 수 있는 신호다. 10초 뒤의 SIGKILL은 막을 수도 잡을 수도 없다.",
      mentions: ["docker stop", "SIGTERM"],
    },
    {
      label: "이름",
      title: "PID 1에는 신호를 버리는 표시가 붙는다",
      subtitle: "6절 · 이름",
      diagram: {
        nodes: [REQ("처리 중"), STOP("SIGTERM"), INIT("child_reaper", "accent"), PY("PID 7"), KERNEL("UNKILLABLE", "accent")],
        edges: [STOP_PID1, PID1_PY, { from: "pid1", to: "kernel" }],
        zoom: ZOOM,
        highlight: ["pid1", "kernel"],
      },
      takeaway: "PID 1은 **child_reaper**이고 **UNKILLABLE** 표시를 받는다",
      narration: "namespace의 PID 1은 고아를 거두는 child_reaper다. 커널은 여기에 UNKILLABLE 표시를 붙여 처리기 없는 신호를 버린다.",
      mentions: ["PID 1", "child_reaper", "UNKILLABLE"],
    },
    {
      label: "추적",
      title: "host에서 온 SIGTERM이 PID 1에서 사라진다",
      subtitle: "7절 · 한 경로",
      diagram: {
        nodes: [REQ("끝내 끊김", "warn"), STOP("10초 뒤 KILL"), INIT("처리기 없음", "warn"), PY("신호 못 받음"), KERNEL("SIGTERM 버림", "accent")],
        edges: [{ from: "pid1", to: "kernel" }, PID1_PY],
        pulses: [ask("pid1", "kernel")],
        zoom: ZOOM,
        highlight: ["kernel", "py"],
      },
      takeaway: "**SIGTERM 버림** 뒤 python은 정리를 시작하지 않는다",
      narration: "커널 판정은 SIGTERM 버림이다. python은 신호를 받은 적이 없어 요청 정리를 시작하지 않고, 10초 뒤 KILL로 끝난다.",
      mentions: ["SIGTERM 버림", "python", "10초 뒤 KILL", "커널 판정"],
    },
    {
      label: "원문",
      title: "signal.c는 보낸 쪽과 처리기를 함께 본다",
      subtitle: "8절 · 커널 원문",
      diagram: {
        nodes: [REQ("끊김"), STOP("조상 쪽", "accent"), INIT("SIG_DFL"), PY("PID 7"), KERNEL("force만 참", "accent")],
        edges: [{ from: "pid1", to: "kernel" }, PID1_PY],
        pulses: [ask("pid1", "kernel")],
        zoom: ZOOM,
        highlight: ["stop", "kernel"],
      },
      takeaway: "**force**가 참이어도 SIGTERM은 SIGKILL이 아니라 버려진다",
      narration: "조상 쪽 namespace에서 온 신호라 force만 참이 된다. 그래도 처리기가 SIG_DFL이고 SIGKILL·SIGSTOP이 아니면 버린다.",
      mentions: ["force", "SIG_DFL"],
    },
    {
      label: "거두기",
      title: "exit.c가 좀비를 남기고 wait가 거둔다",
      subtitle: "9절 · 커널 원문",
      diagram: {
        nodes: [REQ("처리 중"), STOP("대기"), INIT("고아를 입양"), PY("부모의 wait", "accent"), ZOMBIE("EXIT_ZOMBIE", "accent")],
        edges: [PID1_PY, { from: "py", to: "zombie" }],
        pulses: [ask("py", "zombie")],
        zoom: ZOOM,
        highlight: ["zombie", "py"],
      },
      takeaway: "**EXIT_ZOMBIE**는 부모의 wait가 올 때까지 남는다",
      narration: "끝난 helper는 EXIT_ZOMBIE로 표시된다. 부모의 wait가 칸을 돌려주고, 부모가 먼저 끝나면 PID 1 같은 새 부모가 입양한다.",
      mentions: ["EXIT_ZOMBIE", "부모의 wait", "PID 1"],
    },
    {
      label: "고침",
      title: "exec·tini·처리기는 다른 구멍을 막는다",
      subtitle: "10절 · 비교",
      diagram: {
        nodes: [REQ("마저 처리", "accent"), STOP("SIGTERM"), N("pid1", "tini", "PID 1", C[0], R[1], "accent"), PY("처리기와 exec", "accent"), ZOMBIE("앱이 wait")],
        edges: [STOP_PID1, PID1_PY],
        pulses: [ask("pid1", "py")],
        zoom: ZOOM,
        highlight: ["pid1", "py"],
      },
      takeaway: "**tini**와 exec로 닿게 하고 **처리기**로 마무리한다",
      narration: "tini가 신호를 전하고 exec가 셸을 비켜 주면 python에 SIGTERM이 닿는다. 처리기가 있어야 요청 하나를 마저 처리하고, helper는 앱이 wait해야 한다.",
      mentions: ["tini", "처리기", "python", "요청 하나"],
    },
    {
      label: "fd",
      title: "fd 번호가 한도에 닿으면 새 연결이 막힌다",
      subtitle: "11절 · fd 한도(가정)",
      diagram: {
        nodes: [REQ("새 연결 거절", "warn"), STOP("이번엔 VM"), INIT("systemd"), PY("accept", "accent"), FD("1,001번째", "accent")],
        edges: [{ from: "py", to: "fd" }],
        pulses: [ask("py", "fd")],
        zoom: ZOOM,
        highlight: ["fd"],
      },
      takeaway: "soft 1,024면 **1,001번째** 연결에서 EMFILE이다",
      narration: "(가정) 같은 서버를 VM 서비스로 돌리면, 24칸을 이미 쓴 fd 표는 1,001번째 연결에서 가득 차 EMFILE이 난다.",
      mentions: ["fd 표", "1,001번째"],
    },
    {
      label: "증명",
      title: "마스크·트리·신호 추적 세 출력을 본다",
      subtitle: "12절 · 확인",
      diagram: {
        nodes: [REQ("원인 확인"), STOP("strace 추적", "accent"), INIT("SigCgt 확인", "accent"), PY("트리 확인", "accent"), KERNEL("/proc 읽기"), ZOMBIE("Z 상태")],
        edges: [PID1_PY, { from: "kernel", to: "pid1" }],
        zoom: ZOOM,
        highlight: ["pid1", "stop", "py"],
      },
      takeaway: "**SigCgt**, 프로세스 트리, **strace**로 원인을 확인한다",
      narration: "SigCgt에서 SIGTERM 처리기를 확인하고, 트리에서 PID 1이 누구인지 보고, strace로 신호가 어디에 닿는지 본다.",
      mentions: ["SigCgt", "strace", "PID 1", "트리"],
    },
    {
      label: "한계",
      title: "처리기가 있어도 유예가 모자라면 137이다",
      subtitle: "13절 · 남는 판단",
      diagram: {
        nodes: [REQ("10초 초과?", "warn"), STOP("유예 늘리기", "accent"), INIT("tini가 맡음"), PY("정리 시간"), KERNEL("SIGKILL", "warn")],
        edges: [{ from: "stop", to: "pid1" }, PID1_PY],
        zoom: ZOOM,
        highlight: ["req", "kernel"],
      },
      takeaway: "**유예**보다 오래 걸리면 결국 SIGKILL이 온다",
      narration: "처리기가 요청 하나를 10초 안에 끝내지 못하면 SIGKILL이 온다. 처리 시간을 재서 유예를 정하고 앞단에서 먼저 손님을 뺀다.",
      mentions: ["유예", "요청 하나", "SIGKILL"],
    },
    {
      label: "예측",
      title: "trap·좀비·file-max를 바꾸면 어떻게 될까",
      subtitle: "14절 · 예측 질문",
      diagram: {
        nodes: [REQ("다음 경우?", "accent"), STOP("trap만 추가"), INIT("tini"), PY("defunct 증가"), ZOMBIE("PPID는?"), FD("file-max?")],
        edges: [STOP_PID1, PID1_PY, { from: "py", to: "zombie" }],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "같은 사례에서 **trap**, 좀비, **file-max**를 바꿔 본다",
      narration: "start.sh에 trap만 더한 경우, defunct 줄이 늘어나는 경우, file-max 로그가 찍힌 경우를 차례로 예상해 본다.",
      mentions: ["trap", "defunct", "file-max"],
    },
  ],
};
