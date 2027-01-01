import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 7개(black-box, case, picture, need, names, derivative, source 절). 나머지 절은 절 전체를 보이는 기존 Viz를 h2 바로 아래로 올렸다.
 * 값은 모두 본문에 있는 것이다: x²의 3과 3.1(9, 9.61, 0.61, 0.1, 6.1), 옆 값 4·3.1·3.01의 7·6.1·6.01과 2.9·2.99의 5.9·5.99, 극한 6,
 * 2→7→49와 2.01→7.03→49.4209(가정), 6h+h², 6+h, (x²−1)/(x−1)의 1.99·2.01과 극한 2(가정),
 * OpenStax 식 (3.2)·(3.4)·(3.17)의 대입(Q=6.1, 극한 6, f′(7)=14, g′(2)=3, 42)과 Parr·Howard, MIT 18.01SC.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const D = (nodes: ShortNode[], edges: [string, string][], highlight: string[], pulse?: [string, string]): ShortDiagram => ({
  nodes,
  edges: edges.map(([from, to]) => ({ from, to })),
  pulses: pulse ? [{ from: pulse[0], to: pulse[1], kind: "request" }] : undefined,
  highlight,
});
const A0: [number, number] = [C[0], R[0]];
const A1: [number, number] = [C[1], R[0]];
const B1: [number, number] = [C[1], R[1]];
const B0: [number, number] = [C[0], R[1]];

export const BLACKBOX_HEAD_SHORT: ShortExplainerSpec = {
  id: "dgr-head-blackbox",
  tag: "입력과 출력",
  question: "3과 3.1을 넣으면 결과 차이를 어떻게 읽을까?",
  scenes: [
    {
      label: "제곱",
      title: "숫자 하나를 받아 제곱해 돌려주는 장치에 3을 넣는다",
      subtitle: "2절 · 확인 지점 하나",
      diagram: D([N("in", "넣는 값", "3", ...A0, "accent"), N("rule", "제곱 장치", "받아서 제곱", ...A1, "accent"), N("out", "결과", "9", ...B1)], [["in", "rule"], ["rule", "out"]], ["rule"], ["in", "rule"]),
      takeaway: "**제곱 장치**에 3을 넣으면 결과 9가 나온다",
      narration: "숫자 하나를 받아 제곱해서 돌려주는 제곱 장치에 3을 넣으면 결과는 9다. 이 입력을 확인 지점으로 삼아 바로 옆 값을 하나 더 넣어 본다.",
      mentions: ["제곱 장치", "결과"],
    },
    {
      label: "옆 값",
      title: "시작값을 0.1 늘렸더니 결과가 0.61 늘었다",
      subtitle: "2절 · 3.1을 확인 지점으로 고른다(가정)",
      diagram: D(
        [N("in", "넣는 값", "3 → 3.1", ...A0, "accent"), N("rule", "제곱 장치", "받아서 제곱", ...A1), N("out", "결과", "9 → 9.61", ...B1), N("diff", "결과 차이", "0.61", ...B0, "accent")],
        [["in", "rule"], ["rule", "out"], ["out", "diff"]],
        ["diff"],
      ),
      takeaway: "**넣는 값**을 0.1 늘리자 **결과 차이**가 0.61 생겼다",
      narration: "넣는 값을 3에서 3.1로 옮기면 결과는 9에서 9.61이 되어 결과 차이는 0.61이다. 이 두 입력은 확인 지점으로 고른 값이다(가정).",
      mentions: ["넣는 값", "결과 차이"],
    },
    {
      label: "같은 기준",
      title: "결과 차이를 입력 차이로 나누면 6.1이 된다",
      subtitle: "2절 · 0.61÷0.1",
      diagram: D(
        [N("in", "넣는 값", "3 → 3.1", ...A0), N("diff", "결과 차이", "0.61", ...A1), N("gap", "입력 차이", "0.1", ...B1), N("rate", "같은 기준", "0.61÷0.1=6.1", ...B0, "accent")],
        [["in", "gap"], ["diff", "rate"], ["gap", "rate"]],
        ["gap", "rate"],
        ["diff", "rate"],
      ),
      takeaway: "**결과 차이**를 **입력 차이**로 나눈 **같은 기준**의 값이 6.1이다",
      narration: "결과 차이 0.61만으로는 입력을 0.1 움직였는지 1 움직였는지에 따라 뜻이 달라져 비교하기 어렵다. 입력 차이 0.1로 나누면 0.61/0.1=6.1이라는 같은 기준의 값이 된다.",
      mentions: ["결과 차이", "입력 차이", "같은 기준"],
    },
    {
      label: "구간 요약",
      title: "6.1은 3에서 3.1까지 구간 전체를 요약한 값이다",
      subtitle: "2절 · 더 줄여야 3 근처가 보인다",
      diagram: D(
        [N("in", "넣는 값", "3 → 3.1", ...A0), N("rate", "같은 기준", "6.1", ...A1), N("span", "구간 전체", "3에서 3.1까지", ...B1, "warn"), N("narrow", "더 작은 폭", "3 근처를 보려면", ...B0, "accent")],
        [["in", "rate"], ["rate", "span"], ["span", "narrow"]],
        ["span", "narrow"],
      ),
      takeaway: "**구간 전체**의 값이라 3 근처를 알려면 **더 작은 폭**이 필요하다",
      narration: "같은 기준의 값 6.1은 3에서 3.1까지 움직인 구간 전체를 요약한다. 정확히 3 근처의 값을 알려면 움직이는 폭을 더 줄여야 한다.",
      mentions: ["같은 기준", "구간 전체", "더 작은 폭"],
    },
  ],
};

