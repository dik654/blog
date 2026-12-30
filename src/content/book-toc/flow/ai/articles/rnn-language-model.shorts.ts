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
        title: "상태 갱신 칸에서 갈라져 다음 token 맞히기를 본다",
        subtitle: "1절 · 20장의 곁가지",
        add: [
          ["req", "문장 하나", "나 간다", 0, 0],
          ["rnn", "상태 갱신", "20장의 칸", 1, 0, "muted"],
          ["pair", "짝 셋", "한 칸 밀기", 1, 1],
        ],
        link: [["rnn", "pair", "dashed"]],
        focus: ["pair"],
        takeaway: "같은 문장을 한 칸 밀어 **짝 셋**을 만든다",
        narration: "20장의 상태 갱신 칸에서 갈라진 곁가지다. 문장 하나 [BOS, 나, 간다, EOS]를 입력과 정답으로 한 칸 어긋나게 놓으면 BOS→나, 나→간다, 간다→EOS의 짝 셋이 나온다.",
      },
      {
        label: "확률",
        title: "상태를 어휘마다의 점수로 펼쳐 확률로 바꾼다",
        subtitle: "2절 · logit과 softmax",
        add: [["prob", "다음 확률", "간다 0.68", 0, 1]],
        link: [["pair", "prob"]],
        focus: ["prob"],
        takeaway: "상태 하나에서 **다음 확률** 분포가 나온다",
        narration: "문장 하나를 읽어 만든 상태에 출력층을 곱해 점수를 내고 softmax를 거치면 다음 확률이 된다. 가정한 숫자에서는 간다가 0.68이다.",
      },
      {
        label: "손실",
        title: "정답 확률의 음의 로그를 평균해 손실을 구한다",
        subtitle: "3절 · NLL과 perplexity",
        add: [["loss", "평균 손실", "0.82", 0, 2]],
        link: [["prob", "loss"]],
        focus: ["loss"],
        takeaway: "패딩을 뺀 **평균 손실**에 지수 함수를 적용하면 퍼플렉시티가 된다",
        narration: "정답 토큰 세 개에 준 확률을 0.50, 0.68, 0.25로 가정한다. 각 확률에 자연로그를 취하고 부호를 바꿔 평균하면 평균 손실은 약 0.82다. 패딩은 손실의 합과 토큰 수에서 모두 뺀다.",
      },
      {
        label: "생성",
        title: "생성할 때는 자기가 낸 token이 다음 입력이 된다",
        subtitle: "4절 · 학습과 생성의 차이",
        add: [["gen", "생성 입력", "자기 출력", 1, 2, "warn"]],
        link: [["loss", "gen"]],
        focus: ["gen"],
        takeaway: "**생성 입력**이 바뀌면 이후 상태가 달라진다",
        narration: "학습에서는 틀려도 정답을 넣지만 생성 입력은 방금 낸 token이다. 문장 하나에서 '나' 대신 '너'를 냈다면 그다음 상태부터 경로가 갈린다.",
      },
    ],
    ZOOM,
  ),
};
