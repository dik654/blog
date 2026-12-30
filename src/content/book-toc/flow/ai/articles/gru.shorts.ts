// 장면 1 overview, 장면 2 state-update, 장면 3 reset-placement, 장면 4 budget
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../../../../pages/articles/ai/shared/branchShortSteps.ts";

/**
 * 곁가지 글 머리 큰 그림: ai/gru. 20장 흐름(flow-recurrent)의 "LSTM" 칸(C0·R1)에서 갈라진다.
 * 주인공은 이전 상태 (2, −1) 하나다. 숫자는 모두 글에 있는 값이다.
 */
const ZOOM = { path: ["1권 이론", "순환 신경망", "LSTM"], origin: { x: 222, y: 173 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-gru",
  tag: "GRU 한 step",
  question: "게이트 두 개가 상태 하나를 어떻게 바꿀까?",
  scenes: branchSteps(
    [
      {
        label: "두 게이트",
        title: "상태 하나를 넘기고 게이트 두 개로 값을 조절한다",
        subtitle: "1절 · LSTM과 GRU의 차이",
        add: [
          ["req", "이전 상태", "(2, −1)", 0, 0],
          ["lstm", "LSTM", "20장의 칸", 1, 0, "muted"],
          ["gates", "게이트 둘", "거르고 섞기", 1, 1],
        ],
        link: [["lstm", "gates", "dashed"], ["req", "gates"]],
        focus: ["gates"],
        takeaway: "**게이트 둘**이 상태 하나를 다음으로 넘긴다",
        narration: "LSTM은 셀과 은닉 상태를 넘기지만 GRU는 이전 상태 하나를 받는다. 게이트 둘 중 초기화 게이트는 후보를 만들 때 참고할 과거를 고른다. 갱신 게이트는 이전 상태와 후보를 어떤 비율로 섞을지 정한다.",
      },
      {
        label: "섞기",
        title: "두 수 2와 10을 3 대 1로 섞으면 4다",
        subtitle: "2절 · 갱신 게이트의 계산만 떼어 본다",
        roles: { req: "보간 예시 2", gates: "새 값 비율 0.25" },
        add: [["mix", "섞은 상태", "1.5 + 2.5 = 4", 0, 1, "store"]],
        link: [["gates", "mix"]],
        focus: ["mix"],
        takeaway: "이 예의 **섞은 상태**에서 1.5는 이전 값의 몫이고 2.5는 새 값의 몫이다",
        narration: "섞는 산수만 보려고 두 수 2와 10을 가정한다. 새 값의 비율이 0.25라면 섞은 상태는 0.75×2+0.25×10=4다. 실제 식에서 새 후보는 tanh를 거치므로 −1과 1 사이에 있다. 예시에 쓴 10은 이 함수에서 나온 값이 아니다.",
      },
      {
        label: "곱하는 곳",
        title: "초기화 게이트를 곱하는 순서에 따라 첫 좌표가 달라진다",
        subtitle: "3절 · 행렬곱 전과 후를 비교한다",
        roles: { req: "(2, −1)", gates: "초기화 (0, 0.5)", mix: "앞 절의 별도 예" },
        add: [["place", "곱하는 곳", "행렬곱 앞과 뒤", 1, 2, "warn"]],
        link: [["gates", "place"]],
        focus: ["place"],
        takeaway: "초기화 게이트를 **곱하는 곳**이 다르면 같은 가중치라도 결과가 달라질 수 있다",
        narration: "앞에서 쓴 벡터 예로 돌아가자. 이전 상태는 (2, −1)이고 초기화 게이트는 (0, 0.5)다. 곱하는 곳이 행렬곱 앞이면 (−0.5, −0.5), 뒤면 (0, −0.5)가 나온다. 후보에 들어갈 과거 부분만 비교한 값이다.",
      },
      {
        label: "예산",
        title: "입력 크기 3, 상태 크기 2에서 두 모델의 매개변수를 센다",
        subtitle: "4절 · 출력 한 좌표당 편향 하나로 계산한다",
        roles: { req: "크기 H=2", gates: "후보까지 세 묶음", mix: "상태 하나", place: "구현 차이" },
        add: [["budget", "매개변수", "36개와 48개", 0, 2]],
        link: [["gates", "budget"]],
        focus: ["budget"],
        takeaway: "이 조건에서 **매개변수**는 GRU가 36개, LSTM이 48개다",
        narration: "입력 크기 D=3, 상태 크기 H=2다. 편향을 한 벌 쓰면 한 묶음에 2×(3+2+1)=12개가 든다. 매개변수는 GRU가 세 묶음으로 36개, LSTM이 네 묶음으로 48개다. 다음 시점으로 넘기는 숫자는 각각 2개와 4개다. 속도나 정확도는 따로 재야 한다.",
      },
    ],
    ZOOM,
  ),
};
