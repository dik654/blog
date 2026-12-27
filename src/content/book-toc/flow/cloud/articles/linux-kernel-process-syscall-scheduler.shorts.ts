import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * cloud/linux-kernel-process-syscall-scheduler 글 머리 큰 그림. 장 흐름의 「CPU 나누기」 칸(C1·R0)을 확대한다.
 * 장면 1 overview, 장면 2 black-box, 장면 3 syscall-case, 장면 4 threads, 장면 5 states,
 * 장면 6 weights, 장면 7 eevdf, 장면 8 kernel-source, 장면 9 observe, 장면 10 boundary, 장면 11 review-questions.
 * 숫자는 모두 글에 있는 값이다. 계약: .ops-logs/flow_cloud_linux-kernel-basics_contract.md
 */
const ZOOM = { path: ["Cloud", "커널", "CPU 나누기"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "muted"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "요청 하나", role, C[0], R[0], tone);
const GATE = (role: string, tone: Tone = "muted") => N("gate", "시스템 콜", role, C[1], R[0], tone);
const TASK = (role: string, tone: Tone = "muted") => N("task", "task", role, C[1], R[1], tone);
const STATE = (role: string, tone: Tone = "muted") => N("state", "상태 글자", role, C[0], R[1], tone);
const SCHED = (role: string, tone: Tone = "muted") => N("sched", "스케줄러", role, C[0], R[2], tone);
const CPU = (role: string, tone: Tone = "muted") => N("cpu", "CPU 2개", role, C[1], R[2], tone);
const BATCH = (role: string, tone: Tone = "muted") => N("batch", "압축 작업", role, C[0], R[3], tone);
const OBS = (role: string, tone: Tone = "muted") => N("obs", "관측 도구", role, C[1], R[3], tone);

const E_GATE = { from: "req", to: "gate" };
const E_TASK = { from: "gate", to: "task" };
const E_STATE = { from: "task", to: "state" };
const E_SCHED = { from: "state", to: "sched" };
const E_CPU = { from: "sched", to: "cpu" };
const E_BATCH = { from: "batch", to: "sched" };
const E_OBS = { from: "cpu", to: "obs" };
const ALL = [E_GATE, E_TASK, E_STATE, E_SCHED, E_CPU, E_BATCH];

const scene = (s: ShortScene): ShortScene => s;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "cl-a-process",
  tag: "커널과 프로세스",
  question: "압축은 왜 느릴까?",
  scenes: [
    scene({
      label: "세 숫자",
      title: "CPU는 40%인데 압축이 느리고 load는 3이다",
      subtitle: "(가정) CPU 2개짜리 서버",
      diagram: { nodes: [REQ("웹 서버가 처리"), CPU("사용률 40%", "accent"), BATCH("nice 5", "warn")], zoom: ZOOM, highlight: ["cpu", "batch"] },
      takeaway: "**CPU 2개**가 한가해 보여도 **압축 작업**은 느릴 수 있다",
      narration: "(가정) CPU 2개짜리 서버에서 웹 서버가 요청 하나를 처리하는 동안 압축 작업이 함께 돈다. 사용률은 40%인데 압축은 네 배 느리고 load는 3을 넘는다.",
      mentions: ["CPU 2개", "압축 작업", "요청 하나"],
    }),
    scene({
      label: "세 역할",
      title: "프로그램은 부탁하고 커널이 차례를 정한다",
      subtitle: "문 하나와 스케줄러",
      diagram: { nodes: [REQ("웹 서버가 처리"), GATE("부탁하는 문", "accent"), SCHED("CPU를 나눔", "accent"), CPU("사용률 40%"), BATCH("nice 5")], edges: [E_GATE, E_CPU, E_BATCH], pulses: [{ from: "req", to: "gate", kind: "request" }], zoom: ZOOM, highlight: ["gate", "sched"] },
      takeaway: "**시스템 콜**로 부탁하고 **스케줄러**가 CPU를 나눈다",
      narration: "프로그램은 하드웨어에 직접 손대지 못해 시스템 콜이라는 문으로 커널에 부탁한다. CPU에 누구를 올릴지는 스케줄러가 정한다.",
      mentions: ["시스템 콜", "스케줄러"],
    }),
    scene({
      label: "문",
      title: "read()는 번호 0을 rax에 싣고 들어간다",
      subtitle: "비용은 호출 횟수를 따른다",
      diagram: { nodes: [REQ("read() 호출"), GATE("rax = 0", "accent"), SCHED("CPU를 나눔"), CPU("사용률 40%"), BATCH("nice 5")], edges: [E_GATE, E_CPU, E_BATCH], pulses: [{ from: "req", to: "gate", kind: "payload" }], zoom: ZOOM, highlight: ["gate"] },
      takeaway: "**시스템 콜**의 비용은 바이트보다 **횟수**에 가깝다",
      narration: "요청 하나가 파일을 읽으면 glibc가 번호와 인자를 레지스터에 싣고 시스템 콜을 실행한다. 4,096번 나눠 읽으면 같은 데이터라도 횟수만큼 입구와 출구를 지난다.",
      mentions: ["요청 하나", "시스템 콜"],
      textOnly: ["횟수"],
    }),
    scene({
      label: "task",
      title: "스레드도 프로세스도 커널에는 task다",
      subtitle: "clone() 비트 네 개의 차이",
      diagram: { nodes: [REQ("웹 서버 스레드"), GATE("clone()"), TASK("비트 네 개", "accent"), SCHED("CPU를 나눔"), CPU("사용률 40%"), BATCH("nice 5")], edges: [E_GATE, E_TASK, E_CPU, E_BATCH], pulses: [{ from: "gate", to: "task", kind: "request" }], zoom: ZOOM, highlight: ["task"] },
      takeaway: "**비트 네 개**를 모두 켠 **task**가 스레드다",
      narration: "pthread_create도 fork()도 clone()이다. 주소 공간, 파일 표, 시그널 처리기, thread group의 비트 네 개를 모두 켜면 스레드 task가 되고 모두 끄면 fork가 된다.",
      mentions: ["task", "비트 네 개"],
    }),
    scene({
      label: "상태",
      title: "task마다 R·S·D·Z 가운데 하나가 붙는다",
      subtitle: "load는 R과 D를 센다",
      diagram: { nodes: [REQ("웹 서버 스레드"), GATE("clone()"), TASK("비트 네 개"), STATE("R·S·D·Z", "accent"), SCHED("R에서 고름"), CPU("사용률 40%"), BATCH("nice 5")], edges: ALL, pulses: [{ from: "task", to: "state", kind: "request" }], zoom: ZOOM, highlight: ["state"] },
      takeaway: "**상태 글자** 가운데 load는 R과 D를 센다",
      narration: "CPU에서 돌거나 줄에 선 task는 R, 깨울 수 있는 잠은 S, 깨울 수 없는 잠은 D, 거두지 않은 종료는 Z다. 상태 글자 R과 D를 함께 세니 CPU가 놀아도 load가 오른다.",
      mentions: ["상태 글자", "task"],
    }),
    scene({
      label: "가중치",
      title: "nice 5 압축은 겨루면 24.7%를 받는다",
      subtitle: "335 ÷ 1359",
      diagram: { nodes: [REQ("가중치 1024"), GATE("clone()"), TASK("비트 네 개"), STATE("R·S·D·Z"), SCHED("몫을 나눔", "accent"), CPU("같은 CPU 하나"), BATCH("가중치 335", "accent")], edges: ALL, pulses: [{ from: "batch", to: "sched", kind: "payload" }], zoom: ZOOM, highlight: ["batch", "sched"] },
      takeaway: "**압축 작업**의 몫은 **가중치 335**가 정한다",
      narration: "같은 CPU 하나에서 웹 서버 스레드의 가중치 1024와 겨루면 압축 작업의 가중치 335는 335 ÷ 1359, 곧 24.7%를 받는다. 상대가 없으면 100%를 쓴다.",
      mentions: ["압축 작업", "가중치 335"],
    }),
    scene({
      label: "선택",
      title: "덜 받은 작업 중 마감이 이른 것을 고른다",
      subtitle: "EEVDF의 두 단계",
      diagram: { nodes: [REQ("가중치 1024"), GATE("clone()"), TASK("비트 네 개"), STATE("R·S·D·Z"), SCHED("EEVDF", "accent"), CPU("80 : 20"), BATCH("가중치 335")], edges: ALL, pulses: [{ from: "sched", to: "cpu", kind: "request" }], zoom: ZOOM, highlight: ["sched"] },
      takeaway: "**EEVDF**는 자격 있는 것 중 **이른 마감**을 고른다",
      narration: "스케줄러의 EEVDF는 평균보다 덜 받은 작업만 후보로 두고 가상 마감이 가장 이른 것을 올린다. 3.75 ms 뒤에는 웹 서버 스레드와 압축이 80 : 20을 받는다.",
      mentions: ["EEVDF", "스케줄러"],
      textOnly: ["이른 마감"],
    }),
    scene({
      label: "원문",
      title: "원문은 더하고, 판정하고, 뽑는다",
      subtitle: "kernel/sched/fair.c",
      diagram: { nodes: [REQ("가중치 1024"), GATE("입구 코드"), TASK("copy_mm"), STATE("sched.h"), SCHED("fair.c", "accent"), CPU("트리에서 뽑음"), BATCH("가중치 335")], edges: ALL, pulses: [{ from: "sched", to: "cpu", kind: "payload" }], zoom: ZOOM, highlight: ["sched"] },
      takeaway: "**fair.c**가 가상 시간을 더하고 **최단 마감**을 뽑는다",
      narration: "fair.c의 calc_delta_fair가 가상 시간을 바꾸고 update_curr가 더한다. vruntime_eligible이 자격을 판정하고 pick_eevdf가 트리에서 최단 마감을 뽑는다.",
      mentions: ["fair.c"],
      textOnly: ["최단 마감"],
    }),
    scene({
      label: "관측",
      title: "strace가 시간과 횟수를 보여 준다",
      subtitle: "/proc와 vmstat도 함께",
      diagram: { nodes: [REQ("가중치 1024"), GATE("strace -T·-c", "accent"), TASK("비트 네 개"), STATE("R·S·D·Z"), SCHED("EEVDF"), CPU("같은 CPU 하나"), BATCH("가중치 335"), OBS("vmstat", "accent")], edges: [...ALL, E_OBS], pulses: [{ from: "cpu", to: "obs", kind: "payload" }], zoom: ZOOM, highlight: ["obs", "gate"] },
      takeaway: "**관측 도구**는 문을 지난 횟수와 상태를 읽는다",
      narration: "strace -T는 시스템 콜에 걸린 시간을, -c는 횟수를 보여 준다. 관측 도구 vmstat은 서버 전체를 r·b·cs로 보여 준다.",
      mentions: ["관측 도구", "시스템 콜"],
    }),
    scene({
      label: "고칠 곳",
      title: "호출 횟수를 줄이고 cgroup으로 몫을 정한다",
      subtitle: "세 숫자는 모순이 아니다",
      diagram: { nodes: [REQ("버퍼로 모음", "accent"), GATE("횟수 줄임"), TASK("비트 네 개"), STATE("R·S·D·Z"), SCHED("cpu.weight", "accent"), CPU("40%·load 3"), BATCH("24.7%"), OBS("r·b·cs")], edges: [...ALL, E_OBS], zoom: ZOOM, highlight: ["req", "sched"] },
      takeaway: "**호출 횟수**와 몫을 고치면 **압축 작업**의 처지가 달라진다",
      narration: "요청 하나의 작은 read와 write는 버퍼로 모아 호출 횟수를 줄인다. 압축 작업의 몫은 nice보다 cgroup의 cpu.weight와 cpu.max로 정한다.",
      mentions: ["압축 작업", "요청 하나"],
      textOnly: ["호출 횟수"],
    }),
    scene({
      label: "예상",
      title: "같은 사례에서 조건을 하나씩 바꿔 본다",
      subtitle: "nice 10, 셋째 작업, fd 7",
      diagram: { nodes: [REQ("fd 7 닫기", "accent"), GATE("close()"), TASK("표를 공유?"), STATE("R·S·D·Z"), SCHED("C가 합류", "accent"), CPU("V는 얼마?"), BATCH("nice 10?", "accent"), OBS("r·b·cs")], edges: [...ALL, E_OBS], zoom: ZOOM, highlight: ["batch", "sched", "req"] },
      takeaway: "**압축 작업**을 nice 10으로 내리면 몫은 얼마일까?",
      narration: "압축 작업의 nice를 10으로 내리거나, 세 번째 작업이 스케줄러의 줄에 들어오거나, fd 7을 닫을 때 무슨 일이 생길지 먼저 예상해 보자.",
      mentions: ["압축 작업", "스케줄러"],
    }),
  ],
};
