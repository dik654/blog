// 장면 1 overview, 장면 2 language-model, 장면 3 loss, 장면 4 generation
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../../../../pages/articles/ai/shared/branchShortSteps.ts";

/**
 * 곁가지 글 머리 큰 그림: ai/rnn-language-model. 20장 흐름(flow-recurrent)의 "상태 갱신" 칸(C1·R0)에서 갈라진다.
 * 주인공은 문장 [BOS, 나, 간다, EOS] 하나다. 확률은 글의 가정 값이다.
 */
const ZOOM = { path: ["1권 이론", "순환 신경망", "상태 갱신"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-rnn-lm",
  tag: "RNN 언어 모델",
  question: "지금까지 읽은 말로 다음 토큰의 확률을 어떻게 구할까?",
  scenes: branchSteps(
    [
      {
        label: "한 칸 밀기",
        title: "토큰 네 개를 한 칸씩 어긋나게 놓으면 입력과 정답이 세 쌍이다",
        subtitle: "1절 · 20장의 곁가지",
        add: [
          ["req", "문장 하나", "나 간다", 0, 0],
          ["rnn", "상태 갱신", "20장의 칸", 1, 0, "muted"],
          ["pair", "짝 셋", "한 칸 밀기", 1, 1],
        ],
        link: [["rnn", "pair", "dashed"], ["req", "pair"]],
        focus: ["pair"],
        takeaway: "같은 문장을 한 칸 밀어 **짝 셋**을 만든다",
        narration: "문장 하나에 시작 기호 BOS와 종료 기호 EOS를 붙인다. 입력과 정답을 한 칸씩 어긋나게 놓으면 BOS→나, 나→간다, 간다→EOS의 짝 셋이 나온다. 입력을 하나 읽을 때마다 20장에서 배운 상태 갱신을 한 번 한다.",
      },
      {
        label: "확률",
        title: "‘나’까지만 읽고 다음 토큰 ‘간다’의 확률을 구한다",
        subtitle: "2절 · logit과 softmax",
        add: [["prob", "토큰 확률", "간다 0.68", 0, 1]],
        link: [["pair", "prob"]],
        focus: ["prob"],
        takeaway: "다음 **토큰 확률**은 ‘나’까지 읽은 상태에서 구한다",
        narration: "시작 기호와 ‘나’까지 넣어 갱신한 상태를 출력층에 보낸다. 이 계산에서는 ‘간다’, ‘본다’, EOS 세 후보만 둔다. 점수 2.0, 0.8, 0.2를 한꺼번에 소프트맥스에 넣으면 토큰 확률은 각각 약 0.68, 0.21, 0.11이다.",
      },
      {
        label: "손실",
        title: "정답 확률의 음의 로그를 평균해 손실을 구한다",
        subtitle: "3절 · NLL과 perplexity",
        roles: { prob: "0.50, 0.68, 0.25" },
        add: [["loss", "평균 손실", "0.82", 0, 2]],
        link: [["prob", "loss"]],
        focus: ["loss"],
        takeaway: "패딩을 뺀 **평균 손실**에 지수 함수를 적용하면 퍼플렉시티가 된다",
        narration: "이번에는 세 자리의 손실을 따로 계산한다. 정답 ‘나’, ‘간다’, EOS에 준 확률을 각 자리에서 0.50, 0.68, 0.25로 가정한다. 각 확률에 자연로그를 취하고 부호를 바꾼다. 세 값을 더해 3으로 나누면 평균 손실은 약 0.82다. 패딩은 손실의 합과 토큰 수에서 모두 뺀다.",
      },
      {
        label: "생성",
        title: "생성할 때는 방금 고른 토큰이 다음 입력이다",
        subtitle: "4절 · 학습과 생성의 차이",
        roles: { prob: "모델의 분포", loss: "학습할 때" },
        add: [["gen", "생성 입력", "자기 출력", 1, 2, "warn"]],
        link: [["prob", "gen"]],
        focus: ["gen"],
        takeaway: "**생성 입력**이 바뀌면 이후 상태가 달라진다",
        narration: "정답을 입력으로 주며 학습할 때는 모델이 틀려도 다음에 ‘나’를 넣는다. 생성할 때 ‘나’ 대신 ‘너’를 골랐다면 ‘너’가 다음 생성 입력이 된다. 이후의 상태와 예측도 달라질 수 있다.",
      },
    ],
    ZOOM,
  ),
};
