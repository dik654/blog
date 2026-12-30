// 장면 1 overview, 2 incast, 3 worked-example, 4 pfc-pause, 5 ecn-dcqcn, 6 pfc-incidents, 7 who-controls, 8 inference-need, 9 reading-vendor-numbers
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: hw/roce-congestion-host-vs-switch. 8장(between-servers) 흐름의 "혼잡 제어" 칸(C1·R2)을 확대한 그림이다.
 * 주인공 "메시지 하나"(속이 빈 분홍 원)는 장 그림과 같은 자리(C0·R0)다. 사례는 (가정) 서버 넷이 하나에게 보냄, 큐 3MB, 300Gbps 초과.
 * 숫자는 모두 글에 있는 값이다: 300Gbps, 80µs, 500KB, 2MB, 1.13GB, 90Gbps, 27.5%.
 */
const ZOOM = { path: ["2권 추론", "서버 사이", "혼잡 제어"], origin: { x: 222, y: 173 } } as const;

const req = (role: string): ShortNode => ({ id: "req", label: "메시지 하나", role, x: C[0], y: R[0], tone: "accent" });
const queue = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "queue", label: "스위치 큐", role, x: C[1], y: R[0], tone });
const recv = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "recv", label: "받는 NIC", role, x: C[1], y: R[1], tone });
const LINE: ShortNode = { id: "line", label: "두 문턱", role: "500KB·2MB", x: C[1], y: R[2], tone: "store" };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-roce-cc",
  tag: "혼잡 제어",
  question: "버퍼가 차면 누가 늦출까?",
  scenes: [
    {
      label: "갈림",
      title: "서버 넷이 몰려 스위치 버퍼가 찬다",
      subtitle: "1절 · 누가 움직일까",
      diagram: {
        nodes: [req("넷이 한곳에"), queue("버퍼가 참", "warn")],
        edges: [{ from: "req", to: "queue" }],
        pulses: [{ from: "req", to: "queue", kind: "request" }],
        marks: [{ x: 144, y: 120, text: "멈출까, 덜 보낼까", tone: "muted", anchor: "middle" }],
        zoom: ZOOM,
        highlight: ["queue"],
      },
      takeaway: "**스위치 큐**가 차면 누군가는 움직여야 한다",
      narration: "서버 넷이 한곳으로 메시지 하나씩을 동시에 보낸다. 스위치 큐가 차오르면 스위치가 앞 링크에 멈춤을 요청하거나 송신 서버가 전송 속도를 낮출 수 있다.",
      mentions: ["메시지 하나", "스위치 큐"],
    },
    {
      label: "쏠림",
      title: "나가는 선은 하나라 넘치면 다시 보낸다",
      subtitle: "2절 · incast와 go-back-N",
      diagram: {
        nodes: [req("넷 중 하나"), queue("들어옴 > 나감", "warn"), recv("선 하나")],
        edges: [{ from: "req", to: "queue" }, { from: "queue", to: "recv" }],
        pulses: [{ from: "queue", to: "recv", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["recv"],
      },
      takeaway: "**받는 NIC** 앞의 선 하나가 병목이다",
      narration: "받는 NIC 앞의 링크 하나에 송신 네 대의 흐름이 몰린다. 큐가 넘쳐 메시지 하나에서 패킷이 빠지면 이 예의 RDMA NIC는 빠진 지점부터 다시 보낸다.",
      mentions: ["메시지 하나", "받는 NIC"],
    },
    {
      label: "80µs",
      title: "300Gbps가 쌓이면 3MB 큐는 80µs에 찬다",
      subtitle: "3절 · (가정) 값으로 계산",
      diagram: {
        nodes: [req("4×100G"), queue("80µs면 가득", "warn"), recv("100G로 받음"), LINE],
        edges: [{ from: "req", to: "queue" }, { from: "queue", to: "recv" }],
        pulses: [{ from: "req", to: "queue", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["queue", "line"],
      },
      takeaway: "**80µs** 전에 500KB 표시선과 2MB 멈춤선이 온다",
      narration: "메시지 하나씩을 보내는 네 흐름이 4×100G로 들어와 100G로 빠진다. 제어가 없으면 차이인 300Gbps만큼 쌓여 빈 3MB 큐가 80µs에 찬다(가정). 두 문턱은 표시를 시작하는 500KB와 멈춤을 요청하는 2MB다.",
      mentions: ["메시지 하나", "80µs", "두 문턱"],
    },
    {
      label: "PFC",
      title: "멈춤선을 넘으면 앞 링크에 PAUSE를 보낸다",
      subtitle: "4절 · 넘치기 전에 정지",
      diagram: {
        nodes: [req("PAUSE에 섬"), queue("PAUSE 보냄", "warn"), recv("100G로 받음", "muted"), { id: "victim", label: "무관한 흐름", role: "함께 멈춤", x: C[0], y: R[1], tone: "warn" }, LINE],
        edges: [{ from: "req", to: "queue", dir: "both" }, { from: "victim", to: "req", dir: "none" }],
        pulses: [{ from: "queue", to: "req", kind: "request" }],
        zoom: ZOOM,
        highlight: ["victim"],
      },
      takeaway: "**PAUSE**는 같은 포트에서 같은 우선순위의 전송을 멈춘다",
      narration: "스위치 큐가 멈춤선 2MB에 닿으면 스위치가 앞 링크에 PAUSE를 보낸다. 혼잡을 일으킨 메시지 하나와 같은 포트에서 같은 우선순위를 쓰는 무관한 흐름까지 멈춘다.",
      mentions: ["PAUSE", "스위치 큐", "메시지 하나", "무관한 흐름"],
    },
    {
      label: "ECN",
      title: "받는 NIC가 알리면 보내는 NIC가 속도를 줄인다",
      subtitle: "5절 · ECN과 DCQCN",
      diagram: {
        nodes: [req("덜 보냄"), queue("500KB에 표시", "accent"), recv("쪽지 보냄", "accent"), { id: "rate", label: "속도 조절", role: "흐름별 감속", x: C[0], y: R[1], tone: "accent" }, LINE],
        edges: [{ from: "req", to: "queue" }, { from: "queue", to: "recv" }, { from: "recv", to: "rate" }, { from: "rate", to: "req" }],
        pulses: [{ from: "recv", to: "rate", kind: "request", label: "쪽지" }],
        zoom: ZOOM,
        highlight: ["rate"],
      },
      takeaway: "**속도 조절**은 송신 NIC가 흐름별로 한다",
      narration: "스위치 큐가 500KB에 닿으면 스위치가 패킷에 혼잡 표시를 남기기 시작한다. 표시된 패킷을 본 받는 NIC가 쪽지를 돌려보내면 송신 NIC가 해당 메시지 하나를 실은 흐름의 속도를 낮춘다. PFC는 안전망으로 남는다.",
      mentions: ["스위치 큐", "받는 NIC", "속도 조절", "메시지 하나"],
    },
    {
      label: "사고",
      title: "NIC 한 장의 PAUSE 폭주를 감시가 끊는다",
      subtitle: "6절 · watchdog과 deadlock",
      diagram: {
        nodes: [req("함께 멈춤"), queue("위로 번짐", "warn"), { id: "bad", label: "고장 NIC", role: "PAUSE 연발", x: C[0], y: R[2], tone: "warn" }, { id: "dog", label: "감시 장치", role: "그 포트만 끔", x: C[1], y: R[2], tone: "accent" }],
        edges: [{ from: "req", to: "queue", dir: "both" }, { from: "bad", to: "dog" }],
        pulses: [{ from: "bad", to: "dog", kind: "request", label: "멈춰" }],
        zoom: ZOOM,
        highlight: ["bad", "dog"],
      },
      takeaway: "**감시 장치**가 고장 포트의 무손실만 끈다",
      narration: "고장 NIC가 PAUSE를 끝없이 보내면 멈춤이 스위치 위로 번져 메시지 하나까지 선다. 감시 장치는 그 포트의 무손실 동작만 끈다.",
      mentions: ["고장 NIC", "메시지 하나", "감시 장치"],
    },
    {
      label: "갈래",
      title: "손쓰는 곳은 스위치, 서버, 링크로 갈린다",
      subtitle: "7절 · 지연 신호와 크레딧",
      diagram: {
        nodes: [req("보낼 양"), queue("표시·멈춤", "accent"), { id: "host", label: "서버 쪽", role: "왕복 시간", x: C[0], y: R[1], tone: "accent" }, { id: "ib", label: "InfiniBand", role: "크레딧", x: C[1], y: R[1], tone: "store" }],
        edges: [{ from: "req", to: "queue" }, { from: "host", to: "req" }],
        pulses: [{ from: "host", to: "req", kind: "request" }],
        zoom: ZOOM,
        highlight: ["host", "ib"],
      },
      takeaway: "**서버 쪽**은 스위치 없이, InfiniBand는 미리 허가한다",
      narration: "메시지 하나를 늦추는 손은 셋이다. 스위치 큐가 표시·멈춤을 하거나, 서버 쪽이 왕복 시간을 보거나, InfiniBand처럼 크레딧만큼만 보낸다.",
      mentions: ["메시지 하나", "스위치 큐", "서버 쪽", "InfiniBand", "크레딧"],
    },
    {
      label: "추론",
      title: "KV가 서버를 넘을 때부터 이 문제가 생긴다",
      subtitle: "8절 · 분리 서빙",
      diagram: {
        nodes: [req("KV를 나름"), queue("몰리면 참"), recv("decode 서버"), { id: "kv", label: "KV 캐시", role: "약 1.13GB", x: C[0], y: R[1], tone: "accent" }, { id: "tcp", label: "TCP", role: "오류 없이 느림", x: C[1], y: R[2], tone: "warn" }],
        edges: [{ from: "req", to: "queue" }, { from: "queue", to: "recv" }, { from: "kv", to: "req" }],
        pulses: [{ from: "kv", to: "req", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["kv", "tcp"],
      },
      takeaway: "**KV 캐시**가 서버를 건너야 RDMA 망이 필요하다",
      narration: "메시지 하나가 KV 캐시를 나르는 분리 서빙에서는 요청 하나에 약 1.13GB가 건넌다(저자 평가). RDMA 망이 없으면 TCP로 조용히 느려진다.",
      mentions: ["메시지 하나", "KV 캐시", "1.13GB", "TCP"],
    },
    {
      label: "수치",
      title: "공급자의 큰 수치는 표의 한 지점이다",
      subtitle: "9절 · 누가, 어떤 조건에서",
      diagram: {
        nodes: [req("시험대 위"), queue("스위치 1대"), recv("서버 2대"), { id: "tp", label: "처리량", role: "+27.5%·동시100", x: C[0], y: R[1], tone: "accent" }, { id: "ttft", label: "첫 토큰", role: "IB가 낮음", x: C[0], y: R[2], tone: "warn" }],
        edges: [{ from: "req", to: "queue" }, { from: "queue", to: "recv" }, { from: "req", to: "tp", dir: "none" }],
        pulses: [{ from: "req", to: "tp", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["tp", "ttft"],
      },
      takeaway: "**처리량** 최대치 옆에 **첫 토큰**은 반대로 나온다",
      narration: "한 공급자의 표에서 처리량 +27.5%는 동시 100 지점의 값이고, 첫 토큰 시간은 InfiniBand가 낮다. 서버 2대 시험에서 메시지 하나의 대규모 혼잡은 알 수 없다.",
      mentions: ["처리량", "첫 토큰", "메시지 하나", "서버 2대"],
      textOnly: ["InfiniBand"], // 7번 장면의 상자 이름이다. 여기서는 비교 상대로만 부르고 첫 토큰 상자 역할 "IB가 낮음"으로 보인다.
    },
  ],
};
