import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: signal-kinds(속도와 창, 신호가 늦을 때) · lossy-recovery(go-back-N과 선택 재전송) · spray-and-reorder(살포와 순서 뒤섞임).
 * 숫자는 ../../rdma-congestion-signals.tsx 머리 주석의 공유 숫자(모두 설명용 가정)와 같다:
 *   100Gbps = 12.5KB/µs, 왕복 8µs, BDP 100KB, 신호가 32µs 늦으면 속도만 묶은 NIC는 400KB를 더 보내고 창은 100KB에서 멈춘다.
 *   창에 패킷 100개(1KB), 40번 유실: go-back-N 61개, 선택 재전송 1개, 비트맵 100비트.
 * 요청·신호(분홍 원)와 실제 데이터(하늘색 네모)를 나눠 그린다. 세로 선 옆 글씨는 짧게 둔다.
 */

/* ---------- 속도만 묶을 때와 창을 묶을 때 ---------- */

const SEND = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "send", label: "송신 NIC", role, x: C[0], y: R[0], tone });
const NET = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "net", label: "망 안", role, x: C[0], y: R[2], tone });
const SIG = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "sig", label: "줄이라는 신호", role, x: C[1], y: R[1], tone });
const WIN = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "win", label: "창 100KB", role, x: C[1], y: R[0], tone });

export const RDMA_RATE_VS_WINDOW_SHORT: ShortExplainerSpec = {
  id: "rdma-rate-vs-window",
  tag: "혼잡 신호 · 숫자",
  question: "줄이라는 신호가 늦으면 속도 조절과 창 조절은 얼마나 달라질까?",
  scenes: [
    {
      label: "BDP",
      title: "한 왕복 동안 선을 채우는 양이 BDP입니다",
      subtitle: "창의 자연스러운 상한",
      diagram: {
        nodes: [SEND("12.5KB/µs"), NET("BDP 100KB", "accent")],
        edges: [{ from: "send", to: "net", label: "8µs" }],
        pulses: [{ from: "send", to: "net", kind: "payload" }],
        highlight: ["net"],
      },
      takeaway: "12.5KB/µs × 8µs = **BDP 100KB**입니다",
      narration: "송신 NIC가 내보내는 100Gbps는 마이크로초당 12.5KB이고 빈 망의 왕복이 8µs라 한 왕복 동안 망 안에 BDP 100KB가 떠 있게 됩니다. 이 값이 창의 자연스러운 상한입니다.",
      mentions: ["송신 NIC", "BDP 100KB", "12.5KB/µs"],
    },
    {
      label: "늦은 신호",
      title: "줄이라는 신호가 32µs 늦게 도착합니다",
      subtitle: "그동안 송신은 아무것도 모릅니다",
      diagram: {
        nodes: [SEND("12.5KB/µs"), NET("큐가 참", "warn"), SIG("도착에 32µs")],
        edges: [{ from: "send", to: "net" }, { from: "net", to: "sig", label: "표시" }, { from: "sig", to: "send", dashed: true }],
        pulses: [{ from: "send", to: "net", kind: "payload" }, { from: "net", to: "sig", kind: "request", delay: 0.5 }],
        highlight: ["sig"],
      },
      takeaway: "신호가 **32µs** 늦게 송신 NIC에 닿습니다",
      narration: "망 안에서 큐가 차 줄이라는 신호가 만들어져도 송신 NIC에 닿기까지 32µs가 걸립니다. 신호가 닿기 전까지 송신은 기존 속도로 계속 보냅니다.",
      mentions: ["송신 NIC", "줄이라는 신호", "32µs"],
    },
    {
      label: "속도만",
      title: "속도만 묶으면 늦은 만큼 그대로 더 나갑니다",
      subtitle: "12.5KB/µs × 32µs",
      diagram: {
        nodes: [SEND("속도는 그대로"), NET("400KB 더 쌓임", "warn"), SIG("도착에 32µs", "muted")],
        edges: [{ from: "send", to: "net" }, { from: "net", to: "sig", dir: "none", dashed: true }],
        pulses: [
          { from: "send", to: "net", kind: "payload" },
          { from: "send", to: "net", kind: "payload", delay: 0.4 },
          { from: "send", to: "net", kind: "payload", delay: 0.8 },
        ],
        highlight: ["net"],
      },
      takeaway: "속도만 묶으면 **400KB**가 더 나갑니다",
      narration: "송신 NIC가 속도만 조절하면 신호가 닿기 전 32µs 동안 12.5KB/µs로 계속 보내 망 안에 400KB가 더 쌓입니다. 피드백이 늦을수록 큐가 커집니다.",
      mentions: ["송신 NIC", "400KB", "32µs"],
    },
    {
      label: "창",
      title: "창을 묶으면 확인이 안 올 때 스스로 멈춥니다",
      subtitle: "확인받지 못한 바이트의 상한",
      diagram: {
        nodes: [SEND("ACK를 기다림", "accent"), NET("100KB에서 멈춤", "accent"), WIN("확인 전 상한"), SIG("도착에 32µs", "muted")],
        edges: [{ from: "send", to: "net" }, { from: "win", to: "send", dir: "none" }],
        pulses: [{ from: "send", to: "net", kind: "payload" }],
        highlight: ["win", "net"],
      },
      takeaway: "창은 신호가 늦어도 **100KB**에서 멈춥니다",
      narration: "창을 묶으면 송신 NIC가 확인받지 못한 채 띄워 둘 수 있는 양이 창 100KB로 막혀, ACK가 오지 않으면 망 안에 100KB만 남고 더 보내지 못합니다.",
      mentions: ["송신 NIC", "창 100KB", "100KB"],
    },
    {
      label: "고른 이유",
      title: "그래서 HPCC는 속도 대신 창을 조절합니다",
      subtitle: "DCQCN과 TIMELY는 속도를 조절합니다",
      diagram: {
        nodes: [SEND("DCQCN·TIMELY"), NET("400KB 대 100KB", "base"), WIN("HPCC는 창", "accent")],
        edges: [{ from: "send", to: "net" }, { from: "win", to: "send", dir: "none" }],
        highlight: ["win"],
      },
      takeaway: "피드백이 늦어도 **창**은 쌓이는 양에 상한을 둡니다",
      narration: "속도 조절은 늦은 신호만큼 큐를 키우고 창 조절은 쌓이는 양에 상한을 둡니다. HPCC가 창을 고른 이유이고 DCQCN과 TIMELY는 속도를 조절합니다.",
      mentions: ["HPCC", "DCQCN", "TIMELY"],
    },
  ],
};

