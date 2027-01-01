import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 6개(black-box, picture, need, vectors, source, boundaries 절). 나머지 절은 절 전체를 보이는 기존 Viz를 h2 바로 아래로 올렸다.
 * 값은 모두 본문에 있는 것이다: (3,4), 길이 5, (3,0)+(0,4), 기준 (2,0), (3,4)+(−1,2)=(2,6), 2(3,4)=(6,8),
 * 교재 식의 (6/4)(2,0)=(3,0), normalize 0.05, cosine_similarity 0.03(둘 다 문서 식을 대입한 계산, 가정).
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const D = (nodes: ShortNode[], edges: [string, string][], highlight: string[], pulse?: [string, string]): ShortDiagram => ({
  nodes,
  edges: edges.map(([from, to]) => ({ from, to })),
  pulses: pulse ? [{ from: pulse[0], to: pulse[1], kind: "request" }] : undefined,
  highlight,
});

export const BLACKBOX_HEAD_SHORT: ShortExplainerSpec = {
  id: "vip-head-blackbox",
  tag: "입력과 출력",
  question: "같은 (3,4)에서 질문마다 어떤 값이 나올까?",
  scenes: [
    {
      label: "입력",
      title: "가로 3, 세로 4를 순서대로 적어 넣는다",
      subtitle: "2절 · 같은 단위로 잰 두 이동량",
      diagram: D([N("in", "입력 이동", "(3,4)", C[0], R[0], "accent"), N("ord", "적는 순서", "가로 먼저", C[1], R[0], "accent"), N("unit", "같은 단위", "이동량 둘", C[1], R[1])], [["in", "ord"], ["ord", "unit"]], ["ord", "unit"], ["in", "ord"]),
      takeaway: "**적는 순서**를 정해야 (3,4)가 오른쪽 3, 위쪽 4가 된다",
      narration: "입력 이동은 같은 단위로 잰 가로·세로 이동량이다. 적는 순서를 가로부터라고 정하면 (3,4)는 오른쪽 3, 위쪽 4다(가정). (4,3)도 같은 두 숫자를 담지만 도착하는 곳이 다르다.",
      mentions: ["입력 이동", "적는 순서", "같은 단위"],
    },
    {
      label: "질문",
      title: "무엇을 묻느냐에 따라 계산이 갈린다",
      subtitle: "2절 · 거리를 묻거나 가로를 묻는다",
      diagram: D([N("in", "입력 이동", "(3,4)", C[0], R[0], "accent"), N("ask", "묻는 것", "거리 또는 가로", C[1], R[0], "accent"), N("ord", "적는 순서", "가로 먼저", C[1], R[1])], [["in", "ask"], ["ask", "ord"]], ["ask"], ["in", "ask"]),
      takeaway: "계산에 앞서 **묻는 것**부터 정한다",
      narration: "같은 (3,4)라도 전체 거리를 재라는 질문과 가로 방향에 해당하는 부분을 고르라는 질문은 다른 계산을 부른다. 출력이 답해야 할 질문을 먼저 정해야 하는 이유다. 묻는 것이 정해져야 입력 이동에 적용할 계산이 정해진다.",
      mentions: ["입력 이동", "묻는 것"],
    },
    {
      label: "출력",
      title: "질문 둘에 5와 (3,0)이 나온다",
      subtitle: "2절 · 전체 길이와 가로로 남는 이동",
      diagram: D(
        [N("in", "입력 이동", "(3,4)", C[0], R[0], "accent"), N("ask", "묻는 것", "거리 또는 가로", C[1], R[0]), N("len", "전체 길이", "5", C[1], R[1], "store"), N("hor", "가로 이동", "(3,0)", C[0], R[1], "store")],
        [["in", "ask"], ["ask", "len"], ["ask", "hor"]],
        ["len", "hor"],
      ),
      takeaway: "**전체 길이**는 5, **가로 이동**은 (3,0)이다",
      narration: "전체 길이를 물으면 5가 나오고 가로 방향을 물으면 (3,0)이 남는다. 한 입력에서 질문만 바꿔 서로 다른 모양의 출력 두 개를 얻었다.",
      mentions: ["전체 길이", "가로 이동", "(3,0)"],
    },
    {
      label: "바꿀 수 없음",
      title: "5와 (3,0)은 서로 바꿔 쓸 수 없다",
      subtitle: "2절 · 출력마다 모르는 것이 다르다",
      diagram: D(
        [N("len", "전체 길이", "방향 모름", C[0], R[0], "warn"), N("hor", "가로 이동", "세로 모름", C[1], R[0], "warn"), N("want", "알고 싶은 것", "출력을 고름", C[1], R[1], "accent")],
        [["len", "hor"], ["hor", "want"]],
        ["want"],
      ),
      takeaway: "5로는 **방향**을, (3,0)으로는 **세로**를 알 수 없다",
      narration: "전체 길이 5만으로는 어느 쪽으로 움직였는지 알 수 없고 가로 이동 (3,0)만으로는 위로 간 양을 알 수 없다. 어느 출력을 쓸지는 알고 싶은 것으로 정한다.",
      mentions: ["전체 길이", "가로 이동", "방향", "세로", "알고 싶은 것"],
    },
  ],
};

