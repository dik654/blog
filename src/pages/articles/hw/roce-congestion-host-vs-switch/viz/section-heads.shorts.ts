import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림: incast(몰리면 왜 손실이 문제인가) · pfc-pause(멈춤이 한 홉씩 거슬러 간다) · who-controls(어디서 감지하고 어디서 손쓰나).
 * 값은 본문에 있는 것만 쓴다. 서버 4대·선 하나는 본문 3절과 같은 설명용 가정이다.
 */

/* ---------- incast: 몰리면 넘치고, 넘치면 다시 보낸다 ---------- */
const FOUR: ShortNode = { id: "four", label: "송신 넷", role: "한곳으로", x: C[0], y: R[0] };
const PORT: ShortNode = { id: "port", label: "출력 큐", role: "쌓이는 중", x: C[1], y: R[0], tone: "accent" };
const ONE: ShortNode = { id: "one", label: "수신 NIC", role: "선 하나", x: C[1], y: R[1] };

export const ROCE_INCAST_FANIN_SHORT: ShortExplainerSpec = {
  id: "roce-incast-fanin",
  tag: "RoCE 혼잡 제어",
  question: "몰리면 왜 문제일까?",
  scenes: [
    {
      label: "몰림",
      title: "여럿이 같은 순간 한 곳으로 보낸다",
      subtitle: "(가정) 넷이 한 수신자에게",
      diagram: {
        nodes: [FOUR, PORT, ONE],
        edges: [{ from: "four", to: "port" }, { from: "port", to: "one" }],
        pulses: [{ from: "four", to: "port", kind: "payload" }, { from: "port", to: "one", kind: "payload", delay: 0.6 }],
        highlight: ["port"],
      },
      takeaway: "병목은 **수신 NIC** 앞의 선 하나다",
      narration: "송신 넷이 같은 순간 수신 NIC 하나에게 보내면, 들어오는 속도의 합이 나가는 선보다 커서 스위치의 출력 큐가 늘어난다(가정).",
      mentions: ["송신 넷", "수신 NIC", "출력 큐"],
    },
    {
      label: "넘침",
      title: "한정된 메모리를 넘으면 패킷이 빠진다",
      subtitle: "큐가 가득 찬 뒤",
      diagram: {
        nodes: [FOUR, { ...PORT, role: "넘침", tone: "warn" }, ONE, { id: "drop", label: "빠진 패킷", role: "하나가 버려짐", x: C[0], y: R[1], tone: "warn" }],
        edges: [{ from: "four", to: "port" }, { from: "port", to: "one" }],
        pulses: [{ from: "four", to: "port", kind: "payload" }],
        highlight: ["drop"],
      },
      takeaway: "넘친 **출력 큐**는 패킷을 버린다",
      narration: "출력 큐가 한정된 메모리를 넘으면 그 뒤에 온 패킷은 버려진다. 빠진 패킷 하나는 일반 TCP 망이라면 송신자가 다시 보내면 그만이다.",
      mentions: ["출력 큐", "빠진 패킷"],
    },
    {
      label: "재전송",
      title: "RDMA NIC는 빠진 지점부터 모두 다시 보낸다",
      subtitle: "go-back-N",
      diagram: {
        nodes: [{ ...FOUR, role: "다시 보냄", tone: "accent" }, { ...PORT, role: "넘침", tone: "warn" }, { ...ONE, role: "순서 어긋남" }, { id: "drop", label: "빠진 패킷", role: "뒤까지 다시", x: C[0], y: R[1], tone: "warn" }],
        edges: [{ from: "four", to: "port", dir: "both" }, { from: "port", to: "one", dir: "both" }],
        pulses: [{ from: "one", to: "port", kind: "request", label: "알림" }, { from: "four", to: "port", kind: "payload", delay: 0.8 }],
        highlight: ["four"],
      },
      takeaway: "**빠진 패킷** 하나 때문에 뒤의 것까지 다시 간다",
      narration: "수신 NIC가 순서가 어긋났다고 알리면 송신 넷 가운데 잃어버린 쪽은 빠진 패킷부터 뒤의 패킷을 모두 다시 보낸다. 그래서 설계는 손실 자체를 막는 쪽으로 기운다.",
      mentions: ["수신 NIC", "송신 넷", "빠진 패킷"],
    },
  ],
};

