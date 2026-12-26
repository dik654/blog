// 절 머리 그림: black-box, need, names, mechanism, source, limits. 숫자는 본문의 가정 값이다.
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone?: ShortNode["tone"]): ShortNode => ({ id, label, role, x, y, tone });

export const EP_CONTRACT_HEAD: ShortExplainerSpec = {
  id: "ep-contract",
  tag: "입출력",
  question: "무엇이 같아야 비교될까?",
  scenes: [
    {
      label: "입력",
      title: "vector와 번호, 가중치가 들어온다",
      subtitle: "token마다",
      diagram: {
        nodes: [N("n0", "hidden vector", "4096", C[0], R[0]), N("n1", "top-2", "번호·가중치", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**top-2** 번호가 **hidden vector**의 목적지다",
      narration: "hidden vector와 top-2 번호, 결합 가중치가 입력이다.",
      mentions: ["hidden vector", "top-2"],
    },
    {
      label: "출력",
      title: "결과의 가중합이 나간다",
      subtitle: "장치 배치 무관",
      diagram: {
        nodes: [N("n0", "top-2", "번호·가중치", C[1], R[0]), N("n1", "가중합", "결과", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "출력은 **가중합**이다",
      narration: "top-2의 결과를 가중해 더한 가중합이 출력이다.",
      mentions: ["가중합", "top-2"],
    },
    {
      label: "조건",
      title: "weight·routing이 같아야 비교된다",
      subtitle: "비교 조건",
      diagram: {
        nodes: [N("n0", "가중합", "결과", C[1], R[1]), N("n1", "weight·routing", "고정", C[0], R[0], "store")],
        edges: [{ from: "n1", to: "n0" }],
        pulses: [{ from: "n1", to: "n0", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**weight·routing**을 고정해야 결과를 견준다",
      narration: "weight·routing이 같아야 배치 전후의 가중합을 견줄 수 있다.",
      mentions: ["weight·routing", "가중합"],
    },
  ],
};

export const EP_NEED_HEAD: ShortExplainerSpec = {
  id: "ep-need",
  tag: "저장과 이동",
  question: "왜 입력을 움직일까?",
  scenes: [
    {
      label: "크기",
      title: "expert 하나가 약 258MiB다",
      subtitle: "행렬 3개",
      diagram: {
        nodes: [N("n0", "expert 1개", "258MiB", C[0], R[0]), N("n1", "64개", "16.125GiB", C[1], R[1], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**64개**면 16.125GiB다",
      narration: "expert 1개는 약 258MiB이고 64개면 16.125GiB다.",
      mentions: ["expert 1개", "64개"],
    },
    {
      label: "나눔",
      title: "8개 GPU에 나누면 2.016GiB",
      subtitle: "weight만",
      diagram: {
        nodes: [N("n0", "64개", "16.125GiB", C[1], R[0]), N("n1", "GPU당", "2.016GiB", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**GPU당** 2.016GiB로 줄지만 attention은 별도다",
      narration: "64개를 8개 GPU에 나누면 GPU당 약 2.016GiB다.",
      mentions: ["GPU당", "64개"],
    },
    {
      label: "대가",
      title: "원격이면 통신이 생긴다",
      subtitle: "선택마다",
      diagram: {
        nodes: [N("n0", "GPU당", "2.016GiB", C[1], R[1]), N("n1", "원격 통신", "왕복", C[0], R[0], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**원격 통신**이 저장을 아낀 대가다",
      narration: "GPU당 저장을 줄인 대신 원격 통신이 생긴다.",
      mentions: ["원격 통신", "GPU당"],
    },
  ],
};

export const EP_NAMES_HEAD: ShortExplainerSpec = {
  id: "ep-names",
  tag: "이름",
  question: "무엇을 나누는 축일까?",
  scenes: [
    {
      label: "EP",
      title: "expert를 장치에 나눈다",
      subtitle: "배치 축",
      diagram: {
        nodes: [N("n0", "expert 64개", "GPU 8개", C[0], R[0]), N("n1", "EP", "expert 나눔", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**EP**는 expert를 나눈다",
      narration: "expert 64개를 GPU에 나누는 것이 EP다.",
      mentions: ["EP", "expert 64개"],
    },
    {
      label: "TP·DP",
      title: "행렬과 입력은 다른 축이다",
      subtitle: "조합 가능",
      diagram: {
        nodes: [N("n0", "EP", "expert 나눔", C[1], R[0]), N("n1", "TP", "행렬 나눔", C[1], R[1]), N("n2", "DP", "입력 나눔", C[0], R[1])],
        edges: [{ from: "n0", to: "n1" }, { from: "n0", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n0", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**TP**와 **DP**는 EP와 겹쳐 쓴다",
      narration: "EP에 TP와 DP를 조합하므로 숫자를 곱해 GPU 수로 읽지 않는다.",
      mentions: ["TP", "DP", "EP"],
    },
    {
      label: "교환",
      title: "목적지별 교환이 all-to-all",
      subtitle: "payload 가변",
      diagram: {
        nodes: [N("n0", "TP", "행렬 나눔", C[1], R[1]), N("n1", "All-to-all", "목적지별", C[0], R[0], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**All-to-all**의 payload는 routing이 정한다",
      narration: "목적지마다 다른 입력을 보내는 교환이 All-to-all이고 TP 같은 축과 다르다.",
      mentions: ["All-to-all", "TP"],
    },
  ],
};

export const EP_LOAD_HEAD: ShortExplainerSpec = {
  id: "ep-load",
  tag: "평균과 꼬리",
  question: "평균이 같아도 왜 늦을까?",
  scenes: [
    {
      label: "평균",
      title: "remote 왕복 기대값은 56MiB",
      subtitle: "2048 token",
      diagram: {
        nodes: [N("n0", "2048 token", "GPU당", C[0], R[0]), N("n1", "56MiB", "remote", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**56MiB**는 균등 가정의 기대값이다",
      narration: "2048 token의 remote 왕복 기대값은 56MiB다.",
      mentions: ["2048 token", "56MiB"],
    },
    {
      label: "시간",
      title: "균형이면 계산이 1.847ms",
      subtitle: "600TFLOP/s",
      diagram: {
        nodes: [N("n0", "56MiB", "remote", C[1], R[0]), N("n1", "1.847ms", "균형 계산", C[1], R[1])],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**1.847ms**는 균형일 때의 계산 시간이다",
      narration: "56MiB 이동과 별개로 균형이면 계산은 1.847ms다.",
      mentions: ["1.847ms", "56MiB"],
    },
    {
      label: "쏠림",
      title: "1.75배를 받으면 3.232ms",
      subtitle: "꼬리",
      diagram: {
        nodes: [N("n0", "1.847ms", "균형 계산", C[1], R[1]), N("n1", "3.232ms", "1.75배 GPU", C[0], R[0], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**3.232ms** 한 장이 layer 끝을 늦춘다",
      narration: "1.847ms 대신 1.75배를 받은 GPU는 3.232ms가 걸린다.",
      mentions: ["3.232ms", "1.847ms"],
    },
  ],
};

export const EP_SOURCE_HEAD: ShortExplainerSpec = {
  id: "ep-source",
  tag: "EPBuffer",
  question: "받는 쪽은 몇 개를 알까?",
  scenes: [
    {
      label: "API",
      title: "dispatch와 combine이 한 버퍼를 쓴다",
      subtitle: "DeepEP V2.5",
      diagram: {
        nodes: [N("n0", "EPBuffer", "공통", C[0], R[0]), N("n1", "dispatch", "보냄", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**EPBuffer**가 dispatch와 combine을 잇는다",
      narration: "DeepEP V2.5는 EPBuffer 하나에 dispatch와 combine API를 둔다.",
      mentions: ["EPBuffer", "dispatch"],
    },
    {
      label: "개수",
      title: "CPU 동기화 여부가 갈린다",
      subtitle: "do_cpu_sync",
      diagram: {
        nodes: [N("n0", "dispatch", "보냄", C[1], R[0]), N("n1", "수신 개수", "CPU 또는 용량", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**수신 개수**를 어디서 알지 고른다",
      narration: "dispatch 뒤 수신 개수는 CPU에서 정확히 얻거나 용량 안에서 GPU가 계산한다.",
      mentions: ["수신 개수", "dispatch"],
    },
    {
      label: "새 배정",
      title: "선택이 바뀌면 handle도 새로",
      subtitle: "13→14",
      diagram: {
        nodes: [N("n0", "수신 개수", "CPU 또는 용량", C[1], R[1]), N("n1", "handle", "재사용 금지", C[0], R[0], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "옛 **handle**은 새 배정에 못 쓴다",
      narration: "top-2가 바뀌면 handle은 새로 보낼 때 다시 받는다. 수신 개수가 같아도 expert별 구간이 달라진다.",
      mentions: ["handle", "수신 개수"],
    },
  ],
};

export const EP_LIMITS_HEAD: ShortExplainerSpec = {
  id: "ep-limits",
  tag: "작은 batch",
  question: "줄여도 왜 안 빨라질까?",
  scenes: [
    {
      label: "줄임",
      title: "32 token이면 512KiB",
      subtitle: "논리 dispatch",
      diagram: {
        nodes: [N("n0", "32 token", "GPU당", C[0], R[0]), N("n1", "512KiB", "dispatch", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "전송량은 **512KiB**로 준다",
      narration: "32 token이면 논리 dispatch는 512KiB다.",
      mentions: ["32 token", "512KiB"],
    },
    {
      label: "고정",
      title: "동기화 비용은 그대로 남는다",
      subtitle: "launch·count",
      diagram: {
        nodes: [N("n0", "512KiB", "dispatch", C[1], R[0]), N("n1", "고정 비용", "안 줄어듦", C[1], R[1], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**고정 비용**은 512KiB처럼 줄지 않는다",
      narration: "512KiB로 줄어도 고정 비용은 비례해 줄지 않는다.",
      mentions: ["고정 비용", "512KiB"],
    },
    {
      label: "batch",
      title: "batch가 커야 EP가 이득이다",
      subtitle: "동시 요청",
      diagram: {
        nodes: [N("n0", "고정 비용", "안 줄어듦", C[1], R[1]), N("n1", "expert 합집합", "행렬곱 채움", C[0], R[0], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**expert 합집합**과 expert당 token이 늘어 GEMM이 찬다",
      narration: "동시 요청이 늘면 expert 합집합이 커져 고정 비용을 나눌 수 있다.",
      mentions: ["expert 합집합", "고정 비용"],
    },
  ],
};
