import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림: 본문 overview, names, kernel-source, exit-137, boundary. 숫자는 모두 본문 값입니다. */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const OVERVIEW_LEAD_SHORT: ShortExplainerSpec = {
  id: "mem-overview",
  tag: "두 사건",
  question: "90%와 137의 뿌리는?",
  scenes: (() => {
    const alarm = N("alarm", "서버 경보", "사용률 90%", C[0], R[0], "muted");
    const exit = N("exit", "컨테이너", "137로 재시작", C[1], R[1], "warn");
    const ask = N("ask", "돌려받기", "가능한 몫은?", C[0], R[1], "accent");
    const oom = N("oom", "OOM killer", "SIGKILL", C[1], R[0], "warn");
    return [
      {
        label: "두 사건",
        title: "경보가 울린 서버와 조용히 죽은 컨테이너",
        subtitle: "16 GiB 서버, 2 GiB 컨테이너",
        diagram: { nodes: [alarm, exit], highlight: ["alarm", "exit"] },
        takeaway: "**서버 경보**와 **컨테이너**의 137은 따로 일어났다",
        narration: "16 GiB 서버에서 사용률 90% 서버 경보가 울렸지만 앱은 멀쩡했다. 한 주 뒤 2 GiB 컨테이너는 아무 로그 없이 137로 재시작됐다.",
        mentions: ["서버 경보", "컨테이너", "137"],
      },
      {
        label: "질문",
        title: "두 사건은 질문 하나에서 갈린다",
        subtitle: "used 대신 무엇을 볼까",
        diagram: { nodes: [alarm, exit, ask], edges: [{ from: "alarm", to: "ask" }], highlight: ["ask"] },
        takeaway: "핵심은 **돌려받기** 어려운 메모리가 얼마냐다",
        narration: "리눅스에서 쓰고 있다고 보이는 메모리 가운데 정말 돌려받기 어려운 몫이 얼마인지를 묻는다.",
        mentions: ["돌려받기"],
      },
      {
        label: "결말",
        title: "메모리를 더 회수할 수 없으면 종료할 프로세스를 고른다",
        subtitle: "128 + 9 = 137",
        diagram: { nodes: [alarm, exit, ask, oom], edges: [{ from: "alarm", to: "ask" }, { from: "oom", to: "exit" }], pulses: [{ from: "oom", to: "exit", kind: "request" }], highlight: ["oom"] },
        takeaway: "**OOM killer**가 보낸 **SIGKILL**은 137을 남긴다",
        narration: "회수할 것이 바닥나면 OOM killer가 점수가 가장 높은 프로세스 하나에 SIGKILL을 보낸다. SIGKILL로 끝난 프로세스는 128 + 9 = 137을 남긴다.",
        mentions: ["OOM killer", "SIGKILL", "137"],
      },
    ];
  })(),
};

export const NAMES_LEAD_SHORT: ShortExplainerSpec = {
  id: "mem-names",
  tag: "회수와 OOM",
  question: "모자라면 무슨 일이?",
  scenes: (() => {
    const low = N("low", "빈 page", "low 아래", C[0], R[0], "warn");
    const kswapd = N("kswapd", "kswapd", "뒤에서 회수", C[1], R[1]);
    const direct = N("direct", "직접 회수", "요청자가 대기", C[0], R[1], "accent");
    const psi = N("psi", "PSI", "멈춘 시간 비율", C[0], R[2], "accent");
    const oom = N("oom", "OOM killer", "마지막 수단", C[1], R[2], "warn");
    const first = [{ from: "low", to: "kswapd" }];
    const second = [...first, { from: "kswapd", to: "direct" }];
    const third = [...second, { from: "direct", to: "psi" }];
    return [
      {
        label: "백그라운드",
        title: "빈 페이지가 줄면 kswapd가 먼저 회수한다",
        subtitle: "low watermark 아래",
        diagram: { nodes: [low, kswapd], edges: first, pulses: [{ from: "low", to: "kswapd", kind: "request" }], highlight: ["kswapd"] },
        takeaway: "**kswapd**는 뒤에서 page를 **회수**한다",
        narration: "빈 page가 low watermark 아래로 내려가면 커널 스레드 kswapd가 백그라운드에서 회수한다.",
        mentions: ["kswapd", "회수", "빈 page"],
      },
      {
        label: "직접",
        title: "모자라면 요청한 프로세스가 직접 비운다",
        subtitle: "그동안 기다린다",
        diagram: { nodes: [low, kswapd, direct], edges: second, pulses: [{ from: "kswapd", to: "direct", kind: "request" }], highlight: ["direct"] },
        takeaway: "**직접 회수** 동안 프로세스는 멈춰 기다린다",
        narration: "kswapd만으로 부족하면 메모리를 요청한 프로세스가 직접 회수를 하며 기다린다.",
        mentions: ["직접 회수", "kswapd"],
      },
      {
        label: "PSI",
        title: "그 기다림을 세는 지표가 PSI다",
        subtitle: "/proc/pressure/memory",
        diagram: { nodes: [low, kswapd, direct, psi], edges: third, pulses: [{ from: "direct", to: "psi", kind: "payload" }], highlight: ["psi"] },
        takeaway: "**PSI**는 메모리 때문에 멈춘 시간의 비율이다",
        narration: "메모리 때문에 작업이 멈춘 시간의 비율이 PSI다. some은 적어도 한 작업, full은 일하던 작업 전부가 멈춘 시간이다.",
        mentions: ["PSI"],
      },
      {
        label: "OOM",
        title: "회수로도 못 채우면 OOM killer다",
        subtitle: "전역 또는 cgroup",
        diagram: { nodes: [low, kswapd, direct, psi, oom], edges: [...third, { from: "direct", to: "oom" }], pulses: [{ from: "direct", to: "oom", kind: "request" }], highlight: ["oom"] },
        takeaway: "**OOM killer**는 프로세스 하나를 골라 죽인다",
        narration: "회수로도 요청을 채우지 못하면 OOM killer가 불린다. 서버 전체 RAM이 모자라면 전역 OOM, cgroup의 memory.max에 닿으면 그 cgroup 안의 OOM이다.",
        mentions: ["OOM killer"],
      },
    ];
  })(),
};

