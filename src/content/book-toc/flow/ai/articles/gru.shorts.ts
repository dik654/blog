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
  question: "상태 하나로 될까?",
  scenes: branchSteps(
    [
      {
        label: "두 게이트",
        title: "LSTM 칸에서 갈라져 상태가 하나인 구조를 본다",
        subtitle: "1절 · 20장의 곁가지",
        add: [
          ["req", "이전 상태", "(2, −1)", 0, 0],
          ["lstm", "LSTM", "20장의 칸", 1, 0, "muted"],
          ["gates", "게이트 둘", "거르고 섞기", 1, 1],
        ],
        link: [["lstm", "gates", "dashed"]],
        focus: ["gates"],
        takeaway: "**게이트 둘**이 상태 하나를 다음으로 넘긴다",
        narration: "20장의 LSTM 칸에서 갈라진 곁가지다. LSTM이 상태 둘을 나르는 자리에서 GRU는 이전 상태 하나에 게이트 둘을 쓴다. reset은 후보가 볼 과거를 거르고 update는 옛것과 새것을 섞는다.",
      },
      {
        label: "섞기",
        title: "거른 과거로 후보를 만들고 옛 상태와 섞는다",
        subtitle: "2절 · 2와 10에서 4",
        add: [["mix", "섞은 상태", "2와 10에 4", 0, 1, "store"]],
        link: [["gates", "mix"]],
        focus: ["mix"],
        takeaway: "**섞은 상태**는 옛 값과 후보의 보간이다",
        narration: "이전 상태가 2이고 후보가 10, update 비율이 0.25라면 섞은 상태는 0.75×2+0.25×10=4다.",
      },
      {
        label: "곱하는 곳",
        title: "reset을 행렬곱 앞에 두는지 뒤에 두는지가 다르다",
        subtitle: "3절 · PyTorch와의 차이",
        add: [["place", "곱하는 곳", "앞과 뒤", 0, 2, "warn"]],
        link: [["mix", "place"]],
        focus: ["place"],
        takeaway: "**곱하는 곳**이 다르면 checkpoint를 그대로 옮길 수 없다",
        narration: "같은 이전 상태와 reset이라도 곱하는 곳이 행렬곱 앞이면 (−0.5, −0.5), 뒤면 (0, −0.5)가 나온다. 구현의 실제 식을 확인해야 한다.",
      },
      {
        label: "예산",
        title: "affine 묶음과 상태 수를 세어 LSTM과 견준다",
        subtitle: "4절 · D=3, H=2",
        add: [["budget", "예산", "36 대 48", 1, 2]],
        link: [["place", "budget"]],
        focus: ["budget"],
        takeaway: "**예산**: GRU 36개, LSTM 48개",
        narration: "D=3, H=2이면 매개변수 예산은 GRU 36개, LSTM 48개다. 넘기는 상태는 이전 상태 자리에 H개 하나뿐이다. 수가 적다고 지연이나 정확도가 낫다고 정해지지는 않는다.",
      },
    ],
    ZOOM,
  ),
};
