import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 첫 그림(본문 대응: 2·4·5·7·10·11절). 숫자와 행 번호는 그 절 본문에 있는 값이다. */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const E = (from: string, to: string, dashed?: boolean): ShortEdge => ({ from, to, dashed });
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

// 2절: 다섯 담당
const FIVE = [
  N("bind", "PVC 묶기", "PV 컨트롤러", C[0], R[0]),
  N("att", "붙이기", "A/D 컨트롤러", C[1], R[0]),
  N("mnt", "마운트", "kubelet", C[1], R[1]),
  N("pub", "Pod에 묶기", "kubelet", C[0], R[1]),
  N("rec", "지운 뒤", "reclaimPolicy", C[0], R[2]),
  N("ev", "증거 위치", "네 곳으로 갈림", C[1], R[2], "store"),
] as const;

export const PVC_BLACK_BOX: ShortExplainerSpec = {
  id: "pvc-five",
  tag: "바깥에서 본 길",
  question: "누가 다음 칸을 맡나?",
  scenes: [
    {
      label: "시작",
      title: "PVC를 만들면 PV를 찾거나 만든다",
      subtitle: "그다음 노드에 붙인다",
      diagram: { nodes: [FIVE[0], FIVE[1], { ...FIVE[2], tone: "muted" }, { ...FIVE[3], tone: "muted" }], edges: [E("bind", "att")], pulses: [ask("bind", "att")], highlight: ["bind"] },
      takeaway: "**PVC 묶기** 다음에 **붙이기**가 온다",
      narration: "PVC 묶기는 PV 컨트롤러가 맡는다. Pod가 노드에 배치되면 A/D 컨트롤러가 붙이기를 한다.",
      mentions: ["PVC 묶기", "붙이기"],
    },
    {
      label: "노드",
      title: "kubelet이 마운트를 두 번 한다",
      subtitle: "노드에서 한 번, Pod마다",
      diagram: { nodes: [FIVE[0], FIVE[1], FIVE[2], FIVE[3]], edges: [E("bind", "att"), E("att", "mnt"), E("mnt", "pub")], pulses: [ask("att", "mnt")], highlight: ["mnt", "pub"] },
      takeaway: "**마운트** 뒤에 **Pod에 묶기**를 한다",
      narration: "kubelet은 디스크를 한 번 포맷해 마운트하고, Pod에 묶기로 그 마운트를 Pod 디렉터리에 다시 건다.",
      mentions: ["마운트", "Pod에 묶기"],
    },
    {
      label: "끝",
      title: "지운 뒤의 처리와 증거가 남는 곳",
      subtitle: "이벤트·객체·로그",
      diagram: { nodes: [...FIVE], edges: [E("bind", "att"), E("att", "mnt"), E("mnt", "pub"), E("pub", "rec")], highlight: ["rec", "ev"] },
      takeaway: "**증거 위치**는 PVC·VolumeAttachment·Pod·kubelet이다",
      narration: "PVC를 지운 뒤는 reclaimPolicy가 정한다. 증거 위치는 PVC 이벤트, VolumeAttachment 객체, Pod 이벤트, kubelet 로그다.",
      mentions: ["증거 위치", "reclaimPolicy"],
    },
  ],
};

// 4절: 두 포인터와 상태
const CLAIM = (role: string, tone: Tone = "base") => N("pvc", "PVC", role, C[0], R[0], tone);
const VOL = (role: string, tone: Tone = "base") => N("pv", "PV", role, C[1], R[0], tone);
const PHASE = N("ph", "Available", "가리키는 PVC 없음", C[1], R[1]);
const BOUND = N("bd", "Bound", "서로 가리킴", C[0], R[1], "accent");
const REL = N("rl", "Released", "정리 전", C[0], R[2], "warn");
const FAIL = N("fl", "Failed", "자동 정리 실패", C[1], R[2]);
const RWO = N("rwo", "RWO", "노드 하나", C[0], R[3], "accent");
const RWOP = N("rwop", "RWOP", "Pod 하나", C[1], R[3]);

