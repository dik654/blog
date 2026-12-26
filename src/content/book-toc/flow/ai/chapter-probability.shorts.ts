import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 2부 6장 ‘확률과 로그’ 흐름. 부 층 6장 칸(C0·R2)의 확대다: zoom.origin이 그 상자 가운데(66, 173)이고 경로는 "1권 이론 › 왜 되나 › 확률과 로그"이다.
 * 장면 i ↔ 본문 절: 6.1 math-exponents-logarithms, 6.2 math-probability-expectation-variance, 6.3 math-random-variables-expectation, 6.4 math-variance-sampling (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 글에 있는 값이다: 6.1은 1/8과 지수 −3, 6.2는 조건부확률 1/2과 2/3, 6.3은 비중 1/4·1/2·1/4과 기댓값 1, 6.4는 점수 3·2·2·1의 분산 1/2과 평균의 분산 1/4.
 * 주인공 ‘숫자 묶음’은 5장에서 이어받은 분홍 원 점이고, 이 장에서는 같은 동전 두 번의 기록을 담는다.
 * 무대 틀: 숫자 묶음은 C0·R0, 절 상자는 시계 방향으로 굽는 같은 길(C1·R0, C1·R1, C0·R1, C0·R2)에 놓는다.
 */
const ZOOM = { path: ["1권 이론", "왜 되나", "확률과 로그"], origin: { x: 66, y: 173 } } as const;
const BUNDLE = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "bundle", label: "숫자 묶음", role, x: C[0], y: R[0], tone });
const LOG = (tone: ShortNode["tone"] = "muted", role = "곱을 합으로 바꾸기"): ShortNode => ({ id: "log", label: "지수·로그", role, x: C[1], y: R[0], tone });
const PROB = (tone: ShortNode["tone"] = "muted", role = "기록과 조건부확률"): ShortNode => ({ id: "prob", label: "확률·조건부", role, x: C[1], y: R[1], tone });
const RV = (tone: ShortNode["tone"] = "muted", role = "기록을 숫자로"): ShortNode => ({ id: "rv", label: "확률변수·평균", role, x: C[0], y: R[1], tone });
const VAR = (tone: ShortNode["tone"] = "muted", role = "평균의 흔들림"): ShortNode => ({ id: "var", label: "분산·표본", role, x: C[0], y: R[2], tone });

