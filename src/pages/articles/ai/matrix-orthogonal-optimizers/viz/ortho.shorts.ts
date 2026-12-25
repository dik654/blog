import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: why(2절) → hand-calc(3절) → practice(4절).
 * 숫자: G = [[3,1],[1,0.5]]의 특잇값 3.351·0.149, Adam 첫 걸음 부호 행렬 특잇값 2·0, 정규화 뒤 0.999·0.0445,
 * 뉴턴-슐츠 5번 뒤 0.80·0.70(numpy 실행). 설명용 가정.
 */
export const ORTHO_SHORT: ShortExplainerSpec = {
  id: "muon-orthogonalize-step",
  tag: "행렬 옵티마이저 · 직교화 한 걸음",
  question: "기울기 행렬을 어떻게 고르게 펴서 갱신으로 쓸까?",
  scenes: [
    {
      label: "기울기",
      title: "기울기 행렬의 특잇값이 한쪽으로 쏠려 있습니다",
      subtitle: "[[3, 1], [1, 0.5]]",
      diagram: {
        nodes: [
          { id: "g", label: "기울기 행렬", role: "3, 1, 1, 0.5", x: C[0], y: R[0], tone: "base" },
          { id: "sv", label: "특잇값", role: "3.351과 0.149", x: C[1], y: R[0], tone: "accent" },
          { id: "sgd", label: "모멘텀 SGD", role: "그대로 갱신", x: C[0], y: R[1], tone: "muted" },
          { id: "ratio", label: "세기 비율", role: "약 22.5 대 1", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "g", to: "sv" }, { from: "sgd", to: "ratio" }],
        highlight: ["sv", "ratio"],
      },
      takeaway: "한 방향이 **22.5배** 크게 움직입니다",
      narration: "기울기를 그대로 갱신으로 쓰면 특잇값 3.351과 0.149의 비율이 갱신에 남아 큰 방향이 작은 방향을 덮습니다.",
      mentions: ["특잇값"],
    },
    {
      label: "Adam",
      title: "Adam의 첫 걸음은 부호 행렬입니다",
      subtitle: "좌표마다 나누면 행렬이 접힙니다",
      diagram: {
        nodes: [
          { id: "g", label: "기울기 행렬", role: "3, 1, 1, 0.5", x: C[0], y: R[0], tone: "muted" },
          { id: "adam", label: "Adam 첫 걸음", role: "부호만 남김", x: C[1], y: R[0], tone: "base" },
          { id: "ones", label: "부호 행렬", role: "전부 1", x: C[0], y: R[1], tone: "base" },
          { id: "sv", label: "특잇값", role: "2와 0", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "g", to: "adam" }, { from: "adam", to: "ones", dir: "none" }, { from: "ones", to: "sv" }],
        highlight: ["ones", "sv"],
      },
      takeaway: "방향 하나가 **사라집니다**",
      narration: "Adam의 첫 걸음은 기울기를 자기 크기로 나눈 부호 행렬이라 모든 칸이 1이 되고, 특잇값은 2와 0이어서 방향이 하나만 남습니다.",
      mentions: ["부호 행렬", "특잇값"],
    },
    {
      label: "정규화",
      title: "먼저 전체 크기로 나눕니다",
      subtitle: "프로베니우스 크기 3.354",
      diagram: {
        nodes: [
          { id: "g", label: "기울기 행렬", role: "3, 1, 1, 0.5", x: C[0], y: R[0], tone: "base" },
          { id: "norm", label: "크기로 나눔", role: "÷ 3.354", x: C[1], y: R[0], tone: "accent" },
          { id: "x0", label: "시작 행렬", role: "0.999·0.045", x: C[0], y: R[1], tone: "store" },
        ],
        edges: [{ from: "g", to: "norm" }, { from: "norm", to: "x0" }],
        pulses: [{ from: "norm", to: "x0", kind: "payload" }],
        highlight: ["norm", "x0"],
      },
      takeaway: "비율은 그대로, 가장 큰 값이 **1 근처**로 옵니다",
      narration: "모든 칸의 제곱합의 제곱근 3.354로 나누면 시작 행렬의 두 세기가 0.999와 0.045가 되어 다항식이 다룰 수 있는 범위에 들어옵니다.",
      mentions: ["시작 행렬"],
    },
    {
      label: "5번 반복",
      title: "다항식을 다섯 번 씌우면 세기가 모입니다",
      subtitle: "3.4445s − 4.7750s³ + 2.0315s⁵",
      diagram: {
        nodes: [
          { id: "g", label: "기울기 행렬", role: "3, 1, 1, 0.5", x: C[0], y: R[0], tone: "muted" },
          { id: "x0", label: "시작 행렬", role: "0.999·0.045", x: C[1], y: R[0], tone: "muted" },
          { id: "ns", label: "뉴턴-슐츠", role: "행렬 곱 5번", x: C[0], y: R[1], tone: "accent" },
          { id: "o", label: "갱신 행렬", role: "특잇값 0.80·0.70", x: C[1], y: R[1], tone: "store" },
        ],
        edges: [{ from: "x0", to: "ns" }, { from: "ns", to: "o" }],
        pulses: [{ from: "ns", to: "o", kind: "payload" }],
        highlight: ["ns", "o"],
      },
      takeaway: "비율이 22.5에서 **1.15**로 줄었습니다",
      narration: "뉴턴-슐츠 반복을 다섯 번 하면 갱신 행렬의 특잇값이 0.80과 0.70이 되어 정확한 직교는 아니지만 두 방향이 거의 같은 세기로 움직입니다.",
      mentions: ["뉴턴-슐츠", "갱신 행렬"],
    },
    {
      label: "어디에",
      title: "은닉 행렬에만 직교화를 씁니다",
      subtitle: "2차원 가중치가 대상",
      diagram: {
        nodes: [
          { id: "ns", label: "뉴턴-슐츠", role: "행렬 곱 5번", x: C[0], y: R[0], tone: "muted" },
          { id: "mat", label: "은닉 행렬", role: "2차원 가중치", x: C[1], y: R[0], tone: "accent" },
          { id: "muon", label: "직교화 경로", role: "크기 × 0.2√max", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "mat", to: "muon" }, { from: "ns", to: "muon", dir: "none" }],
        pulses: [{ from: "mat", to: "muon", kind: "payload" }],
        highlight: ["mat", "muon"],
      },
      takeaway: "은닉 행렬은 **직교화**를 거칩니다",
      narration: "2차원 은닉 행렬은 직교화 경로로 보내 뉴턴-슐츠로 세기를 맞춘 뒤, 크기를 곱해 갱신합니다.",
      mentions: ["은닉 행렬", "직교화 경로"],
    },
    {
      label: "나머지",
      title: "나머지는 AdamW가 그대로 맡습니다",
      subtitle: "임베딩·헤드·정규화는 기존 방식",
      diagram: {
        nodes: [
          { id: "mat", label: "은닉 행렬", role: "2차원 가중치", x: C[0], y: R[0], tone: "muted" },
          { id: "muon", label: "직교화 경로", role: "크기 × 0.2√max", x: C[1], y: R[0], tone: "muted" },
          { id: "oth", label: "임베딩·헤드", role: "정규화·편향", x: C[0], y: R[1], tone: "base" },
          { id: "adamw", label: "AdamW 경로", role: "기존 방식", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "mat", to: "muon" }, { from: "oth", to: "adamw" }],
        pulses: [{ from: "oth", to: "adamw", kind: "payload" }],
        highlight: ["oth", "adamw"],
      },
      takeaway: "나머지는 **AdamW**입니다",
      narration: "임베딩·헤드와 정규화 가중치, 편향은 직교화하지 않고 AdamW 경로를 그대로 씁니다.",
      mentions: ["임베딩·헤드", "AdamW 경로"],
    },
  ],
};
