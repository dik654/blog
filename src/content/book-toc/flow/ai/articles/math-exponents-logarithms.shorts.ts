// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 exponents, 장면 8 logarithms, 장면 9 log-identities, 장면 10 log-bases, 장면 11 applications, 장면 12 source, 장면 13 numerical, 장면 14 boundaries
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/math-exponents-logarithms(1권 2부 6장 6.1절). 장 층(chapter:probability)의 "지수·로그" 칸(C1·R0)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(14개, 순서 그대로): 위 주석의 목록과 같다.
 * 무대 틀: 주인공 "앞면 확률"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있고 이 글의 값은 "절반씩 세 번"이다(6.2절의 네 기록, 6.3절의 0·1·2, 6.4절의 3·2·2·1과 다르다).
 * 첫 장면은 장 층의 해당 장면 상태(앞면 확률 C0·R0, "지수·로그" 칸이 켜지고 역할 "1/8 ↔ 지수 −3")와 같다.
 * 숫자는 모두 글에 있는 값이다: 시작 1, 배율 1/2, 세 번이면 1/8, 밑 2의 지수 −3(밑 1/2이면 3), 1/2×1/4=1/8과 1+2=3, 2⁻³=1/8,
 * 독립 가정 대 한 번 복사하면 1/2, 2000번의 곱은 float에서 0.0이지만 2000·ln(0.5)≈−1386.294361은 남음, log-sum-exp·log1p.
 * 질문 하나: 긴 곱을 어떻게 안전하게 다룰까?
 */
