// 장면 1 overview, 장면 2 rl-approach, 장면 3 sft-start, 장면 4 reward-mix, 장면 5 group-advantage, 장면 6 dr-grpo, 장면 7 oracle-judge, 장면 8 results
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { learningDiagrams } from "../learning-diagrams.ts";

// 12.2절 SFT에서 갈라지는 ‘추론 재학습’ 칸. 질문과 후보 세 개는 설명용 예시다.
const ZOOM = { path: ["1권 이론", "학습시키기", "추론 재학습"], origin: { x: 222, y: 173 } } as const;
const { trace, compare, combine } = learningDiagrams(ZOOM);

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-qwen-rl",
  tag: "추론 재학습",
  question: "한국어 답변을 어떻게 가르치고 후보마다 점수를 매길까?",
  scenes: [
    {
      label: "실험",
      title: "한 질문이 계산과 번역을 함께 요구한다",
      subtitle: "1절 · 한국어로 추론하는 모델을 다시 학습시키는 실험",
      diagram: {
        nodes: [
          { id: "sft", label: "SFT", role: "12.2절", x: C[0], y: R[0], tone: "muted" },
          { id: "query", label: "9,600원 문제", role: "서울 번역도 요청", x: C[1], y: R[0], tone: "accent" },
          { id: "split", label: "세 명이 나눔", role: "9,600 ÷ 3", x: C[0], y: R[1] },
          { id: "money", label: "한 사람 몫", role: "3,200원", x: C[1], y: R[1], tone: "store" },
          { id: "place", label: "중국어로 번역", role: "서울", x: C[0], y: R[2] },
          { id: "answer", label: "지명 표기", role: "首尔", x: C[1], y: R[2], tone: "store" },
        ],
        edges: [{ from: "sft", to: "query", dashed: true, dir: "none" }, { from: "split", to: "money" }, { from: "place", to: "answer" }],
        pulses: [{ from: "split", to: "money", kind: "payload" }, { from: "place", to: "answer", kind: "payload" }],
        highlight: ["money", "answer"],
        zoom: ZOOM,
      },
      takeaway: "**한 사람 몫**은 **3,200원**이고 서울의 중국어 표기는 **首尔**이다",
      narration: "12.2절에서 배운 SFT를 한국어 추론에 적용해 보자. 실제 학습 자료 대신 이 글에서 만든 예시를 쓴다. 9,600원을 세 명이 똑같이 나누고 서울을 중국어로 번역해 달라는 질문이다.",
      mentions: ["SFT", "한 사람 몫", "3,200원", "서울", "首尔"],
    },
    {
      label: "순서",
      title: "모범 답안을 보여 준 뒤 모델이 내놓은 답을 비교한다",
      subtitle: "2절 · 지도 미세조정(SFT)과 강화학습(RL)",
      diagram: trace(["9,600원 문제", "서울 번역 포함"], ["SFT", "3,200원과 首尔"], ["RL", "후보별 보상 비교"]),
      takeaway: "**SFT**로 답하는 법을 보여 주고 **RL**로 어떤 답을 더 자주 낼지 조정한다",
      narration: "SFT에서는 한국어 풀이에 3,200원과 번역 결과 首尔을 함께 제시한다. 이어서 RL에서는 모델이 같은 9,600원 문제에 내놓은 여러 답을 보상에 따라 비교한다.",
      mentions: ["9,600원 문제", "SFT", "3,200원", "首尔", "RL"],
    },
    {
      label: "출발",
      title: "한국어 예시에서 응답 토큰만 채점한다",
      subtitle: "3절 · SFT로 답변을 생성하는 초기 확률 분포를 만든다",
      diagram: trace(["한국어 예시", "30,000개"], ["SFT", "질문은 채점 제외"], ["응답 토큰", "NLL 줄이기"]),
      takeaway: "모델은 질문을 읽고 **응답 토큰**에 매긴 손실만 줄인다",
      narration: "연구진은 추론 문제와 일반 질문을 섞은 한국어 예시 30,000개를 SFT에 썼다. 응답만 채점하는 SFT에서는 질문을 손실 계산에서 빼고 정답 응답 토큰의 음의 로그 우도(NLL)를 줄인다.",
      mentions: ["한국어 예시", "30,000개", "SFT", "응답 토큰", "NLL"],
    },
    {
      label: "보상",
      title: "계산이 맞아도 형식과 언어에 따라 점수가 달라진다",
      subtitle: "4절 · 네 항목에 가중치를 곱해 보상(reward)을 구한다",
      diagram: combine(["정확도", "가중치 1.0"], ["형식·언어·길이", "각 0.2"], ["가중합", "네 항을 더함"], ["후보별 보상", "길이 초과는 감점"]),
      takeaway: "**정확도**의 가중치는 **1.0**이고 형식·언어·길이의 가중치는 각각 **0.2**다",
      narration: "계산과 번역을 함께 요구한 질문에서는 3,200원을 맞혀도 언어와 형식을 따로 본다. 이 실험의 후보별 보상은 네 점수의 가중합이다. 응답이 기준보다 길면 길이 항은 음수가 된다.",
      mentions: ["정확도", "1.0", "형식·언어·길이", "0.2", "가중합", "후보별 보상"],
    },
    {
      label: "상대 점수",
      title: "후보별 보상에서 평균 0.7을 빼면 상대 점수(advantage)가 나온다",
      subtitle: "5절 · 실험은 질문당 후보 12개, 계산 예시는 3개",
      diagram: compare(
        [["보상 1.0", "1.0 − 0.7"], ["상대 점수", "0.3"]],
        [["보상 0.7", "0.7 − 0.7"], ["상대 점수", "0"]],
        [["보상 0.4", "0.4 − 0.7"], ["상대 점수", "−0.3"]],
      ),
      takeaway: "평균을 빼면 세 후보의 상대 점수는 차례로 **0.3**, **0**, **−0.3**이다",
      narration: "실험에서는 질문마다 후보 12개를 뽑았다. 후보 세 개로 계산을 따라가 보자. 보상이 1.0, 0.7, 0.4면 평균은 0.7이다. 첫 후보는 1.0 − 0.7로 0.3을 얻고 마지막 후보는 0.4 − 0.7로 −0.3을 얻는다.",
      mentions: ["상대 점수", "1.0 − 0.7", "0.3", "0.4 − 0.7", "−0.3"],
    },
    {
      label: "정규화",
      title: "Dr.GRPO는 상대 점수와 응답 길이를 어떻게 다룰까?",
      subtitle: "6절 · 두 종류의 나눗셈을 생략한다",
      diagram: compare(
        [["상대 점수", "0.3, 0, −0.3"], ["값을 유지", "σ로 나누지 않음"]],
        [["목적함수", "응답별 기여도"], ["길이 정규화", "나눗셈 생략"]],
      ),
      takeaway: "**상대 점수**는 그대로 쓰고 **목적함수**에서 응답 길이로 나누는 단계도 뺀다",
      narration: "이 실험의 Dr.GRPO는 상대 점수 0.3, 0, −0.3을 보상의 표준편차 σ로 다시 나누지 않는다. 목적함수에서 길이 정규화도 빼지만, 너무 긴 답에 감점을 주는 규칙은 남는다.",
      mentions: ["상대 점수", "0.3, 0, −0.3", "σ", "목적함수", "길이 정규화"],
    },
    {
      label: "측정기",
      title: "판정 모델이 다시 채점하면 그 결과를 그대로 믿어도 될까?",
      subtitle: "7절 · 정확도 점수를 다시 확인하는 판정기(oracle judge)",
      diagram: trace(["채점 규칙", "정확도 점수"], ["판정 모델", "가중치 고정"], ["판정 비교", "오판 가능"]),
      takeaway: "**판정 모델**도 틀릴 수 있어 두 판정이 다를 때 적용할 규칙을 정해야 한다",
      narration: "연구진은 학습 중인 모델과 별도로 가중치를 고정한 판정 모델을 두고 정확도 점수를 다시 확인했다. 처음 적용한 채점 규칙과 판정 모델의 결과가 다르면 어느 쪽을 어떻게 반영할지 기록해야 한다.",
      mentions: ["채점 규칙", "정확도", "판정 모델"],
    },
    {
      label: "보고",
      title: "학습 단계별 점수 차이를 어디까지 해석할 수 있을까?",
      subtitle: "8절 · 논문에 실린 GPQA-Diamond 점수",
      diagram: compare(
        [["기본 모델", "Base"], ["60.15", "GPQA-Diamond"]],
        [["SFT", "지도 미세조정"], ["62.12", "GPQA-Diamond"]],
        [["RL", "강화학습"], ["64.6", "GPQA-Diamond"]],
      ),
      takeaway: "이 실험에서 **기본 모델**은 **60.15**, **SFT** 뒤에는 **62.12**, **RL** 뒤에는 **64.6**을 기록했다",
      narration: "연구진이 GPQA-Diamond에서 측정한 점수다. 학습 단계가 바뀌면서 학습 자료와 채점 방법도 달라졌다. 점수 차이를 한국어 풀이만의 효과로 해석하거나 다른 모델도 그만큼 오른다고 예측하기는 어렵다.",
      mentions: ["기본 모델", "SFT", "RL", "60.15", "62.12", "64.6", "GPQA-Diamond"],
    },
  ],
};