export const CASE_HEAD_SHORT: ShortExplainerSpec = {
  id: "dgr-head-case",
  tag: "간격 줄이기",
  question: "옆 값을 줄이면 비율은 어디로 모일까?",
  scenes: [
    {
      label: "오른쪽",
      title: "옆 값을 4, 3.1, 3.01로 옮기면 7, 6.1, 6.01이 나온다",
      subtitle: "3절 · 기준값 3을 고정한다(가정)",
      diagram: D([N("base", "기준값", "3 고정", ...A0, "accent"), N("side", "오른쪽 옆 값", "4, 3.1, 3.01", ...A1), N("right", "오른쪽 비율", "7, 6.1, 6.01", ...B1, "accent")], [["base", "side"], ["side", "right"]], ["right"], ["base", "side"]),
      takeaway: "**오른쪽 옆 값**이 가까워질수록 **오른쪽 비율**이 7, 6.1, 6.01이다",
      narration: "기준값 3은 그대로 두고 오른쪽 옆 값을 4, 3.1, 3.01로 옮기면 제곱한 결과는 16, 9.61, 9.0601이다. 기준 결과 9를 빼고 입력 간격 1, 0.1, 0.01로 나누면 오른쪽 비율이 7, 6.1, 6.01이 된다.",
      mentions: ["기준값", "오른쪽 옆 값", "오른쪽 비율"],
    },
    {
      label: "왼쪽",
      title: "옆 값을 2.9, 2.99로 잡으면 5.9, 5.99가 나온다",
      subtitle: "3절 · 왼쪽에서도 같은 계산",
      diagram: D(
        [N("base", "기준값", "3 고정", ...A0), N("right", "오른쪽 비율", "7, 6.1, 6.01", ...A1), N("left", "왼쪽 비율", "5.9, 5.99", ...B1, "accent")],
        [["base", "right"], ["base", "left"]],
        ["left"],
        ["base", "left"],
      ),
      takeaway: "**기준값** 왼쪽에서도 **왼쪽 비율**이 5.9, 5.99로 6에 다가간다",
      narration: "옆 값을 2.9, 2.99로 잡으면 같은 계산으로 왼쪽 비율 5.9, 5.99를 얻는다(가정). 오른쪽 비율이 6에 가까워진다는 사실만으로 양쪽의 행동이 같다고 단정하지는 않는다.",
      mentions: ["기준값", "오른쪽 비율", "왼쪽 비율"],
    },
    {
      label: "모임",
      title: "간격을 줄일수록 양쪽 비율이 6에 가까워진다",
      subtitle: "3절 · 7, 6.1, 6.01과 5.9, 5.99",
      diagram: D(
        [N("right", "오른쪽 비율", "7, 6.1, 6.01", ...A0), N("left", "왼쪽 비율", "5.9, 5.99", ...A1), N("meet", "모이는 값", "6", ...B1, "accent")],
        [["right", "meet"], ["left", "meet"]],
        ["meet"],
        ["right", "meet"],
      ),
      takeaway: "**오른쪽 비율**과 **왼쪽 비율**이 모두 **모이는 값** 6을 향한다",
      narration: "양쪽에서 간격을 줄일수록 비율은 6에 가까워진다. 오른쪽에서는 7, 6.1, 6.01로 내려오고 왼쪽에서는 5.9, 5.99로 올라온다.",
      mentions: ["오른쪽 비율", "왼쪽 비율", "모이는 값"],
    },
    {
      label: "두 번 계산",
      title: "2→7→49에서 시작값을 2.01로 늘리면 7.03을 지나 49.4209가 된다",
      subtitle: "3절 · 계산이 두 번 이어지면 변화도 두 번 거친다(가정)",
      diagram: D(
        [N("right", "시작값", "2 → 2.01", ...A0, "accent"), N("left", "중간값", "7 → 7.03", ...A1), N("meet", "마지막 값", "49 → 49.4209", ...B1), N("change", "변화량", "0.03, 0.4209", ...B0, "accent")],
        [["right", "left"], ["left", "meet"], ["meet", "change"]],
        ["change"],
        ["right", "left"],
      ),
      takeaway: "**시작값**의 변화 0.01이 **중간값**에서 0.03, **마지막 값**에서 0.4209가 된다",
      narration: "앞 글의 2→7→49를 다시 쓰고 시작값만 2.01로 늘리면 2.01→7.03→49.4209다(가정). 처음의 변화량 0.01이 중간값에서 0.03으로 바뀌고 마지막 값에서는 0.4209가 된다.",
      mentions: ["시작값", "중간값", "마지막 값", "변화량"],
    },
  ],
};

