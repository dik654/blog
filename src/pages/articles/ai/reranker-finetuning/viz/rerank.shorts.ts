import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(후보와 재정렬) → data(자료) → negatives(음성 예) → latency(지연).
 * 숫자: 후보 50개, 59ms는 본문 6절 견적(6,850토큰, 초당 20조 연산 가정)이고 정답 12위는 설명용 가정.
 */
const QUERY: ShortNode = { id: "query", label: "질의", role: "사용자 질문", x: C[0], y: R[0] };
const POOL: ShortNode = { id: "pool", label: "후보 50개", role: "임베딩 검색 순", x: C[1], y: R[0], tone: "store" };
const RERANK: ShortNode = { id: "rerank", label: "리랭커", role: "질의·후보 한 쌍", x: C[1], y: R[1], tone: "accent" };
const TOP: ShortNode = { id: "top", label: "재정렬 결과", role: "점수 높은 순", x: C[0], y: R[1] };
const TRAIN: ShortNode = { id: "train", label: "학습 자료", role: "질의·문단·라벨", x: C[1], y: R[2], tone: "store" };
const NEG: ShortNode = { id: "neg", label: "음성 예", role: "상위인데 오답", x: C[0], y: R[2], tone: "warn" };
const COST: ShortNode = { id: "cost", label: "지연 예산", role: "후보 수에 비례", x: C[1], y: R[3], tone: "muted" };

export const RERANK_SHORT: ShortExplainerSpec = {
  id: "reranker-ft",
  tag: "리랭커 한 건",
  question: "리랭커는 무엇을 보고 배우고, 얼마나 읽게 할까?",
  scenes: [
    {
      label: "후보",
      title: "첫 검색이 후보 50개를 올려 보냅니다",
      subtitle: "정답이 12위에 있을 수 있습니다",
      diagram: {
        nodes: [QUERY, POOL],
        edges: [{ from: "query", to: "pool", label: "검색" }],
        pulses: [{ from: "query", to: "pool", kind: "request" }],
        marks: [{ x: 144, y: 110, text: "정답은 12위(가정)", tone: "warn", anchor: "middle" }],
        highlight: ["pool"],
      },
      takeaway: "첫 검색이 **후보 50개**를 올려 보냅니다",
      narration: "질의를 받은 첫 검색이 임베딩 순서로 후보 50개를 올려 보내고, 정답이 12위에 있을 수 있습니다.",
      mentions: ["질의", "후보 50개", "12위"],
    },
    {
      label: "한 쌍씩",
      title: "리랭커는 질의와 후보를 한 쌍씩 읽습니다",
      subtitle: "후보마다 한 번의 계산입니다",
      diagram: {
        nodes: [QUERY, POOL, RERANK],
        edges: [{ from: "query", to: "pool" }, { from: "pool", to: "rerank", label: "한 쌍씩" }, { from: "query", to: "rerank" }],
        pulses: [{ from: "pool", to: "rerank", kind: "payload" }],
        highlight: ["rerank"],
      },
      takeaway: "**리랭커**는 질의와 후보를 한 쌍씩 읽습니다",
      narration: "리랭커는 질의와 후보를 한 쌍씩 같이 읽고 점수 하나를 냅니다.",
      mentions: ["리랭커", "한 쌍씩"],
    },
    {
      label: "재정렬",
      title: "점수가 붙으면 순서가 바뀝니다",
      subtitle: "12위가 앞으로 올라옵니다",
      diagram: {
        nodes: [QUERY, POOL, RERANK, TOP],
        edges: [{ from: "query", to: "pool" }, { from: "pool", to: "rerank" }, { from: "query", to: "rerank" }, { from: "rerank", to: "top" }],
        pulses: [{ from: "rerank", to: "top", kind: "payload" }],
        highlight: ["top"],
      },
      takeaway: "점수순으로 **재정렬 결과**가 나옵니다",
      narration: "점수가 붙은 후보는 점수 높은 순으로 다시 놓여 재정렬 결과가 됩니다.",
      mentions: ["재정렬 결과", "점수 높은 순"],
    },
    {
      label: "학습 자료",
      title: "학습 자료는 질의, 문단, 라벨 한 줄입니다",
      subtitle: "정답은 1, 오답은 0",
      diagram: {
        nodes: [QUERY, POOL, RERANK, TOP, TRAIN],
        edges: [{ from: "query", to: "pool" }, { from: "pool", to: "rerank" }, { from: "query", to: "rerank" }, { from: "rerank", to: "top" }, { from: "train", to: "rerank", label: "학습" }],
        pulses: [{ from: "train", to: "rerank", kind: "payload" }],
        highlight: ["train"],
      },
      takeaway: "**학습 자료**는 질의·문단·라벨 한 줄입니다",
      narration: "리랭커는 질의와 문단과 라벨이 한 줄인 학습 자료로 배웁니다.",
      mentions: ["학습 자료", "질의·문단·라벨"],
    },
    {
      label: "음성 예",
      title: "오답은 첫 검색이 올려 보내는 후보에서 캡니다",
      subtitle: "상위인데 정답이 아닌 것",
      diagram: {
        nodes: [QUERY, POOL, RERANK, TOP, TRAIN, NEG],
        edges: [{ from: "query", to: "pool" }, { from: "pool", to: "rerank" }, { from: "query", to: "rerank" }, { from: "rerank", to: "top" }, { from: "train", to: "rerank" }, { from: "neg", to: "train" }],
        pulses: [{ from: "neg", to: "train", kind: "payload" }],
        highlight: ["neg"],
      },
      takeaway: "**음성 예**는 첫 검색이 실제로 올린 후보에서 캡니다",
      narration: "음성 예는 첫 검색이 실제로 상위에 올린 오답 후보에서 캐야 서비스에서 마주칠 분포와 같아집니다.",
      mentions: ["음성 예"],
    },
    {
      label: "지연",
      title: "후보를 늘릴수록 읽는 시간이 늘어납니다",
      subtitle: "50개 읽기는 약 59밀리초(가정)",
      diagram: {
        nodes: [QUERY, POOL, RERANK, TOP, TRAIN, NEG, COST],
        edges: [{ from: "query", to: "pool" }, { from: "pool", to: "rerank" }, { from: "query", to: "rerank" }, { from: "rerank", to: "top" }, { from: "train", to: "rerank" }, { from: "neg", to: "train" }],
        marks: [{ x: 70, y: 247, text: "50개 ≈ 59ms(가정)", tone: "muted", anchor: "middle" }],
        highlight: ["cost"],
      },
      takeaway: "후보 수가 **지연 예산**을 정합니다",
      narration: "리랭커는 후보마다 한 번씩 계산하므로 후보 수가 지연 예산을 정하고, 50개는 약 59밀리초(가정)입니다.",
      mentions: ["지연 예산"],
    },
  ],
};