export const PICTURE_HEAD_SHORT: ShortExplainerSpec = {
  id: "vip-head-picture",
  tag: "한 화살표",
  question: "화살표 하나에서 길이 5와 가로 (3,0)을 어떻게 함께 읽을까?",
  scenes: [
    {
      label: "눈금",
      title: "두 축의 한 칸을 같은 길이로 그린다",
      subtitle: "4절 · 길이를 읽는 조건",
      diagram: D([N("arr", "화살표", "원점에서 (3,4)", C[0], R[0], "accent"), N("grid", "같은 눈금", "두 축의 한 칸", C[1], R[0], "accent"), N("skew", "다른 비율", "길이가 달라짐", C[1], R[1], "warn")], [["arr", "grid"], ["grid", "skew"]], ["grid", "skew"], ["arr", "grid"]),
      takeaway: "**같은 눈금**으로 그려야 화면의 길이를 믿을 수 있다",
      narration: "원점에서 (3,4)까지 그은 화살표는 두 축의 한 칸 길이가 같을 때만 길이를 믿을 수 있다. 두 축을 서로 다른 비율로 늘려 그리면 숫자는 같아도 화면에서 보이는 각도와 길이가 달라진다.",
      mentions: ["화살표", "같은 눈금", "다른 비율"],
    },
    {
      label: "직각삼각형",
      title: "가로 3과 세로 4가 직각삼각형을 만든다",
      subtitle: "4절 · 두 이동을 두 변으로 읽기",
      diagram: D([N("arr", "화살표", "원점에서 (3,4)", C[0], R[0], "accent"), N("grid", "같은 눈금", "두 축의 한 칸", C[1], R[0]), N("tri", "직각삼각형", "가로 3, 세로 4", C[1], R[1], "accent")], [["arr", "grid"], ["grid", "tri"]], ["tri"]),
      takeaway: "가로 3과 세로 4가 **직각삼각형**의 두 변이 된다",
      narration: "한 칸의 길이가 같으므로 가로로 3, 세로로 4를 간 이동은 직각삼각형의 두 변으로 읽을 수 있다.",
      mentions: ["직각삼각형", "가로 3", "세로 4"],
    },
    {
      label: "빗변",
      title: "빗변이 곧장 가는 길이 5다",
      subtitle: "4절 · 화살표와 빗변이 같은 선",
      diagram: D(
        [N("arr", "화살표", "원점에서 (3,4)", C[0], R[0], "accent"), N("tri", "직각삼각형", "가로 3, 세로 4", C[1], R[0]), N("hyp", "빗변", "길이 5", C[1], R[1], "store")],
        [["arr", "tri"], ["tri", "hyp"]],
        ["hyp"],
      ),
      takeaway: "3과 4로 만든 **빗변**을 길이 5로 읽는다",
      narration: "직각삼각형의 빗변이 원점에서 (3,4)까지 곧장 그은 화살표와 같다. 이 빗변의 길이가 5다.",
      mentions: ["빗변", "직각삼각형", "길이 5"],
    },
    {
      label: "기준 바꾸기",
      title: "기준을 (2,0)으로 적어도 가로 부분은 (3,0)이다",
      subtitle: "4절 · 기준선은 그대로, 적는 방법만 바뀐다",
      diagram: D(
        [N("arr", "화살표", "원점에서 (3,4)", C[0], R[0], "accent"), N("base", "기준 (2,0)", "(1,0) 대신", C[1], R[0], "accent"), N("part", "가로 부분", "여전히 (3,0)", C[1], R[1], "store")],
        [["arr", "base"], ["base", "part"]],
        ["base", "part"],
      ),
      takeaway: "**기준 (2,0)**으로 바꿔도 **가로 부분**은 (3,0)이다",
      narration: "가로 기준을 (1,0) 대신 (2,0)으로 적어도 기준선 자체는 바뀌지 않는다. 같은 (3,4) 화살표에서 떼어 낸 가로 부분은 여전히 (3,0)이어야 하며, 9절의 나눗셈이 이 일을 막아 준다.",
      mentions: ["화살표", "기준 (2,0)", "가로 부분", "(3,0)"],
    },
  ],
};

