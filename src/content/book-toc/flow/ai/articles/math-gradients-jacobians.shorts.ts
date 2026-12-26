// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 partials, 장면 8 gradient-direction, 장면 9 jacobian, 장면 10 source, 장면 11 boundaries
import type { ShortEdge, ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/math-gradients-jacobians(1권 2부 5장 5.3절). 장 층(chapter:derivatives)의 "기울기·야코비안" 칸(C0·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(11개, 순서 그대로): 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names, 7 partials, 8 gradient-direction, 9 jacobian, 10 source, 11 boundaries.
 * 무대 틀: 주인공 "숫자 묶음"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있고 값은 (2, −1)이다(5.1절의 2, 5.2절의 3과 다르다).
 * 9절 이후 결과가 둘인 둘째 사례 F(x,y)=(x+y, xy)는 입력이 (2, 3)이므로 9절과 10절 장면에서 묶음의 값이 (2, 3)으로 바뀐다.
 * 숫자는 모두 글에 있는 값이다: f=x²+3y, 결과 1, 1.0401과 1.03, 비율 4와 3, 이동 (0.06, 0.08)의 예측 0.48(실제 0.4836), 순서를 바꾸면 0.50,
 * 단위 방향 (3/5, 4/5)의 변화율 4.8, 기울기 길이 5와 −5, J=[[1,1],[3,2]], v=(0.01, −0.02)에서 Jv=(−0.01, −0.01)과 실제 (4.99, 5.9898),
 * 대각선 값 1/2, z=100x일 때 (0.04, 3), w=(2, −1)이면 wᵀJ=(−1, 0).
 * 질문 하나: 입력이 여럿이면 변화의 원인을 어떻게 나눌까?
 */
const ZOOM = { path: ["1권 이론", "변화율과 기울기", "기울기·야코비안"], origin: { x: 66, y: 99 } } as const;
type Slot = "bundle" | "p" | "q" | "r";
const POS: Record<Slot, readonly [number, number]> = { bundle: [C[0], R[0]], p: [C[1], R[0]], q: [C[1], R[1]], r: [C[0], R[1]] };
const N = (slot: Slot, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: slot, label, role, x: POS[slot][0], y: POS[slot][1], tone });
const B = (role: string, tone: ShortNode["tone"] = "base") => N("bundle", "숫자 묶음", role, tone);
const E = (spec: string): ShortEdge => {
  const [from, to] = spec.split(">");
  return { from, to };
};
const norm = (value: string) => value.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function scene(label: string, title: string, subtitle: string, nodes: readonly ShortNode[], edges: readonly string[], highlight: readonly Slot[], takeaway: string, narration: string): ShortScene {
  const list = edges.map(E);
  const last = list[list.length - 1];
  const text = norm(`${takeaway} ${narration}`);
  const mentions = nodes.map((node) => node.label).filter((name) => text.includes(norm(name)));
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges: list,
      pulses: [{ from: list[0].from, to: list[0].to, kind: "request" }, ...(last && last !== list[0] ? [{ from: last.from, to: last.to, kind: "payload" as const }] : [])],
      zoom: ZOOM,
      highlight,
    },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-gradients-jacobians",
  tag: "기울기·야코비안",
  question: "입력이 여럿이면 변화의 원인을 어떻게 나눌까?",
  scenes: [
    scene(
      "입력 둘",
      "(2, −1)을 넣으면 결과 1이 나온다",
      "1절 · 입력 둘, 결과 하나",
      [B("(2, −1)", "base"), N("p", "계산 f", "x²+3y", "accent"), N("q", "결과", "1", "accent")],
      ["bundle>p", "p>q"],
      ["p", "q"],
      "**숫자 묶음** (2, −1)이 **계산 f**를 지나 **결과** 1이 된다",
      "계산 f는 첫째 수를 제곱하고 둘째 수의 세 배를 더한다(가정). 숫자 묶음 (2, −1)을 넣으면 4−3=1이 결과다. 입력이 둘이라 결과가 달라질 때 어느 입력 때문인지 나눠 읽어야 한다.",
    ),
    scene(
      "하나씩",
      "한 입력만 0.01 움직이면 결과가 둘로 갈린다",
      "2절 · 같은 이동, 다른 변화",
      [B("(2, −1)", "base"), N("p", "x만 이동", "결과 1.0401", "accent"), N("q", "y만 이동", "결과 1.03", "accent")],
      ["bundle>p", "bundle>q"],
      ["p", "q"],
      "**x만 이동**하면 1.0401, **y만 이동**하면 1.03이다",
      "첫째 수만 2.01로 바꾸면 결과가 1.0401이고, 둘째 수만 −0.99로 바꾸면 1.03이다(가정). 같은 0.01만큼 움직여도 변화가 0.0401과 0.03으로 다르다. 변화의 원인을 나누려고 한 번에 한 입력만 움직인다.",
    ),
    scene(
      "비율",
      "변화를 이동으로 나누면 4와 3이 남는다",
      "3절 · 0.0401÷0.01과 0.03÷0.01",
      [B("(2, −1)", "base"), N("p", "x 쪽 비율", "4.01에서 4로", "accent"), N("q", "y 쪽 비율", "항상 3"), N("r", "함께 이동", "예측 0.48", "accent")],
      ["bundle>p", "bundle>q", "q>r"],
      ["p", "r"],
      "비율 4와 3에 이동 (0.06, 0.08)을 곱해 더하면 **예측** 0.48이다",
      "x 쪽 비율은 0.0401÷0.01=4.01이고 간격을 줄이면 4로 가까워진다. y 쪽 비율은 항상 3이다. 함께 이동 (0.06, 0.08)의 예측은 4×0.06+3×0.08=0.48이고 변화는 0.4836이라 조금 다르다.",
    ),
    scene(
      "모으기",
      "입력별 기여를 결과마다 한 번 더한다",
      "4절 · 0.24+0.24=0.48",
      [B("(0.06, 0.08)", "base"), N("p", "전달 배율", "4배와 3배", "accent"), N("q", "입력별 기여", "0.24와 0.24"), N("r", "한 결과", "0.48", "accent")],
      ["bundle>p", "p>q", "q>r"],
      ["q", "r"],
      "**입력별 기여** 0.24와 0.24가 **한 결과** 0.48로 모인다",
      "이동 (0.06, 0.08)은 현재 위치에서 4배와 3배로 전달되어 0.24와 0.24가 되고, 같은 결과 안에서 더하면 0.48이다. 결과가 둘이면 이런 묶음도 결과마다 따로 하나씩 생긴다.",
    ),
    scene(
      "조건",
      "순서와 길이와 위치를 맞춰야 비교가 된다",
      "5절 · 순서를 바꾸면 0.50",
      [B("(0.06, 0.08)", "base"), N("p", "순서 바꿈", "예측 0.50", "warn"), N("q", "두 배 이동", "예측도 두 배"), N("r", "결과별 행", "합 5, 곱 6", "accent")],
      ["bundle>p", "bundle>q", "q>r"],
      ["p", "r"],
      "**순서 바꿈**은 예측을 0.50으로 바꾸고 **결과별 행**은 따로 둔다",
      "0.06과 0.08의 순서를 바꾸면 예측이 4×0.08+3×0.06=0.50이 된다. 이동을 두 배로 하면 방향은 같아도 예측이 두 배라 길이를 맞춰야 한다. 합 5와 곱 6을 한 숫자로 합치면 각각 얼마나 변했는지 알 수 없다.",
    ),
    scene(
      "이름",
      "이미 한 일에 편미분, 기울기, 야코비안이라는 이름이 붙는다",
      "6절 · 용어와 표기",
      [B("(2, −1)", "base"), N("p", "편미분", "∂f/∂x=4", "accent"), N("q", "기울기", "∇f=(4, 3)", "accent"), N("r", "야코비안", "결과별 행", "accent")],
      ["bundle>p", "p>q", "q>r"],
      ["p", "q"],
      "**편미분**을 입력 순서로 모으면 **기울기**, 결과별로 쌓으면 **야코비안**이다",
      "나머지를 고정하고 하나만 움직인 비율이 편미분이다. 이를 입력 순서대로 모은 묶음이 기울기이고, 결과가 여럿이면 결과별 행으로 쌓은 표가 야코비안이다.",
    ),
    scene(
      "편미분",
      "다른 입력을 고정하면 4와 3이 남는다",
      "7절 · 4h+h²과 3h",
      [B("(2, −1)", "base"), N("p", "x만 h 이동", "4h+h²", "accent"), N("q", "y만 h 이동", "3h"), N("r", "기울기", "(4, 3)", "accent")],
      ["bundle>p", "bundle>q", "p>r"],
      ["p", "r"],
      "h로 나누고 h를 줄이면 4와 3이 남아 **기울기**가 (4, 3)이다",
      "y=−1을 고정하고 x를 h만큼 늘리면 변화가 4h+h²이라 비율은 4로 간다. x=2를 고정하고 y를 h만큼 늘리면 변화가 3h이므로 비율은 3이다. 입력 순서대로 모으면 기울기가 (4, 3)이다.",
    ),
    scene(
      "방향",
      "단위 방향 (3/5, 4/5)의 변화율은 4.8이고 최대는 5다",
      "8절 · 길이 1인 방향끼리 비교",
      [B("(2, −1)", "base"), N("p", "단위 방향", "(3/5, 4/5)", "accent"), N("q", "방향 변화율", "4.8", "accent"), N("r", "상한", "5, 반대 −5")],
      ["bundle>p", "p>q", "q>r"],
      ["p", "q"],
      "기울기와 **단위 방향**을 곱해 더하면 **방향 변화율**이 나온다",
      "(4, 3)과 (3/5, 4/5)를 곱해 더하면 12/5+12/5=4.8이다. 기울기 길이는 5이며, 기울기와 나란한 방향이 5, 반대 방향이 −5로 같은 길이의 방향 중 상한과 하한이다.",
    ),
    scene(
      "야코비안",
      "결과가 둘이면 표의 행마다 따로 합친다",
      "9절 · F=(x+y, xy)를 (2, 3)에서",
      [B("(2, 3)", "base"), N("p", "야코비안", "[[1,1],[3,2]]", "accent"), N("q", "예측", "(4.99, 5.99)", "accent"), N("r", "실제", "(4.99, 5.9898)")],
      ["bundle>p", "p>q", "q>r"],
      ["p", "q"],
      "**야코비안**에 v=(0.01, −0.02)를 곱하면 **예측** (4.99, 5.99)다",
      "합과 곱 둘을 내는 계산을 (2, 3)에서 보면 야코비안은 [[1,1],[3,2]]이다. v=(0.01, −0.02)를 행마다 곱해 더하면 Jv=(−0.01, −0.01)이고 예측은 (4.99, 5.99), 실제는 (4.99, 5.9898)이다.",
    ),
    scene(
      "원문",
      "원문의 식과 표기에 같은 숫자를 넣어 맞춘다",
      "10절 · 교재와 튜토리얼 대응",
      [B("(2, 3)", "base"), N("p", "방향미분 식", "24/5", "accent"), N("q", "m행 n열 표", "행 기울기", "accent"), N("r", "같은 v", "(−0.01, −0.01)")],
      ["bundle>p", "p>q", "q>r"],
      ["p", "q"],
      "원문 **m행 n열 표**에 같은 v를 넣으면 같은 값이 나온다",
      "OpenStax의 방향미분 식에 (4, 3)과 (3/5, 4/5)를 넣으면 24/5다. Parr와 Howard의 튜토리얼은 값 m개와 입력 n개를 m행 n열로 모으고, 같은 v를 넣으면 (−0.01, −0.01)이 다시 나온다.",
    ),
    scene(
      "한계",
      "좌표별 비율만으로는 부족하고 단위와 곱하는 방향을 맞춰야 한다",
      "11절 · 대각선, 단위 100배, JVP와 VJP",
      [B("(2, −1)", "base"), N("p", "대각선", "값 1/2", "warn"), N("q", "단위 100배", "(0.04, 3)", "warn"), N("r", "JVP·VJP", "wᵀJ=(−1, 0)", "accent")],
      ["bundle>p", "bundle>q", "q>r"],
      ["p", "q"],
      "**대각선**의 1/2과 **단위 100배**의 (0.04, 3)이 좌표별 비율만으로는 부족함을 보인다",
      "원점에서 두 좌표 방향의 변화율이 0이어도 대각선으로 접근하면 값이 1/2이라 연속조차 아니다. x를 z=100x로 적으면 기울기가 (0.04, 3)이 된다. JVP는 입력 변화를 앞으로 보내고 VJP는 w=(2, −1)에서 시작해 wᵀJ=(−1, 0)을 얻는다.",
    ),
  ],
};
