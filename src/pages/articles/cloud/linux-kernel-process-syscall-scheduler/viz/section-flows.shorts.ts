import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * cloud/linux-kernel-process-syscall-scheduler의 절 머리 흐름 그림.
 * 나머지 절은 절 전체를 보이는 기존 그림이 있어 여기서 만들지 않는다.
 * 숫자는 해당 절 본문의 값만 쓴다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });

/* 1절 overview */
const O_WEB = N("web", "웹 서버", "스레드 넷", C[0], R[0], "muted");
const O_ZIP = N("zip", "압축 작업", "nice 5", C[1], R[0], "warn");
const O_CPU = N("cpu", "CPU 2개", "사용률 40%", C[0], R[1]);
const O_LOAD = N("load", "load", "3을 넘음", C[1], R[1], "warn");
const O_PICK = N("pick", "고르는 규칙", "EEVDF", C[0], R[2], "accent");
const O_COUNT = N("count", "세는 상태", "R과 D", C[1], R[2], "accent");

export const LKP_OVERVIEW: ShortExplainerSpec = {
  id: "lkp-overview",
  tag: "1절 세 숫자",
  question: "세 숫자는 모순일까?",
  scenes: [
    {
      label: "상황",
      title: "웹 서버 옆에서 압축이 함께 돈다",
      subtitle: "(가정) CPU 2개짜리 서버",
      diagram: { nodes: [O_WEB, O_ZIP, O_CPU], highlight: ["web", "zip"] },
      takeaway: "**웹 서버**와 **압축 작업**이 한 서버에서 돈다",
      narration: "(가정) 스레드 네 개짜리 웹 서버와 nice 5로 돌린 압축 작업이 CPU 2개짜리 서버에 함께 있다.",
      mentions: ["웹 서버", "압축 작업"],
    },
    {
      label: "숫자",
      title: "사용률 40%, 압축은 네 배 느림, load 3",
      subtitle: "어긋나 보인다",
      diagram: { nodes: [O_WEB, O_ZIP, O_CPU, O_LOAD], edges: [{ from: "zip", to: "load" }], highlight: ["load"] },
      takeaway: "**CPU 2개**는 놀아 보이는데 **load**는 3을 넘는다",
      narration: "top의 CPU 사용률은 40%인데 압축은 예상보다 네 배 느리고 load average는 3을 넘는다. CPU 2개가 놀아 보여도 load는 오른다.",
      mentions: ["CPU 2개", "load"],
    },
    {
      label: "물음",
      title: "무엇을 고르고 무엇을 세는가",
      subtitle: "답의 두 갈래",
      diagram: { nodes: [O_WEB, O_ZIP, O_CPU, O_LOAD, O_PICK, O_COUNT], edges: [{ from: "cpu", to: "pick" }, { from: "load", to: "count" }], pulses: [{ from: "load", to: "count", kind: "request" }], highlight: ["pick", "count"] },
      takeaway: "**고르는 규칙**과 **세는 상태**를 알면 풀린다",
      narration: "커널이 실행할 것을 고르는 규칙은 EEVDF이고, load가 세는 상태는 R과 D다. 고르는 규칙과 세는 상태를 차례로 알아본다.",
      mentions: ["고르는 규칙", "세는 상태"],
    },
  ],
};

/* 8절 kernel-source */
const K_TICK = N("tick", "틱", "update_curr", C[0], R[0], "muted");
const K_ADD = N("add", "가상 시간", "더하기", C[1], R[0], "accent");
const K_DEAD = N("dead", "새 마감", "slice를 다 쓰면", C[1], R[1]);
const K_OK = N("ok", "자격 판정", "lag ≥ 0", C[0], R[1]);
const K_PICK = N("pick", "트리에서 뽑기", "최단 마감", C[0], R[2]);
const K_DOOR = N("door", "시스템 콜 입구", "entry_64.S", C[0], R[3], "muted");
const K_FORK = N("fork", "공유·복제", "fork.c", C[1], R[3], "muted");