export const PICTURE_HEAD_SHORT: ShortExplainerSpec = {
  id: "dgr-head-picture",
  tag: "변화율 구하는 순서",
  question: "두 결과를 비교한 뒤 간격은 어떻게 줄일까?",
  scenes: [
    {
      label: "출력 차이",
      title: "얼마나 달라졌나: 9.61−9=0.61",
      subtitle: "4절 · 두 결과를 뺀다",
      diagram: D([N("base", "기준 결과", "9", ...A0), N("near", "옆 결과", "9.61", ...A1), N("dout", "출력 차이", "9.61−9=0.61", ...B1, "accent")], [["base", "dout"], ["near", "dout"]], ["dout"], ["near", "dout"]),
      takeaway: "**기준 결과** 9와 **옆 결과** 9.61을 빼면 **출력 차이**가 0.61이다",
      narration: "가까운 두 입력의 결과를 비교하는 첫 질문은 얼마나 달라졌느냐다. 기준 결과 9에서 옆 결과 9.61을 빼면 출력 차이 0.61이 남는다.",
      mentions: ["기준 결과", "옆 결과", "출력 차이"],
    },
    {
      label: "입력 간격",
      title: "얼마나 움직였나: 3.1−3=0.1",
      subtitle: "4절 · 입력도 뺀다",
      diagram: D(
        [N("base", "기준 결과", "9", ...A0), N("dout", "출력 차이", "0.61", ...A1), N("din", "입력 간격", "3.1−3=0.1", ...B1, "accent")],
        [["base", "dout"], ["dout", "din"]],
        ["din"],
        ["dout", "din"],
      ),
      takeaway: "결과를 얼마나 바꾸려고 **입력 간격** 0.1만큼 움직였는지도 잰다",
      narration: "출력 차이 0.61은 입력을 얼마나 움직였는지 알아야 해석할 수 있다. 입력도 3.1−3=0.1로 빼서 입력 간격을 구한다.",
      mentions: ["출력 차이", "입력 간격"],
    },
    {
      label: "같은 기준",
      title: "같은 기준으로 바꾸면 0.61/0.1=6.1이다",
      subtitle: "4절 · 나눗셈",
      diagram: D(
        [N("dout", "출력 차이", "0.61", ...A0), N("din", "입력 간격", "0.1", ...A1), N("rate", "같은 기준", "0.61/0.1=6.1", ...B1, "accent")],
        [["dout", "rate"], ["din", "rate"]],
        ["rate"],
        ["dout", "rate"],
      ),
      takeaway: "**출력 차이**를 **입력 간격**으로 나눈 **같은 기준**의 값이 6.1이다",
      narration: "출력 차이를 입력 간격으로 나누면 입력 1만큼당 얼마나 달라지는지가 된다. 같은 절차는 더 작은 간격에도 그대로 쓴다.",
      mentions: ["출력 차이", "입력 간격", "같은 기준"],
    },
    {
      label: "줄이기",
      title: "점 사이의 거리만 줄이고 비교는 그대로 둔다",
      subtitle: "4절 · 처음부터 0으로 두면 0/0",
      diagram: D(
        [N("rate", "같은 기준", "6.1", ...A0), N("shrink", "간격 줄이기", "점 사이 거리", ...A1, "accent"), N("zero", "처음부터 0", "차이도 0이라 0/0", ...B1, "warn")],
        [["rate", "shrink"], ["shrink", "zero"]],
        ["shrink", "zero"],
        ["rate", "shrink"],
      ),
      takeaway: "**간격 줄이기**는 점 사이 거리만 줄이고 **처음부터 0**으로 두지는 않는다",
      narration: "가까운 두 점의 비교는 그대로 두고 점 사이의 거리만 줄인다. 간격을 처음부터 0으로 두면 차이도 0이 되어 0/0을 계산해야 한다. 그래서 같은 기준의 값을 만든 뒤에 간격을 줄여 간다.",
      mentions: ["같은 기준", "간격 줄이기", "처음부터 0"],
    },
  ],
};