/* ---------- go-back-N과 선택 재전송 ---------- */

const TX = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "tx", label: "송신 NIC", role, x: C[0], y: R[0], tone });
const RX = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "rx", label: "받는 NIC", role, x: C[0], y: R[2], tone });
const SIDE = (label: string, role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "side", label, role, x: C[1], y: R[1], tone });

export const RDMA_GOBACKN_VS_SACK_SHORT: ShortExplainerSpec = {
  id: "rdma-gobackn-vs-sack",
  tag: "혼잡 신호 · 손실 복구",
  question: "100개 중 40번이 사라지면 다시 보내는 양은 얼마나 다를까?",
  scenes: [
    {
      label: "유실",
      title: "창에 띄운 100개 중 40번이 버려집니다",
      subtitle: "큐가 넘친 순간",
      diagram: {
        nodes: [TX("1~100번을 보냄"), RX("39번까지 받음"), SIDE("40번 유실", "스위치에서 버려짐", "warn")],
        edges: [{ from: "tx", to: "rx" }],
        pulses: [{ from: "tx", to: "rx", kind: "payload" }],
        highlight: ["side"],
      },
      takeaway: "창 100개 중 **40번**이 사라집니다",
      narration: "송신 NIC가 1번부터 100번까지 창에 띄워 보내는 중에 큐가 넘쳐 40번 유실이 생기고 그 패킷은 스위치에서 버려집니다. 받는 NIC는 39번까지만 순서대로 받았습니다.",
      mentions: ["송신 NIC", "받는 NIC", "40번 유실"],
    },
    {
      label: "버림",
      title: "기존 NIC는 순서가 틀린 41번부터 버립니다",
      subtitle: "그리고 부정 응답을 보냅니다",
      diagram: {
        nodes: [TX("부정 응답을 받음"), RX("41~100번 버림", "warn"), SIDE("40번 유실", "스위치에서 버려짐", "muted")],
        edges: [{ from: "tx", to: "rx", dir: "both", label: "NAK" }],
        pulses: [{ from: "rx", to: "tx", kind: "request" }],
        highlight: ["rx"],
      },
      takeaway: "받는 NIC가 **41번 이후**를 순서 오류로 버립니다",
      narration: "받는 NIC는 40번이 오기 전에 도착한 41번 이후를 순서가 틀렸다며 버리고 송신 NIC에 부정 응답 NAK를 보냅니다. 멀쩡하게 도착한 60개가 버려집니다.",
      mentions: ["받는 NIC", "송신 NIC", "NAK"],
    },
    {
      label: "61개",
      title: "go-back-N은 40번부터 100번까지 다시 보냅니다",
      subtitle: "100 − 40 + 1",
      diagram: {
        nodes: [TX("40번부터 다시"), RX("기다리는 중", "base"), SIDE("재전송 61개", "61KB를 다시 보냄", "warn")],
        edges: [{ from: "tx", to: "rx" }],
        pulses: [
          { from: "tx", to: "rx", kind: "payload" },
          { from: "tx", to: "rx", kind: "payload", delay: 0.4 },
          { from: "tx", to: "rx", kind: "payload", delay: 0.8 },
        ],
        highlight: ["side"],
      },
      takeaway: "한 패킷의 손실이 **61개** 재전송이 됩니다",
      narration: "송신 NIC는 40번부터 100번까지 재전송 61개, 곧 61KB를 보냅니다. 이미 도착했던 60KB를 또 보내는 만큼 혼잡한 망에 부하를 더 얹습니다.",
      mentions: ["송신 NIC", "재전송 61개", "61KB"],
    },
    {
      label: "SACK",
      title: "선택 재전송은 빠진 40번만 다시 보냅니다",
      subtitle: "순서가 어긋난 패킷도 받아 둡니다",
      diagram: {
        nodes: [TX("40번만 보냄", "accent"), RX("41~100번 받아 둠", "accent"), SIDE("재전송 1개", "1KB, 61배 적음", "accent")],
        edges: [{ from: "tx", to: "rx", dir: "both", label: "SACK" }],
        pulses: [{ from: "rx", to: "tx", kind: "request" }, { from: "tx", to: "rx", kind: "payload", delay: 0.7 }],
        highlight: ["side", "rx"],
      },
      takeaway: "**SACK**으로 빠진 한 개만 다시 보냅니다",
      narration: "받는 NIC가 41번 이후를 받아 두고 SACK으로 40번이 빠졌다고 알리면 송신 NIC는 재전송 1개만 보냅니다. 같은 손실의 비용이 61배에서 1배로 줄어듭니다.",
      mentions: ["송신 NIC", "받는 NIC", "SACK", "재전송 1개"],
    },
    {
      label: "비트맵",
      title: "창 상한이 있으면 비트맵이 작게 고정됩니다",
      subtitle: "IRN의 BDP-FC",
      diagram: {
        nodes: [TX("창 상한 100개"), RX("어긋남을 기록", "base"), SIDE("비트맵 100비트", "도착 여부를 표시", "store")],
        edges: [{ from: "tx", to: "rx" }, { from: "rx", to: "side", dir: "none" }],
        highlight: ["side"],
      },
      takeaway: "띄운 양을 묶어 **100비트**면 충분합니다",
      narration: "송신 NIC가 확인받지 못한 채 띄울 수 있는 패킷을 BDP 개수인 100개로 묶으면 받는 NIC의 비트맵은 비트맵 100비트로 고정됩니다. 순서가 어긋나는 범위에도 상한이 생깁니다.",
      mentions: ["송신 NIC", "받는 NIC", "비트맵 100비트"],
    },
  ],
};

