// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 partials, 장면 8 gradient-direction, 장면 9 jacobian, 장면 10 source, 장면 11 boundaries
import type { ShortEdge, ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/math-gradients-jacobians(1권 2부 5장 5.3절). 장 층(chapter:derivatives)의 "기울기·야코비안" 칸(C0·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(11개, 순서 그대로): 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names, 7 partials, 8 gradient-direction, 9 jacobian, 10 source, 11 boundaries.
 * 무대 틀: 주인공 "입력값"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있고 값은 (2, −1)이다(5.1절의 2, 5.2절의 3과 다르다).
 * 9절 이후 결과가 둘인 둘째 사례 F(x,y)=(x+y, xy)는 입력이 (2, 3)이므로 9절과 10절 장면에서 묶음의 값이 (2, 3)으로 바뀐다.
 * 숫자는 모두 글에 있는 값이다: f=x²+3y, 결과 1, 1.0401과 1.03, 비율 4와 3, 이동 (0.06, 0.08)의 예측 0.48(실제 0.4836), 순서를 바꾸면 0.50,
 * 단위 방향 (3/5, 4/5)의 변화율 4.8, 기울기 길이 5와 −5, J=[[1,1],[3,2]], v=(0.01, −0.02)에서 Jv=(−0.01, −0.01)과 실제 (4.99, 5.9898),
 * 대각선 값 1/2, z=100x일 때 (0.04, 3), w=(2, −1)이면 wᵀJ=(−1, 0).
 * 질문 하나: 입력이 여럿이면 변화의 원인을 어떻게 나눌까?
 */
const ZOOM = { path: ["1권 이론", "변화율과 기울기", "기울기·야코비안"], origin: { x: 66, y: 99 } } as const;
type Slot = "bundle" | "p" | "q" | "r";
const POS: Record<Slot, readonly [number, number]> = { bundle: [C[0], R[0]], p: [C[1], R[0]], q: [C[1], R[1]], r: [C[0], R[1]] };
const N = (id: Slot, label: string, role: string, tone: ShortNode["tone"] = "base", slot: Slot = id): ShortNode => ({ id, label, role, x: POS[slot][0], y: POS[slot][1], tone });
const B = (role: string, tone: ShortNode["tone"] = "base") => N("bundle", "입력값", role, tone);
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
      "**입력값** (2, −1)이 **계산 f**를 지나 **결과** 1이 된다",
      "계산 f는 첫째 수를 제곱하고 둘째 수의 세 배를 더한다(가정). 입력값 (2, −1)을 넣으면 4−3=1이 결과다. 입력이 둘이라 결과가 달라질 때 어느 입력 때문인지 나눠 읽어야 한다.",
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
      "입력을 하나씩 움직여 두 변화율을 구한다",
      "3절 · 0.0401÷0.01과 0.03÷0.01",
      [B("(2, −1)", "base"), N("p", "x 쪽 비율", "4.01에서 4로", "accent"), N("r", "y 쪽 비율", "항상 3"), N("q", "함께 이동", "변화 예측 0.48", "accent")],
      ["bundle>p", "bundle>r", "p>q", "r>q"],
      ["p", "q", "r"],
      "비율 4와 3에 0.06과 0.08을 각각 곱해 더하면 **변화 예측**은 0.48이다",
      "x 쪽 비율은 0.0401÷0.01=4.01이고 간격을 줄이면 4로 가까워진다. y 쪽 비율은 항상 3이다. 함께 이동 (0.06, 0.08)의 예측은 4×0.06+3×0.08=0.48이고 변화는 0.4836이라 조금 다르다.",
    ),
    scene(
      "모으기",
      "두 입력이 각각 0.24씩 보탤 것으로 예상한다",
      "4절 · (2, −1)에서 x를 0.06, y를 0.08 늘린다",
      [N("bundle", "이동량", "(0.06, 0.08)", "accent"), N("p", "전달 배율", "4배와 3배"), N("q", "입력별 기여", "0.24와 0.24"), N("r", "변화 예측", "0.48", "accent")],
      ["bundle>p", "p>q", "q>r"],
      ["q", "r"],
      "**입력별 기여**의 합은 0.48이다. 실제로는 0.4836만큼 늘어난다",
      "이동량의 각 성분에 전달 배율을 곱한다. x 쪽은 4×0.06=0.24이고 y 쪽은 3×0.08=0.24다. 둘을 더한 변화 예측은 0.48이다. 실제 증가량은 0.4836이다. 출력이 여럿이면 출력마다 입력별 기여를 따로 합친다.",
    ),
    scene(
      "조건",
      "같은 거리만큼 움직여도 방향에 따라 변화량이 달라진다",
      "5절 · 출발점은 (2, −1)로 고정한다",
      [N("bundle", "이동량", "(0.06, 0.08)", "accent"), N("p", "원래 순서", "변화 예측 0.48"), N("r", "순서 바꿈", "(0.08, 0.06)"), N("q", "바뀐 순서", "변화 예측 0.50", "accent")],
      ["bundle>p", "bundle>r", "r>q"],
      ["p", "q"],
      "**원래 순서**에서는 0.48, 순서를 바꾸면 4×0.08+3×0.06=0.50만큼 늘어날 것으로 본다",
      "원래 순서에서 이동량은 (0.06, 0.08)이다. 두 수의 순서를 바꾸면 같은 길이로 움직여도 예측한 증가량은 0.50이다. 두 수를 모두 두 배로 늘리면 예측한 증가량도 두 배다. 뒤에서 (2,3)의 합 5와 곱 6을 다룰 때는 두 값이 얼마나 달라지는지 각각 구한다.",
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
      // 두 좌표에서 구한 비율이 선을 교차하지 않고 오른쪽 아래 기울기 칸에 함께 도착한다.
      [B("(2, −1)", "base"), N("p", "x만 h 이동", "4h+h²", "accent"), N("q", "y만 h 이동", "3h", "accent", "r"), N("r", "기울기", "(4, 3)", "accent", "q")],
      ["bundle>p", "bundle>q", "p>r", "q>r"],
      ["p", "q", "r"],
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
      "합과 곱의 원래 값 (5, 6)에 예상 변화량을 더한다",
      "9절 · 이번에는 (2, 3)에서 v=(0.01, −0.02)만큼 움직인다",
      [B("(2, 3)", "base"), N("p", "야코비안", "[[1,1],[3,2]]", "accent"), N("q", "변화 예측 Jv", "(−0.01, −0.01)"), N("r", "새 값 예측", "(4.99, 5.99)", "accent")],
      ["bundle>p", "p>q", "q>r"],
      ["q", "r"],
      "**새 값 예측**은 (4.99, 5.99)이고 실제 값은 (4.99, 5.9898)이다",
      "x+y와 xy를 계산하는 새 예다. 입력값 (2,3)에서 야코비안의 각 행과 이동 벡터 v를 내적하면 변화 예측 Jv는 (−0.01, −0.01)이다. 이 두 값을 원래 합과 곱에 각각 더해야 새 값 예측 (4.99, 5.99)가 나온다.",
    ),
    scene(
      "원문",
      "결과가 하나인 예와 둘인 예를 교재 식으로 확인한다",
      "10절 · 위는 (2, −1)에서, 아래는 (2, 3)에서 계산한다",
      [B("(2, −1)", "base"), N("p", "방향미분 식", "결과 24/5", "accent"), N("r", "입력 변화 v", "(0.01, −0.02)"), N("q", "출력 변화 Jv", "(−0.01, −0.01)", "accent")],
      ["bundle>p", "r>q"],
      ["p", "q"],
      "입력이 n개이고 결과가 m개라면 m행 n열 표에 **입력 변화 v**를 곱한다",
      "위쪽은 OpenStax의 방향미분 식에 (4,3)과 (3/5,4/5)를 넣어 24/5를 얻은 예다. 아래쪽은 Parr와 Howard의 튜토리얼처럼 결과마다 한 행을 쓰는 예다. (2,3)에서 입력 변화 v=(0.01,−0.02)를 넣으면 계산한 출력 변화 Jv는 (−0.01,−0.01)이다.",
    ),
    scene(
      "한계",
      "대각선으로 접근하는 예와 표를 거꾸로 읽는 예를 구별한다",
      "11절 · 위는 원점 주변, 아래는 합과 곱의 표다",
      [N("bundle", "원점의 값", "0", "accent"), N("p", "대각선", "원점 밖에서 1/2", "warn"), N("r", "출력 쪽 가중치", "w=(2, −1)"), N("q", "역방향 곱", "wᵀJ=(−1, 0)", "accent")],
      ["bundle>p", "r>q"],
      ["p", "q"],
      "(2,−1)에서 x²+3y를 계산할 때 z=100x로 쓰면 **기울기**는 (4,3)에서 (0.04,3)으로 바뀐다",
      "위쪽은 원점의 값이 0인데도 대각선을 따라 다가가면 값이 계속 1/2인 예다. 아래쪽은 합과 곱의 표다. JVP는 입력 변화를 앞으로 보내고, VJP는 출력 쪽 가중치 w=(2,−1)에서 시작해 역방향 곱 wᵀJ=(−1,0)을 구한다.",
    ),
  ],
};
