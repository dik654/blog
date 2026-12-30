// 장면 1 incident, 장면 2 path, 장면 3 number, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 mechanism, 장면 8 overview, 장면 9 rdma, 장면 10 field-lab
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: hw/rdma-roce. 8장(between-servers) 흐름의 "RDMA·RoCE" 칸(C1·R1)을 확대한 그림이다.
 * 주인공 "메시지 하나"(속이 빈 분홍 원)는 장 그림과 같은 자리(C0·R0)다. 사례는 (가정) 포트 ACTIVE인데 주소 불일치로 전송 실패.
 * 숫자는 모두 글에 있는 값이다: 400Gb/s, payload 0, 4KiB·R42, 10.20.30.1/30, 380Gb/s.
 */
const ZOOM = { path: ["2권 추론", "서버 사이", "RDMA·RoCE"], origin: { x: 222, y: 99 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-rdma-roce",
  tag: "RDMA·RoCE",
  question: "메모리는 어떻게 건너갈까?",
  scenes: [
    {
      label: "사건",
      title: "port는 ACTIVE인데 전송이 안 됐다",
      subtitle: "(가정) 주소 불일치",
      diagram: {
        nodes: [N("req", "메시지 하나", "보낼 메모리", C[0], R[0], "accent"), N("port", "port ACTIVE", "두 adapter", C[1], R[0]), N("fail", "연결 실패", "주소 종류 다름", C[1], R[1], "warn")],
        edges: [{ from: "req", to: "port" }, { from: "port", to: "fail" }],
        pulses: [{ from: "port", to: "fail", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["fail"],
      },
      takeaway: "**port ACTIVE**여도 **연결 실패**가 난다",
      narration: "메시지 하나를 보내려는데 두 adapter가 port ACTIVE였다. 그런데 주소 종류가 달라 연결 실패가 났다(가정).",
      mentions: ["메시지 하나", "port ACTIVE", "연결 실패"],
    },
    {
      label: "준비",
      title: "memory와 queue부터 맞춘다",
      subtitle: "이름 없는 경로",
      diagram: {
        nodes: [N("req", "메시지 하나", "보낼 메모리", C[0], R[0], "accent"), N("mr", "메모리 등록", "범위·권한", C[1], R[0]), N("queue", "작업 queue", "완료 기록", C[1], R[1])],
        edges: [{ from: "req", to: "mr" }, { from: "mr", to: "queue" }],
        pulses: [{ from: "mr", to: "queue", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["mr", "queue"],
      },
      takeaway: "**메모리 등록**과 **작업 queue**가 먼저다",
      narration: "메시지 하나가 든 범위를 메모리 등록으로 고정하고, 두 끝이 주소와 route를 합의한 뒤 작업 queue에 넣어 완료 기록을 읽는다.",
      mentions: ["메시지 하나", "메모리 등록", "작업 queue", "완료 기록"],
    },
    {
      label: "숫자",
      title: "400Gb/s link에 payload는 0이다",
      subtitle: "(가정) 400Gb/s와 0",
      diagram: {
        nodes: [N("req", "메시지 하나", "보낼 메모리", C[0], R[0], "accent"), N("port", "물리 link", "400Gb/s", C[1], R[0]), N("fail", "app payload", "0Gb/s", C[1], R[1], "warn")],
        edges: [{ from: "req", to: "port" }, { from: "port", to: "fail" }],
        pulses: [{ from: "port", to: "fail", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["port", "fail"],
      },
      takeaway: "**물리 link**의 표기 속도는 성공의 증거가 아니다",
      narration: "물리 link는 400Gb/s로 올라왔지만 첫 요청이 연결 전에 실패하면 메시지 하나의 payload는 0이다(가정).",
      mentions: ["물리 link", "400Gb/s", "메시지 하나", "payload", "0"],
    },
    {
      label: "관문",
      title: "한 작업이 세 관문을 차례로 지난다",
      subtitle: "등록, 연결, 완료",
      diagram: {
        nodes: [N("req", "메시지 하나", "보낼 메모리", C[0], R[0], "accent"), N("mr", "메모리 등록", "1 관문", C[1], R[0]), N("port", "주소 연결", "2 관문", C[1], R[1]), N("cq", "완료·오류", "3 관문", C[1], R[2], "accent")],
        edges: [{ from: "req", to: "mr" }, { from: "mr", to: "port" }, { from: "port", to: "cq" }],
        pulses: [{ from: "port", to: "cq", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["mr", "cq"],
      },
      takeaway: "**메모리 등록**, **주소 연결**, **완료·오류** 순서다",
      narration: "메시지 하나는 메모리 등록을 마치고 주소 연결을 거쳐 제출되며, adapter의 완료·오류를 읽어야 끝난다.",
      mentions: ["메시지 하나", "메모리 등록", "주소 연결", "완료·오류"],
    },
    {
      label: "왜",
      title: "copy는 줄어도 CPU의 통제는 남는다",
      subtitle: "책임과 fabric",
      diagram: {
        nodes: [N("req", "메시지 하나", "보낼 메모리", C[0], R[0], "accent"), N("mr", "메모리 등록", "수명 관리", C[1], R[0]), N("port", "fabric 정책", "loss·혼잡", C[1], R[1], "warn"), N("cq", "완료·오류", "복구 판단", C[1], R[2]), N("cpu", "CPU 통제", "control 담당", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "mr" }, { from: "mr", to: "port" }, { from: "port", to: "cq" }, { from: "cpu", to: "mr" }],
        pulses: [{ from: "cpu", to: "mr", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["cpu"],
      },
      takeaway: "**CPU**와 **fabric 정책**을 함께 본다",
      narration: "CPU copy를 줄여도 등록과 key, queue 수명, 오류 복구는 CPU 쪽 software의 몫이다. fabric 정책이 다르면 tail과 pause가 커질 수 있다.",
      mentions: ["CPU", "fabric 정책"],
    },
    {
      label: "이름",
      title: "역할에 표준 이름을 붙인다",
      subtitle: "역할과 이름",
      diagram: {
        nodes: [N("req", "메시지 하나", "보낼 메모리", C[0], R[0], "accent"), N("mr", "MR key", "등록 메모리", C[1], R[0]), N("qp", "QP·CQ", "작업과 완료", C[1], R[1], "accent"), N("gid", "RoCEv2·GID", "Ethernet", C[1], R[2], "accent")],
        edges: [{ from: "req", to: "mr" }, { from: "mr", to: "qp" }, { from: "qp", to: "gid" }],
        pulses: [{ from: "qp", to: "gid", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["qp", "gid"],
      },
      takeaway: "**MR key**, **QP·CQ**, **RoCEv2**를 구분한다",
      narration: "메시지 하나의 메모리에는 MR key, 제출과 완료에는 QP·CQ, Ethernet 위의 RDMA에는 RoCEv2·GID라는 이름이 붙는다.",
      mentions: ["메시지 하나", "MR key", "QP·CQ", "RoCEv2·GID"],
    },
    {
      label: "내부",
      title: "verbs를 통과한 뒤 위로 올라간다",
      subtitle: "내부 열기",
      diagram: {
        nodes: [N("req", "메시지 하나", "보낼 메모리", C[0], R[0], "accent"), N("gid", "RoCEv2·GID", "같은 주소", C[1], R[2]), N("verbs", "2-node verbs", "먼저 통과", C[1], R[0], "accent"), N("app", "NCCL·앱", "그다음", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "verbs" }, { from: "verbs", to: "app" }, { from: "gid", to: "app" }],
        pulses: [{ from: "gid", to: "app", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["verbs", "app"],
      },
      takeaway: "**2-node verbs**가 **NCCL·앱**보다 먼저다",
      narration: "메시지 하나를 같은 device·port·주소의 2-node verbs로 먼저 통과시킨 뒤에야 NCCL·앱 성능으로 올라간다.",
      mentions: ["메시지 하나", "2-node verbs", "NCCL·앱"],
    },
    {
      label: "분업",
      title: "CPU가 등록해 두면 NIC가 직접 옮긴다",
      subtitle: "control과 data path",
      diagram: {
        nodes: [N("req", "메시지 하나", "보낼 메모리", C[0], R[0], "accent"), N("mr", "메모리 등록", "4KiB·R42", C[1], R[0], "store"), N("nic", "NIC DMA", "직접 옮김", C[1], R[1])],
        edges: [{ from: "req", to: "mr" }, { from: "mr", to: "nic" }],
        pulses: [{ from: "mr", to: "nic", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["mr", "nic"],
      },
      takeaway: "**메모리 등록**이 먼저고 **NIC DMA**가 뒤따른다",
      narration: "메시지 하나가 든 4KiB buffer를 CPU가 범위와 키를 붙여 메모리 등록하면, NIC DMA가 payload를 직접 옮긴다. CPU는 queue와 오류 복구를 계속 맡는다.",
      mentions: ["메시지 하나", "4KiB", "메모리 등록", "NIC DMA"],
    },
    {
      label: "RoCE",
      title: "GID를 맞춰 건너고 완료 기록을 읽는다",
      subtitle: "RoCE v2와 GPUDirect",
      diagram: {
        nodes: [N("req", "메시지 하나", "RoCE로 건넘", C[0], R[0], "accent"), N("mr", "메모리 등록", "4KiB·R42", C[1], R[0], "store"), N("gid", "GID 선택", "10.20.30.1", C[0], R[1]), N("nic", "NIC DMA", "직접 옮김", C[1], R[1]), N("cq", "완료 기록", "오류 0건", C[1], R[2], "accent"), N("bw", "대역폭 시험", "380Gb/s", C[0], R[2], "store")],
        edges: [{ from: "req", to: "mr" }, { from: "mr", to: "nic" }, { from: "gid", to: "nic" }, { from: "nic", to: "cq" }],
        pulses: [{ from: "nic", to: "cq", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["gid", "cq", "bw"],
      },
      takeaway: "**GID 선택**이 맞고 **완료 기록**이 깨끗해야 성공이다",
      narration: "GID 선택에는 상대 10.20.30.2/30과 같은 서브넷인 10.20.30.1을 쓴다. RoCE v2로 메시지 하나를 보낸 뒤 완료 기록에서 오류가 0건인지 확인한다. 380Gb/s는 별도 대역폭 시험의 예시 값이다.",
      mentions: ["GID 선택", "10.20.30.1", "메시지 하나", "380Gb/s", "완료 기록", "대역폭 시험"],
    },
    {
      label: "드릴",
      title: "두 host의 verbs 길을 먼저 검증한다",
      subtitle: "정상과 실패",
      diagram: {
        nodes: [N("req", "메시지 하나", "보낼 메모리", C[0], R[0], "accent"), N("ok", "GID index 3", "RoCE v2", C[1], R[0], "base"), N("bad", "v1 ↔ v2", "GID 불일치", C[1], R[1], "warn")],
        edges: [{ from: "req", to: "ok" }, { from: "ok", to: "bad" }],
        pulses: [{ from: "ok", to: "bad", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["ok", "bad"],
      },
      takeaway: "port가 켜져 있어도 **GID 불일치**면 건너지 못한다",
      footnote: "예시 출력이며 실측이 아니다",
      narration: "메시지 하나를 ib_write_bw로 먼저 건넨다. 정상 예시는 GID index 3의 RoCE v2이고, 실패 예시는 v1 ↔ v2 GID 불일치다.",
      mentions: ["메시지 하나", "GID index 3", "RoCE v2", "v1 ↔ v2", "GID 불일치"],
    },
  ],
};