export const LKP_SOURCE: ShortExplainerSpec = {
  id: "lkp-source",
  tag: "8절 원문 읽기",
  question: "원문은 무엇을 하나?",
  scenes: [
    {
      label: "더하기",
      title: "틱마다 가상 시간을 더한다",
      subtitle: "calc_delta_fair · update_curr",
      diagram: { nodes: [K_TICK, K_ADD, K_DEAD], edges: [{ from: "tick", to: "add" }, { from: "add", to: "dead" }], pulses: [{ from: "add", to: "dead", kind: "payload" }], highlight: ["add", "dead"] },
      takeaway: "**가상 시간**이 마감에 닿으면 **새 마감**을 받는다",
      narration: "calc_delta_fair가 실행 시간을 가상 시간으로 바꾸고 update_curr가 더한다. 마감에 닿은 작업은 update_deadline에서 새 마감을 받는다.",
      mentions: ["가상 시간", "새 마감"],
    },
    {
      label: "판정·뽑기",
      title: "자격을 판정하고 최단 마감을 뽑는다",
      subtitle: "vruntime_eligible · pick_eevdf",
      diagram: { nodes: [K_TICK, K_ADD, K_DEAD, K_OK, K_PICK], edges: [{ from: "tick", to: "add" }, { from: "add", to: "dead" }, { from: "dead", to: "ok" }, { from: "ok", to: "pick" }], pulses: [{ from: "ok", to: "pick", kind: "request" }], highlight: ["ok", "pick"] },
      takeaway: "**자격 판정**을 거친 것 중에서 **트리에서 뽑기**를 한다",
      narration: "vruntime_eligible이 나눗셈 없이 자격 판정을 하고, pick_eevdf가 트리에서 뽑기를 한 번 훑기로 끝낸다.",
      mentions: ["자격 판정", "트리에서 뽑기"],
    },
    {
      label: "경계·복제",
      title: "입구 코드와 복제 코드도 같이 읽는다",
      subtitle: "entry_64.S · fork.c",
      diagram: { nodes: [K_TICK, K_ADD, K_DEAD, K_OK, K_PICK, K_DOOR, K_FORK], edges: [{ from: "tick", to: "add" }, { from: "add", to: "dead" }, { from: "dead", to: "ok" }, { from: "ok", to: "pick" }], highlight: ["door", "fork"] },
      takeaway: "**시스템 콜 입구**와 **공유·복제** 분기도 원문에 있다",
      narration: "entry_SYSCALL_64가 시스템 콜 입구이고, copy_mm과 copy_files의 비트 검사 하나가 공유·복제를 가른다.",
      mentions: ["시스템 콜 입구", "공유·복제"],
    },
  ],
};

/* 9절 observe */
const V_PID = N("pid", "대상 프로세스", "PID 하나", C[0], R[0], "accent");
const V_STRACE = N("strace", "strace", "-T 시간·-c 횟수", C[1], R[0]);
const V_TAB = N("tab", "결과", "줄 끝 시간·표", C[1], R[1]);
const V_PROC = N("proc", "/proc/PID", "상태·wchan", C[0], R[1]);
const V_ALL = N("all", "서버 전체", "vmstat r·b·cs", C[0], R[2]);
const V_SLOW = N("slow", "멈춰 세움", "느려짐", C[1], R[2], "warn");