export const PVC_NAMES: ShortExplainerSpec = {
  id: "pvc-names",
  tag: "묶기와 상태",
  question: "묶였다는 건 무엇일까?",
  scenes: [
    {
      label: "포인터",
      title: "두 객체가 서로를 가리킨다",
      subtitle: "claimRef와 volumeName",
      diagram: {
        nodes: [CLAIM("volumeName", "accent"), VOL("claimRef", "accent"), BOUND, PHASE],
        edges: [{ from: "pvc", to: "pv", dir: "both" }, E("ph", "bd")],
        highlight: ["pvc", "pv"],
      },
      takeaway: "**claimRef**와 **volumeName** 두 번의 저장이다",
      narration: "PV의 claimRef가 PVC를, PVC의 volumeName이 PV를 가리킨다. 트랜잭션이 없어 두 번에 나눠 저장한다.",
      mentions: ["claimRef", "volumeName"],
    },
    {
      label: "상태",
      title: "PV의 phase는 네 가지다",
      subtitle: "Released는 재사용 불가",
      diagram: {
        nodes: [CLAIM("volumeName"), VOL("claimRef"), BOUND, PHASE, REL, FAIL],
        edges: [{ from: "pvc", to: "pv", dir: "both" }, E("ph", "bd"), E("bd", "rl"), E("rl", "fl", true)],
        highlight: ["rl"],
      },
      takeaway: "**Released** PV는 다른 PVC가 받을 수 없다",
      narration: "phase는 Available, Bound, Released, Failed다. Released는 데이터가 남아 있어 다른 PVC가 받지 못한다.",
      mentions: ["Available", "Bound", "Released", "Failed"],
    },
    {
      label: "접근",
      title: "RWO는 노드를, RWOP는 Pod를 센다",
      subtitle: "접근 모드",
      diagram: {
        nodes: [CLAIM("volumeName"), VOL("claimRef"), BOUND, PHASE, REL, FAIL, RWO, RWOP],
        edges: [{ from: "pvc", to: "pv", dir: "both" }, E("ph", "bd"), E("bd", "rl"), E("rl", "fl", true)],
        highlight: ["rwo", "rwop"],
      },
      takeaway: "Pod 하나로 제한하려면 **RWOP**가 필요하다",
      narration: "RWO는 노드 하나라서 같은 노드의 Pod 여럿이 함께 쓸 수 있다. Pod 하나로 묶는 것은 RWOP다.",
      mentions: ["RWO", "RWOP"],
    },
  ],
};

// 5절: 노드를 먼저 고르는 약속
const WPVC = (role: string, tone: Tone = "base") => N("pvc", "PVC", role, C[0], R[0], tone);
const SCHED = (role: string, tone: Tone = "base") => N("sch", "스케줄러", role, C[1], R[0], tone);
const NOTE = (role: string, tone: Tone = "base") => N("note", "노드 주석", role, C[1], R[1], tone);
const PROV = (role: string, tone: Tone = "base") => N("prov", "provisioner", role, C[0], R[1], tone);
const WDISK = N("disk", "디스크", "고른 노드의 존", C[0], R[2], "store");
const TRAP = N("trap", "nodeName", "주석이 안 생김", C[1], R[2], "warn");

export const PVC_WFFC: ShortExplainerSpec = {
  id: "pvc-wffc",
  tag: "대기의 약속",
  question: "Pending은 오류일까?",
  scenes: [
    {
      label: "대기",
      title: "노드 이름이 없으면 이벤트만 남긴다",
      subtitle: "설계된 Pending",
      diagram: { nodes: [WPVC("Pending", "accent"), SCHED("아직 안 고름"), NOTE("아직 없음", "muted"), PROV("기다림", "muted")], highlight: ["pvc"] },
      takeaway: "**PVC**의 이 Pending은 설계된 대기다",
      narration: "WaitForFirstConsumer이고 노드 이름이 없으면 PVC는 이벤트만 남기고 기다린다.",
      mentions: ["PVC", "Pending"],
    },
    {
      label: "선택",
      title: "스케줄러가 노드를 골라 주석을 쓴다",
      subtitle: "Reserve 단계",
      diagram: { nodes: [WPVC("Pending"), SCHED("필터·점수", "accent"), NOTE("selected-node", "accent")], edges: [E("sch", "note")], pulses: [ask("sch", "note")], highlight: ["note"] },
      takeaway: "**스케줄러**가 PVC에 **노드 주석**을 쓴다",
      narration: "스케줄러가 볼륨 조건까지 보고 노드를 고른 뒤 selected-node라는 노드 주석을 PVC에 쓴다.",
      mentions: ["스케줄러", "노드 주석", "selected-node"],
    },
    {
      label: "생성",
      title: "주석을 보고 그 존에 디스크를 만든다",
      subtitle: "그다음 PV를 묶는다",
      diagram: { nodes: [WPVC("그 PV에 묶임"), SCHED("필터·점수"), NOTE("selected-node"), PROV("주석을 읽음", "accent"), WDISK], edges: [E("sch", "note"), E("note", "prov"), E("prov", "disk")], pulses: [ask("note", "prov")], highlight: ["prov", "disk"] },
      takeaway: "**provisioner**가 고른 노드의 존에 **디스크**를 만든다",
      narration: "external-provisioner가 주석을 읽어 디스크를 만들면 PV 컨트롤러가 그 PV를 PVC에 묶는다.",
      mentions: ["provisioner", "디스크"],
    },
    {
      label: "함정",
      title: "nodeName을 직접 쓰면 대기가 끝나지 않는다",
      subtitle: "스케줄러를 건너뜀",
      diagram: { nodes: [WPVC("영원히 Pending", "warn"), SCHED("Pod를 안 봄"), NOTE("생기지 않음", "muted"), PROV("할 일 없음"), WDISK, TRAP], edges: [E("sch", "note", true), E("note", "prov", true), E("prov", "disk", true)], highlight: ["trap", "pvc"] },
      takeaway: "**nodeName** 대신 nodeSelector를 써야 한다",
      narration: "spec.nodeName을 적으면 스케줄러를 건너뛰어 주석이 생기지 않는다. 고정하려면 nodeSelector를 쓴다.",
      mentions: ["nodeName", "스케줄러"],
    },
  ],
};