/* ---------- 살포와 순서 뒤섞임 ---------- */

const S = (role: string, tone?: ShortNode["tone"], label = "송신 NIC"): ShortNode => ({ id: "s", label, role, x: C[0], y: R[0], tone });
const PA = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "pa", label: "길 A", role, x: C[0], y: R[1], tone });
const PB = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "pb", label: "길 B", role, x: C[1], y: R[1], tone });
const D = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "d", label: "받는 NIC", role, x: C[0], y: R[2], tone });

export const RDMA_SPRAY_REORDER_SHORT: ShortExplainerSpec = {
  id: "rdma-spray-reorder",
  tag: "혼잡 신호 · 살포",
  question: "패킷 넷을 두 길로 흩으면 받는 쪽은 어떻게 받을까?",
  scenes: [
    {
      label: "살포",
      title: "송신이 패킷마다 길을 바꿔 넷을 나눠 보냅니다",
      subtitle: "1·3번은 길 A, 2·4번은 길 B",
      diagram: {
        nodes: [S("패킷 1·2·3·4"), PA("1번, 3번"), PB("2번, 4번"), D("기다림")],
        edges: [{ from: "s", to: "pa" }, { from: "s", to: "pb" }, { from: "pa", to: "d" }, { from: "pb", to: "d" }],
        pulses: [{ from: "s", to: "pa", kind: "payload" }, { from: "s", to: "pb", kind: "payload", delay: 0.3 }],
        highlight: ["pa", "pb"],
      },
      takeaway: "해시 필드를 바꿔 패킷마다 **길**을 나눕니다",
      narration: "송신 NIC가 엔트로피 값을 패킷마다 바꾸면 스위치 해시가 길 A와 길 B로 패킷을 나눕니다. 길이 고르게 차 한 길에 몰리는 일이 사라집니다.",
      mentions: ["송신 NIC", "길 A", "길 B"],
    },
    {
      label: "뒤섞임",
      title: "길 B의 큐가 길면 2번이 3번보다 늦게 옵니다",
      subtitle: "도착 순서는 1, 3, 2, 4",
      diagram: {
        nodes: [S("1·2·3·4 순서", "muted"), PA("큐 짧음, 빠름"), PB("큐 김, 느림", "warn"), D("1·3·2·4 순서로", "accent")],
        edges: [{ from: "s", to: "pa", dir: "none" }, { from: "s", to: "pb", dir: "none" }, { from: "pa", to: "d" }, { from: "pb", to: "d" }],
        pulses: [{ from: "pa", to: "d", kind: "payload" }, { from: "pb", to: "d", kind: "payload", delay: 0.9 }],
        highlight: ["d"],
      },
      takeaway: "길마다 큐가 달라 **도착 순서**가 뒤섞입니다",
      narration: "길 B의 큐가 더 길어 2번이 3번보다 늦게 도착합니다. 받는 NIC에는 1·3·2·4 순서로 패킷이 들어옵니다.",
      mentions: ["길 B", "받는 NIC", "1·3·2·4 순서"],
    },
    {
      label: "오인",
      title: "순서를 전제한 NIC는 3번을 손실로 읽습니다",
      subtitle: "멀쩡한 패킷이 재전송을 부릅니다",
      diagram: {
        nodes: [S("2번부터 다시", "warn"), PA("큐 짧음, 빠름", "muted"), PB("큐 김, 느림", "muted"), D("3번을 오류로 읽음", "warn")],
        edges: [{ from: "s", to: "pa", dir: "none" }, { from: "s", to: "pb", dir: "none" }, { from: "pa", to: "d" }, { from: "pb", to: "d" }],
        pulses: [{ from: "pa", to: "d", kind: "payload" }, { from: "pb", to: "d", kind: "payload", delay: 0.9 }],
        highlight: ["d", "s"],
      },
      takeaway: "스위치만 살포하면 **NAK**와 재전송만 늘어납니다",
      narration: "순서를 전제한 받는 NIC는 2번보다 먼저 온 3번을 순서 오류로 읽고 NAK를 보내 송신 NIC가 2번부터 다시 보냅니다. 스위치의 살포 기능만 켜면 이런 일이 벌어집니다.",
      mentions: ["받는 NIC", "송신 NIC", "2번부터 다시"],
    },
    {
      label: "주소",
      title: "패킷이 목적지 주소를 들고 오면 순서가 필요 없습니다",
      subtitle: "UET의 기본 전달",
      diagram: {
        nodes: [S("주소를 붙여 보냄", "accent"), PA("큐 짧음, 빠름"), PB("큐 김, 느림"), D("도착하면 바로 기록", "accent")],
        edges: [{ from: "s", to: "pa", dir: "none" }, { from: "s", to: "pb", dir: "none" }, { from: "pa", to: "d" }, { from: "pb", to: "d" }],
        pulses: [{ from: "pa", to: "d", kind: "payload" }, { from: "pb", to: "d", kind: "payload", delay: 0.9 }],
        highlight: ["s", "d"],
      },
      takeaway: "도착하는 대로 **자기 자리**에 씁니다",
      narration: "송신 NIC가 패킷마다 목적지 주소를 붙여 보내면 받는 NIC는 어느 길로 먼저 왔든 도착하는 대로 제자리에 바로 기록합니다. 순서를 맞추려고 기다릴 일이 없습니다.",
      mentions: ["송신 NIC", "받는 NIC", "주소"],
    },
    {
      label: "마지막 홉",
      title: "마지막 홉의 몰림은 길을 바꿔도 풀리지 않습니다",
      subtitle: "받는 쪽이 크레딧을 나눕니다",
      diagram: {
        nodes: [S("보내는 중", "muted", "송신 A"), { id: "s2", label: "송신 B", role: "보내는 중", x: C[1], y: R[0], tone: "muted" }, D("크레딧을 나눠 줌", "accent")],
        edges: [{ from: "s", to: "d" }, { from: "s2", to: "d" }, { from: "d", to: "s", dashed: true }],
        pulses: [{ from: "d", to: "s", kind: "request", label: "크레딧" }, { from: "d", to: "s2", kind: "request", delay: 0.4 }],
        highlight: ["d"],
      },
      takeaway: "**수신자 크레딧**으로 몰리는 흐름 수만큼 나눕니다",
      narration: "송신 A와 송신 B가 한 받는 NIC로 몰리는 마지막 홉은 길을 바꿔도 같은 선 하나입니다. UEC의 선택 기능인 수신자 크레딧은 받는 NIC가 들어오는 흐름 수만큼 크레딧을 나눠 줍니다.",
      mentions: ["송신 A", "송신 B", "받는 NIC", "크레딧"],
    },
  ],
};