const ZOOM = { path: ["1권 이론", "왜 되나", "확률과 로그"], origin: { x: 222, y: 25 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => N("req", "앞면 확률", role, C[0], R[0], tone);
const S1 = (label: string, role: string, tone: ShortNode["tone"] = "base") => N("s1", label, role, C[1], R[0], tone);
const S2 = (label: string, role: string, tone: ShortNode["tone"] = "base") => N("s2", label, role, C[1], R[1], tone);
const S3 = (label: string, role: string, tone: ShortNode["tone"] = "base") => N("s3", label, role, C[0], R[1], tone);
const S4 = (label: string, role: string, tone: ShortNode["tone"] = "base") => N("s4", label, role, C[0], R[2], tone);

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-exp-log",
  tag: "지수·로그",
  question: "긴 곱을 어떻게 안전하게 다룰까?",
  scenes: [
    {
      label: "개요",
      title: "독립적으로 세 번 던져 모두 앞면일 확률은 1/8이다",
      subtitle: "1절 · (1/2)³과 2⁻³은 둘 다 1/8이다",
      diagram: {
        nodes: [REQ("한 번에 1/2"), S1("세 번 던지기", "모두 앞면 1/8", "accent"), S3("한 번만 던짐", "복사하면 1/2", "warn"), S2("밑이 2", "지수 −3")],
        edges: [{ from: "req", to: "s1" }, { from: "req", to: "s3" }, { from: "s1", to: "s2" }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s1", "s2"],
      },
      takeaway: "**1/8**은 밑이 1/2일 때 지수 3, 밑이 2일 때 **지수 −3**으로 나타낸다",
      narration: "앞면 확률이 1/2인 동전을 서로 독립적으로 세 번 던진다고 하자. 모두 앞면일 확률은 1/2, 1/4, 1/8 순서로 줄어든다. 세 번 던지기와 한 번 던진 결과를 세 칸에 복사하기는 다르다. 복사한 세 칸이 모두 앞면일 확률은 1/2이다.",
      mentions: ["앞면 확률", "세 번 던지기", "1/2", "지수 −3"],
    },
    {
      label: "상자",
      title: "시작값 1과 배율 1/2를 세 번 적용하면 1/8과 횟수 3이 나온다",
      subtitle: "2절 · 한 번마다 같은 배율을 곱한다",
      diagram: {
        nodes: [REQ("1, 1/2, 3번"), S1("한 번 적용", "×1/2, 횟수 +1"), S2("세 번 적용", "남은 값 1/8", "accent"), S3("되짚기", "1/8에서 3번")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3", dashed: true }],
        pulses: [{ from: "s1", to: "s2", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s2", "s3"],
      },
      takeaway: "**세 번 적용**하면 남은 값 1/8, 횟수 3을 얻는다",
      narration: "시작값 1에 앞면 확률 1/2을 곱한다. 이 계산을 세 번 적용하므로 곱한 횟수는 3이다. 1/2은 측정값이 아니라 설명을 위해 정한 공정한 동전의 확률이다(가정). 거꾸로 남은 값 1/8에서 되짚기를 하면 1→1/2→1/4→1/8이어서 답은 3이다.",
      mentions: ["앞면 확률", "세 번 적용", "되짚기"],
    },
    {
      label: "사례",
      title: "여덟 순서 중 앞앞앞 하나이므로 1/8이고 곱해도 같다",
      subtitle: "3절 · 두 기록은 같은 상황이다",
      diagram: {
        nodes: [REQ("앞앞앞"), S1("순서 여덟", "그중 한 가지"), S2("곱셈", "1/2×1/2×1/2", "accent"), S3("두 구간", "1/2×1/4=1/8", "accent")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "req", to: "s3", dashed: true }],
        pulses: [{ from: "s1", to: "s2", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s2", "s3"],
      },
      takeaway: "**곱셈**은 1/8이고 **두 구간**은 횟수 1+2=3이다",
      narration: "세 번의 결과를 앞과 뒤로 적으면 순서 여덟 가지 중 앞앞앞은 하나라 1/8이다. 곱셈으로 계산해도 1/8=0.125다. 한 번 줄인 부분과 두 번 줄인 부분은 1/2×1/4=1/8이고 횟수로는 1+2=3이다.",
      mentions: ["순서 여덟", "곱셈", "두 구간"],
    },
    {
      label: "그림",
      title: "위 막대는 절반씩 줄고 아래 눈금은 한 칸씩 늘어난다",
      subtitle: "4절 · 같은 수가 아니라 같은 상황의 두 눈금",
      diagram: {
        nodes: [REQ("1에서 1/8"), S1("위 막대", "남은 양", "accent"), S2("아래 눈금", "줄인 횟수 3", "accent"), S3("줄어든 차이", "1/2 대 1/8", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2", dashed: true }, { from: "s2", to: "s3", dashed: true }],
        pulses: [{ from: "req", to: "s1", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s2", "s3"],
      },
      takeaway: "막대 1/8과 눈금 3은 **다른 수**이고 줄어든 차이도 다르다",
      narration: "위 막대는 남은 양을 같은 길이 기준으로 그린 것이고 아래 눈금은 줄인 횟수다. 막대가 1/8인 장면에서 눈금은 3이다. 눈금이 한 칸 늘 때 줄어든 차이는 1에서 1/2로 갈 때 1/2이고 1/4에서 1/8로 갈 때 1/8이어서 같지 않다.",
      mentions: ["위 막대", "아래 눈금", "줄어든 차이"],
    },
    {
      label: "필요",
      title: "2000번 줄인 양도 횟수 2000으로 비교한다",
      subtitle: "5절 · 아주 작은 양의 다른 기록",
      diagram: {
        nodes: [REQ("절반 2000번"), S1("횟수 기록", "2000과 2001", "accent"), S2("작은 소수", "구별 못 할 수도", "warn"), S3("1/3", "1과 2 사이", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "req", to: "s2", dashed: true }, { from: "s1", to: "s3", dashed: true }],
        pulses: [{ from: "req", to: "s1", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s1", "s3"],
      },
      takeaway: "**횟수 기록**은 2000과 2001의 차이 1을 남긴다",
      narration: "앞면 확률을 2000번 곱한 값은 작은 소수로 직접 쓰는 대신 횟수 2000으로 보관할 수 있고, 2001번은 두 횟수의 차이 1에서 읽는다. 같은 양의 다른 기록이다. 1/3은 1과 2 사이라 횟수를 정수에만 묶을 수 없다.",
      mentions: ["앞면 확률", "횟수 기록", "1/3"],
    },
    {
      label: "이름",
      title: "같은 배율의 반복은 거듭제곱, 되묻는 계산은 로그다",
      subtitle: "6절 · 앞에서 한 일에 붙이는 이름",
      diagram: {
        nodes: [REQ("(1/2)³"), S1("거듭제곱", "(1/2)³=1/8", "accent"), S2("밑과 지수", "밑 1/2, 지수 3"), S3("로그 질문", "1/8이면 몇 번?", "accent")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3" }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s1", "s3"],
      },
      takeaway: "**밑**을 2로 정하면 1/8의 지수는 −3, 1/2이면 3이다",
      narration: "같은 배율을 거듭 적용하는 계산이 거듭제곱이고 반복할 배율과 적용 정도는 밑과 지수로 읽는다. 결과에서 필요한 지수를 되묻는 계산이 로그 질문이다. 밑을 2로 정하면 1/8을 만들 지수는 −3이고 밑을 1/2로 정하면 3이다.",
      mentions: ["거듭제곱", "밑과 지수", "로그 질문"],
    },
    {
      label: "지수",
      title: "같은 밑의 곱은 지수를 더하고 0·음수·분수로 넓힌다",
      subtitle: "7절 · 2³×2²=2⁵",
      diagram: {
        nodes: [REQ("2를 곱함"), S1("같은 밑", "2³×2²=2⁵", "accent"), S2("0과 음수", "2⁻³=1/8", "accent"), S3("분수 지수", "2^(1/2)=√2"), S4("밑이 다름", "3²×2³=72", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3" }, { from: "s3", to: "s4", dashed: true }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s1", "s2"],
      },
      takeaway: "**같은 밑**이어야 지수 3+2=5로 더할 수 있다",
      narration: "2³은 8이고 2를 두 번 더 곱하면 8×4=32이므로 지수가 3+2=5가 된다. 이 관계를 유지하려면 0과 음수 지수에서 a⁰=1, 2⁻³=1/8이어야 하고 2^(1/2)는 √2다. 밑이 다름이면 3²×2³=72처럼 지수를 더할 수 없다.",
      mentions: ["같은 밑", "0과 음수", "밑이 다름"],
    },
    {
      label: "로그",
      title: "1/8에서 필요한 지수 −3을 되찾는다",
      subtitle: "8절 · 밑을 정해야 로그값이 정해진다",
      diagram: {
        nodes: [REQ("결과 1/8"), S1("밑 2 기준", "log₂(1/8)=−3", "accent"), S2("밑 1/2 기준", "로그값 3"), S3("정의 조건", "양수, 밑 1 아님", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3", dashed: true }],
        pulses: [{ from: "req", to: "s1", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s1", "s3"],
      },
      takeaway: "**밑 2 기준**이면 −3, **밑 1/2 기준**이면 3이다",
      narration: "밑 2로 1/8을 만들려면 세 번 곱하는 방향과 반대로 가야 하므로 2⁻³=1/8이고 log₂(1/8)=−3이다. 밑 1/2 기준에서는 같은 양의 로그값이 3이다. 정의 조건은 입력이 양수이고 밑이 양수이며 1이 아닌 것이다.",
      mentions: ["밑 2 기준", "밑 1/2 기준", "정의 조건"],
    },
    {
      label: "곱과 합",
      title: "곱의 로그를 구할 때는 두 로그를 더할 수 있다",
      subtitle: "9절 · 두 번째 예에서는 1과 1을 더한다",
      diagram: {
        nodes: [REQ("1/2과 1/4"), S1("곱의 로그", "−1+(−2)=−3", "accent"), S3("두 수를 바꿈", "1과 1"), S2("합의 로그", "log₂2=1", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "s3", to: "s2" }],
        pulses: [{ from: "req", to: "s1", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s1", "s2"],
      },
      takeaway: "**합의 로그** log₂(1+1)은 1이고, 두 로그의 합 log₂1+log₂1은 0이다",
      narration: "1/2과 1/4을 곱해 보자. 밑을 2로 두면 곱의 로그는 −1과 −2의 합 −3이다. 이번에는 두 수를 1과 1로 바꾼다. 합의 로그는 log₂2라서 1이고, 두 로그를 더하면 0이다. 두 사건의 확률을 그대로 곱해 둘 다 일어날 확률을 구하려면 독립이어야 한다. 일반적으로는 첫 사건의 확률에 그 사건이 일어났을 때 둘째 사건이 일어날 조건부 확률을 곱한다.",
      mentions: ["곱의 로그", "합의 로그", "1과 1"],
    },
    {
      label: "밑 변환",
      title: "밑 2와 자연로그는 같은 양을 다른 단위로 잰다",
      subtitle: "10절 · 3 bit와 3ln2 nat",
      diagram: {
        nodes: [REQ("확률 1/8"), S1("ln2로 나누기", "결과 −3", "accent"), S2("bit와 nat", "3과 2.0794", "accent"), S3("한 항만 변경", "최저 0.5906", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3", dashed: true }],
        pulses: [{ from: "req", to: "s1", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s2", "s3"],
      },
      takeaway: "**한 항만** 단위를 바꾸면 **최저점**이 달라질 수 있다",
      narration: "로그의 밑을 2로 바꾸려면 자연로그를 ln2로 나누기만 하면 된다. ln(1/8)÷ln2=−3이므로 확률 1/8의 비용은 3 bit다. 자연로그로 계산하면 약 2.079442 nat이다. bit와 nat 사이에서 식 전체의 단위를 바꾸면 최저점의 위치는 같다. 이 예에서 한 항만 변경하면 최저점이 0.5에서 0.590616으로 옮겨 간다.",
      mentions: ["ln2로 나누기", "bit와 nat", "한 항만 변경"],
    },
    {
      label: "응용",
      title: "낮게 예측한 실제 사건에는 큰 비용이 붙는다",
      subtitle: "11절 · −log₂q가 0, 1, 3",
      diagram: {
        nodes: [REQ("실제 사건"), S1("놀람도", "−log₂q", "accent"), S2("q 세 값", "비용 0, 1, 3"), S3("교차 엔트로피", "참분포로 평균"), S4("q=0", "유한한 값 없음", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3" }, { from: "s3", to: "s4", dashed: true }],
        pulses: [{ from: "s1", to: "s2", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s2", "s3"],
      },
      takeaway: "**놀람도**는 q=1이면 0, q=1/2이면 1, q=1/8이면 3이다",
      narration: "실제로 일어난 사건에 모형이 준 확률 q의 비용 −log₂q는 놀람도이고 q 세 값 1, 1/2, 1/8에서 0, 1, 3이다. 참분포로 평균내면 교차 엔트로피가 된다. q=0에는 유한한 실수 로그가 없다.",
      mentions: ["놀람도", "q 세 값", "교차 엔트로피", "q=0"],
    },
    {
      label: "원문",
      title: "교재와 CPython은 같은 1/8에서 −3을 낸다",
      subtitle: "12절 · 역관계와 밑 변환 나눗셈",
      diagram: {
        nodes: [REQ("1/8, 밑 2"), S1("OpenStax", "§6.3 역관계 −3", "accent"), S2("§6.5 유도", "m=−1, n=−2"), S3("CPython", "num÷den=−3", "accent"), S4("log(0.0)", "−∞를 안 줌", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3", dashed: true }, { from: "s3", to: "s4", dashed: true }],
        pulses: [{ from: "req", to: "s1", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s3", "s4"],
      },
      takeaway: "**CPython**은 두 자연로그를 나눠 −3을 낸다",
      narration: "OpenStax §6.3의 역관계에 x=1/8, b=2를 넣으면 y=−3이고 §6.5 유도는 m=−1, n=−2의 합 −3을 준다. CPython v3.9.6의 math_log_impl은 num≈−2.07944154를 den≈0.69314718로 나눠 −3을 낸다. math.log(0.0)을 수치 −∞로 돌려준다는 설명과는 다르다.",
      mentions: ["OpenStax", "§6.5 유도", "CPython", "log(0.0)"],
    },
    {
      label: "수치",
      title: "2000번의 곱은 0.0이 되지만 로그의 합은 남는다",
      subtitle: "13절 · CPython 3.9.6 float 실행 기록",
      diagram: {
        nodes: [REQ("2000번 곱"), S1("직접 곱", "0.0 (언더플로)", "warn"), S2("로그 합산", "약 −1386.294361", "accent"), S3("log1p", "약 10⁻²⁰ 반환"), S4("log-sum-exp", "합은 별도 식", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "req", to: "s3", dashed: true }, { from: "s1", to: "s2" }, { from: "s3", to: "s4", dashed: true }],
        pulses: [{ from: "req", to: "s2", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s2", "s1"],
      },
      takeaway: "**직접 곱**은 0.0이지만 **로그 합산**은 −1386.294361이다",
      narration: "수학적으로 2⁻²⁰⁰⁰은 양수지만 이 환경에서는 직접 계산하면 0.0으로 반올림된다(언더플로). 먼저 로그 합산으로 바꾸면 2000·ln(0.5)가 약 −1386.294361로 남아 2001번의 −1386.987508과 구별된다. 확률의 합은 log-sum-exp라는 별도 식이 필요하고 작은 증분은 log1p가 약 10⁻²⁰을 반환한다.",
      mentions: ["직접 곱", "로그 합산", "log1p", "log-sum-exp"],
    },
    {
      label: "경계",
      title: "연산을 바꾸기 전에 입력 조건과 비교 대상을 확인한다",
      subtitle: "14절 · 복사하면 독립이 아니다",
      diagram: {
        nodes: [REQ("복사한 세 칸"), S1("복사 결과", "모두 앞면 1/2", "warn"), S2("밑 1/2", "부호가 뒤집힘", "warn"), S3("0이 된 곱", "로그는 오류", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2", dashed: true }, { from: "s2", to: "s3", dashed: true }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s1", "s2", "s3"],
      },
      takeaway: "로그는 **입력 조건**을 만족할 때만 곱을 합으로 바꾼다",
      narration: "동전을 한 번 던진 결과를 세 칸에 복사하자. 복사 결과는 세 칸이 똑같다. 각 칸의 앞면 확률이 1/2이면 세 칸이 모두 앞면일 확률도 1/2이므로 곱해서 1/8로 계산할 수 없다. 밑 1/2로 바꾸면 값의 부호가 뒤집힌다. 이미 0이 된 곱에 math.log를 적용하면 ValueError가 난다.",
      mentions: ["앞면 확률", "복사 결과", "밑 1/2", "0이 된 곱"],
    },
  ],
};
