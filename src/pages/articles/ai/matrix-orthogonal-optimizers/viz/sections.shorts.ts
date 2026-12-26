import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const MO_OVERVIEW: ShortExplainerSpec = {
  id: "muon-overview",
  tag: "직교화 · 물음",
  question: "AdamW를 바꿔도 될까?",
  scenes: [
    {
      label: "조건",
      title: "연산과 토큰은 정해져 있다",
      subtitle: "1절 · 남는 손잡이",
      diagram: {
        nodes: [
          { id: "n0", label: "고정 조건", role: "연산·토큰", x: C[0], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [],
        highlight: ["n0"],
      },
      takeaway: "**고정 조건**에서 손실을 낮추려면 옵티마이저다",
      narration: "고정 조건에서 손실을 더 낮추려 한다.",
      mentions: ["고정 조건"],
    },
    {
      label: "자리",
      title: "AdamW 자리에 다른 방식을 넣어 본다",
      subtitle: "1절 · 갱신 직교화",
      diagram: {
        nodes: [
          { id: "n0", label: "고정 조건", role: "연산·토큰", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "AdamW", role: "오랜 기본값", x: C[1], y: R[0], tone: "accent" },
          { id: "n2", label: "직교화 방식", role: "Muon", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        highlight: ["n1", "n2"],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
      },
      takeaway: "**직교화 방식**이 그 자리를 노린다",
      narration: "AdamW 자리에 직교화 방식을 넣어 본다.",
      mentions: ["AdamW", "직교화 방식"],
    },
    {
      label: "보고",
      title: "이득 보고와 반대 보고가 함께 있다",
      subtitle: "1절 · 양쪽",
      diagram: {
        nodes: [
          { id: "n0", label: "고정 조건", role: "연산·토큰", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "AdamW", role: "오랜 기본값", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "직교화 방식", role: "Muon", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "이득 보고", role: "약 52퍼센트", x: C[0], y: R[1], tone: "accent" },
          { id: "n4", label: "재검토", role: "튜닝 차이", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }],
        highlight: ["n3", "n4"],
        pulses: [{ from: "n3", to: "n4", kind: "payload" }],
      },
      takeaway: "**이득 보고**와 재검토를 같이 봐야 한다",
      narration: "이득 보고는 약 52퍼센트 연산을, 재검토는 튜닝 차이를 말한다.",
      mentions: ["이득 보고", "재검토"],
    },
  ],
};

export const MO_WHY: ShortExplainerSpec = {
  id: "muon-why",
  tag: "직교화 · 까닭",
  question: "왜 행렬을 봐야 할까?",
  scenes: [
    {
      label: "행렬",
      title: "기울기는 행렬이다",
      subtitle: "2절 · SVD로 읽기",
      diagram: {
        nodes: [
          { id: "n0", label: "기울기 행렬", role: "[[3,1],[1,.5]]", x: C[0], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [],
        highlight: ["n0"],
      },
      takeaway: "**기울기 행렬**은 방향과 세기로 나뉜다",
      narration: "기울기 행렬은 입력 방향, 세기, 출력 방향으로 분해된다.",
      mentions: ["기울기 행렬"],
    },
    {
      label: "그대로",
      title: "그대로 쓰면 큰 방향이 다 차지한다",
      subtitle: "2절 · SGD",
      diagram: {
        nodes: [
          { id: "n0", label: "기울기 행렬", role: "[[3,1],[1,.5]]", x: C[0], y: R[0], h: 96, tone: "base" },
          { id: "n1", label: "세기 비율", role: "22.5 대 1", x: C[1], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }],
        highlight: ["n1"],
        pulses: [{ from: "n0", to: "n1", kind: "payload" }],
      },
      takeaway: "**세기 비율**만큼 갱신이 쏠린다",
      narration: "모멘텀 SGD처럼 그대로 쓰면 세기 비율이 남는다.",
      mentions: ["세기 비율"],
    },
    {
      label: "Adam",
      title: "좌표별 나눗셈은 방향을 접는다",
      subtitle: "2절 · 첫 걸음",
      diagram: {
        nodes: [
          { id: "n0", label: "기울기 행렬", role: "[[3,1],[1,.5]]", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "세기 비율", role: "22.5 대 1", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "Adam 첫 걸음", role: "부호 행렬", x: C[1], y: R[1], tone: "accent" },
          { id: "n3", label: "남는 방향", role: "하나", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        highlight: ["n2", "n3"],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
      },
      takeaway: "**Adam 첫 걸음**은 남는 방향이 하나다",
      narration: "Adam 첫 걸음은 모든 칸이 1인 부호 행렬이라 남는 방향이 하나다.",
      mentions: ["Adam 첫 걸음", "남는 방향"],
    },
    {
      label: "직교화",
      title: "세기를 모두 1로 바꾼다",
      subtitle: "2절 · UVᵀ",
      diagram: {
        nodes: [
          { id: "n0", label: "기울기 행렬", role: "[[3,1],[1,.5]]", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "세기 비율", role: "22.5 대 1", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "Adam 첫 걸음", role: "부호 행렬", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "남는 방향", role: "하나", x: C[0], y: R[1], tone: "base" },
          { id: "n4", label: "직교화", role: "세기를 1로", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }],
        highlight: ["n4"],
        pulses: [{ from: "n3", to: "n4", kind: "payload" }],
      },
      takeaway: "**직교화**는 방향을 살리고 세기만 고른다",
      narration: "직교화는 특잇값을 모두 1로 바꾼 행렬을 갱신으로 쓴다.",
      mentions: ["직교화"],
    },
  ],
};

export const MO_PRACTICE: ShortExplainerSpec = {
  id: "muon-practice",
  tag: "직교화 · 조정",
  question: "실제로 쓰려면 무엇이 붙나?",
  scenes: [
    {
      label: "갱신",
      title: "모멘텀 행렬을 직교화한다",
      subtitle: "4절 · 한 걸음",
      diagram: {
        nodes: [
          { id: "n0", label: "모멘텀 행렬", role: "M←0.95M+g", x: C[0], y: R[0], h: 96, tone: "accent" },
          { id: "n1", label: "직교화 O", role: "반복 5번", x: C[1], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }],
        highlight: ["n0", "n1"],
        pulses: [{ from: "n0", to: "n1", kind: "payload" }],
      },
      takeaway: "**직교화 O**가 갱신의 방향이다",
      narration: "모멘텀 행렬을 만들고 직교화 O를 얻는다.",
      mentions: ["모멘텀 행렬", "직교화 O"],
    },
    {
      label: "크기",
      title: "행렬 모양에 맞춰 크기를 곱한다",
      subtitle: "4절 · RMS 0.2",
      diagram: {
        nodes: [
          { id: "n0", label: "모멘텀 행렬", role: "M←0.95M+g", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "직교화 O", role: "반복 5번", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "크기 맞춤", role: "0.2×√max", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        highlight: ["n2"],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
      },
      takeaway: "**크기 맞춤**으로 RMS가 0.2가 된다",
      narration: "크기 맞춤은 0.2×√max(A,B)를 곱한다.",
      mentions: ["크기 맞춤"],
    },
    {
      label: "감쇠",
      title: "분리 가중치 감쇠를 더한다",
      subtitle: "4절 · AdamW식",
      diagram: {
        nodes: [
          { id: "n0", label: "모멘텀 행렬", role: "M←0.95M+g", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "직교화 O", role: "반복 5번", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "크기 맞춤", role: "0.2×√max", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "가중치 감쇠", role: "λW 더하기", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        highlight: ["n3"],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
      },
      takeaway: "**가중치 감쇠**가 없으면 RMS가 계속 커졌다",
      narration: "가중치 감쇠를 더해야 했다.",
      mentions: ["가중치 감쇠"],
    },
    {
      label: "대상",
      title: "2차원 은닉 행렬만 대상이다",
      subtitle: "4절 · 나머지는 AdamW",
      diagram: {
        nodes: [
          { id: "n0", label: "모멘텀 행렬", role: "M←0.95M+g", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "직교화 O", role: "반복 5번", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "크기 맞춤", role: "0.2×√max", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "가중치 감쇠", role: "λW 더하기", x: C[0], y: R[1], tone: "base" },
          { id: "n4", label: "은닉 행렬", role: "직교화", x: C[0], y: R[2], tone: "accent" },
          { id: "n5", label: "임베딩·헤드", role: "AdamW", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }, { from: "n4", to: "n5" }],
        highlight: ["n4", "n5"],
        pulses: [{ from: "n4", to: "n5", kind: "payload" }],
      },
      takeaway: "**임베딩·헤드**는 AdamW에 남긴다",
      narration: "은닉 행렬만 직교화하고 임베딩·헤드는 AdamW로 갱신한다.",
      mentions: ["은닉 행렬", "임베딩·헤드"],
    },
  ],
};