export const NEED_HEAD_SHORT: ShortExplainerSpec = {
  id: "vip-head-need",
  tag: "크기와 방향",
  question: "숫자가 모두 두 배가 되면 더 큰 것일까, 같은 것일까?",
  scenes: [
    {
      label: "두 배",
      title: "모든 숫자가 두 배가 된 대상을 두 가지로 읽는다",
      subtitle: "5절 · 같은 변화의 두 해석",
      diagram: D([N("obj", "두 배가 된 대상", "숫자가 모두 두 배", C[0], R[0], "accent"), N("big", "더 큰 양", "크기가 정보", C[1], R[0]), N("same", "더 강한 특성", "같은 특성", C[1], R[1])], [["obj", "big"], ["obj", "same"]], ["big", "same"], ["obj", "big"]),
      takeaway: "두 배는 **더 큰 양**일 수도 **더 강한 특성**일 수도 있다",
      narration: "물건 두 개를 여러 숫자로 나타냈을 때 모든 숫자가 두 배가 된 대상은 더 큰 양을 뜻할 수도 있고 같은 특성을 더 강하게 나타낸 것일 수도 있다.",
      mentions: ["두 배가 된 대상", "더 큰 양", "더 강한 특성"],
    },
    {
      label: "곱한 값",
      title: "곱해서 더한 값이 커져도 비슷해졌다고 할 수는 없다",
      subtitle: "5절 · 값의 크기와 의미의 거리",
      diagram: D([N("obj", "두 배가 된 대상", "숫자가 모두 두 배", C[0], R[0]), N("dot", "곱해 더한 값", "커졌다", C[1], R[0], "accent"), N("mean", "의미가 더 비슷", "결론 못 냄", C[1], R[1], "warn")], [["obj", "dot"], ["dot", "mean"]], ["dot", "mean"]),
      takeaway: "**곱해 더한 값**이 커진 것만으로 의미를 판단하지 않는다",
      narration: "단순히 곱해서 더한 값이 커졌다는 이유만으로 두 대상의 의미가 더 비슷해졌다고 결론 낼 수는 없다.",
      mentions: ["곱해 더한 값", "의미가 더 비슷"],
    },
    {
      label: "방향 비교",
      title: "방향을 비교하려면 크기의 영향을 나눈다",
      subtitle: "5절 · 나눗셈이 지우는 것",
      diagram: D([N("dot", "곱해 더한 값", "커졌다", C[0], R[0]), N("div", "크기로 나눔", "방향만 남김", C[1], R[0], "accent"), N("lost", "잃는 정보", "크기가 정보면", C[1], R[1], "warn")], [["dot", "div"], ["div", "lost"]], ["div", "lost"]),
      takeaway: "**크기로 나눔**은 **잃는 정보**가 없을 때만 안전하다",
      narration: "비교하려는 것이 방향이라면 전체 크기의 영향을 나누어 없앤다. 반대로 크기 자체가 필요한 정보라면 그 나눗셈이 정보를 지울 수 있다.",
      mentions: ["크기로 나눔", "잃는 정보"],
    },
    {
      label: "단위",
      title: "센티미터와 킬로그램을 그대로 제곱해 더하지 않는다",
      subtitle: "5절 · 계산식보다 먼저 정할 것",
      diagram: D([N("div", "크기로 나눔", "방향만 남김", C[0], R[0]), N("unit", "단위 확인", "cm와 kg 혼합", C[1], R[0], "warn"), N("ratio", "비교 비율", "항목마다 정함", C[1], R[1], "accent")], [["div", "unit"], ["unit", "ratio"]], ["unit", "ratio"]),
      takeaway: "**단위 확인**과 **비교 비율**을 계산식보다 먼저 정한다",
      narration: "가로·세로를 모두 미터로 잰 경우와 키·몸무게·나이를 묶은 경우는 다르다. 센티미터와 킬로그램을 제곱해 더한 숫자를 물리적 길이라고 부를 수는 없다.",
      mentions: ["단위 확인", "비교 비율"],
    },
  ],
};