// 7절: 원문의 흐름
const FIND = N("find", "PV 찾기", "344행", C[0], R[0], "accent");
const WAIT = N("wait", "대기·생성", "366~382행", C[1], R[0]);
const W1 = N("w1", "네 번 저장", "1095행 bind", C[0], R[1], "accent");
const W2 = N("w2", "Released", "672~681행", C[0], R[2]);
const W3 = N("w3", "회수", "1181행", C[1], R[2], "store");

export const PVC_SOURCE: ShortExplainerSpec = {
  id: "pvc-source",
  tag: "원문 v1.37.1",
  question: "원문은 어떤 순서일까?",
  scenes: [
    {
      label: "찾기",
      title: "먼저 맞는 PV를 찾는다",
      subtitle: "syncUnboundClaim",
      diagram: { nodes: [FIND, WAIT, { ...W1, tone: "muted" }, { ...W2, tone: "muted" }], edges: [E("find", "wait")], pulses: [ask("find", "wait")], highlight: ["find"] },
      takeaway: "**PV 찾기**에 실패하면 **대기·생성** 갈래로 간다",
      narration: "PV 찾기가 먼저다. 못 찾으면 기본 클래스를 채운 뒤 대기·생성이나 FailedBinding으로 갈린다.",
      mentions: ["PV 찾기", "대기·생성"],
    },
    {
      label: "저장",
      title: "찾거나 만들면 네 번 저장한다",
      subtitle: "두 포인터와 두 phase",
      diagram: { nodes: [FIND, WAIT, W1], edges: [E("find", "wait"), E("find", "w1")], pulses: [ask("find", "w1")], highlight: ["w1"] },
      takeaway: "**네 번 저장**이 끝나야 PVC가 Bound다",
      narration: "네 번 저장은 claimRef, PV phase, volumeName, PVC phase 순서다. 실패하면 다음 sync가 잇는다.",
      mentions: ["네 번 저장"],
    },
    {
      label: "회수",
      title: "PVC가 사라지면 Released 뒤 회수한다",
      subtitle: "syncVolume",
      diagram: { nodes: [FIND, WAIT, W1, W2, W3], edges: [E("find", "wait"), E("find", "w1"), E("w1", "w2"), E("w2", "w3")], pulses: [ask("w2", "w3")], highlight: ["w2", "w3"] },
      takeaway: "**Released** 다음 **회수**는 Retain과 Delete로 갈린다",
      narration: "PVC가 없으면 PV를 Released로 바꾸고 회수를 부른다. Retain이면 끝내고 Delete면 디스크 삭제를 예약한다.",
      mentions: ["Released", "회수"],
    },
  ],
};

// 10절: Bound가 말하지 않는 것
const LB = N("bd", "Bound", "객체 연결", C[0], R[0], "accent");
const L1 = N("health", "디스크 건강", "포함 안 됨", C[1], R[0]);
const L2 = N("write", "옛 노드 쓰기", "확인 못 함", C[1], R[1], "warn");
const L3 = N("rwo", "RWO", "한 노드", C[0], R[1]);
const L4 = N("ret", "Retain", "백업 아님", C[0], R[2], "warn");
const L5 = N("bak", "백업·복구", "따로 설계", C[1], R[2], "store");