export const NEED_HEAD_SHORT: ShortExplainerSpec = {
  id: "dgr-head-need",
  tag: "왜 필요한가",
  question: "왜 빼고, 나누고, 간격을 줄일까?",
  scenes: [
    {
      label: "빼기",
      title: "9를 빼면 현재 크기가 지워지고 이동이 만든 변화만 남는다",
      subtitle: "5절 · 9와 9.61",
      diagram: D([N("both", "두 결과", "9와 9.61", ...A0), N("sub", "빼기", "현재 크기를 지움", ...A1, "accent"), N("only", "변화만", "0.61", ...B1)], [["both", "sub"], ["sub", "only"]], ["sub", "only"], ["both", "sub"]),
      takeaway: "**빼기**는 현재 크기를 지우고 **변화만** 0.61로 남긴다",
      narration: "두 결과 9와 9.61에서 9를 빼는 것은 현재 크기를 지우고 이동이 만든 변화만 남기려는 것이다. 값 자체와 변화는 다른 정보다.",
      mentions: ["두 결과", "빼기", "변화만"],
    },
    {
      label: "나누기",
      title: "0.1로 나누면 다른 이동 폭과도 같은 기준으로 견줄 수 있다",
      subtitle: "5절 · 6.1은 아직 구간 평균",
      diagram: D(
        [N("only", "변화만", "0.61", ...A0), N("div", "나누기", "0.1로 나눔", ...A1, "accent"), N("avg", "구간 평균", "6.1", ...B1, "warn")],
        [["only", "div"], ["div", "avg"]],
        ["div", "avg"],
        ["only", "div"],
      ),
      takeaway: "**나누기**로 얻은 6.1은 짧은 구간 전체의 **구간 평균**이다",
      narration: "변화만 남긴 0.61을 이동 폭 0.1로 나누면 다른 폭의 이동과도 같은 기준으로 견줄 수 있다. 이 상태의 6.1은 아직 짧은 구간 전체의 평균이다.",
      mentions: ["변화만", "나누기", "구간 평균"],
    },
    {
      label: "한 점",
      title: "간격을 줄이면 평균 6.1이 한 점 주변의 6으로 바뀐다",
      subtitle: "5절 · 2초 동안 6m이면 평균 3m/s(가정)",
      diagram: D(
        [N("avg", "구간 평균", "6.1", ...A0), N("shrink", "간격 줄이기", "한 점의 성질로", ...A1, "accent"), N("point", "한 점 주변", "6", ...B1, "accent")],
        [["avg", "shrink"], ["shrink", "point"]],
        ["shrink", "point"],
        ["avg", "shrink"],
      ),
      takeaway: "**간격 줄이기**가 **구간 평균**을 **한 점 주변**의 6으로 바꾼다",
      narration: "자동차가 2초 동안 6m 움직였다는 관찰은 평균 3m/s일 뿐이고 매 순간 3m/s였다는 뜻은 아니다(가정). 구간 평균 6.1과 한 점 주변의 6을 구별하는 이유도 같다.",
      mentions: ["구간 평균", "간격 줄이기", "한 점 주변"],
    },
    {
      label: "고정",
      title: "기준값 3은 고정하고, 두 번 계산에서는 중간값 7을 쓴다",
      subtitle: "5절 · 위치가 바뀌면 비율도 달라진다",
      diagram: D(
        [N("avg", "기준값", "3 고정", ...A0, "accent"), N("shrink", "옆 값", "움직이는 쪽", ...A1), N("point", "처음 입력", "2", ...B1), N("mid", "중간값", "제곱이 받는 7", ...B0, "warn")],
        [["avg", "shrink"], ["point", "mid"]],
        ["avg", "mid"],
        ["avg", "shrink"],
      ),
      takeaway: "**기준값**은 고정하고 이어진 계산은 **중간값**의 위치에서 잰다",
      narration: "기준점과 옆 점을 함께 바꾸면 서로 다른 위치의 비율을 견주게 되므로 기준값 3은 두고 옆 값만 움직인다. 처음 입력은 2지만 제곱하는 쪽이 받는 값은 7이라서 각 계산이 실제로 받은 위치에서 비율을 구해야 한다.",
      mentions: ["기준값", "옆 값", "처음 입력", "중간값"],
    },
  ],
};

