// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 vectors, 장면 7 norm, 장면 8 dot-product, 장면 9 projection, 장면 10 cauchy-schwarz, 장면 11 source, 장면 12 applications, 장면 13 boundaries
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/math-vectors-inner-products(1권 2부 4장 4.1절). 장 층(chapter:linear-algebra)의 "벡터·내적" 칸(C1·R0)을 확대한 그림이다.
 * 장면 i ↔ 본문 절: 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 vectors, 7 norm, 8 dot-product, 9 projection, 10 cauchy-schwarz, 11 source, 12 applications, 13 boundaries.
 * 무대 틀: 주인공 "숫자 묶음"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있고, 절마다 역할 문구만 바뀐다. 글의 값은 (3, 4)다(4.2절의 (4, 2)와 다르다).
 * 숫자는 모두 글에 있는 값이다: (3,4)의 길이 5와 가로 (3,0), (−3,−4)와 (6,8), (3,4)+(−1,2)=(2,6), 내적 (3,4)·(4,−3)=0,
 * 기준 (2,0)의 투영 (3,0), 상한 5×10=50, 교재 식 (6/4)(2,0), normalize·cosine_similarity의 문서 식 계산(가정), 퍼셉트론 R=5·γ=1이면 M 25 이하(가정).
 * 질문 하나: 길이와 방향 중 무엇을 남기고 무엇을 버릴까?
 */