export const VECTORS_HEAD_SHORT: ShortExplainerSpec = {
  id: "vip-head-vectors",
  tag: "스칼라와 벡터",
  question: "숫자 하나와 순서 있는 좌표 묶음은 어떻게 다룰까?",
  scenes: [
    {
      label: "스칼라",
      title: "숫자 하나는 스칼라, 순서 있는 묶음은 벡터다",
      subtitle: "6절 · 두 종류의 양",
      diagram: D([N("sc", "스칼라", "온도 20", C[0], R[0]), N("lr", "학습률", "0.01", C[0], R[1]), N("co", "좌표 묶음", "순서 있음", C[1], R[0], "accent")], [["sc", "co"], ["lr", "co"]], ["sc", "lr", "co"]),
      takeaway: "**스칼라**는 숫자 하나, **좌표 묶음**은 순서가 있는 숫자들이다",
      narration: "온도 20이나 학습률 0.01처럼 숫자 하나로 나타내는 양을 스칼라라고 한다. 여러 좌표를 정해진 순서로 묶어 함께 계산하는 대상을 벡터라고 한다.",
      mentions: ["스칼라", "학습률", "좌표 묶음"],
    },
    {
      label: "차원",
      title: "좌표의 수가 차원이다",
      subtitle: "6절 · 3차원과 768차원",
      diagram: D([N("co", "좌표 묶음", "순서 있음", C[0], R[0]), N("dim", "차원", "좌표의 수", C[1], R[0], "accent"), N("ex", "예시", "3차원, 768차원", C[1], R[1], "store")], [["co", "dim"], ["dim", "ex"]], ["dim", "ex"]),
      takeaway: "(키, 몸무게, 나이)는 3차원, 숫자 768개는 **768차원**이다",
      narration: "좌표의 수가 차원이다. (키, 몸무게, 나이)는 3차원이고 768개의 수로 표현한 문서도 768차원 벡터다. 숫자가 많아져도 순서와 의미를 보존해야 한다는 조건은 같다. 두 예시 모두 좌표 묶음이다.",
      mentions: ["차원", "예시", "3차원", "768차원", "좌표 묶음"],
    },
    {
      label: "덧셈",
      title: "같은 위치의 좌표끼리 더한다",
      subtitle: "6절 · (3,4)+(−1,2)",
      diagram: D([N("co", "좌표 묶음", "x와 y", C[0], R[0]), N("add", "좌표별 덧셈", "3−1, 4+2", C[1], R[0], "accent"), N("sum", "합", "(2,6)", C[1], R[1], "store")], [["co", "add"], ["add", "sum"]], ["add", "sum"]),
      takeaway: "**좌표별 덧셈**으로 x=(3,4), y=(−1,2)의 **합**은 (2,6)이다",
      narration: "가로끼리 3+(−1)=2, 세로끼리 4+2=6을 더해 (2,6)을 얻는다. 두 벡터의 좌표 수와 각 좌표의 의미가 같을 때만 이렇게 더한다.",
      mentions: ["좌표별 덧셈", "합", "(2,6)"],
    },
    {
      label: "배율",
      title: "양수 배율은 모든 좌표에 같은 수를 곱한다",
      subtitle: "6절 · 2(3,4)=(6,8)",
      diagram: D([N("co", "좌표 묶음", "(3,4)", C[0], R[0]), N("scale", "스칼라 배율", "모두에 2", C[1], R[0], "accent"), N("dbl", "두 배", "(6,8)", C[1], R[1], "store")], [["co", "scale"], ["scale", "dbl"]], ["scale", "dbl"]),
      takeaway: "**스칼라 배율** 2는 방향을 두고 크기를 **두 배**로 만든다",
      narration: "양수인 스칼라 배율을 모든 좌표에 곱하면 방향을 유지하면서 크기를 바꿀 수 있다. 2(3,4)는 (6,8)이다.",
      mentions: ["스칼라 배율", "두 배", "(6,8)"],
    },
    {
      label: "노름·내적",
      title: "(3,4)의 길이는 5이고 가로 기준과의 내적은 3이다",
      subtitle: "6절 · 가로 기준은 (1,0)이다",
      diagram: D([N("co", "좌표 묶음", "(3,4)", C[0], R[0]), N("nm", "노름", "길이 5", C[1], R[0], "accent"), N("dp", "내적", "(3,4)·(1,0)=3", C[0], R[1], "accent")], [["co", "nm"], ["co", "dp"]], ["nm", "dp"]),
      takeaway: "전체 길이를 재면 **노름**, 대응 좌표를 곱해 더하면 **내적**이다",
      narration: "좌표 묶음 (3,4)의 노름을 구하면 길이 5가 나온다. 같은 (3,4)와 가로 기준 (1,0)의 내적은 3×1+4×0=3이다. 두 계산의 결과는 각각 숫자 하나다.",
      mentions: ["좌표 묶음", "노름", "내적", "길이 5", "(1,0)"],
    },
    {
      label: "투영",
      title: "기준선에 평행한 부분만 남기는 계산은 투영이다",
      subtitle: "6절 · 가로 기준 (1,0)의 길이는 1이다",
      diagram: D(
        [N("co", "좌표 묶음", "(3,4)", C[0], R[0]), N("nm", "노름", "길이 5", C[1], R[0]), N("dp", "내적", "(3,4)·(1,0)=3", C[0], R[1]), N("pj", "투영", "3×(1,0)=(3,0)", C[1], R[1], "accent")],
        [["co", "nm"], ["co", "dp"], ["dp", "pj"]],
        ["dp", "pj"],
        ["dp", "pj"],
      ),
      takeaway: "길이가 1인 가로 기준 (1,0)에 **내적** 3을 곱하면 **투영** (3,0)이 된다",
      narration: "(3,4)의 노름은 5다. 가로 방향에 투영할 때는 (3,4)와 가로 기준 (1,0)의 내적 3을 쓴다. 이 기준은 길이가 1이므로 3을 그대로 곱하면 된다. 투영의 결과는 가로로 3만큼 움직이는 벡터 (3,0)이다.",
      mentions: ["투영", "(3,0)", "노름", "내적", "(1,0)"],
    },
  ],
};