export const LKP_OBSERVE: ShortExplainerSpec = {
  id: "lkp-observe",
  tag: "9절 관측",
  question: "어디서 읽을까?",
  scenes: [
    {
      label: "strace",
      title: "문을 지난 시간과 횟수를 센다",
      subtitle: "-T와 -c",
      diagram: { nodes: [V_PID, V_STRACE, V_TAB], edges: [{ from: "pid", to: "strace" }, { from: "strace", to: "tab" }], pulses: [{ from: "pid", to: "strace", kind: "payload" }], highlight: ["strace"] },
      takeaway: "**strace**는 시스템 콜의 시간과 횟수를 보인다",
      narration: "대상 프로세스에 strace를 붙이면 -T는 호출마다 걸린 시간을, -c는 호출별 횟수를 보여 준다.",
      mentions: ["strace", "대상 프로세스"],
    },
    {
      label: "상태",
      title: "상태 글자는 /proc에서 읽는다",
      subtitle: "서버 전체는 vmstat",
      diagram: { nodes: [V_PID, V_STRACE, V_TAB, V_PROC, V_ALL], edges: [{ from: "pid", to: "strace" }, { from: "strace", to: "tab" }, { from: "pid", to: "proc" }], highlight: ["proc", "all"] },
      takeaway: "프로세스는 **/proc/PID**, **서버 전체**는 vmstat로 본다",
      narration: "State 줄과 wchan은 /proc/PID 아래에 있고, 서버 전체의 분포는 vmstat의 r·b·cs 열로 본다.",
      mentions: ["/proc/PID", "서버 전체"],
    },
    {
      label: "주의",
      title: "strace는 대상을 눈에 띄게 느리게 한다",
      subtitle: "짧게, 특정 PID에만",
      diagram: { nodes: [V_PID, V_STRACE, V_TAB, V_PROC, V_ALL, V_SLOW], edges: [{ from: "pid", to: "strace" }, { from: "strace", to: "tab" }, { from: "pid", to: "proc" }], highlight: ["slow"] },
      takeaway: "**멈춰 세움** 때문에 운영 중에는 짧게만 건다",
      narration: "strace는 ptrace로 시스템 콜마다 멈춰 세움을 반복하므로, 운영 중인 서비스라면 짧게 특정 PID에만 건다.",
      mentions: ["멈춰 세움", "strace"],
    },
  ],
};

/* 11절 review-questions */
const R_ZIP = N("zip", "압축 작업", "nice 10으로", C[0], R[0], "accent");
const R_WEB = N("web", "웹 서버", "nice 0 스레드", C[0], R[1], "muted");
const R_C = N("c", "작업 C", "vruntime 0", C[0], R[2], "accent");
const R_FD = N("fd", "fd 7", "close()", C[0], R[3], "accent");
const R_Q1 = N("q1", "몫", "몇 %?", C[1], R[0]);
const R_Q2 = N("q2", "첫 선택", "누구? V는?", C[1], R[2]);
const R_Q3 = N("q3", "다른 쪽 표", "어떻게 될까", C[1], R[3]);

export const LKP_REVIEW: ShortExplainerSpec = {
  id: "lkp-review",
  tag: "11절 예상",
  question: "조건이 바뀌면?",
  scenes: [
    {
      label: "몫",
      title: "압축을 nice 10으로 내린다",
      subtitle: "6절의 가중치 표",
      diagram: { nodes: [R_ZIP, R_Q1, R_WEB], edges: [{ from: "zip", to: "q1" }], highlight: ["zip"] },
      takeaway: "**압축 작업**의 **몫**을 먼저 계산해 보자",
      narration: "압축 작업을 nice 10으로 내렸을 때 웹 서버 스레드 하나와 겨루면 받는 몫은 얼마일까?",
      mentions: ["압축 작업", "몫"],
    },
    {
      label: "선택",
      title: "셋째 작업 C가 줄에 들어온다",
      subtitle: "7절의 두 작업에 더한다",
      diagram: { nodes: [R_ZIP, R_Q1, R_WEB, R_C, R_Q2], edges: [{ from: "zip", to: "q1" }, { from: "c", to: "q2" }], highlight: ["c"] },
      takeaway: "**작업 C**가 오면 **첫 선택**이 어떻게 될까?",
      narration: "nice 0인 작업 C가 vruntime 0으로 들어오면 첫 전환에서 누가 뽑히고 V는 어떻게 바뀔지 예상한다. 이것이 첫 선택 문제다.",
      mentions: ["작업 C", "첫 선택"],
    },
    {
      label: "fd",
      title: "fd 7을 닫으면 다른 쪽은 어떻게 될까",
      subtitle: "fork와 스레드를 가른다",
      diagram: { nodes: [R_ZIP, R_Q1, R_WEB, R_C, R_Q2, R_FD, R_Q3], edges: [{ from: "zip", to: "q1" }, { from: "c", to: "q2" }, { from: "fd", to: "q3" }], highlight: ["fd"] },
      takeaway: "**fd 7**을 닫은 뒤의 **다른 쪽 표**를 설명해 보자",
      narration: "fork한 자식과 pthread_create로 만든 스레드가 각각 fd 7을 닫으면 다른 쪽 표는 어떻게 될까? 4절의 두 갈래로 설명한다.",
      mentions: ["fd 7", "다른 쪽 표"],
    },
  ],
};
