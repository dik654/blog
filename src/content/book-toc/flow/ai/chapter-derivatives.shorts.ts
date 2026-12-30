import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 2부 5장 ‘변화율과 기울기’ 흐름. 부 층 5장 칸(C0·R1)의 확대다: zoom.origin이 그 상자 가운데(66, 99)이고 경로는 "1권 이론 › 왜 되나 › 변화율과 기울기"이다.
 * 장면 i ↔ 본문 절: 5.1 math-functions-composition, 5.2 math-functions-derivatives-gradients, 5.3 math-gradients-jacobians (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 글에 있는 값이다: 5.1은 2→7→49, 5.2는 x=3에서의 변화율 6과 두 단계의 배율 14×3=42, 5.3은 (2, −1)에서 입력별 변화율 4와 3.
 * 세 글의 예시 값은 서로 다르다. 주인공 ‘입력값’은 같은 분홍 원 점으로 이어지고 칸마다 값만 바뀐다.
 * 무대 틀: 입력값은 C0·R0, 절 상자는 시계 방향으로 굽는 같은 길(C1·R0, C1·R1, C0·R1)에 놓는다.
 */
const ZOOM = { path: ["1권 이론", "왜 되나", "변화율과 기울기"], origin: { x: 66, y: 99 } } as const;
const BUNDLE = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "bundle", label: "입력값", role, x: C[0], y: R[0], tone });
const COMP = (tone: ShortNode["tone"] = "muted", role = "계산을 이어 붙이기"): ShortNode => ({ id: "comp", label: "함수와 합성", role, x: C[1], y: R[0], tone });
const DERIV = (tone: ShortNode["tone"] = "muted", role = "작은 변화의 배율"): ShortNode => ({ id: "deriv", label: "미분·연쇄법칙", role, x: C[1], y: R[1], tone });
const GRAD = (tone: ShortNode["tone"] = "muted", role = "입력이 여럿일 때"): ShortNode => ({ id: "grad", label: "기울기·야코비안", role, x: C[0], y: R[1], tone });

export const DERIVATIVES_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-derivatives",
  tag: "5장 변화율과 기울기",
  question: "입력을 조금 바꾸면 결과는 얼마나 달라지고, 입력이 여러 개일 때는 어떻게 나눠 읽을까?",
  scenes: [
    {
      label: "입력값",
      title: "계산을 이어 붙인 뒤 작은 변화가 어떻게 전해지는지 본다",
      subtitle: "장의 흐름: 계산 잇기, 변화율, 입력이 여럿일 때",
      diagram: { nodes: [BUNDLE("하나 또는 여럿"), COMP(), DERIV(), GRAD()], zoom: ZOOM, highlight: ["bundle"] },
      takeaway: "**입력**을 계산에 넣고, 그 입력을 조금 바꾼 효과를 읽는다",
      narration: "4장에서는 벡터를 다뤘다. 이제 함수에 수 하나를 넣고, 입력이 여럿인 경우로 넓힌다. 이 장은 계산 두 개를 잇는 함수 합성, 입력을 조금 바꿨을 때 결과가 몇 배로 달라지는지 재는 미분, 입력이 여러 개일 때 그 비율을 모으는 기울기를 차례로 지난다.",
      mentions: ["미분", "기울기"],
    },
    {
      label: "함수와 합성",
      title: "2를 넣으면 7을 지나 49가 나온다",
      subtitle: "5.1절 · 앞 출력이 다음 입력이 되는 순서",
      diagram: {
        nodes: [BUNDLE("2", "base"), COMP("accent", "2→7→49"), DERIV(), GRAD()],
        edges: [{ from: "bundle", to: "comp" }],
        pulses: [{ from: "bundle", to: "comp", kind: "request" }],
        zoom: ZOOM,
        highlight: ["comp"],
      },
      takeaway: "**합성**은 안쪽 결과 7을 바깥 계산의 입력으로 넘긴다",
      narration: "2를 세 배 하고 1을 더하면 7이 되고, 그 7을 제곱하면 49가 된다. 두 번째 계산이 받는 값은 처음의 2가 아니라 7이다. 순서를 바꾸면 4를 거쳐 13이 나오므로 연결 순서도 계산의 일부다.",
      mentions: ["2", "49"],
    },
    {
      label: "미분·연쇄법칙",
      title: "제곱 함수의 기울기는 3에서 6, 합성 함수의 기울기는 2에서 42다",
      subtitle: "5.2절 · 한 점 주변의 배율과 연쇄법칙",
      diagram: {
        nodes: [BUNDLE("3을 제곱", "base"), COMP("base", "2→7→49"), DERIV("accent", "배율 6, 14×3=42"), GRAD()],
        edges: [{ from: "bundle", to: "deriv" }, { from: "comp", to: "deriv" }],
        pulses: [{ from: "bundle", to: "deriv", kind: "payload" }, { from: "comp", to: "deriv", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["deriv"],
      },
      takeaway: "**미분**은 작은 변화의 배율이고 연쇄법칙은 단계별 배율을 곱한다",
      narration: "이 절은 새 예시로 3을 제곱한다. 옆 값과의 간격을 줄이면 7, 6.1, 6.01이 6으로 모인다. 계산이 두 단계이면 단계마다 배율이 따로 있어 곱한다. 앞 절의 2→7→49에서는 첫 단계가 3배, 둘째 단계가 14배여서 전체는 14×3=42다.",
      mentions: ["3", "6", "미분", "연쇄법칙", "14×3=42"],
    },
    {
      label: "기울기·야코비안",
      title: "(2, −1)에서 입력별 변화율은 4와 3이다",
      subtitle: "5.3절 · 입력이 여럿일 때 변화율 모으기",
      diagram: {
        nodes: [BUNDLE("(2, −1)", "base"), COMP(), DERIV(), GRAD("accent", "기울기 (4, 3)")],
        edges: [{ from: "bundle", to: "grad" }],
        pulses: [{ from: "bundle", to: "grad", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["grad"],
      },
      takeaway: "**기울기**는 입력별 변화율을 순서대로 모은 묶음이다",
      narration: "이번에는 입력이 둘이다. 첫째 수를 제곱하고 둘째 수의 세 배를 더하는 계산에 (2, −1)을 넣으면 결과가 1이다. 다른 입력을 고정하고 하나씩 움직이면 변화율이 4와 3으로 갈라지고, 이 둘을 모은 것이 기울기 (4, 3)이다. 결과가 둘이면 같은 일을 결과마다 해서 야코비안 표가 된다.",
      mentions: ["(2, −1)", "기울기", "야코비안", "(4, 3)"],
    },
  ],
};