/* ---------- pfc-pause: 멈춤이 홉마다 거슬러 간다 ---------- */
const HOST: ShortNode = { id: "host", label: "보내는 NIC", role: "보내는 중", x: C[0], y: R[0] };
const SWQ: ShortNode = { id: "swq", label: "스위치 큐", role: "PAUSE 보냄", x: C[1], y: R[0], tone: "warn" };

export const ROCE_PFC_HOP_SHORT: ShortExplainerSpec = {
  id: "roce-pfc-hop",
  tag: "RoCE 혼잡 제어",
  question: "멈춤은 어디까지 번질까?",
  scenes: [
    {
      label: "PAUSE",
      title: "멈춤선을 넘은 큐가 앞 링크에 PAUSE를 보낸다",
      subtitle: "손실 대신 정지",
      diagram: {
        nodes: [HOST, SWQ],
        edges: [{ from: "host", to: "swq", dir: "both" }],
        pulses: [{ from: "swq", to: "host", kind: "request" }],
        marks: [{ x: 144, y: 120, text: "우선순위 하나만 세움", tone: "muted", anchor: "middle" }],
        highlight: ["swq"],
      },
      takeaway: "**스위치 큐**가 앞 링크를 잠시 세운다",
      narration: "스위치 큐가 멈춤선을 넘으면 연결된 보내는 NIC에게 PAUSE를 보내 그 우선순위의 전송을 잠시 세운다. 패킷은 버려지지 않는다.",
      mentions: ["스위치 큐", "보내는 NIC", "PAUSE"],
    },
    {
      label: "거슬러",
      title: "멈춘 NIC의 큐가 차고 압력이 한 홉 더 간다",
      subtitle: "PAUSE는 링크 하나만 건넌다",
      diagram: {
        nodes: [{ ...HOST, role: "큐가 참", tone: "accent" }, SWQ, { id: "app", label: "호스트", role: "밀려서 대기", x: C[0], y: R[1], tone: "muted" }],
        edges: [{ from: "host", to: "swq", dir: "both" }, { from: "app", to: "host" }],
        pulses: [{ from: "swq", to: "host", kind: "request" }],
        marks: [{ x: 222, y: 99, text: "홉마다 거슬러", tone: "warn", anchor: "middle" }],
        highlight: ["app"],
      },
      takeaway: "압력이 **홉마다** 거슬러 올라간다",
      narration: "멈춘 보내는 NIC의 큐가 차면 이번에는 NIC가 앞쪽의 호스트를 막는다. 한 링크씩 건너는 멈춤이 홉마다 거슬러 올라가는 셈이다.",
      mentions: ["보내는 NIC", "호스트", "홉마다"],
    },
    {
      label: "남길 몫",
      title: "멈춤이 닿는 동안 올 패킷 자리가 필요하다",
      subtitle: "(가정) 3절의 100KB",
      diagram: {
        nodes: [{ ...HOST, role: "큐가 참" }, SWQ, { id: "app", label: "호스트", role: "밀려서 대기", x: C[0], y: R[1], tone: "muted" }, { id: "spare", label: "여유 버퍼", role: "100KB", x: C[1], y: R[1], tone: "store" }],
        edges: [{ from: "host", to: "swq", dir: "both" }, { from: "app", to: "host" }, { from: "swq", to: "spare", dir: "none" }],
        pulses: [{ from: "swq", to: "spare", kind: "payload" }],
        highlight: ["spare"],
      },
      takeaway: "닿는 동안의 몫은 **여유 버퍼**로 남긴다",
      narration: "PAUSE가 닿기 전에도 패킷은 들어오니 그 몫을 여유 버퍼로 남겨야 하고, 3절의 가정에서는 100KB다. 속도가 빠르고 케이블이 길수록 커진다.",
      mentions: ["여유 버퍼", "100KB", "PAUSE"],
    },
    {
      label: "함께 멈춤",
      title: "같은 포트와 우선순위를 쓰는 다른 흐름도 멈춘다",
      subtitle: "victim flow",
      diagram: {
        nodes: [{ ...HOST, role: "우선순위별 정지", tone: "warn" }, SWQ, { id: "victim", label: "무관한 흐름", role: "함께 멈춤", x: C[0], y: R[1], tone: "warn" }],
        edges: [{ from: "host", to: "swq", dir: "both" }, { from: "victim", to: "host", dir: "none" }],
        pulses: [{ from: "swq", to: "host", kind: "request" }],
        highlight: ["victim"],
      },
      takeaway: "**PAUSE**는 포트와 우선순위별로 적용된다",
      narration: "혼잡을 일으킨 흐름에 PAUSE가 걸리면 같은 포트에서 같은 우선순위를 쓰는 무관한 흐름도 함께 멈춘다.",
      mentions: ["PAUSE", "무관한 흐름"],
    },
  ],
};

