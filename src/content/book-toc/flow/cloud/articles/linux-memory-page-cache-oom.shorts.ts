import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: 리눅스 메모리와 OOM. 장 흐름(cl-incidents)의 "메모리·OOM" 칸을 확대한 그림입니다.
 * 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 pressure, 장면 5 names, 장면 6 virtual-overcommit,
 * 장면 7 oom-score, 장면 8 reclaim-path, 장면 9 kernel-source, 장면 10 exit-137, 장면 11 kubernetes-qos, 장면 12 boundary.
 * 구체물은 메모리를 요청하는 "앱 A" 하나이며 숫자는 모두 본문 값입니다.
 */
const ZOOM = { path: ["Cloud", "1권", "장애 좁히기", "메모리·OOM"], origin: { x: 222, y: 99 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const APP = (role: string, tone: ShortNode["tone"] = "base", label = "앱 A"): ShortNode => N("app", label, role, C[0], R[0], tone);

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "cl-a-mem-oom",
  tag: "메모리·OOM",
  question: "앱은 왜 137로 끝났나?",
  scenes: [
    {
      label: "사건",
      title: "90% 경보는 틀렸고 컨테이너는 137로 죽었다",
      subtitle: "두 사건, 질문 하나",
      diagram: {
        nodes: [APP("137로 종료", "warn"), N("alarm", "서버 경보", "사용률 90%", C[1], R[1], "muted")],
        zoom: ZOOM,
        highlight: ["app", "alarm"],
      },
      takeaway: "**사용률 90%**와 **137**은 돌려받을 수 있는 메모리에서 갈린다",
      narration: "16 GiB 서버의 사용률 90% 경보 때 앱은 멀쩡했고, 한 주 뒤 2 GiB 컨테이너의 앱 A는 137로 종료됐다. 쓰는 메모리 가운데 무엇을 돌려받을 수 있는지가 관건이다.",
      mentions: ["사용률 90%", "137", "앱 A"],
    },
    {
      label: "주소",
      title: "주소를 먼저 받고 page는 처음 쓸 때 붙는다",
      subtitle: "VSZ와 RSS",
      diagram: {
        nodes: [APP("메모리 요청"), N("addr", "주소 범위", "VSZ", C[1], R[0]), N("ram", "물리 page", "RSS, 쓸 때", C[1], R[1], "accent")],
        edges: [{ from: "app", to: "addr" }, { from: "addr", to: "ram" }],
        pulses: [{ from: "app", to: "addr", kind: "request" }],
        zoom: ZOOM,
        highlight: ["addr", "ram"],
      },
      takeaway: "**주소 범위**를 받아도 **물리 page**는 첫 쓰기 때 붙는다",
      narration: "앱 A가 메모리를 요청하면 커널은 주소 범위만 내준다. 처음 값을 쓰는 순간 물리 page가 붙는다. 그래서 VSZ와 RSS는 다르다.",
      mentions: ["앱 A", "주소 범위", "물리 page", "VSZ", "RSS"],
    },
    {
      label: "장부",
      title: "빈 page 1,536 MiB, 내줄 수 있는 것은 10,976",
      subtitle: "(가정) 16,384 MiB 서버",
      diagram: {
        nodes: [APP("4,608 MiB"), N("ram", "빈 page", "1,536 MiB", C[1], R[0]), N("cache", "page cache", "9,216 MiB", C[1], R[1], "store"), N("avail", "available", "10,976 MiB", C[0], R[1], "accent")],
        edges: [{ from: "ram", to: "cache", dir: "none" }, { from: "cache", to: "avail" }],
        pulses: [{ from: "cache", to: "avail", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["cache", "avail"],
      },
      takeaway: "**page cache**는 비울 수 있어 **available**에 들어간다",
      narration: "앱 A가 4,608 MiB를 쓰는 서버에서 빈 page는 1,536 MiB뿐이다. 그래도 page cache 9,216 MiB는 대부분 비울 수 있어 available은 10,976 MiB다.",
      mentions: ["앱 A", "빈 page", "page cache", "available", "10,976"],
    },
    {
      label: "압력",
      title: "앱이 커지면 cache가 비켜 주다 느려진다",
      subtitle: "cache 9,216 → 768 MiB",
      diagram: {
        nodes: [APP("14,336 MiB", "accent"), N("cache", "page cache", "768 MiB", C[1], R[1], "warn"), N("disk", "디스크", "다시 읽기", C[1], R[2], "store")],
        edges: [{ from: "app", to: "cache" }, { from: "disk", to: "cache", label: "major fault", labelSide: "flip" }],
        pulses: [{ from: "disk", to: "cache", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["disk"],
      },
      takeaway: "자주 읽는 파일까지 비우면 **major fault**가 늘어 느려진다",
      narration: "앱 A가 14,336 MiB가 되면 page cache는 768 MiB만 남는다. 자주 읽는 파일 1,024 MiB(가정)를 디스크에서 다시 읽어야 해 major fault가 늘어난다.",
      mentions: ["앱 A", "page cache", "768", "디스크", "major fault"],
    },
    {
      label: "이름",
      title: "회수, 그 대기인 PSI, 마지막의 OOM killer",
      subtitle: "표준 이름 셋",
      diagram: {
        nodes: [APP("직접 회수"), N("cache", "page cache", "회수 대상", C[1], R[0], "store"), N("psi", "PSI", "멈춘 시간", C[0], R[1], "accent"), N("oom", "OOM killer", "마지막 수단", C[1], R[1], "warn")],
        edges: [{ from: "app", to: "cache", label: "회수" }, { from: "app", to: "psi" }, { from: "cache", to: "oom" }],
        pulses: [{ from: "app", to: "psi", kind: "request" }],
        zoom: ZOOM,
        highlight: ["psi", "oom"],
      },
      takeaway: "**회수**를 기다린 시간은 **PSI**, 그래도 모자라면 **OOM killer**",
      narration: "page를 비우는 일이 회수다. 앱 A가 직접 회수하며 기다린 시간은 PSI에 나타난다. 회수로도 요청을 못 채우면 OOM killer가 불린다.",
      mentions: ["회수", "PSI", "OOM killer", "앱 A"],
    },
    {
      label: "약속",
      title: "커널은 RAM보다 많이 약속할 수 있다",
      subtitle: "overcommit",
      diagram: {
        nodes: [APP("8 GiB malloc"), N("addr", "약속한 주소", "overcommit", C[1], R[0], "accent"), N("ram", "물리 page", "쓴 것만", C[1], R[1]), N("oom", "OOM killer", "모자랄 때", C[0], R[1], "warn")],
        edges: [{ from: "app", to: "addr" }, { from: "addr", to: "ram" }, { from: "ram", to: "oom" }],
        pulses: [{ from: "ram", to: "oom", kind: "request" }],
        zoom: ZOOM,
        highlight: ["addr"],
      },
      takeaway: "**overcommit**의 대가는 쓸 때 **OOM killer**로 치른다",
      narration: "16 GiB 서버에서 8 GiB를 malloc해도 바로 실패하지 않는다. overcommit 모드 0·1에서는 실제로 써서 RAM이 모자랄 때 OOM killer가 나선다.",
      mentions: ["overcommit", "OOM killer", "malloc"],
    },
    {
      label: "점수",
      title: "가장 높은 점수의 프로세스가 죽는다",
      subtitle: "2 GiB cgroup, adj 0",
      diagram: {
        nodes: [APP("393,984점", "warn"), N("b", "수집기 B", "131,328점", C[1], R[0]), N("oom", "OOM killer", "최댓값 선택", C[0], R[1], "accent")],
        edges: [{ from: "app", to: "oom" }],
        pulses: [{ from: "app", to: "oom", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["b", "oom"],
      },
      takeaway: "점수는 쓰는 page 수에 **adj**를 더해 **앱 A**가 뽑힌다",
      narration: "OOM killer는 쓰는 page 수에 adj를 보정해 점수를 매긴다. 앱 A는 393,984점, 수집기 B는 131,328점이라 A가 뽑힌다.",
      mentions: ["OOM killer", "앱 A", "수집기 B", "393,984"],
      textOnly: ["adj"], // adj는 점수 항의 이름이며 상자에는 합산한 점수만 그립니다.
    },
    {
      label: "청구",
      title: "cgroup은 자기 page만 회수하고 16번 시도한다",
      subtitle: "memory.max 2 GiB",
      diagram: {
        nodes: [APP("page 청구"), N("cg", "cgroup", "max 2,048 MiB", C[1], R[0]), N("cache", "로그 cache", "300 → 0 MiB", C[1], R[1], "store"), N("oom", "OOM killer", "16번 실패 뒤", C[0], R[1], "warn")],
        edges: [{ from: "app", to: "cg" }, { from: "cg", to: "cache", label: "회수" }, { from: "cache", to: "oom" }],
        pulses: [{ from: "app", to: "cg", kind: "request" }],
        zoom: ZOOM,
        highlight: ["cg"],
      },
      takeaway: "**cgroup** 밖에 RAM이 남아도 **16번** 실패하면 안에서 죽인다",
      narration: "앱 A의 청구가 cgroup 한도를 넘으면 로그 cache를 회수한다. cache가 바닥난 뒤 16번 다시 시도해도 실패하면 이 cgroup 안에서 OOM killer가 불린다.",
      mentions: ["앱 A", "cgroup", "로그 cache", "16번", "OOM killer"],
    },
    {
      label: "원문",
      title: "원문은 세고, 범위를 정하고, SIGKILL을 보낸다",
      subtitle: "Linux v6.12",
      diagram: {
        nodes: [APP("SIGKILL 받음", "warn"), N("total", "totalpages", "524,288 page", C[1], R[0]), N("bad", "점수 계산", "oom_badness", C[1], R[1], "accent"), N("oom", "OOM killer", "최댓값 선택", C[0], R[1])],
        edges: [{ from: "total", to: "bad" }, { from: "bad", to: "oom" }, { from: "oom", to: "app" }],
        pulses: [{ from: "oom", to: "app", kind: "request" }],
        zoom: ZOOM,
        highlight: ["total", "bad"],
      },
      takeaway: "**totalpages**가 범위를 정하고 최댓값에 **SIGKILL**이 간다",
      narration: "2 GiB 한도에서 난 OOM의 totalpages는 524,288 page다. oom_badness가 점수를 계산하고 OOM killer가 가장 높은 앱 A에 SIGKILL을 보낸다.",
      mentions: ["totalpages", "oom_badness", "OOM killer", "SIGKILL", "앱 A"],
    },
    {
      label: "137",
      title: "137은 SIGKILL일 뿐, OOM 증거는 따로 본다",
      subtitle: "128 + 9",
      diagram: {
        nodes: [APP("exit 137", "warn"), N("kill", "SIGKILL", "128 + 9", C[1], R[0]), N("proof", "OOM 증거", "events·dmesg", C[0], R[1], "accent")],
        edges: [{ from: "kill", to: "app" }, { from: "app", to: "proof" }],
        pulses: [{ from: "app", to: "proof", kind: "request" }],
        zoom: ZOOM,
        highlight: ["kill", "proof"],
      },
      takeaway: "**137**만으로는 부족하고 **OOM 증거**를 확인한다",
      narration: "137은 128 + 9, 곧 SIGKILL로 끝났다는 뜻일 뿐 누가 보냈는지 말하지 않는다. OOM 증거는 memory.events, dmesg, 컨테이너의 OOMKilled에서 찾는다.",
      mentions: ["137", "SIGKILL", "OOM 증거"],
    },
    {
      label: "QoS",
      title: "노드 전역 OOM은 kubelet의 adj가 순서를 정한다",
      subtitle: "16 GiB 노드의 세 후보",
      diagram: {
        nodes: [APP("4,720,404점", "warn", "Burstable X"), N("z", "BestEffort Z", "4,325,072점", C[1], R[0]), N("y", "Guaranteed Y", "−2,608,554점", C[1], R[1], "muted"), N("oom", "OOM killer", "X부터", C[0], R[1], "accent")],
        edges: [{ from: "app", to: "oom" }],
        pulses: [{ from: "app", to: "oom", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["z", "y"],
      },
      takeaway: "6 GiB를 쓰는 Y보다 3 GiB인 **Burstable X**가 먼저다",
      narration: "전역 OOM에서는 kubelet의 adj가 크기를 압도한다. Burstable X가 4,720,404점으로 BestEffort Z와 Guaranteed Y보다 먼저 OOM killer에 뽑힌다.",
      mentions: ["Burstable X", "BestEffort Z", "Guaranteed Y", "OOM killer", "4,720,404"],
    },
    {
      label: "점검",
      title: "볼 숫자를 정하고 한도와 adj를 고친다",
      subtitle: "경보와 처방",
      diagram: {
        nodes: [APP("다음 장애 대비"), N("watch", "볼 숫자", "available·PSI", C[1], R[0], "accent"), N("proof", "OOM 기록", "memory.events", C[1], R[1], "store"), N("fix", "고칠 곳", "한도와 adj", C[0], R[1], "accent")],
        edges: [{ from: "app", to: "watch" }, { from: "watch", to: "proof", dir: "none" }, { from: "app", to: "fix" }],
        pulses: [{ from: "app", to: "watch", kind: "request" }],
        zoom: ZOOM,
        highlight: ["watch", "fix"],
      },
      takeaway: "**available·PSI**와 **memory.events**를 보고 **한도와 adj**를 고친다",
      narration: "used 비율 대신 available·PSI를 보고, 컨테이너는 memory.events를 경보로 둔다. 고칠 곳은 memory.high·memory.max 같은 한도와 adj다.",
      mentions: ["available·PSI", "memory.events", "한도와 adj"],
    },
    {
      label: "예상",
      title: "조건을 하나 바꾸면 무엇이 달라질까?",
      subtitle: "13절 · 복습 문제",
      diagram: {
        nodes: [APP("다음 사례", "muted", "조건 변경"), N("watch", "바꿀 조건", "한도·adj", C[1], R[0], "accent"), N("proof", "확인할 기록", "memory.events", C[1], R[1], "store"), N("fix", "예상할 결과", "누가 죽나", C[0], R[1], "accent")],
        edges: [{ from: "app", to: "watch" }, { from: "watch", to: "proof", dir: "none" }, { from: "app", to: "fix" }],
        pulses: [{ from: "app", to: "fix", kind: "request" }],
        zoom: ZOOM,
        highlight: ["fix"],
      },
      takeaway: "**한도와 adj**를 바꿔 누가 먼저 죽는지 예상한다",
      narration: "같은 사례에서 한도와 adj를 바꾸면 먼저 죽는 대상과 memory.events에 남는 기록이 어떻게 달라지는지 먼저 예상해 본다.",
      mentions: ["한도", "adj", "memory.events"],
    },
  ],
};
