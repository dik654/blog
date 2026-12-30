// 장면 1 overview, 장면 2 signal-kinds, 장면 3 ecn-signal, 장면 4 rtt-signal, 장면 5 int-signal,
// 장면 6 lossy-recovery, 장면 7 spray-and-reorder, 장면 8 choosing-signal, 장면 9 unverified
// 장 흐름 between-servers의 "혼잡 제어" 칸에서 갈라지는 글. 숫자는 본문의 설명용 가정 값이다.
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone?: ShortNode["tone"]): ShortNode => ({ id, label, role, x, y, tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-rdma-signal",
  tag: "서버 사이 · 혼잡 신호",
  question: "큐 쌓임을 어떻게 알까?",
  scenes: [
    {
      label: "대시보드",
      title: "쌓인 큐가 여러 숫자로 흩어져 보인다",
      subtitle: "1절 · 네 가지 수",
      diagram: {
        nodes: [N("n0", "혼잡 제어", "갈라짐", C[0], R[0], "muted"), N("n1", "대시보드", "ECN·CNP", C[1], R[0]), N("n2", "스위치 큐", "원인", C[1], R[1], "warn")],
        edges: [{ from: "n2", to: "n1" }],
        pulses: [{ from: "n2", to: "n1", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**대시보드** 숫자는 모두 **스위치 큐**의 흔적이다",
      narration: "혼잡 제어 대시보드에는 ECN 표시 수, CNP 수, PAUSE 수, 재전송 수가 따로 나온다. 이 예에서 네 수치는 스위치 큐에 패킷이 쌓인 일을 서로 다른 곳에서 기록한 결과다.",
      mentions: ["혼잡 제어", "대시보드", "스위치 큐"],
    },
    {
      label: "네 모양",
      title: "보내는 NIC는 큐를 직접 보지 못한다",
      subtitle: "2절 · 신호 넷",
      diagram: {
        nodes: [N("n0", "보내는 NIC", "조절하는 쪽", C[0], R[0], "accent"), N("n1", "스위치 큐", "쌓임", C[1], R[0], "warn"), N("n2", "신호 넷", "표시~손실", C[1], R[1], "store")],
        edges: [{ from: "n1", to: "n2" }, { from: "n2", to: "n0" }],
        pulses: [{ from: "n1", to: "n2", kind: "request" }, { from: "n2", to: "n0", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**신호 넷**은 표시·지연·INT·손실이다",
      narration: "보내는 NIC는 스위치 큐를 직접 보지 못해 신호 넷, 곧 표시와 지연, INT, 손실 가운데 하나로 알게 된다.",
      mentions: ["보내는 NIC", "스위치 큐", "신호 넷"],
    },
    {
      label: "표시",
      title: "표시 31번이 쪽지 1장으로 줄어든다",
      subtitle: "3절 · ECN",
      diagram: {
        nodes: [N("n0", "보내는 NIC", "조절하는 쪽", C[0], R[0], "accent"), N("n1", "스위치 큐", "쌓임", C[1], R[0], "warn"), N("n2", "받는 NIC", "받고 알림", C[1], R[1]), N("n3", "CNP 1개", "50µs당 최대", C[0], R[1])],
        edges: [{ from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n0" }],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }, { from: "n2", to: "n3", kind: "request" }, { from: "n3", to: "n0", kind: "request" }],
        highlight: ["n3"],
      },
      takeaway: "이 예에서는 표시가 약 31개여도 **CNP 1개**만 보낸다",
      narration: "스위치 큐가 60KB인 예에서 표시 확률은 5%다. 한 흐름에서 50µs 동안 패킷 625개 중 평균 약 31개에 표시가 붙는다. 받는 NIC는 그동안 이 흐름에 최대 CNP 1개를 돌려보낸다. 표시만으로는 큐 길이를 알 수 없다.",
      mentions: ["CNP 1개", "받는 NIC", "스위치 큐"],
    },
    {
      label: "왕복 시간",
      title: "왕복 시간 16→24µs를 NIC가 혼자 잰다",
      subtitle: "4절 · 지연",
      diagram: {
        nodes: [N("n0", "보내는 NIC", "조절하는 쪽", C[0], R[0], "accent"), N("n1", "스위치 큐", "쌓임", C[1], R[0], "warn"), N("n2", "왕복 시간", "20→24µs", C[0], R[1], "store")],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n0" }],
        pulses: [{ from: "n0", to: "n1", kind: "payload" }, { from: "n1", to: "n2", kind: "request" }, { from: "n2", to: "n0", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "TIMELY는 100G를 **60Gbps**로 줄인다",
      narration: "스위치 큐가 자라면 왕복 시간이 늘어난다. 왕복 시간이 16, 20, 24µs로 늘 때 보내는 NIC는 기울기 0.5를 보고 100Gbps를 60Gbps로 줄인다.",
      mentions: ["스위치 큐", "왕복 시간", "보내는 NIC"],
    },
    {
      label: "측정값",
      title: "스위치가 숫자를 적어 창을 한 번에 맞춘다",
      subtitle: "5절 · INT",
      diagram: {
        nodes: [N("n0", "보내는 NIC", "조절하는 쪽", C[0], R[0], "accent"), N("n1", "스위치 큐", "쌓임", C[1], R[0], "warn"), N("n2", "측정값", "큐·바이트", C[0], R[1], "store"), N("n3", "창 63.3KB", "100KB에서", C[1], R[1], "accent")],
        edges: [{ from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }, { from: "n2", to: "n3", kind: "request" }],
        highlight: ["n3"],
      },
      takeaway: "이용률 1.5면 **창 63.3KB**가 된다",
      narration: "스위치 큐가 적어 넣은 측정값으로 보내는 NIC가 이용률 1.5를 계산하고 창 100KB를 창 63.3KB로 줄인다.",
      mentions: ["스위치 큐", "측정값", "창 63.3KB", "보내는 NIC"],
    },
    {
      label: "손실",
      title: "그래도 버려지면 빠진 것만 다시 보낸다",
      subtitle: "6절 · 선택 재전송",
      diagram: {
        nodes: [N("n0", "보내는 NIC", "조절하는 쪽", C[0], R[0], "accent"), N("n1", "스위치 큐", "쌓임", C[1], R[0], "warn"), N("n2", "40번 유실", "100개 중", C[1], R[1], "warn"), N("n3", "선택 재전송", "1개만 다시 보냄", C[0], R[1], "accent")],
        edges: [{ from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n0" }],
        pulses: [{ from: "n1", to: "n2", kind: "request" }, { from: "n2", to: "n3", kind: "request" }, { from: "n3", to: "n0", kind: "request" }],
        highlight: ["n3"],
      },
      takeaway: "go-back-N은 61개, **선택 재전송**은 1개다",
      narration: "스위치 큐가 넘쳐 1번부터 100번까지 보낸 패킷 중 40번만 유실됐다고 하자. go-back-N은 40번부터 100번까지 61개를 다시 보낸다. 선택 재전송은 40번 하나만 다시 보낸다.",
      mentions: ["40번", "선택 재전송", "스위치 큐"],
    },
    {
      label: "살포",
      title: "길 둘로 흩으면 순서가 뒤섞인다",
      subtitle: "7절 · 살포와 순서",
      diagram: {
        nodes: [N("n0", "보내는 NIC", "패킷마다 흩음", C[0], R[0], "accent"), N("n1", "길 A", "짧은 큐", C[0], R[1]), N("n2", "길 B", "긴 큐", C[1], R[1], "warn"), N("n3", "받는 NIC", "1·3·2·4", C[0], R[2])],
        edges: [{ from: "n0", to: "n1" }, { from: "n0", to: "n2" }, { from: "n1", to: "n3" }, { from: "n2", to: "n3" }],
        pulses: [{ from: "n0", to: "n1", kind: "payload" }, { from: "n0", to: "n2", kind: "payload" }, { from: "n1", to: "n3", kind: "payload" }, { from: "n2", to: "n3", kind: "payload" }],
        highlight: ["n3"],
      },
      takeaway: "**받는 NIC**는 1·3·2·4 순서로 받는다",
      narration: "보내는 NIC가 패킷을 길 A와 길 B로 흩으면 큐가 긴 길 B 때문에 받는 NIC에는 1, 3, 2, 4 순서로 도착한다.",
      mentions: ["보내는 NIC", "길 A", "길 B", "받는 NIC"],
    },
    {
      label: "선택",
      title: "손댈 수 있는 장비가 방법을 정한다",
      subtitle: "8절 · 고르는 순서",
      diagram: {
        nodes: [N("n0", "ECN만 가능", "DCQCN", C[0], R[0]), N("n1", "NIC 시각", "왕복 시간", C[1], R[0]), N("n2", "둘 다 교체", "INT", C[0], R[1], "accent")],
        edges: [{ from: "n0", to: "n2" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n2", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**둘 다 교체**할 수 있어야 INT가 열린다",
      narration: "스위치가 ECN만 해 주면 DCQCN이고, NIC 시각을 믿을 수 있으면 왕복 시간 방식이며, 둘 다 교체할 수 있어야 INT를 쓴다. 조건은 ECN만 가능인지부터 본다.",
      mentions: ["ECN만 가능", "NIC 시각", "둘 다 교체"],
    },
    {
      label: "미확인",
      title: "원문을 다시 열지 못한 수치가 남는다",
      subtitle: "9절 · 확인 범위",
      diagram: {
        nodes: [N("n0", "직접 읽음", "RFC·UET·IRN", C[0], R[0], "accent"), N("n1", "조사 노트", "방법 절 세부", C[1], R[1], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "계산 값은 모두 **설명용 가정**이다",
      narration: "직접 읽음 범위는 RFC 3168과 Ultra Ethernet 설계 개요, IRN 초록이고 DCQCN·TIMELY·HPCC·IRN 방법 절은 조사 노트를 따랐다. 계산 값은 모두 설명용 가정이다.",
      mentions: ["직접 읽음", "조사 노트"],
    },
  ],
};