export const NAMES_HEAD_SHORT: ShortExplainerSpec = {
  id: "dgr-head-names",
  tag: "이름 붙이기",
  question: "이미 한 계산에는 어떤 이름이 붙을까?",
  scenes: [
    {
      label: "차분몫",
      title: "입력 차이로 출력 차이를 나눈 값은 차분몫이다",
      subtitle: "6절 · 두 점 사이의 평균 변화율",
      diagram: D([N("pts", "두 점", "3과 3.1", ...A0), N("did", "나눗셈", "출력÷입력 차이", ...A1), N("dq", "차분몫", "구간 평균 6.1", ...B1, "accent")], [["pts", "did"], ["did", "dq"]], ["dq"], ["pts", "did"]),
      takeaway: "**두 점**의 출력 차이를 입력 차이로 나눈 값이 **차분몫**이다",
      narration: "두 점 3과 3.1에서 입력 차이로 출력 차이를 나눈 값은 차분몫(difference quotient)이다. 두 점 사이의 평균 변화율이고 여기서는 6.1이다.",
      mentions: ["두 점", "차분몫"],
    },
    {
      label: "극한",
      title: "간격을 줄일 때 모이는 값을 보는 일이 극한이다",
      subtitle: "6절 · h가 0에 가까워질 때",
      diagram: D([N("pts", "차분몫", "구간 평균 6.1", ...A0), N("did", "간격 h", "0 쪽으로 줄임", ...A1), N("dq", "극한", "h→0", ...B1, "accent")], [["pts", "did"], ["did", "dq"]], ["dq"], ["did", "dq"]),
      takeaway: "**간격 h**를 줄일 때 **차분몫**이 모이는 곳이 **극한**이다",
      narration: "간격 h를 줄일 때 차분몫이 모이는 값을 보는 일이 극한(limit)이고 표기는 h→0이다. h가 0에 가까워질 때의 행동을 묻는다.",
      mentions: ["간격 h", "차분몫", "극한"],
    },
    {
      label: "미분계수",
      title: "양쪽 비율이 같은 값에 모이면 미분계수 f′(3)=6이다",
      subtitle: "6절 · 한 점 주변의 변화율",
      diagram: D(
        [N("pts", "극한", "h→0", ...A0), N("did", "미분계수", "f′(3)=6", ...A1, "accent"), N("dq", "도함수", "f′(x)=2x", ...B1)],
        [["pts", "did"], ["did", "dq"]],
        ["did", "dq"],
        ["pts", "did"],
      ),
      takeaway: "**극한**이 모인 값이 **미분계수**이고 각 x에 짝지으면 **도함수**다",
      narration: "양쪽 비율이 같은 값에 모이면 그 값이 한 점 주변의 변화율인 미분계수(derivative)다. f′(3)=6은 x=3에서의 미분계수이고 각 x에 미분계수를 짝지은 f′(x)=2x는 도함수다.",
      mentions: ["극한", "미분계수", "도함수"],
    },
    {
      label: "선형 근사",
      title: "변화율로 가까운 결과를 예상하는 것이 국소 선형 근사다",
      subtitle: "6절 · 현재 값에 1차 변화 예측을 더함",
      diagram: D(
        [N("pts", "미분계수", "f′(3)=6", ...A0), N("did", "선형 근사", "현재 값+1차 예측", ...A1, "accent"), N("dq", "가까운 결과", "예상", ...B1)],
        [["pts", "did"], ["did", "dq"]],
        ["did", "dq"],
        ["pts", "did"],
      ),
      takeaway: "**미분계수**를 쓰면 **선형 근사**로 **가까운 결과**를 예상한다",
      narration: "미분계수로 가까운 결과를 예상하는 방법이 국소 선형 근사다. 현재 값에 1차 변화 예측을 더해 가까운 결과를 어림한다.",
      mentions: ["미분계수", "선형 근사", "가까운 결과"],
    },
    {
      label: "연쇄법칙",
      title: "연결된 전달 비율을 곱하는 것이 연쇄법칙이다",
      subtitle: "6절 · 같은 변화가 연속 단계를 거친 결과",
      diagram: D(
        [N("pts", "미분계수", "f′(3)=6", ...A0), N("did", "연쇄법칙", "전달 비율을 곱함", ...A1, "accent"), N("dq", "이어진 변화", "비율의 곱", ...B1)],
        [["pts", "did"], ["did", "dq"]],
        ["did", "dq"],
        ["pts", "did"],
      ),
      takeaway: "**연쇄법칙**은 **이어진 변화**의 전달 비율을 곱한다",
      narration: "같은 변화가 이어진 변화로 두 번 지나가면 연결된 전달 비율을 곱하는 것이 연쇄법칙(chain rule)이다. 앞의 미분계수가 한 번의 계산에 대한 비율이었다면 이 법칙은 여러 번의 비율을 하나로 잇는다.",
      mentions: ["미분계수", "연쇄법칙", "이어진 변화"],
    },
  ],
};

