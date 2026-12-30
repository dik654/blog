// 절 머리 그림: signal-kinds, ecn-signal, rtt-signal, int-signal, choosing-signal, unverified. 숫자는 본문의 설명용 가정 값이다.
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone?: ShortNode["tone"]): ShortNode => ({ id, label, role, x, y, tone });

export const RDMA_KINDS_HEAD: ShortExplainerSpec = {
  id: "rdma-kinds",
  tag: "혼잡 신호 · 넷",
  question: "누가 만들고 누가 읽을까?",
  scenes: [
    {
      label: "만드는 곳",
      title: "표시는 스위치가 찍고 왕복은 NIC가 잰다",
      subtitle: "누가 만드나",
      diagram: {
        nodes: [N("n0", "스위치", "표시·측정값", C[1], R[0]), N("n1", "송신 NIC", "왕복 시간", C[0], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**스위치**와 **송신 NIC**가 만드는 신호가 다르다",
      narration: "표시와 측정값은 스위치가 쓰고, 왕복 시간은 송신 NIC가 혼자 잰다.",
      mentions: ["스위치", "송신 NIC"],
    },
    {
      label: "확인",
      title: "손실은 받는 NIC가 확인한다",
      subtitle: "네 번째 신호",
      diagram: {
        nodes: [N("n0", "스위치", "표시·측정값", C[1], R[0]), N("n1", "송신 NIC", "왕복 시간", C[0], R[0]), N("n2", "받는 NIC", "빠진 번호", C[1], R[1], "accent")],
        edges: [{ from: "n2", to: "n1" }],
        pulses: [{ from: "n2", to: "n1", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**받는 NIC**가 빠진 번호를 알린다",
      narration: "버려진 패킷은 받는 NIC가 빠진 번호로 확인해 송신 NIC에 알린다.",
      mentions: ["받는 NIC", "송신 NIC"],
    },
    {
      label: "조절",
      title: "조절 대상은 속도 또는 창이다",
      subtitle: "무엇을 바꾸나",
      diagram: {
        nodes: [N("n0", "송신 NIC", "받고 조절", C[0], R[0]), N("n1", "속도", "초당 바이트", C[0], R[1]), N("n2", "창", "떠 있는 상한", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }, { from: "n0", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n0", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "신호가 늦으면 **창**만 쌓이는 양을 막는다",
      narration: "송신 NIC는 속도나 창을 조절한다. 창은 확인이 안 온 바이트의 상한이라 신호가 늦어도 그 상한 넘게는 쌓지 않는다.",
      mentions: ["송신 NIC", "속도", "창"],
    },
  ],
};

export const RDMA_ECN_HEAD: ShortExplainerSpec = {
  id: "rdma-ecn",
  tag: "ECN 표시",
  question: "표시가 어떻게 줄어들까?",
  scenes: [
    {
      label: "찍기",
      title: "큐 60KB에서 5%를 표시한다",
      subtitle: "Kmin 20 · Kmax 100",
      diagram: {
        nodes: [N("n0", "스위치 큐", "60KB", C[0], R[0], "warn"), N("n1", "표시", "확률 5%", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "큐 길이 하나로 **표시** 확률이 정해진다",
      narration: "스위치 큐가 60KB면 Kmin 20KB와 Kmax 100KB의 중간이라 표시 확률은 최대 10%의 절반인 5%다.",
      mentions: ["스위치 큐", "표시"],
    },
    {
      label: "모으기",
      title: "625개 중 약 31개가 표시된다",
      subtitle: "50µs 동안",
      diagram: {
        nodes: [N("n0", "스위치 큐", "60KB", C[0], R[0]), N("n1", "표시", "약 31개", C[1], R[0]), N("n2", "받는 NIC", "50µs당 최대 1회", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "payload" }],
        highlight: ["n2"],
      },
      takeaway: "**받는 NIC**는 쪽지를 몰아서 한 번만 낸다",
      narration: "한 흐름에서 50µs에 패킷 625개가 나가면 평균 약 31개에 표시가 붙는다. 받는 NIC는 이 기간에 그 흐름의 혼잡을 최대 한 번 알린다.",
      mentions: ["받는 NIC", "표시"],
    },
    {
      label: "감속",
      title: "쪽지 1개에 α만큼 줄인다",
      subtitle: "×0.5 또는 ×0.975",
      diagram: {
        nodes: [N("n0", "받는 NIC", "CNP 1개", C[1], R[1]), N("n1", "보내는 NIC", "α로 감속", C[0], R[0], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**보내는 NIC**는 여러 번 받아야 폭을 안다",
      narration: "받는 NIC의 CNP 1개를 받은 보내는 NIC는 α가 1이면 절반으로, 0.05면 2.5%만 줄인다.",
      mentions: ["받는 NIC", "보내는 NIC"],
    },
  ],
};

export const RDMA_RTT_HEAD: ShortExplainerSpec = {
  id: "rdma-rtt",
  tag: "왕복 시간",
  question: "지연만 보고 줄일 수 있을까?",
  scenes: [
    {
      label: "재기",
      title: "큐 100KB가 8µs를 더한다",
      subtitle: "8µs → 16µs",
      diagram: {
        nodes: [N("n0", "송신 NIC", "시각을 찍음", C[0], R[0]), N("n1", "큐 100KB", "+8µs", C[1], R[1], "warn")],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n0" }],
        pulses: [{ from: "n0", to: "n1", kind: "payload" }, { from: "n1", to: "n0", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**큐 100KB**는 왕복을 8µs에서 16µs로 늘린다",
      narration: "송신 NIC가 시각을 찍어 재면 큐 100KB 때문에 왕복이 16µs가 된다.",
      mentions: ["송신 NIC", "큐 100KB"],
    },
    {
      label: "기울기",
      title: "20→24µs의 차를 8µs로 나눈다",
      subtitle: "변화율",
      diagram: {
        nodes: [N("n0", "송신 NIC", "차를 잼", C[0], R[0]), N("n1", "기울기", "4÷8=0.5", C[0], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "길이보다 **기울기**에 반응한다",
      narration: "송신 NIC는 24에서 20을 뺀 4µs를 기본 8µs로 나눠 기울기 0.5를 얻는다.",
      mentions: ["송신 NIC", "기울기"],
    },
    {
      label: "감속",
      title: "100Gbps가 60Gbps가 된다",
      subtitle: "×(1−0.8×0.5)",
      diagram: {
        nodes: [N("n0", "기울기", "0.5", C[0], R[1]), N("n1", "새 속도", "60Gbps", C[1], R[0], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**새 속도**는 100×0.6=60Gbps다",
      narration: "기울기 0.5에 감소 계수 0.8을 곱해 빼면 새 속도는 60Gbps다.",
      mentions: ["기울기", "새 속도"],
    },
  ],
};

export const RDMA_INT_HEAD: ShortExplainerSpec = {
  id: "rdma-int",
  tag: "INT 측정값",
  question: "창을 한 번에 맞출 수 있을까?",
  scenes: [
    {
      label: "적기",
      title: "홉마다 큐와 보낸 바이트를 적는다",
      subtitle: "데이터에 붙임",
      diagram: {
        nodes: [N("n0", "첫째 홉", "큐 50KB", C[0], R[0], "warn"), N("n1", "둘째 홉", "큐 0", C[1], R[1])],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "payload" }],
        highlight: ["n1"],
      },
      takeaway: "**첫째 홉**에만 큐가 있다",
      narration: "첫째 홉은 큐 50KB에 100Gbps이고 둘째 홉은 큐 없이 60Gbps다.",
      mentions: ["첫째 홉", "둘째 홉"],
    },
    {
      label: "이용률",
      title: "가장 높은 홉이 병목이다",
      subtitle: "1.5와 0.6",
      diagram: {
        nodes: [N("n0", "첫째 홉", "1.5", C[0], R[0], "warn"), N("n1", "둘째 홉", "0.6", C[1], R[0]), N("n2", "병목", "max=1.5", C[0], R[1], "accent")],
        edges: [{ from: "n0", to: "n2" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n2", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**병목** 이용률은 1.5다",
      narration: "첫째 홉 이용률 1.5와 둘째 홉 0.6 가운데 큰 값이 병목이 된다.",
      mentions: ["첫째 홉", "둘째 홉", "병목"],
    },
    {
      label: "창",
      title: "창 100KB가 약 63.3KB가 된다",
      subtitle: "목표 0.95",
      diagram: {
        nodes: [N("n0", "병목", "1.5", C[0], R[1]), N("n1", "새 창", "63.3KB", C[1], R[0], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**새 창** = 100KB×0.95÷1.5",
      narration: "병목 1.5에 목표 0.95를 맞추면 새 창은 약 63.3KB다.",
      mentions: ["병목", "새 창"],
    },
  ],
};

export const RDMA_CHOOSE_HEAD: ShortExplainerSpec = {
  id: "rdma-choose",
  tag: "신호 고르기",
  question: "어느 장비를 바꿀 수 있나?",
  scenes: [
    {
      label: "표시만",
      title: "스위치가 표시만 하면 DCQCN이다",
      subtitle: "바꿀 수 있는 것",
      diagram: {
        nodes: [N("n0", "표시만", "스위치", C[0], R[0]), N("n1", "DCQCN", "속도 조절", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**표시만** 되면 선택은 **DCQCN**이다",
      narration: "스위치가 ECN 표시만 해 주면 DCQCN이 쓸 수 있는 전부다.",
      mentions: ["표시만", "DCQCN"],
    },
    {
      label: "시각",
      title: "NIC 시각을 믿으면 왕복 방식",
      subtitle: "TIMELY",
      diagram: {
        nodes: [N("n0", "표시만", "스위치", C[0], R[0]), N("n1", "DCQCN", "속도 조절", C[1], R[0]), N("n2", "NIC 시각", "µs 정확", C[0], R[1], "accent"), N("n3", "TIMELY", "왕복 시간", C[1], R[1])],
        edges: [{ from: "n0", to: "n1" }, { from: "n2", to: "n3" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n2", to: "n3", kind: "request" }],
        highlight: ["n3"],
      },
      takeaway: "**NIC 시각**이 있으면 왕복 시간을 쓴다",
      narration: "NIC 시각을 믿을 수 있으면 TIMELY 같은 왕복 시간 방식이 가능하다.",
      mentions: ["NIC 시각", "TIMELY"],
    },
    {
      label: "둘 다",
      title: "둘 다 바꿔야 INT가 열린다",
      subtitle: "HPCC",
      diagram: {
        nodes: [N("n0", "NIC 시각", "µs 정확", C[0], R[1]), N("n1", "둘 다 교체", "INT·HPCC", C[0], R[2], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**둘 다 교체**가 INT의 조건이다",
      narration: "스위치와 NIC를 둘 다 교체할 수 있어야 INT를 쓰는 HPCC가 열린다. NIC 시각만으로는 모자란다.",
      mentions: ["둘 다 교체", "NIC 시각"],
    },
  ],
};

export const RDMA_CHECKED_HEAD: ShortExplainerSpec = {
  id: "rdma-checked",
  tag: "확인 범위",
  question: "무엇을 직접 읽었을까?",
  scenes: [
    {
      label: "직접",
      title: "원문 셋을 직접 열었다",
      subtitle: "2026-12-24",
      diagram: {
        nodes: [N("n0", "RFC 3168", "ECN", C[0], R[0]), N("n1", "UET 개요", "본문", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**RFC 3168**과 **UET 개요**는 직접 읽었다",
      narration: "ECN 표준 RFC 3168과 UET 개요 본문을 직접 읽었다.",
      mentions: ["RFC 3168", "UET 개요"],
    },
    {
      label: "셋째",
      title: "IRN은 초록만 직접 읽었다",
      subtitle: "6~83%",
      diagram: {
        nodes: [N("n0", "RFC 3168", "ECN", C[0], R[0]), N("n1", "UET 개요", "본문", C[1], R[0]), N("n2", "IRN 초록", "NIC 3~10%", C[0], R[1], "accent")],
        edges: [{ from: "n0", to: "n2" }],
        pulses: [{ from: "n0", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**IRN 초록**의 수치는 저자 평가다",
      narration: "IRN 초록의 6~83%와 NIC 자원 3~10%는 저자의 평가다.",
      mentions: ["IRN 초록"],
    },
    {
      label: "남은 것",
      title: "방법 절 세부는 조사 노트를 따랐다",
      subtitle: "재확인 못 함",
      diagram: {
        nodes: [N("n0", "IRN 초록", "직접", C[0], R[1]), N("n1", "조사 노트", "방법 절", C[1], R[0], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**조사 노트** 수치는 재확인하지 못했다",
      narration: "IRN 초록과 달리 DCQCN·TIMELY·HPCC 방법 절과 IRN 방법 절은 조사 노트를 따랐고 PDF를 다시 열지 못했다.",
      mentions: ["IRN 초록", "조사 노트"],
    },
  ],
};
