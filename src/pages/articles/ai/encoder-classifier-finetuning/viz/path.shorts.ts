import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(두 길) → data·baseline(같은 입력) → curve(건수를 바꿔 다시 학습) → judge(같은 시험셋) → wins(건당 비용).
 * 숫자: 지시문 600 토큰은 설명용 가정, 제목 13 토큰은 공개 토크나이저 파일로 센 평균(본문 Data 절).
 */
const TITLE: ShortNode = { id: "title", label: "뉴스 제목", role: "한 줄", x: C[0], y: R[0] };
const BIG: ShortNode = { id: "big", label: "생성 모델", role: "지시문 600", x: C[1], y: R[0], tone: "muted" };
const SMALL: ShortNode = { id: "small", label: "작은 인코더", role: "제목 13", x: C[0], y: R[1], tone: "accent" };
const LABELS: ShortNode = { id: "labels", label: "라벨", role: "범주당 8건", x: C[1], y: R[1], tone: "store" };
const CURVE: ShortNode = { id: "curve", label: "건수 곡선", role: "8·64·500", x: C[0], y: R[2] };
const TEST: ShortNode = { id: "test", label: "시험셋", role: "사람이 붙임", x: C[1], y: R[2], tone: "store" };
const COST: ShortNode = { id: "cost", label: "건당 비용", role: "600 대 13", x: C[0], y: R[3], tone: "warn" };

export const ENCODER_PATH_SHORT: ShortExplainerSpec = {
  id: "encoder-classifier-path",
  tag: "분류기 한 건",
  question: "뉴스 제목 분류에 라벨이 몇 건 있어야 작은 모델이 겨뤄 볼 만할까?",
  scenes: [
    {
      label: "큰 모델",
      title: "큰 모델은 건마다 지시문을 달고 갑니다",
      subtitle: "범주 설명이 매번 입력에 붙습니다",
      diagram: {
        nodes: [TITLE, BIG],
        edges: [{ from: "title", to: "big" }],
        marks: [{ x: 144, y: 62, text: "지시문 + 제목 → 범주", tone: "muted", anchor: "middle" }, { x: 144, y: 100, text: "건마다 같은 설명을 반복", tone: "warn", anchor: "middle" }],
        pulses: [{ from: "title", to: "big", kind: "payload" }],
        highlight: ["big"],
      },
      takeaway: "한 건마다 지시문 **600토큰**(가정)이 따라붙습니다",
      narration: "뉴스 제목 한 줄을 큰 생성 모델에 맡기면 범주 설명이 든 지시문이 매번 같이 가고, 가정으로 600토큰입니다.",
      mentions: ["뉴스 제목", "생성 모델", "지시문"],
    },
    {
      label: "인코더",
      title: "같은 제목을 작은 인코더에 넣습니다",
      subtitle: "지시문 없이 제목만 들어갑니다",
      diagram: {
        nodes: [TITLE, BIG, SMALL],
        edges: [{ from: "title", to: "big" }, { from: "title", to: "small" }],
        pulses: [{ from: "title", to: "small", kind: "payload" }],
        highlight: ["small"],
      },
      takeaway: "인코더에는 제목 **13토큰**만 들어갑니다",
      narration: "작은 인코더는 범주를 가중치 안에 갖고 있어서 지시문이 필요 없고, 제목은 평균 13토큰 안팎입니다.",
      mentions: ["작은 인코더", "제목"],
    },
    {
      label: "라벨",
      title: "범주를 가르치려면 사람이 붙인 라벨이 듭니다",
      subtitle: "처음에는 범주당 8건",
      diagram: {
        nodes: [TITLE, BIG, SMALL, LABELS],
        edges: [{ from: "title", to: "big" }, { from: "title", to: "small" }, { from: "labels", to: "small" }],
        pulses: [{ from: "labels", to: "small", kind: "payload" }],
        highlight: ["labels"],
      },
      takeaway: "라벨 **범주당 8건**으로 첫 학습을 합니다",
      narration: "인코더는 라벨이 붙은 제목으로 학습하고, 가장 적은 경우로 범주당 8건에서 시작해 봅니다.",
      mentions: ["라벨", "범주당 8건"],
    },
    {
      label: "곡선",
      title: "건수를 바꿔 같은 설정으로 다시 학습합니다",
      subtitle: "8건, 64건, 500건, 전체",
      diagram: {
        nodes: [TITLE, BIG, SMALL, LABELS, CURVE],
        edges: [{ from: "title", to: "big" }, { from: "title", to: "small" }, { from: "labels", to: "small" }, { from: "small", to: "curve", label: "다시 학습" }],
        pulses: [{ from: "small", to: "curve", kind: "request" }],
        highlight: ["curve"],
      },
      takeaway: "건수마다 **다시 학습**해 점수가 어디서 멈추는지 봅니다",
      narration: "라벨 건수를 8건, 64건, 500건, 전체로 바꿔 가며 같은 설정으로 다시 학습하면 점수가 어디서 오르다 멈추는지 보입니다.",
      mentions: ["다시 학습"],
    },
    {
      label: "시험셋",
      title: "모든 길을 같은 시험셋으로 잽니다",
      subtitle: "시험 라벨은 학습에 쓰지 않습니다",
      diagram: {
        nodes: [TITLE, BIG, SMALL, LABELS, CURVE, TEST],
        edges: [{ from: "title", to: "big" }, { from: "title", to: "small" }, { from: "labels", to: "small" }, { from: "small", to: "curve" }, { from: "curve", to: "test" }],
        pulses: [{ from: "curve", to: "test", kind: "request" }],
        highlight: ["test"],
      },
      takeaway: "건수마다 **같은 시험셋**에서 매크로 F1을 잽니다",
      narration: "건수 곡선의 점마다, 그리고 큰 모델의 기준선도 같은 시험셋에서 재야 비교가 됩니다.",
      mentions: ["시험셋"],
    },
    {
      label: "비용",
      title: "점수가 비슷하면 건당 비용이 갈립니다",
      subtitle: "하루 2만 건이면 600 대 13이 곱해집니다",
      diagram: {
        nodes: [TITLE, BIG, SMALL, LABELS, CURVE, TEST, COST],
        edges: [{ from: "title", to: "big" }, { from: "title", to: "small" }, { from: "labels", to: "small" }, { from: "small", to: "curve" }, { from: "curve", to: "test" }, { from: "curve", to: "cost", label: "비교" }],
        pulses: [{ from: "curve", to: "cost", kind: "request" }],
        highlight: ["cost"],
      },
      takeaway: "출력이 정해진 범주면 **수백 건**부터 겨뤄 볼 만합니다",
      narration: "점수가 비슷하게 나오면 건당 비용, 곧 600 대 13토큰의 차이가 하루 2만 건에 곱해져 승부를 가릅니다.",
      mentions: ["건당 비용", "600 대 13"],
    },
  ],
};