export const PROBABILITY_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-probability",
  tag: "6장 확률과 로그",
  question: "여러 번의 결과가 섞일 때 그 가능성과 평균, 흔들림을 어떻게 계산할까?",
  scenes: [
    {
      label: "숫자 묶음",
      title: "동전 두 번의 기록을 가능성, 숫자, 평균으로 차례로 바꾼다",
      subtitle: "장의 흐름: 로그, 확률, 확률변수, 분산",
      diagram: { nodes: [BUNDLE("기록"), LOG(), PROB(), RV(), VAR()], zoom: ZOOM, highlight: ["bundle"] },
      takeaway: "**기록**을 어떤 숫자로 줄여 무엇을 계산하는지가 이 장의 질문이다",
      narration: "5장까지는 입력을 계산에 넣고 변화율을 읽었다. 이 장은 결과가 우연에 따라 달라지는 경우를 다룬다. 작은 가능성의 곱을 합으로 바꾸는 로그, 정보를 받은 뒤의 확률, 기록을 숫자로 바꾼 확률변수와 평균, 평균이 얼마나 흔들리는지 재는 분산을 차례로 지난다.",
      mentions: ["확률", "로그", "분산"],
    },
    {
      label: "지수·로그",
      title: "절반씩 세 번 줄면 1/8이고 필요한 지수는 −3이다",
      subtitle: "6.1절 · 곱을 합으로 옮기는 기록",
      diagram: {
        nodes: [BUNDLE("1/2씩 세 번", "base"), LOG("accent", "1/8 ↔ 지수 −3"), PROB(), RV(), VAR()],
        edges: [{ from: "bundle", to: "log" }],
        pulses: [{ from: "bundle", to: "log", kind: "request" }],
        zoom: ZOOM,
        highlight: ["log"],
      },
      takeaway: "**로그**는 곱한 횟수를 되찾아 긴 곱을 합으로 바꾼다",
      narration: "공정한 동전을 세 번 던져 모두 앞면일 가능성은 1/2을 세 번 곱한 1/8이다. 같은 양을 밑 2의 지수로 적으면 −3이다. 1/2과 1/4를 곱하면 1/8이고 지수는 −1과 −2의 합 −3이어서, 곱이 합으로 바뀐다. 2000번을 곱하면 컴퓨터가 0으로 반올림하지만 로그의 합은 남는다.",
      mentions: ["1/8", "−3", "로그"],
    },
    {
      label: "확률·조건부",
      title: "같은 네 기록에서 받은 정보에 따라 비율이 1/2에서 2/3로 달라진다",
      subtitle: "6.2절 · 기록을 나열하고 남은 전체로 나누기",
      diagram: {
        nodes: [BUNDLE("네 기록", "base"), LOG(), PROB("accent", "1/2, 조건이면 2/3"), RV(), VAR()],
        edges: [{ from: "bundle", to: "log" }, { from: "log", to: "prob" }],
        pulses: [{ from: "log", to: "prob", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["prob"],
      },
      takeaway: "**조건부확률**은 남은 기록의 비중으로 다시 나눈 값이다",
      narration: "동전을 두 번 던지면 앞앞, 앞뒤, 뒤앞, 뒤뒤 네 기록이 각각 1/4이다. 앞면이 정확히 한 번일 확률은 1/2이다. 첫 결과가 앞면이라는 정보를 받으면 두 기록이 남고 비율은 그대로 1/2이다. 적어도 한 번 앞면이라는 정보를 받으면 세 기록이 남아 2/3이 된다. 첫 앞과 첫 뒤는 둘 다 1/2이지만 함께 일어날 수 없어 독립이 아니다.",
      mentions: ["1/2", "2/3"],
    },
    {
      label: "확률변수·평균",
      title: "네 기록을 앞면 개수로 바꾸면 기댓값은 1이다",
      subtitle: "6.3절 · 기록을 숫자로 바꾸고 비중대로 평균내기",
      diagram: {
        nodes: [BUNDLE("0, 1, 2", "base"), LOG(), PROB(), RV("accent", "기댓값 1"), VAR()],
        edges: [{ from: "bundle", to: "log" }, { from: "log", to: "prob" }, { from: "prob", to: "rv" }],
        pulses: [{ from: "prob", to: "rv", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["rv"],
      },
      takeaway: "**확률변수**는 기록을 숫자로 바꾸고 기댓값은 그 숫자를 비중대로 모은다",
      narration: "네 기록을 앞면 개수로 바꾸면 2, 1, 1, 0이고, 같은 숫자로 모인 비중은 0에 1/4, 1에 1/2, 2에 1/4이다. 각 숫자에 비중을 곱해 더한 기댓값은 1이다. 앞뒤와 뒤앞이 같은 숫자 1이 되어도 두 비중 1/4은 사라지지 않는다. 먼저 제곱하고 평균내면 3/2이어서 평균을 낸 뒤 제곱한 1과 다르다.",
      mentions: ["0"],
    },
    {
      label: "분산·표본",
      title: "점수 3, 2, 2, 1의 분산은 1/2이고 독립 두 번의 평균은 1/4로 줄어든다",
      subtitle: "6.4절 · 평균의 흔들림과 표본으로 추정하기",
      diagram: {
        nodes: [BUNDLE("3, 2, 2, 1", "base"), LOG(), PROB(), RV(), VAR("accent", "분산 1/2, 1/4")],
        edges: [{ from: "bundle", to: "log" }, { from: "log", to: "prob" }, { from: "prob", to: "rv" }, { from: "rv", to: "var" }],
        pulses: [{ from: "rv", to: "var", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["var"],
      },
      takeaway: "**분산**은 평균에서 떨어진 정도이고 독립 표본이 늘면 평균의 분산이 줄어든다",
      narration: "네 기록의 점수 3, 2, 2, 1은 평균이 2이고, 평균에서 뺀 차이를 제곱해 평균낸 분산이 1/2이다. 되돌려 놓으며 독립으로 두 번 뽑아 평균내면 분산은 1/4로 줄어든다. 한 번 뽑은 값을 두 칸에 복사하면 새 정보가 없어 분산이 그대로다. 세 관측값 1, 2, 3으로 퍼짐을 추정할 때는 n으로 나눈 2/3 대신 n−1로 나눈 1을 쓴다.",
      mentions: ["3, 2, 2, 1", "1/2", "1/4", "분산"],
    },
  ],
};