export const KERNEL_SOURCE_LEAD_SHORT: ShortExplainerSpec = {
  id: "mem-source",
  tag: "원문",
  question: "코드는 어떻게 고르나?",
  scenes: (() => {
    const start = N("start", "OOM 발생", "cgroup·전역", C[0], R[0], "muted");
    const range = N("range", "범위 결정", "totalpages", C[1], R[1], "accent");
    const score = N("score", "점수 계산", "oom_badness", C[1], R[2], "accent");
    const pick = N("pick", "최댓값 선택", "후보 반복", C[0], R[2], "accent");
    const kill = N("kill", "SIGKILL", "dmesg 한 줄", C[0], R[3], "warn");
    return [
      {
        label: "범위",
        title: "OOM이 난 범위에서 totalpages가 정해진다",
        subtitle: "constrained_alloc",
        diagram: { nodes: [start, range], highlight: ["start", "range"] },
        takeaway: "**범위 결정**이 점수의 단위를 바꾼다",
        narration: "범위 결정은 constrained_alloc이 맡는다. cgroup OOM이면 memory.max에 쓸 수 있는 swap을 더하고, 전역 OOM이면 RAM과 swap의 합을 totalpages로 쓴다.",
        mentions: ["범위 결정", "totalpages", "cgroup"],
      },
      {
        label: "점수",
        title: "oom_badness는 페이지 수에 adj에 따른 보정값을 더한다",
        subtitle: "193–239행",
        diagram: { nodes: [start, range, score], edges: [{ from: "range", to: "score" }], pulses: [{ from: "range", to: "score", kind: "payload" }], highlight: ["score"] },
        takeaway: "**점수 계산**은 RSS·swap·page table에 adj를 더한다",
        narration: "점수 계산은 oom_badness다. RSS, swap 항목, page table을 page 단위로 더하고 adj에 totalpages ÷ 1000을 곱해 더한다.",
        mentions: ["점수 계산", "oom_badness"],
      },
      {
        label: "선택",
        title: "후보를 훑어 가장 큰 점수만 남긴다",
        subtitle: "309–358행",
        diagram: { nodes: [start, range, score, pick], edges: [{ from: "range", to: "score" }, { from: "score", to: "pick" }], pulses: [{ from: "score", to: "pick", kind: "payload" }], highlight: ["pick"] },
        takeaway: "**최댓값 선택** 뒤에 남는 것은 한 프로세스다",
        narration: "최댓값 선택은 후보를 하나씩 평가하는 반복이다. 최대보다 작은 점수는 건너뛰고, 이미 죽어 가는 희생자가 있으면 새로 고르지 않는다.",
        mentions: ["최댓값 선택"],
      },
      {
        label: "종료",
        title: "희생자에게 SIGKILL을 보내고 흔적을 남긴다",
        subtitle: "__oom_kill_process",
        diagram: { nodes: [start, range, score, pick, kill], edges: [{ from: "range", to: "score" }, { from: "score", to: "pick" }, { from: "pick", to: "kill" }], pulses: [{ from: "pick", to: "kill", kind: "request" }], highlight: ["kill"] },
        takeaway: "**SIGKILL**과 함께 **dmesg**에 Killed process가 남는다",
        narration: "__oom_kill_process가 희생자에게 SIGKILL을 보내고 dmesg에 Killed process 줄을 남긴다.",
        mentions: ["SIGKILL", "dmesg"],
      },
    ];
  })(),
};