const ZOOM = { path: ["1권 이론", "벡터와 행렬", "벡터·내적"], origin: { x: 222, y: 25 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string): ShortNode => N("req", "숫자 묶음", role, C[0], R[0], "accent");
const S1 = (label: string, role: string, tone: ShortNode["tone"] = "base") => N("s1", label, role, C[1], R[0], tone);
const S2 = (label: string, role: string, tone: ShortNode["tone"] = "base") => N("s2", label, role, C[1], R[1], tone);
const S3 = (label: string, role: string, tone: ShortNode["tone"] = "base") => N("s3", label, role, C[0], R[1], tone);

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-vectors-dot",
  tag: "벡터·내적·노름",
  question: "(3,4)에서 길이와 방향 중 무엇을 남기고 무엇을 버릴까?",
  scenes: [
    {
      label: "이동",
      title: "(3,4)는 거리 5와 가로 부분 (3,0)으로 읽힌다",
      subtitle: "1절 · 같은 이동에서 다른 숫자",
      diagram: {
        nodes: [REQ("(3, 4)"), S1("전체 거리", "길이 5", "accent"), S3("가로 부분", "(3, 0)", "accent")],
        edges: [{ from: "req", to: "s1" }, { from: "req", to: "s3" }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s1", "s3"],
      },
      takeaway: "(3,4)에서 **전체 거리** 5와 **가로 부분** (3,0)을 따로 읽는다",
      narration: "숫자 묶음 (3,4)는 오른쪽으로 3, 위로 4만큼 떨어진 점이다. 곧장 가면 전체 거리는 5이고 가로 방향 부분만 남기면 (3,0)이다. 같은 이동도 무엇을 묻느냐에 따라 다른 숫자로 요약된다.",
      mentions: ["숫자 묶음", "전체 거리", "가로 부분"],
    },
    {
      label: "질문",
      title: "전체 거리를 잴까, 가로로 간 부분만 남길까?",
      subtitle: "2절 · 5와 (3,0)은 바꿔 쓸 수 없다",
      diagram: {
        nodes: [REQ("가로 3, 세로 4"), S1("질문", "거리 또는 가로", "accent"), S2("전체 거리", "답 5"), S3("가로 부분", "답 (3, 0)")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s1", to: "s3" }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s1"],
      },
      takeaway: "**질문**에 따라 5와 (3,0)이 나오며 둘은 바꿔 쓸 수 없다",
      narration: "입력은 같은 단위로 잰 가로·세로 이동량이고 가로부터 적기로 하면 숫자 묶음 (3,4)는 오른쪽 3, 위쪽 4다(가정). 질문이 전체 거리면 5, 가로 방향이면 (3,0)인데 5로는 방향을, (3,0)으로는 위로 간 양을 알 수 없다.",
      mentions: ["숫자 묶음", "질문", "전체 거리"],
    },
    {
      label: "계산",
      title: "제곱합으로 길이를 구하고, 가로와 세로는 따로 읽는다",
      subtitle: "3절 · (3,4)를 가로 (3,0)과 세로 (0,4)로 나눈다",
      diagram: {
        nodes: [REQ("(3, 4)"), S1("제곱합", "3²+4²=25", "accent"), S2("전체 거리", "√25=5"), S3("가로 부분", "(3, 0)", "accent")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "req", to: "s3" }],
        pulses: [{ from: "req", to: "s1", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s1", "s3"],
      },
      takeaway: "**제곱합** 25의 제곱근이 **전체 거리** 5다",
      narration: "가로 3과 세로 4는 직각이라 제곱합은 3²+4²=25이고 전체 거리는 √25=5다. 이동을 가로 부분과 나머지로 나누면 (3,0)+(0,4)이고 가로 부분만 보관하면 나머지의 4가 사라진다. 방향을 반대로 한 (−3,−4)도 길이가 5이고 (6,8)은 길이가 10이다.",
      mentions: ["제곱합", "전체 거리", "가로 부분"],
    },
    {
      label: "그림",
      title: "같은 눈금의 직각삼각형에서 빗변이 5다",
      subtitle: "4절 · 한 화살표를 두 방식으로 읽기",
      diagram: {
        nodes: [REQ("(3, 4)"), S1("같은 눈금", "두 축의 한 칸", "accent"), S2("빗변", "길이 5"), S3("기준 (2,0)", "가로 부분 (3,0)", "accent")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "req", to: "s3" }],
        pulses: [{ from: "req", to: "s1", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s1", "s3"],
      },
      takeaway: "**같은 눈금**에서만 **빗변**을 길이 5로 읽는다",
      narration: "두 축의 한 칸 길이가 같을 때만 3과 4로 만든 직각삼각형의 빗변을 길이 5로 읽을 수 있다. 가로 기준을 (1,0) 대신 기준 (2,0)으로 적어도 같은 (3,4)의 가로 부분은 여전히 (3,0)이어야 한다.",
      mentions: ["같은 눈금", "빗변", "기준 (2,0)"],
    },
    {
      label: "필요",
      title: "크기를 볼지 방향을 볼지 먼저 정한다",
      subtitle: "5절 · 두 배가 된 숫자 묶음의 두 해석",
      diagram: {
        nodes: [REQ("모두 두 배"), S1("크기 비교", "더 큰 양", "accent"), S2("방향 비교", "크기를 나눔", "accent"), S3("단위 확인", "cm와 kg 혼합", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3" }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s2", "s3"],
      },
      takeaway: "**방향 비교**는 크기를 나눠 지우고 **단위 확인**이 먼저다",
      narration: "숫자 묶음의 모든 숫자가 두 배가 되면 더 큰 양일 수도, 같은 특성을 더 강하게 나타낸 것일 수도 있다. 크기 비교와 달리 방향 비교는 크기를 나누어 없애야 하고, 크기가 정보라면 그 나눗셈이 정보를 지운다. 센티미터와 킬로그램이 섞인 숫자를 제곱해 더한 값은 물리적 길이가 아니므로 비교 기준을 먼저 정한다.",
      mentions: ["숫자 묶음", "크기 비교", "방향 비교", "단위 확인"],
    },
    {
      label: "벡터",
      title: "순서 있는 좌표 묶음은 더하고 배율을 곱할 수 있다",
      subtitle: "6절 · 스칼라, 합, 두 배",
      diagram: {
        nodes: [REQ("순서 있는 두 칸"), S1("스칼라", "온도 20"), S2("합", "(2,6)", "accent"), S3("두 배", "(6,8)", "accent")],
        edges: [{ from: "req", to: "s1" }, { from: "req", to: "s2" }, { from: "req", to: "s3" }],
        pulses: [{ from: "req", to: "s2", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s2", "s3"],
      },
      takeaway: "(3,4)+(−1,2)는 **합** (2,6), 2(3,4)는 **두 배** (6,8)이다",
      narration: "온도 20처럼 숫자 하나인 양은 스칼라이고 좌표를 정해진 순서로 묶은 (3,4)는 벡터다. (3,4)와 (−1,2)는 같은 위치의 좌표끼리 더해 (2,6)이 되고, 모든 좌표에 2를 곱하면 방향은 그대로 두고 크기가 두 배가 된 (6,8)이다.",
      mentions: ["스칼라", "합", "두 배", "(6,8)"],
    },
    {
      label: "노름",
      title: "제곱합의 제곱근이 길이이고 차이의 길이가 거리다",
      subtitle: "7절 · p=(1,2)에서 q=(4,6)까지의 이동과 거리",
      diagram: {
        nodes: [REQ("차이 (3, 4)"), S1("L2 노름", "√(3²+4²)", "accent"), S2("두 점 거리", "‖q−p‖ = 5", "accent"), S3("R 이하", "원점에서 R 안")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3" }],
        pulses: [{ from: "req", to: "s1", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s1", "s2"],
      },
      takeaway: "p=(1,2), q=(4,6) 사이 **두 점 거리**는 차이 (3,4)의 **L2 노름** 5다",
      narration: "제곱해 더한 값의 제곱근이 유클리드 노름, 곧 L2 노름이다. p=(1,2), q=(4,6) 사이 거리는 차이 q−p=(3,4)의 노름 5이고 반대 순서 p−q=(−3,−4)를 써도 5다. 입력의 노름이 R 이하라는 조건은 원점에서 거리 R 안에 있다는 뜻이다.",
      mentions: ["L2 노름", "두 점 거리", "R 이하"],
    },
    {
      label: "내적",
      title: "좌표별 곱의 합이 내적이고 코사인은 길이를 지운다",
      subtitle: "8절 · 직각이면 12−12=0",
      diagram: {
        nodes: [REQ("u와 v"), S1("좌표별 곱", "12와 −12", "accent"), S2("내적", "합은 0", "accent"), S3("코사인", "길이로 나눔")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3" }],
        pulses: [{ from: "req", to: "s1", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s1", "s2"],
      },
      takeaway: "u=(3,4), v=(4,−3)의 **좌표별 곱**은 12와 −12라 **내적**이 0이다",
      narration: "u=(3,4)와 v=(4,−3)은 첫 좌표의 곱 12와 둘째 좌표의 곱 −12를 더하면 내적이 0이고 두 벡터는 직각이다. 내적을 두 길이의 곱으로 나눈 코사인은 길이의 영향을 지운다. 길이 1과 길이 100인 같은 방향 벡터의 내적은 100이지만 코사인은 둘 다 1이다.",
      mentions: ["좌표별 곱", "내적", "코사인"],
    },
    {
      label: "투영",
      title: "기준 (2,0)에 투영해도 가로 부분은 (3,0)이다",
      subtitle: "9절 · 기준 길이의 제곱으로 나누는 이유",
      diagram: {
        nodes: [REQ("(3, 4)"), S1("기준 (2,0)", "내적 6, 분모 4", "accent"), S2("배율", "6÷4=1.5"), S3("투영", "(3,0), 남은 (0,4)", "accent")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3" }],
        pulses: [{ from: "s1", to: "s2", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s2", "s3"],
      },
      takeaway: "분모 4로 나눈 **배율** 1.5가 **투영** (3,0)을 만든다",
      narration: "기준 (2,0)과 (3,4)의 내적은 6이고 기준 길이의 제곱은 4라서 배율은 6÷4=1.5다. 이 배율을 기준에 곱한 투영은 (3,0)이고 남은 (0,4)는 기준과 내적이 0이다. 분모 없이 6을 바로 곱했다면 (12,0)이 되었을 것이다.",
      mentions: ["기준 (2,0)", "배율", "투영"],
    },
    {
      label: "상한",
      title: "한 방향의 그림자는 전체 길이 5를 넘지 못한다",
      subtitle: "10절 · 코시–슈바르츠 부등식",
      diagram: {
        nodes: [REQ("(3, 4)"), S1("그림자", "기준 위의 길이", "accent"), S2("전체 길이", "5"), S3("내적 상한", "두 길이의 곱", "accent")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3" }],
        pulses: [{ from: "req", to: "s1", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s1", "s3"],
      },
      takeaway: "**그림자**가 **전체 길이**를 넘지 못해 내적에 **내적 상한**이 생긴다",
      narration: "(3,4)를 어느 기준에 그림자로 떨어뜨려도 길이는 전체 길이인 5를 넘지 못한다. 그래서 내적의 절댓값은 두 길이의 곱을 넘지 못한다. 같은 직선 위의 (6,8)이면 50=5×10으로 등호이고 직각인 (4,−3)이면 내적이 0이라 상한 25는 가능한 최댓값일 뿐이다.",
      mentions: ["그림자", "전체 길이", "내적 상한"],
    },
    {
      label: "원문",
      title: "입력이 아주 작으면 길이를 1로 맞추지 못할 수 있다",
      subtitle: "11절 · 투영 계산과 normalize의 작은 입력 예시",
      diagram: {
        nodes: [REQ("(3, 4)"), S1("교재 식", "투영 (3, 0)", "accent"), S3("작은 입력", "길이 5×10⁻¹⁴"), S2("normalize", "출력 길이 0.05", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "s3", to: "s2" }],
        pulses: [{ from: "req", to: "s1", kind: "payload" }, { from: "s3", to: "s2", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s2", "s3"],
      },
      takeaway: "**작은 입력**의 길이 5×10⁻¹⁴를 10⁻¹²로 나누면 **0.05**다",
      narration: "교재 식 (2.6)으로 (3,4)를 (2,0) 방향에 투영하면 (6/4)(2,0)=(3,0)이다. 이번에는 길이가 5×10⁻¹⁴인 작은 입력을 따로 놓자. PyTorch 2.8의 normalize 문서 식에 기본값 eps=10⁻¹²를 쓰면 분모가 eps가 되어 출력 길이는 0.05다.",
      mentions: ["교재 식", "normalize", "작은 입력"],
    },
    {
      label: "응용",
      title: "전진 하한과 길이 상한을 묶으면 수정 횟수가 막힌다",
      subtitle: "12절 · 퍼셉트론 수정 횟수 상한",
      diagram: {
        nodes: [REQ("가중치 w"), S1("전진 하한", "M×γ", "accent"), S2("길이 상한", "R√M", "accent"), S3("수정 횟수", "M ≤ (R/γ)²", "store")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3" }],
        pulses: [{ from: "req", to: "s1", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s3"],
      },
      takeaway: "**전진 하한**이 **길이 상한**을 넘지 못해 **수정 횟수**가 막힌다",
      narration: "퍼셉트론은 틀린 분류를 고칠 때마다 정답 방향으로 γ 이상 전진하고 길이의 제곱은 R² 이하로만 늘어난다. 방향 성분이 가중치의 길이를 넘지 못하므로 Mγ ≤ R√M이고 M ≤ (R/γ)²다. R=5, γ=1이면 수정은 25번 이하다(가정). γ=0이면 이 상한을 얻지 못한다.",
      mentions: ["전진 하한", "길이 상한", "수정 횟수"],
    },
    {
      label: "경계",
      title: "길이는 방향을, 투영은 수직 성분을 버린다",
      subtitle: "13절 · 같은 이동 (3,4)에서 따로 구한 두 결과",
      diagram: {
        nodes: [REQ("(3, 4)"), S1("길이 5", "방향 버림", "warn"), S3("가로 기준 (1,0)", "투영 (3,0)", "warn"), S2("다음 글 · 행렬", "여러 방향을 변환", "muted")],
        edges: [{ from: "req", to: "s1" }, { from: "req", to: "s3" }, { from: "s3", to: "s2", dashed: true, dir: "none" }],
        pulses: [{ from: "req", to: "s3", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s1", "s3"],
      },
      takeaway: "**길이 5**만 남기면 방향을 잃고, 가로 **투영**만 남기면 세로 이동 (0,4)를 잃는다",
      narration: "(3,4)와 (−3,−4)는 방향이 반대지만 길이는 둘 다 5다. (3,4)를 가로 기준 (1,0)에 투영하면 (3,0)이 남고 수직 성분 (0,4)는 사라진다. 다음 글에서는 행렬로 여러 방향을 한꺼번에 바꾸는 과정을 본다.",
      mentions: ["길이 5", "가로 기준 (1,0)", "투영", "(3,0)", "행렬"],
    },
  ],
};