/* ---------- who-controls: 감지하는 곳과 손쓰는 곳 ---------- */
const MID: ShortNode = { id: "mid", label: "스위치 쪽", role: "PFC·ECN", x: C[1], y: R[0], tone: "accent" };
const END: ShortNode = { id: "end", label: "서버 쪽", role: "그대로", x: C[0], y: R[0], tone: "muted" };

export const ROCE_WHERE_ACT_SHORT: ShortExplainerSpec = {
  id: "roce-where-act",
  tag: "RoCE 혼잡 제어",
  question: "어디서 알고 어디서 손쓸까?",
  scenes: [
    {
      label: "스위치 쪽",
      title: "중간에서 큐를 보고 표시하거나 멈춘다",
      subtitle: "서버 NIC는 그대로",
      diagram: {
        nodes: [END, MID],
        edges: [{ from: "end", to: "mid", dir: "both" }],
        pulses: [{ from: "mid", to: "end", kind: "request" }],
        marks: [{ x: 144, y: 120, text: "중간에서 알아챔", tone: "muted", anchor: "middle" }],
        highlight: ["mid"],
      },
      takeaway: "**스위치 쪽**은 큐 길이를 보고 움직인다",
      narration: "스위치 쪽 접근은 중간의 큐 길이를 보고 표시하거나 멈추게 하면서 서버 쪽의 NIC는 그대로 둔다.",
      mentions: ["스위치 쪽", "서버 쪽"],
    },
    {
      label: "서버 쪽",
      title: "끝점이 보낼 양과 재전송을 바꾼다",
      subtitle: "스위치는 그대로",
      diagram: {
        nodes: [{ ...END, role: "왕복 시간", tone: "accent" }, { ...MID, role: "그대로", tone: "muted" }],
        edges: [{ from: "end", to: "mid", dir: "both" }],
        pulses: [{ from: "mid", to: "end", kind: "request" }],
        marks: [{ x: 144, y: 120, text: "끝점에서 알아챔", tone: "muted", anchor: "middle" }],
        highlight: ["end"],
      },
      takeaway: "**서버 쪽**은 왕복 시간을 보고 덜 보낸다",
      narration: "서버 쪽 접근은 스위치를 건드리지 않고 왕복 시간이 늘면 창을 줄이며 빠진 패킷만 다시 보낸다. 한 클라우드 사업자가 주장하는 방식이고 아직 시험 중이다.",
      mentions: ["서버 쪽", "왕복 시간"],
    },
    {
      label: "크레딧",
      title: "InfiniBand는 자리를 확인한 만큼만 보낸다",
      subtitle: "링크 계층의 사전 허가",
      diagram: {
        nodes: [{ ...END, role: "창·SACK" }, { ...MID, role: "그대로" }, { id: "ib", label: "InfiniBand", role: "남은 자리", x: C[1], y: R[1], tone: "store" }, { id: "send", label: "송신 NIC", role: "크레딧만큼", x: C[0], y: R[1], tone: "store" }],
        edges: [{ from: "end", to: "mid", dir: "both" }, { from: "send", to: "ib", dir: "both" }],
        pulses: [{ from: "ib", to: "send", kind: "request" }],
        highlight: ["ib", "send"],
      },
      takeaway: "**InfiniBand**는 넘친 뒤 멈추는 길이 필요 없다",
      narration: "InfiniBand는 받는 쪽이 비워 둔 자리를 크레딧으로 알리고 송신 NIC는 그만큼만 보내니, 버퍼가 넘칠 일이 없다.",
      mentions: ["InfiniBand", "송신 NIC", "크레딧"],
    },
  ],
};