export const EXIT_LEAD_SHORT: ShortExplainerSpec = {
  id: "mem-exit",
  tag: "137의 뜻",
  question: "137이면 OOM일까?",
  scenes: (() => {
    const exit = N("exit", "exit 137", "128 + 9", C[0], R[0], "warn");
    const sig = N("sig", "SIGKILL", "9번 신호", C[1], R[1], "warn");
    const who = N("who", "보낸 쪽", "아직 모름", C[0], R[1], "muted");
    const events = N("events", "events", "oom_kill 증가", C[0], R[2], "accent");
    const log = N("log", "커널 로그", "Killed process", C[1], R[2], "accent");
    const state = N("state", "상태 이유", "OOMKilled", C[0], R[3], "accent");
    return [
      {
        label: "뜻",
        title: "137은 SIGKILL로 끝났다는 뜻이다",
        subtitle: "128 + 9",
        diagram: { nodes: [exit, sig], highlight: ["exit", "sig"] },
        takeaway: "**exit 137**은 신호 9번으로 끝났다는 표시다",
        narration: "bash는 신호 N으로 끝난 명령의 종료 상태를 128 + N으로 적는다. SIGKILL은 9번이라 exit 137이 된다.",
        mentions: ["exit 137", "SIGKILL"],
      },
      {
        label: "한계",
        title: "누가 SIGKILL을 보냈는지는 말하지 않는다",
        subtitle: "kill -9도 137",
        diagram: { nodes: [exit, sig, who], edges: [{ from: "who", to: "sig", dashed: true }], highlight: ["who"] },
        takeaway: "**보낸 쪽**은 137만으로 알 수 없다",
        narration: "운영자의 kill -9나 종료 유예 시간이 지난 런타임의 강제 종료도 137이다. 보낸 쪽은 따로 확인해야 한다.",
        mentions: ["보낸 쪽", "137"],
      },
      {
        label: "증거",
        title: "OOM 증거는 커널 기록에서 확인한다",
        subtitle: "events와 로그",
        diagram: { nodes: [exit, sig, who, events, log], edges: [{ from: "who", to: "sig", dashed: true }], highlight: ["events", "log"] },
        takeaway: "**events**의 증가와 **커널 로그** 줄을 함께 본다",
        narration: "cgroup의 memory.events에서 oom_kill 증가와 dmesg의 Killed process 줄을 확인한다. events의 카운터는 전역 OOM으로 죽은 경우도 센다.",
        mentions: ["events", "커널 로그"],
      },
      {
        label: "상태",
        title: "컨테이너 상태의 이유도 확인한다",
        subtitle: "reason",
        diagram: { nodes: [exit, sig, who, events, log, state], edges: [{ from: "who", to: "sig", dashed: true }], highlight: ["state"] },
        takeaway: "**상태 이유**가 **OOMKilled**인지 본다",
        narration: "셋째 증거는 컨테이너 상태의 reason이 OOMKilled인지다.",
        mentions: ["OOMKilled"],
      },
    ];
  })(),
};

export const BOUNDARY_LEAD_SHORT: ShortExplainerSpec = {
  id: "mem-boundary",
  tag: "처방",
  question: "무엇을 보고 고치나?",
  scenes: (() => {
    const watch = N("watch", "경보", "available·PSI", C[0], R[0], "accent");
    const events = N("events", "events", "max·oom·kill", C[1], R[1], "accent");
    const high = N("high", "memory.high", "느려짐", C[0], R[2]);
    const max = N("max", "memory.max", "안에서 OOM", C[1], R[2], "warn");
    const group = N("group", "oom.group", "함께 죽임", C[1], R[3]);
    const limits = [{ from: "high", to: "max" }];
    return [
      {
        label: "경보",
        title: "used 대신 available과 PSI를 본다",
        subtitle: "컨테이너는 events",
        diagram: { nodes: [watch, events], highlight: ["watch", "events"] },
        takeaway: "**available·PSI**와 **events**의 증가를 경보로 둔다",
        narration: "(total − free) 비율 대신 available 비율과 PSI memory를 본다. 컨테이너는 events의 max·oom·oom_kill 증가를 경보로 둔다.",
        mentions: ["available·PSI", "events"],
      },
      {
        label: "한도",
        title: "high를 넘으면 느려지고 max에서 회수에 실패하면 그룹 안에서 OOM이 발생한다",
        subtitle: "경보 받을 시간",
        diagram: { nodes: [watch, events, high, max], edges: limits, highlight: ["high", "max"] },
        takeaway: "**memory.high**를 **memory.max**보다 조금 낮게 둔다",
        narration: "memory.high를 넘으면 회수와 감속만 받고, memory.max를 넘어 회수에 실패하면 그 cgroup 안에서 OOM이 난다. high를 조금 낮게 두면 죽기 전에 경보를 받을 시간이 난다.",
        mentions: ["memory.high", "memory.max"],
      },
      {
        label: "함께",
        title: "함께여야 하는 컨테이너는 oom.group",
        subtitle: "1이면 둘 다 재시작",
        diagram: { nodes: [watch, events, high, max, group], edges: [...limits, { from: "max", to: "group" }], highlight: ["group"] },
        takeaway: "**oom.group**이 1이면 프로세스가 함께 죽는다",
        narration: "여러 프로세스가 함께 있어야 의미가 있으면 oom.group을 1로 둔다. Kubernetes v1.35는 cgroup v2 노드에서 이미 기본으로 1을 쓴다.",
        mentions: ["oom.group"],
      },
    ];
  })(),
};