export const PVC_LIMITS: ShortExplainerSpec = {
  id: "pvc-limits",
  tag: "남는 한계",
  question: "Bound면 안전할까?",
  scenes: [
    {
      label: "연결",
      title: "Bound는 두 객체의 연결이다",
      subtitle: "디스크 상태는 밖",
      diagram: { nodes: [LB, L1, { ...L3, tone: "muted" }, { ...L2, tone: "muted" }], edges: [E("bd", "health", true)], highlight: ["bd"] },
      takeaway: "**Bound**에 **디스크 건강**은 들어 있지 않다",
      narration: "Bound는 PVC와 PV가 서로를 가리킨다는 뜻이다. 디스크 건강과 파일시스템 손상 여부는 말하지 않는다.",
      mentions: ["Bound", "디스크 건강"],
    },
    {
      label: "중복",
      title: "RWO도 쓰는 Pod 수를 막지 않는다",
      subtitle: "분단된 옛 노드",
      diagram: { nodes: [LB, L1, L3, L2], edges: [E("bd", "health", true), E("rwo", "write", true)], highlight: ["rwo", "write"] },
      takeaway: "**RWO**는 노드 제약이고 **옛 노드 쓰기**는 모른다",
      narration: "RWO는 한 노드에 붙는다는 뜻이다. 분단된 옛 노드 쓰기가 멈췄는지는 객체만으로 알 수 없다.",
      mentions: ["RWO", "옛 노드 쓰기"],
    },
    {
      label: "백업",
      title: "Retain은 남길 뿐 되돌리지 않는다",
      subtitle: "복구는 별도 설계",
      diagram: { nodes: [LB, L1, L3, L2, L4, L5], edges: [E("bd", "health", true), E("rwo", "write", true), E("ret", "bak", true)], highlight: ["ret", "bak"] },
      takeaway: "**Retain**은 **백업·복구**를 대신하지 않는다",
      narration: "Retain은 외부 디스크를 남길 뿐이라 손상은 그대로다. 백업·복구는 따로 설계해야 한다.",
      mentions: ["Retain", "백업·복구"],
    },
  ],
};

// 11절: 예상 문제
const Q1 = N("q1", "nodeName", "직접 적으면?", C[0], R[0], "accent");
const A1 = N("a1", "PVC와 Pod", "어떤 상태?", C[1], R[0]);
const Q2 = N("q2", "replicas 2", "노드는 살아 있음", C[0], R[1], "accent");
const A2 = N("a2", "6분 뒤", "무슨 일?", C[1], R[1]);
const Q3 = N("q3", "PVC 삭제", "두 종류의 PV", C[0], R[2], "accent");
const A3 = N("a3", "phase·디스크", "어떻게 될까?", C[1], R[2]);

export const PVC_REVIEW: ShortExplainerSpec = {
  id: "pvc-review",
  tag: "예상해 보기",
  question: "조건을 바꾸면?",
  scenes: [
    {
      label: "주석",
      title: "스케줄러를 건너뛴 Pod",
      subtitle: "5절에서 확인",
      diagram: { nodes: [Q1, A1, { ...Q2, tone: "muted" }, { ...A2, tone: "muted" }], edges: [E("q1", "a1")], highlight: ["q1"] },
      takeaway: "**nodeName**을 적었을 때의 상태를 예상한다",
      narration: "WaitForFirstConsumer에서 nodeName을 직접 적으면 PVC와 Pod는 어디에 머무를까.",
      mentions: ["nodeName", "PVC와 Pod"],
    },
    {
      label: "중복",
      title: "살아 있는 노드의 Multi-Attach",
      subtitle: "8절에서 확인",
      diagram: { nodes: [Q1, A1, Q2, A2], edges: [E("q1", "a1"), E("q2", "a2")], highlight: ["q2", "a2"] },
      takeaway: "**replicas 2**라면 **6분 뒤**에도 풀릴까",
      narration: "옛 노드가 살아 있는데 replicas 2로 두 번째 Pod가 다른 노드에 가면 6분 뒤 무슨 일이 생길까.",
      mentions: ["replicas 2", "6분 뒤"],
    },
    {
      label: "삭제",
      title: "PV를 만든 쪽에 따라 다른 결과",
      subtitle: "9절에서 확인",
      diagram: { nodes: [Q1, A1, Q2, A2, Q3, A3], edges: [E("q1", "a1"), E("q2", "a2"), E("q3", "a3")], highlight: ["q3", "a3"] },
      takeaway: "**PVC 삭제** 뒤 phase와 디스크를 비교한다",
      narration: "reclaimPolicy를 적지 않은 수동 PV와 동적 PV에서 PVC 삭제를 하면 결과가 어떻게 다를까.",
      mentions: ["PVC 삭제"],
    },
  ],
};