export const DERIVATIVE_HEAD_SHORT: ShortExplainerSpec = {
  id: "dgr-head-derivative",
  tag: "6+h",
  question: "(3+h)²−9를 정리하면 무엇이 남을까?",
  scenes: [
    {
      label: "전개",
      title: "(3+h)²−9를 전개하면 6h+h²이다",
      subtitle: "7절 · x=3에서의 변화량",
      diagram: D([N("base", "기준", "x=3, 값 9", ...A0), N("moved", "이동한 값", "(3+h)²", ...A1), N("amount", "변화량", "6h+h²", ...B1, "accent")], [["base", "moved"], ["moved", "amount"]], ["amount"], ["base", "moved"]),
      takeaway: "**이동한 값**에서 **기준**을 뺀 **변화량**이 6h+h²이다",
      narration: "x=3에서 f(3+h)−f(3)은 이동한 값 (3+h)²에서 기준 9를 뺀 (3+h)²−9이고, 전개해 정리하면 6h+h²이다. 기준 9에서 출발한 이동이 만든 변화만 남는다.",
      mentions: ["기준", "이동한 값", "변화량"],
    },
    {
      label: "나누기",
      title: "h≠0일 때 h로 나누면 6+h가 남는다",
      subtitle: "7절 · 입력 1단위당 변화",
      diagram: D(
        [N("amount", "변화량", "6h+h²", ...A0), N("divide", "h로 나눔", "h≠0일 때", ...A1, "accent"), N("rest", "남은 식", "6+h", ...B1, "accent")],
        [["amount", "divide"], ["divide", "rest"]],
        ["divide", "rest"],
        ["amount", "divide"],
      ),
      takeaway: "**h로 나눔**을 거치면 **남은 식**이 6+h다",
      narration: "h가 0이 아닐 때 변화량 6h+h²을 h로 나누면 6+h가 된다. 이 식에 간격을 넣으면 앞에서 구한 값이 그대로 나온다.",
      mentions: ["변화량", "h로 나눔", "남은 식"],
    },
    {
      label: "오른쪽",
      title: "h=1, 0.1, 0.01이면 7, 6.1, 6.01이다",
      subtitle: "7절 · 오른쪽 간격",
      diagram: D([N("rest", "남은 식", "6+h", ...A0), N("pos", "양의 h", "1, 0.1, 0.01", ...A1, "accent"), N("rvals", "오른쪽 값", "7, 6.1, 6.01", ...B1)], [["rest", "pos"], ["pos", "rvals"]], ["pos", "rvals"], ["rest", "pos"]),
      takeaway: "**양의 h**를 넣으면 **오른쪽 값**이 7, 6.1, 6.01이다",
      narration: "남은 식 6+h에 h=1, 0.1, 0.01을 넣으면 앞 절에서 얻은 7, 6.1, 6.01이 그대로 나온다.",
      mentions: ["남은 식", "양의 h", "오른쪽 값"],
    },
    {
      label: "양쪽",
      title: "h=−0.1, −0.01이면 5.9, 5.99이고 양쪽 극한은 6이다",
      subtitle: "7절 · f′(3)=6",
      diagram: D(
        [N("rvals", "오른쪽 값", "7, 6.1, 6.01", ...A0), N("lvals", "왼쪽 값", "5.9, 5.99", ...A1), N("both", "양쪽 극한", "6, f′(3)=6", ...B1, "accent")],
        [["rvals", "both"], ["lvals", "both"]],
        ["lvals", "both"],
        ["lvals", "both"],
      ),
      takeaway: "**오른쪽 값**과 **왼쪽 값**이 같은 6으로 모이니 **양쪽 극한**이 6이다",
      narration: "h가 −0.1, −0.01이면 값은 5.9, 5.99다. 오른쪽 값과 왼쪽 값이 같은 6으로 모이므로 양쪽 극한이 같고 f′(3)=6이다.",
      mentions: ["오른쪽 값", "왼쪽 값", "양쪽 극한"],
    },
    {
      label: "빠진 점",
      title: "(x²−1)/(x−1)은 x=1에서 정의되지 않아도 극한은 2다",
      subtitle: "7절 · x가 1에 가까워지면 x+1은 2에 가까워진다",
      diagram: D(
        [N("rvals", "정의 안 된 점", "x=1, 0/0", ...A0, "warn"), N("lvals", "주변 값", "0.99에서 1.99", ...A1), N("both", "반대쪽 값", "1.01에서 2.01", ...B1), N("lim2", "극한", "2", ...B0, "accent")],
        [["rvals", "lvals"], ["lvals", "lim2"], ["both", "lim2"]],
        ["lim2"],
        ["lvals", "lim2"],
      ),
      takeaway: "x≠1이면 식이 x+1로 정리되므로 x가 1에 가까워질 때 **극한**은 2다",
      narration: "함숫값이 정의 안 된 점 x=1의 양쪽에서 주변 값을 하나씩 구한다(가정). x=0.99에서 1.99이고, 반대쪽 값은 x=1.01에서 2.01이다. 두 값만으로 극한을 정할 수는 없다. x≠1이면 식이 항상 x+1로 정리되므로 어느 쪽에서 1에 가까워져도 극한은 2다. 약분해도 원래 식은 x=1에서 정의되지 않는다.",
      mentions: ["정의 안 된 점", "주변 값", "반대쪽 값", "극한"],
    },
  ],
};

