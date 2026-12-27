import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 층(1권 2부 2장 증상에서 원인까지) 흐름. 부 층의 이 장 칸을 확대한 것이라 zoom.origin이 그 상자 가운데(222, 99)다.
 * 장면 i ↔ 본문 절: linux-server-interview-incident-map, linux-memory-page-cache-oom, linux-disk-full-inode-deleted-files, linux-process-signals-pid1-fds, linux-tcp-time-wait-ports-backlog, linux-systemd-boot-change-incidents (맨 앞 장면은 도입, target null).
 * 숫자는 해당 절 글의 값이다: load 30.02와 CPU 32개, exit 137, 30GiB, 10초·137, 초당 600·28,232·48초·60초, 규칙 7줄 중 5줄 삭제.
 */
const ZOOM = { path: ["Cloud", "1권", "장애 좁히기"], origin: { x: 222, y: 99 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone });
const A1 = (role = "후보 좁히기", tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a1", label: "첫 60초", role, x: C[1], y: R[0], tone });
const A2 = (role = "회수와 kill", tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a2", label: "메모리·OOM", role, x: C[1], y: R[1], tone });
const A3 = (role = "네 가지 계정", tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a3", label: "디스크 계정", role, x: C[0], y: R[1], tone });
const A4 = (role = "종료 순서", tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a4", label: "신호·PID 1", role, x: C[0], y: R[2], tone });
const A5 = (role = "연결 장부", tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a5", label: "포트·대기열", role, x: C[1], y: R[2], tone });
const A6 = (role = "unit 순서", tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a6", label: "부팅·재시작", role, x: C[1], y: R[3], tone });

export const CLOUD_CHAPTER_LINUX_INCIDENTS_FLOW_SHORT: ShortExplainerSpec = {
  id: "cl-incidents",
  tag: "장애 좁히기",
  question: "증상은 어느 자원인가?",
  scenes: [
    {
      label: "신고",
      title: "요청이 실패한다는 신고에서 시작한다",
      subtitle: "증상을 자원 하나로",
      diagram: {
        nodes: [REQ("느리거나 실패", "accent"), A1(), A2(), A3(), A4(), A5(), A6()],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**요청 하나**의 실패를 **첫 60초**부터 자원별 진단으로 좁힌다",
      narration: "느리거나 실패한 요청 하나에는 원인 후보가 여럿이다. 첫 60초에 후보를 좁힌 뒤 메모리·OOM, 디스크 계정, 신호·PID 1, 포트·대기열, 부팅·재시작을 하나씩 확인한다.",
      mentions: ["요청 하나", "첫 60초", "메모리·OOM", "디스크 계정", "신호·PID 1", "포트·대기열", "부팅·재시작"],
    },
    {
      label: "지도",
      title: "load 30을 봤다면 다음에 무엇을 칠까",
      subtitle: "오류와 포화를 먼저 본다",
      diagram: {
        nodes: [REQ("느리다는 신고"), A1("load 30", "accent"), A2(), A3(), A4(), A5(), A6()],
        edges: [{ from: "req", to: "a1" }],
        pulses: [{ from: "req", to: "a1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a1"],
      },
      takeaway: "**첫 60초**는 **load 30**을 CPU 수와 견줘 자원 하나로 좁힌다",
      narration: "접속해서 uptime을 치니 load 30.02가 나온다. 첫 60초는 오류와 포화를 먼저 보는데, 이 load 30은 CPU 32개와 16개에서 뜻이 다르고 CPU를 기다리는 줄과 디스크를 기다리는 줄이 섞여 있어 다른 도구로 갈라야 한다.",
      mentions: ["첫 60초", "load 30"],
    },
    {
      label: "메모리",
      title: "사용률 90%는 멀쩡했고 컨테이너는 137로 죽었다",
      subtitle: "돌려받을 수 있는 몫을 가린다",
      diagram: {
        nodes: [REQ("137로 끊김"), A1(), A2("exit 137", "accent"), A3(), A4(), A5(), A6()],
        edges: [{ from: "a1", to: "a2" }],
        pulses: [{ from: "a1", to: "a2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a2"],
      },
      takeaway: "**메모리·OOM**은 available과 회수 압력을 보고 **exit 137**의 증거를 찾는다",
      narration: "page cache로 채운 RAM은 돌려받을 수 있어 used만 보면 속는다. 메모리·OOM은 회수할 것이 바닥났을 때 OOM killer가 SIGKILL을 보낸다는 데서 출발하되, exit 137은 SIGKILL이라는 뜻일 뿐이라 OOM 증거를 따로 확인한다.",
      mentions: ["메모리·OOM", "exit 137"],
    },
    {
      label: "디스크",
      title: "지웠는데도 df가 여전히 가득 차다",
      subtitle: "네 계정 가운데 무엇이 바닥났나",
      diagram: {
        nodes: [REQ("쓰기가 실패"), A1(), A2(), A3("lsof +L1", "accent"), A4(), A5(), A6()],
        edges: [{ from: "a2", to: "a3" }],
        pulses: [{ from: "a2", to: "a3", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a3"],
      },
      takeaway: "**디스크 계정**은 블록, inode, 예약, 열린 삭제 파일을 **lsof +L1**까지 가른다",
      narration: "30GiB 로그를 rm으로 지워도 열어 둔 프로세스가 있으면 블록은 풀리지 않는다. 디스크 계정은 df -h, df -i, du, lsof +L1을 차례로 맞대어 어느 계정이 바닥났는지 찾는다.",
      mentions: ["디스크 계정", "lsof +L1"],
    },
    {
      label: "종료",
      title: "docker stop이 10초를 채우고 137로 끝난다",
      subtitle: "PID 1이 신호를 받는지 본다",
      diagram: {
        nodes: [REQ("내릴 때 끊김"), A1(), A2(), A3(), A4("10초 뒤 KILL", "accent"), A5(), A6()],
        edges: [{ from: "a3", to: "a4" }],
        pulses: [{ from: "a3", to: "a4", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a4"],
      },
      takeaway: "**신호·PID 1**에서 처리기 없는 SIGTERM은 버려지고 **10초 뒤 KILL**이 온다",
      narration: "컨테이너의 PID 1은 처리기를 등록하지 않은 신호를 커널이 버린다. 신호·PID 1을 놓치면 정리가 시작되지 않은 채 10초 뒤 KILL이 와서 처리 중이던 주문 요청이 끊긴다(가정).",
      mentions: ["신호·PID 1", "10초 뒤 KILL"],
    },
    {
      label: "연결",
      title: "CPU는 한가한데 새 연결이 열리지 않는다",
      subtitle: "포트와 accept 대기열의 장부",
      diagram: {
        nodes: [REQ("연결이 안 열림"), A1(), A2(), A3(), A4(), A5("포트 28,232", "accent"), A6()],
        edges: [{ from: "a4", to: "a5" }],
        pulses: [{ from: "a4", to: "a5", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a5"],
      },
      takeaway: "**포트·대기열**에서 기본 **포트 28,232**개가 초당 600개로 48초째에 마른다",
      narration: "먼저 끊은 쪽은 연결을 TIME_WAIT로 60초 붙잡는다. 포트·대기열을 보면 초당 600개를 여는 서버는 기본 범위의 포트 28,232개를 48초째에 다 쓰고, 받는 쪽은 accept 대기열이 차면 SYN을 버린다(가정).",
      mentions: ["포트·대기열", "포트 28,232"],
    },
    {
      label: "부팅",
      title: "부팅 때는 무사했고 재시작 때 끊겼다",
      subtitle: "순서와 요구, 그리고 둘째 변경 경로",
      diagram: {
        nodes: [REQ("재시작 뒤 끊김"), A1(), A2(), A3(), A4(), A5(), A6("규칙 5줄 삭제", "accent")],
        edges: [{ from: "a5", to: "a6" }],
        pulses: [{ from: "a5", to: "a6", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a6"],
      },
      takeaway: "**부팅·재시작**은 만나는 상태가 달라 **규칙 5줄 삭제**가 재시작에만 난다",
      narration: "systemd는 순서와 요구를 따로 적은 그래프로 부팅하고 재시작한다. 부팅·재시작의 차이 때문에 Datadog이 예로 든 노드에서 networkd는 재시작하며 남의 규칙 5줄 삭제를 했고, 부팅 때는 지울 규칙이 없었다.",
      mentions: ["부팅·재시작", "규칙 5줄 삭제"],
    },
  ],
};
