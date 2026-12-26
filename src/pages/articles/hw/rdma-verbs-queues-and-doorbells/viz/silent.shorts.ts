import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: receiver-silent. 단방향 쓰기와 SEND의 차이, 순서 보장은 libibverbs 매뉴얼(2026-12-25 확인).
 * 즉시 값 변종이 수신 큐의 칸을 쓰는지는 확인하지 못해 그리지 않는다.
 */
export const RDMA_SILENT_PEER_SHORT: ShortExplainerSpec = {
  id: "rdma-silent-peer",
  tag: "받는 쪽",
  question: "받는 쪽은 어떻게 알까?",
  scenes: [
    {
      label: "단방향",
      title: "쓰기는 상대 프로세스를 부르지 않는다",
      subtitle: "호출도 인터럽트도 없다",
      diagram: {
        nodes: [
          { id: "peer", label: "상대 NIC", role: "키 확인", x: C[0], y: R[0], tone: "accent" },
          { id: "ram", label: "상대 RAM", role: "값이 바뀜", x: C[1], y: R[0], tone: "store" },
          { id: "proc", label: "상대 프로세스", role: "모름", x: C[0], y: R[3], tone: "muted" },
        ],
        edges: [{ from: "peer", to: "ram" }],
        pulses: [{ from: "peer", to: "ram", kind: "payload" }],
        highlight: ["proc"],
      },
      takeaway: "**상대 프로세스**는 값이 바뀐 줄도 모른다",
      narration: "상대 NIC가 키와 접근 권한을 보고 상대 RAM의 등록 버퍼에 직접 쓴다. 상대 프로세스는 호출도 인터럽트도 받지 않는다.",
      mentions: ["상대 NIC", "상대 RAM", "상대 프로세스"],
    },
    {
      label: "SEND",
      title: "보내기는 받을 칸을 미리 넣어야 한다",
      subtitle: "양방향 연산",
      diagram: {
        nodes: [
          { id: "peer", label: "상대 NIC", role: "칸을 씀", x: C[0], y: R[0] },
          { id: "ram", label: "상대 RAM", role: "받는 곳", x: C[1], y: R[0], tone: "store" },
          { id: "proc", label: "상대 프로세스", role: "미리 넣음", x: C[0], y: R[3], tone: "accent" },
          { id: "rq", label: "수신 큐", role: "받을 칸", x: C[1], y: R[1], tone: "store" },
        ],
        edges: [{ from: "proc", to: "rq" }],
        pulses: [{ from: "proc", to: "rq", kind: "request" }],
        marks: [{ x: 144, y: 62, text: "SEND = 양방향 연산", anchor: "middle" }],
        highlight: ["rq"],
      },
      takeaway: "**SEND**는 상대의 준비가 있어야 한다",
      narration: "SEND는 상대 프로세스가 수신 큐에 받을 칸을 미리 넣어 둬야 하는 양방향 연산이다.",
      mentions: ["SEND", "상대 프로세스", "수신 큐"],
    },
    {
      label: "약속",
      title: "알림을 따로 쓰고 들여다보게 한다",
      subtitle: "받는 쪽과 맺은 약속",
      diagram: {
        nodes: [
          { id: "peer", label: "상대 NIC", role: "두 번 씀", x: C[0], y: R[0] },
          { id: "ram", label: "상대 RAM", role: "데이터", x: C[1], y: R[0], tone: "store" },
          { id: "proc", label: "상대 프로세스", role: "들여다봄", x: C[0], y: R[3], tone: "accent" },
          { id: "flag", label: "알림", role: "뒤에 씀", x: C[1], y: R[2], tone: "store" },
        ],
        edges: [{ from: "peer", to: "ram" }, { from: "peer", to: "flag" }],
        pulses: [{ from: "peer", to: "flag", kind: "payload" }],
        highlight: ["flag"],
      },
      takeaway: "**알림**을 쓰는 길에는 순서 함정이 있다",
      narration: "데이터를 상대 RAM에 쓴 뒤 작은 알림을 따로 쓰고 상대 프로세스가 들여다보는 방식이다. 순서를 따져야 한다.",
      mentions: ["알림", "상대 RAM", "상대 프로세스"],
    },
    {
      label: "순서",
      title: "마지막 바이트가 먼저 바뀔 수 있다",
      subtitle: "완화된 순서 영역",
      diagram: {
        nodes: [
          { id: "peer", label: "상대 NIC", role: "순서 미보장", x: C[0], y: R[0], tone: "warn" },
          { id: "ram", label: "상대 RAM", role: "앞은 아직", x: C[1], y: R[0], tone: "warn" },
          { id: "proc", label: "상대 프로세스", role: "다 왔다 착각", x: C[0], y: R[3], tone: "warn" },
          { id: "flag", label: "알림", role: "끝만 바뀜", x: C[1], y: R[2], tone: "warn" },
        ],
        edges: [{ from: "peer", to: "flag" }],
        pulses: [{ from: "peer", to: "flag", kind: "payload" }],
        highlight: ["ram",  "proc"],
      },
      takeaway: "**RELAXED_ORDERING**에서 엿보면 틀린다",
      narration: "매뉴얼은 한 메시지 안의 쓰기 순서를 보장하지 않는다. RELAXED_ORDERING 영역에서는 알림의 끝만 먼저 바뀌고 상대 RAM의 앞부분은 아직일 수 있다.",
      mentions: ["알림", "상대 RAM"],
    },
    {
      label: "근거",
      title: "도착은 완료나 즉시 값으로 안다",
      subtitle: "메모리를 엿보지 않는다",
      diagram: {
        nodes: [
          { id: "peer", label: "상대 NIC", role: "씀", x: C[0], y: R[0] },
          { id: "ram", label: "상대 RAM", role: "데이터", x: C[1], y: R[0], tone: "store" },
          { id: "proc", label: "상대 프로세스", role: "완료를 읽음", x: C[0], y: R[3], tone: "accent" },
          { id: "cq", label: "완료·즉시 값", role: "도착의 근거", x: C[0], y: R[2] },
        ],
        edges: [{ from: "cq", to: "proc" }],
        pulses: [{ from: "cq", to: "proc", kind: "payload" }],
        highlight: ["cq"],
      },
      takeaway: "**완료**가 있어야 놓였다고 말할 수 있다",
      narration: "상대 프로세스는 상대 RAM의 내용이 아니라 완료나 즉시 값으로 도착을 판단해야 한다.",
      mentions: ["상대 프로세스", "상대 RAM", "완료", "즉시 값"],
    },
  ],
};