export const SOURCE_HEAD_SHORT: ShortExplainerSpec = {
  id: "dgr-head-source",
  tag: "원문 대응",
  question: "교재 식에 우리 숫자를 넣으면 어디에 들어갈까?",
  scenes: [
    {
      label: "식 (3.2)",
      title: "원문 Q=[f(a+h)−f(a)]/h에 a=3, h=0.1을 넣으면 6.1이다",
      subtitle: "10절 · OpenStax Calculus Volume 1 §3.1",
      diagram: D([N("src", "식 (3.2)", "Q=[f(a+h)−f(a)]/h", ...A0), N("put", "대입", "a=3, h=0.1", ...A1, "accent"), N("q", "Q", "(9.61−9)/0.1=6.1", ...B1)], [["src", "put"], ["put", "q"]], ["put", "q"], ["src", "put"]),
      takeaway: "**식 (3.2)**의 a가 기준점이고 **대입**하면 Q가 6.1이다",
      narration: "원문 식 (3.2)에서 a는 기준점이다. 같은 제곱 사례의 a=3, h=0.1을 대입하면 Q=(9.61−9)/0.1=6.1이 된다.",
      mentions: ["식 (3.2)", "대입", "Q"],
    },
    {
      label: "식 (3.4)",
      title: "식 (3.4)는 이 차분몫의 h→0 극한이고 Example 3.2도 6을 구한다",
      subtitle: "10절 · x=3의 제곱 함수",
      diagram: D([N("q", "Q", "6.1", ...A0), N("lim", "식 (3.4)", "h→0 극한", ...A1, "accent"), N("ex", "Example 3.2", "x=3에서 6", ...B1)], [["q", "lim"], ["lim", "ex"]], ["lim", "ex"], ["q", "lim"]),
      takeaway: "**식 (3.4)**는 Q의 극한이고 **Example 3.2**도 6을 구한다",
      narration: "식 (3.4)는 방금 구한 차분몫 Q의 h→0 극한이다. 바로 뒤의 Example 3.2도 f(x)=x²의 x=3에서 6을 구해서 본문의 값과 같다.",
      mentions: ["Q", "식 (3.4)", "Example 3.2"],
    },
    {
      label: "식 (3.17)",
      title: "h′(x)=f′(g(x))g′(x)에 x=2를 넣으면 14×3=42다",
      subtitle: "10절 · §3.6, 원문의 h는 합성 함수 이름",
      diagram: D(
        [N("q", "식 (3.17)", "f′(g(x))g′(x)", ...A0, "accent"), N("lim", "평가 위치", "g는 2, f는 7", ...A1), N("ex", "곱", "14×3=42", ...B1, "accent")],
        [["q", "lim"], ["lim", "ex"]],
        ["lim", "ex"],
        ["q", "lim"],
      ),
      takeaway: "**평가 위치**는 안쪽 g가 2, 바깥 f가 7이고 **곱**은 42다",
      narration: "원문 식 (3.17)에 g(x)=3x+1, f(u)=u²와 x=2를 넣으면 f′(g(2))=f′(7)=14, g′(2)=3이어서 h′(2)=42다. 이 식의 h는 합성 함수의 이름이라 앞 절의 입력 간격 h와 역할이 다르다. 원문 조건도 g는 2에서, f는 7에서 미분 가능해야 한다는 것이다.",
      mentions: ["식 (3.17)", "평가 위치", "곱"],
    },
    {
      label: "다른 자료",
      title: "튜토리얼과 강의도 중간값을 떼어 미분을 곱한다",
      subtitle: "10절 · Parr·Howard와 MIT 18.01SC",
      diagram: D(
        [N("q", "식 (3.17)", "42", ...A0), N("lim", "Parr·Howard", "중간값 7, 14와 3", ...A1, "accent"), N("ex", "MIT 18.01SC", "정의에서 연쇄법칙", ...B1, "accent")],
        [["q", "lim"], ["q", "ex"]],
        ["lim", "ex"],
        ["q", "lim"],
      ),
      takeaway: "**Parr·Howard**와 **MIT 18.01SC**도 같은 계산 절차를 보여 준다",
      narration: "Parr·Howard의 튜토리얼은 중간값 7을 구한 뒤 배율 14와 3을 합치고, MIT 18.01SC는 평균 변화율에서 연쇄법칙까지 이어 간다. 이 자료들은 표기와 계산 경로를 잇는 근거일 뿐 특정 학습 프로그램의 실행 결과를 보장하지는 않는다.",
      mentions: ["Parr·Howard", "MIT 18.01SC"],
    },
  ],
};