export const SOURCE_HEAD_SHORT: ShortExplainerSpec = {
  id: "vip-head-source",
  tag: "교재와 라이브러리",
  question: "교재의 식과 PyTorch의 분모는 같은 숫자에서 어떻게 달라질까?",
  scenes: [
    {
      label: "교재 식",
      title: "교재 식 (2.6)에 기준 (2,0)과 대상 (3,4)를 넣는다",
      subtitle: "11절 · 문자 역할이 반대인 같은 계산",
      diagram: D([N("book", "교재 투영식", "(6/4)(2,0)", C[0], R[0], "accent"), N("res", "계산 결과", "(3,0)", C[1], R[0], "store"), N("role", "문자 역할", "기준 u, 대상 v", C[1], R[1])], [["book", "res"], ["res", "role"]], ["res", "role"], ["book", "res"]),
      takeaway: "**교재 투영식**에 넣어도 **계산 결과**는 (3,0)이다",
      narration: "OpenStax의 식 (2.6)은 기준이 u이고 대상이 v라 이 글과 문자 역할이 반대다. 기준 (2,0)과 대상 (3,4)를 넣으면 분자 6, 분모 4이고 (6/4)(2,0)=(3,0)이다.",
      mentions: ["교재 투영식", "계산 결과", "(3,0)", "문자 역할"],
    },
    {
      label: "normalize",
      title: "normalize는 분모에 바닥을 깐다",
      subtitle: "11절 · max(노름, eps)",
      diagram: D([N("book", "교재 투영식", "(6/4)(2,0)", C[0], R[0]), N("norm", "normalize", "v÷max(노름, eps)", C[1], R[0], "accent"), N("floor", "분모 바닥", "eps는 10⁻¹²", C[1], R[1], "accent")], [["book", "norm"], ["norm", "floor"]], ["norm", "floor"]),
      takeaway: "**normalize**는 분모에 더하지 않고 **분모 바닥**을 깐다",
      narration: "PyTorch 2.8의 normalize는 기본 p=2일 때 v/max(‖v‖, eps)를 쓰고 기본 eps는 10⁻¹²이다. 분모에 eps를 더하는 식이 아니라 노름이 eps보다 작으면 분모를 eps로 올린다.",
      mentions: ["normalize", "분모 바닥"],
    },
    {
      label: "작은 입력",
      title: "아주 작은 입력은 길이 1이 되지 않는다",
      subtitle: "11절 · 문서 식을 대입한 계산(가정)",
      diagram: D([N("norm", "normalize", "v÷max(노름, eps)", C[0], R[0]), N("tiny", "작은 입력", "길이 5×10⁻¹⁴", C[1], R[0], "warn"), N("out", "출력 길이", "0.05(가정)", C[1], R[1], "store")], [["norm", "tiny"], ["tiny", "out"]], ["tiny", "out"]),
      takeaway: "**작은 입력**은 **출력 길이**가 0.05가 되어 1이 아니다",
      narration: "v=(3×10⁻¹⁴, 4×10⁻¹⁴)는 길이가 5×10⁻¹⁴이므로 문서의 식으로 계산하면 (0.03,0.04), 길이 0.05다(가정). v=(3,4)라면 분모가 5여서 (0.6,0.8), 길이 1이 된다.",
      mentions: ["작은 입력", "출력 길이", "0.05"],
    },
    {
      label: "코사인 함수",
      title: "cosine_similarity는 두 노름을 각각 제한한다",
      subtitle: "11절 · 기본 eps는 10⁻⁸",
      diagram: D([N("tiny", "작은 입력", "길이 5×10⁻¹⁰", C[0], R[0]), N("cs", "코사인 함수", "노름마다 eps", C[1], R[0], "accent"), N("out", "계산값", "0.03(가정)", C[1], R[1], "warn"), N("geo", "기하학적 값", "0.6", C[0], R[1], "store")], [["tiny", "cs"], ["cs", "out"], ["out", "geo"]], ["cs", "geo"]),
      takeaway: "**코사인 함수**의 **계산값**은 0.03이고 기하학적 값은 0.6이다",
      narration: "x₁=(3×10⁻¹⁰,4×10⁻¹⁰)과 x₂=(1,0)을 넣으면 분자는 3×10⁻¹⁰, 분모는 10⁻⁸×1이라 계산값이 0.03이다(가정). 두 벡터의 기하학적 값은 0.6이며 이 수치는 라이브러리를 실행해 얻은 측정값이 아니다.",
      mentions: ["코사인 함수", "계산값", "0.03", "기하학적 값", "0.6"],
    },
    {
      label: "0벡터",
      title: "0벡터의 출력 0은 방향을 만들지 않는다",
      subtitle: "11절 · 계산된 출력과 수학적 정의",
      diagram: D([N("cs", "코사인 함수", "노름마다 eps", C[0], R[0]), N("zero", "0벡터", "출력은 0", C[1], R[0], "warn"), N("dir", "방향", "정의되지 않음", C[1], R[1], "warn")], [["cs", "zero"], ["zero", "dir"]], ["zero", "dir"]),
      takeaway: "**0벡터**에 출력이 있어도 **방향**은 정의되지 않는다",
      narration: "0벡터를 넣으면 이 문서식의 출력은 0이다. 출력이 존재한다고 0벡터에 방향이 생기지는 않으며 투영의 기준이 0일 때도 같다.",
      mentions: ["0벡터", "방향"],
    },
  ],
};

export const BOUNDARIES_HEAD_SHORT: ShortExplainerSpec = {
  id: "vip-head-boundaries",
  tag: "남기는 것과 버리는 것",
  question: "각 계산은 무엇을 버리고 무엇을 남길까?",
  scenes: [
    {
      label: "길이",
      title: "길이 5는 방향을 버린다",
      subtitle: "13절 · 노름이 남기는 것",
      diagram: D([N("move", "원래 방향", "(3,4)", C[0], R[0]), N("opp", "반대 방향", "(−3,−4)", C[1], R[1]), N("len", "길이 5", "방향은 모름", C[1], R[0], "warn")], [["move", "len"], ["opp", "len"]], ["len"], ["move", "len"]),
      takeaway: "(3,4)와 (−3,−4)는 **반대 방향**이지만 둘 다 **길이 5**다",
      narration: "길이 5는 방향을 알려 주지 않는다. (3,4)와 반대 방향인 (−3,−4)도 길이가 5다.",
      mentions: ["길이 5", "반대 방향"],
    },
    {
      label: "내적 0",
      title: "내적 0은 0벡터의 각도를 말해 주지 않는다",
      subtitle: "13절 · 직각이라는 해석의 조건",
      diagram: D([N("dot", "내적 0", "길이를 확인", C[0], R[0]), N("len", "길이 5인 두 벡터", "서로 직각", C[1], R[0], "accent"), N("zero", "0벡터 포함", "각도 없음", C[0], R[1], "warn")], [["dot", "len"], ["dot", "zero"]], ["len", "zero"]),
      takeaway: "**내적 0**을 직각으로 읽으려면 **0벡터**가 없어야 한다",
      narration: "이번에는 (3,4)와 (4,−3)을 비교한다. 두 벡터는 모두 길이 5이고 내적이 0이므로 서로 직각이다. 둘 중 하나가 0벡터이면 각도를 정의할 수 없어 90도라고 해석하지 않는다.",
      mentions: ["내적 0", "길이 5", "0벡터"],
    },
    {
      label: "투영과 코사인",
      title: "투영은 수직 성분을, 코사인은 크기를 버린다",
      subtitle: "13절 · (3,4)와 가로 기준 (1,0)을 비교한다",
      diagram: D([N("dot", "내적 3", "(3,4)·(1,0)", C[0], R[0]), N("proj", "투영", "(3,0)만 남김", C[1], R[0], "warn"), N("cos", "코사인", "크기 지움", C[0], R[1], "warn")], [["dot", "proj"], ["dot", "cos"]], ["proj", "cos"]),
      takeaway: "**투영**은 수직 성분을, **코사인**은 전체 크기를 남기지 않는다",
      narration: "가로 기준을 (1,0)으로 잡으면 (3,4)와의 내적은 3이다. 길이가 1인 기준에 3을 곱하면 투영 (3,0)이 남고 수직 성분 (0,4)는 사라진다. 코사인을 구할 때는 내적 3을 두 길이의 곱으로 나눠 방향을 비교한다.",
      mentions: ["내적 3", "투영", "(3,0)", "코사인"],
    },
    {
      label: "행렬로",
      title: "여러 방향을 동시에 바꾸는 계산은 행렬로 이어진다",
      subtitle: "13절 · 다음 글로 넘기는 것",
      diagram: D([N("proj", "투영", "(0,4) 버림", C[0], R[0]), N("one", "벡터 하나", "두 벡터 관계", C[1], R[0]), N("mat", "행렬", "여러 방향", C[1], R[1], "accent")], [["proj", "one"], ["one", "mat"]], ["one", "mat"]),
      takeaway: "**벡터 하나**를 다룬 계산이 **행렬**로 확장된다",
      narration: "여기서는 벡터 하나와 두 벡터의 관계를 다뤘다. 여러 방향으로 동시에 바꾸는 계산은 행렬로 확장된다.",
      mentions: ["벡터 하나", "행렬"],
    },
  ],
};
