// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 mapping, 장면 8 distribution, 장면 9 expectation, 장면 10 source-formulas, 장면 11 transform-boundary, 장면 12 product-boundary, 장면 13 square-boundary, 장면 14 limits, 장면 15 review
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/math-random-variables-expectation(1권 2부 6장 6.3절). 장 층(chapter:probability)의 "확률변수·평균" 칸(C0·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(15개, 순서 그대로): 위 주석의 목록과 같다.
 * 무대 틀: 주인공 "동전 기록"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있고 이 글의 값은 앞면 개수 0·1·2다(6.1절은 절반씩 세 번, 6.2절은 네 기록, 6.4절은 점수 3·2·2·1).
 * 첫 장면은 장 층의 해당 장면 상태(동전 기록, "확률변수·평균" 칸이 켜짐)와 같다.
 * 숫자는 모두 글에 있는 값이다: 네 기록 HH·HT·TH·TT 비중 1/4씩 → 앞면 개수 2·1·1·0, 비중 1/4·1/2·1/4, 기댓값 0+1/2+1/2=1,
 * 점수 3+2×개수 → 7·5·5·3 평균 5, 앞면 확률 0.7이면 기댓값 1.4·최빈값 2, 2X+3Y=4·5·5·6 평균 5,
 * E[XY]=1/2 대 E[X]E[Y]=1, E[X²]=3/2 대 (E[X])²=1, 값 2ᵏ에 확률 2⁻ᵏ면 기여는 항마다 1.
 * 질문 하나: 기록을 숫자로 바꾸면 무엇이 남고 무엇이 사라질까?
 */
const ZOOM = { path: ["1권 이론", "왜 되나", "확률과 로그"], origin: { x: 66, y: 99 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string): ShortNode => N("req", "동전 기록", role, C[0], R[0], "accent");
const S1 = (label: string, role: string, tone: ShortNode["tone"] = "base") => N("s1", label, role, C[1], R[0], tone);
const S2 = (label: string, role: string, tone: ShortNode["tone"] = "base") => N("s2", label, role, C[1], R[1], tone);
const S3 = (label: string, role: string, tone: ShortNode["tone"] = "base") => N("s3", label, role, C[0], R[1], tone);

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-rv-expectation",
  tag: "확률변수·평균",
  question: "기록을 숫자로 바꾸면 무엇이 남고 무엇이 사라질까?",
  scenes: [
    {
      label: "개요",
      title: "앞·뒤와 뒤·앞은 순서가 달라도 앞면이 한 번이다",
      subtitle: "1절 · 앞면 개수를 적으면 2, 1, 1, 0이다",
      diagram: {
        nodes: [REQ("네 기록"), S1("기록별 개수", "2·1·1·0", "accent"), S2("순서 정보", "1이면 두 경우", "warn"), S3("네 값의 평균", "기댓값 1", "accent")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2", dashed: true }, { from: "s1", to: "s3" }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s1", "s2"],
      },
      takeaway: "두 기록이 모두 **1**이라 순서는 알 수 없다. 네 기록의 비중이 같으면 **기댓값**도 1이다",
      narration: "동전 기록 앞·뒤와 뒤·앞을 앞면 개수로 바꾸면 둘 다 1이 된다. 개수만 쓰면 순서 정보가 사라진다. 네 기록이 나올 가능성을 똑같이 놓고 2, 1, 1, 0을 평균하면 기댓값 1이 나온다.",
      mentions: ["동전 기록", "순서 정보", "기댓값"],
    },
    {
      label: "상자",
      title: "기록·숫자 규칙·비중을 함께 넣어야 평균이 나온다",
      subtitle: "2절 · 입력 셋과 출력",
      diagram: {
        nodes: [REQ("기록과 비중"), S1("숫자 규칙", "기록→앞면 개수"), S2("비중표", "같은 숫자 모음"), S3("평균 하나", "값×비중의 합", "accent")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3" }],
        pulses: [{ from: "s1", to: "s2", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s3"],
      },
      takeaway: "**숫자 규칙**과 **비중표**를 거쳐 **평균 하나**가 나온다",
      narration: "동전 기록은 가능한 기록과 각 기록의 비중, 기록을 숫자로 바꾸는 숫자 규칙을 함께 받는다. 같은 숫자로 간 기록의 비중을 합하면 비중표가 되고, 각 숫자에 비중을 곱해 더하면 평균 하나가 나온다. 평균 하나로 줄이면 표의 모양은 되찾을 수 없다.",
      mentions: ["동전 기록", "숫자 규칙", "비중표", "평균 하나"],
    },
    {
      label: "사례",
      title: "네 기록의 앞면 개수 2·1·1·0을 비중대로 더하면 1이다",
      subtitle: "3절 · 숫자 1에 두 기록이 모인다",
      diagram: {
        nodes: [REQ("2·1·1·0"), S1("1의 비중", "1/4+1/4=1/2", "accent"), S2("0·2의 비중", "각각 1/4"), S3("평균 계산", "0+1/2+1/2=1", "accent")],
        edges: [{ from: "req", to: "s1" }, { from: "req", to: "s2" }, { from: "s1", to: "s3" }, { from: "s2", to: "s3" }],
        pulses: [{ from: "req", to: "s1", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s1", "s3"],
      },
      takeaway: "**1의 비중**은 1/2이고 **평균 계산**은 0+1/2+1/2=1이다",
      narration: "앞뒤 기회가 반반이고 두 던짐이 서로 영향을 주지 않는다고 정한다(가정). 네 기록의 비중은 각각 1/4이고 앞면 개수는 2, 1, 1, 0이므로 1의 비중은 1/4+1/4=1/2이고 0·2의 비중은 각각 1/4이다. 평균 계산은 0, 1/2, 1/2을 더해 1이 된다.",
      mentions: ["1의 비중", "0·2의 비중", "평균 계산"],
    },
    {
      label: "그림",
      title: "같은 숫자로 모여도 비중은 하나도 사라지지 않는다",
      subtitle: "4절 · 값을 합치는 일과 비중을 잃는 일",
      diagram: {
        nodes: [REQ("네 비중 1/4"), S1("값 모으기", "1은 두 칸의 합"), S2("전체 비중", "1/4+1/2+1/4=1", "accent"), S3("하나 지우기", "1보다 작아짐", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3", dashed: true }],
        pulses: [{ from: "req", to: "s1", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s2", "s3"],
      },
      takeaway: "**값 모으기**에서 **전체 비중**은 1로 유지된다",
      narration: "앞·뒤와 뒤·앞이 하나의 숫자로 합쳐져도 두 비중은 모두 남는다. 같은 숫자가 되었다는 이유로 하나 지우기를 하면 둘 중 하나의 1/4을 잃어 전체 비중이 1보다 작아진다. 값을 합치는 일과 비중을 잃는 일을 혼동하지 않아야 한다.",
      mentions: ["값 모으기", "전체 비중", "하나 지우기"],
    },
    {
      label: "이유",
      title: "필요한 질문이 보존되는 만큼만 기록을 줄인다",
      subtitle: "5절 · 점수는 개수로, 첫 던짐은 다른 숫자로",
      diagram: {
        nodes: [REQ("기록 목록"), S1("점수 계산", "개수만 있으면 됨", "accent"), S2("첫 던짐", "1만으론 못 답함", "warn"), S3("다른 숫자", "앞 1·뒤 0")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2", dashed: true }, { from: "s2", to: "s3" }],
        pulses: [{ from: "s2", to: "s3", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s2", "s3"],
      },
      takeaway: "**점수 계산**에는 개수로 충분하고 **첫 던짐**에는 **다른 숫자**를 함께 둔다",
      narration: "동전 기록에서 점수를 계산하는 데는 앞면 개수만으로 충분하다. 그러나 첫 던짐이 무엇이었는지 다시 물으면 숫자 1만으로는 답할 수 없어서 첫 결과가 앞면일 때 1, 뒷면일 때 0이라는 다른 숫자를 함께 보관해야 한다.",
      mentions: ["동전 기록", "점수 계산", "첫 던짐", "다른 숫자"],
    },
    {
      label: "이름",
      title: "기록을 숫자로 바꾸는 함수는 확률변수, 평균은 기댓값이다",
      subtitle: "6절 · 앞에서 한 일에 붙이는 이름",
      diagram: {
        nodes: [REQ("가능한 기록"), S1("확률변수 X", "기록→숫자", "accent"), S2("PMF", "값별 비중표"), S3("E[X]", "기댓값 1", "accent")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3" }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s1", "s2", "s3"],
      },
      takeaway: "**확률변수 X**, **PMF**, **E[X]**가 앞에서 한 일의 이름이다",
      narration: "동전 기록의 가능한 기록을 정한 숫자로 바꾸는 함수가 확률변수 X이고, 같은 숫자로 간 비중을 모은 표가 확률질량함수(PMF)이며, 각 값에 비중을 곱해 더한 평균이 기댓값 E[X]이다. 이 사례에서 E[X]는 1이다.",
      mentions: ["동전 기록", "확률변수 X", "PMF", "E[X]"],
    },
    {
      label: "함수",
      title: "같은 입력에는 같은 숫자를 주고 서로 다른 입력도 같은 숫자로 간다",
      subtitle: "7절 · 함수는 고정, 출력은 정보를 지운다",
      diagram: {
        nodes: [REQ("HT"), S1("X(HT)", "늘 1", "accent"), S2("X(TH)", "역시 1"), S3("순서 복원", "못 함", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "s2", to: "s1", dir: "none" }, { from: "s1", to: "s3", dashed: true }],
        pulses: [{ from: "req", to: "s1", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s1", "s3"],
      },
      takeaway: "**X(HT)**와 **X(TH)**가 모두 1이라 **순서 복원**은 못 한다",
      narration: "X(HH)=2, X(HT)=1, X(TH)=1, X(TT)=0이다. HT를 다시 넣으면 다시 1이므로 함수가 값을 임의로 바꾸는 것은 아니다. 다만 서로 다른 두 기록이 같은 출력 1로 가서 출력만으로는 순서를 복원할 수 없다.",
      mentions: ["X(HT)", "X(TH)", "순서 복원"],
    },
    {
      label: "분포",
      title: "앞면이 한 번 나올 확률은 두 기록의 비중을 더해 구한다",
      subtitle: "8절 · 기록별 확률에서 값별 확률로",
      diagram: {
        nodes: [REQ("HT와 TH"), S1("1의 확률", "1/4+1/4=1/2", "accent"), S2("0·2의 확률", "각각 1/4"), S3("확률의 합", "1/4+1/2+1/4=1", "accent")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s3" }, { from: "s2", to: "s3" }],
        pulses: [{ from: "req", to: "s1", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s1", "s3"],
      },
      takeaway: "**1의 확률**은 1/2이고, 0과 1과 2가 나올 **확률의 합**은 1이다",
      narration: "앞면 수가 1인 HT와 TH의 비중을 합치면 1의 확률은 1/4+1/4=1/2이다. 0·2의 확률은 각각 1/4이다. 세 값에 1/3씩 주면 1이 나오는 두 기록의 비중을 놓친다.",
      mentions: ["1의 확률", "0·2의 확률", "확률의 합"],
      textOnly: ["HT와 TH"],
    },
    {
      label: "기댓값",
      title: "네 행으로 계산해도 세 값으로 계산해도 평균은 1이다",
      subtitle: "9절 · 기댓값은 최빈값·실현값과 다르다",
      diagram: {
        nodes: [REQ("값별 비중"), S1("네 행 계산", "합 1", "accent"), S2("세 값 계산", "합 1", "accent"), S3("앞면 0.7", "평균 1.4, 최빈 2", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "req", to: "s2" }, { from: "s2", to: "s3", dashed: true }],
        pulses: [{ from: "req", to: "s2", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s1", "s2", "s3"],
      },
      takeaway: "**네 행 계산**과 **세 값 계산**은 같고 **앞면 0.7**에서는 평균과 최빈값이 갈린다",
      narration: "원래 네 행으로 계산해도 값을 미리 합친 세 값 표로 계산해도 기댓값은 1이다. 각 던짐의 앞면 확률을 0.7로 바꾸고 독립이라고 정하면(가정) 기댓값은 1.4이고 최빈값은 2여서 두 양은 다르며, 1.4는 한 번의 실행에서 나올 수 있는 앞면 개수도 아니다.",
      mentions: ["네 행 계산", "세 값 계산", "앞면 0.7"],
    },
    {
      label: "원문",
      title: "원문의 값 모으기와 함수의 평균 식에 같은 값을 넣는다",
      subtitle: "10절 · MIT 6.041SC 강의 5",
      diagram: {
        nodes: [REQ("X=0,1,2"), S1("원문 식", "E[g(X)]=Σ g·pₓ", "accent"), S2("g(x)=2x+3", "평균 5점"), S3("g(x)=x²", "평균 3/2", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s1", to: "s3" }],
        pulses: [{ from: "req", to: "s1", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s2", "s3"],
      },
      takeaway: "**g(x)=2x+3**일 때 평균은 5점이고 **g(x)=x²**일 때는 3/2이다",
      narration: "강의 5의 주사위 예시에서 쓰는 원문 식을 동전 두 번의 기록에 적용한다. X=1인 HT와 TH가 각각 1/4씩을 차지한다. X의 세 값에 g(x)=2x+3을 적용하고 비중대로 평균하면 5점이다. g(x)=x²로 바꾸면 0×1/4+1×1/2+4×1/4=3/2이다.",
      mentions: ["원문 식", "g(x)=2x+3", "g(x)=x²"],
      textOnly: ["x=1 넣기"],
    },
    {
      label: "합",
      title: "서로 묶인 두 숫자도 합은 나누어 계산해 5가 된다",
      subtitle: "11절 · 합의 기댓값은 독립이 필요 없다",
      diagram: {
        nodes: [REQ("X와 Y=2−X"), S1("2X+3Y", "4·5·5·6"), S2("나누어 계산", "2·1+3·1=5", "accent"), S3("필요한 조건", "고정 배수·유한", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3", dashed: true }],
        pulses: [{ from: "s1", to: "s2", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s2", "s3"],
      },
      takeaway: "**2X+3Y**의 평균 5는 **나누어 계산**해도 같다",
      narration: "앞면 수 X와 뒷면 수 Y=2−X는 독립이 아니지만 네 행의 2X+3Y는 4, 5, 5, 6이고 평균은 5이다. E[2X+3Y]=2×1+3×1=5로 나누어 계산해도 같은 것은 같은 기록의 비중을 곱한 합에 분배법칙을 쓰기 때문이다. 필요한 조건은 고정된 배수와 유한한 기댓값이다.",
      mentions: ["2X+3Y", "나누어 계산", "필요한 조건"],
    },
    {
      label: "곱",
      title: "곱은 같은 행의 짝이 남아 평균을 따로 곱한 값과 다르다",
      subtitle: "12절 · E[XY]=1/2 대 E[X]E[Y]=1",
      diagram: {
        nodes: [REQ("같은 행의 짝"), S1("곱 XY", "0·1·1·0", "accent"), S2("E[XY]", "1/2", "accent"), S3("E[X]E[Y]", "1", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3", dashed: true }],
        pulses: [{ from: "req", to: "s1", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s2", "s3"],
      },
      takeaway: "**E[XY]**는 1/2이고 **E[X]E[Y]**는 1이다",
      narration: "같은 X와 Y를 곱하면 네 행의 곱 XY는 0, 1, 1, 0이라 E[XY]는 1/2이다. 평균을 먼저 곱한 E[X]E[Y]는 1이어서 X가 큰 행에서 Y가 작다는 관계를 지우면 같은 답이 나오지 않는다.",
      mentions: ["곱 XY", "E[XY]", "E[X]E[Y]"],
    },
    {
      label: "제곱",
      title: "먼저 제곱한 평균 3/2와 평균을 제곱한 1은 다르다",
      subtitle: "13절 · 차이 1/2는 흔들림",
      diagram: {
        nodes: [REQ("값 0·1·2"), S1("E[X²]", "3/2", "accent"), S2("(E[X])²", "1", "warn"), S3("차이", "1/2는 제곱 거리", "accent")],
        edges: [{ from: "req", to: "s1" }, { from: "req", to: "s2" }, { from: "s1", to: "s3" }, { from: "s2", to: "s3" }],
        pulses: [{ from: "req", to: "s1", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s1", "s2", "s3"],
      },
      takeaway: "**E[X²]**=3/2와 **(E[X])²**=1의 **차이**는 1/2이다",
      narration: "값 0·1·2의 제곱 4, 1, 1, 0을 평균하면 E[X²]는 3/2이고, 평균 1을 먼저 제곱하면 1이다. 차이 1/2은 평균에서 얼마나 떨어졌는지 제곱해 평균한 값과 같다. 앞면 수가 항상 1인 별도 모형에서는 두 값이 모두 1이다.",
      mentions: ["E[X²]", "(E[X])²", "차이"],
    },
    {
      label: "한계",
      title: "값마다 기여가 1씩 쌓이면 유한한 평균이 없다",
      subtitle: "14절 · 평균의 존재와 반복의 조건",
      diagram: {
        nodes: [REQ("두 사례 비교"), S1("2ᵏ와 2⁻ᵏ", "곱은 항마다 1", "accent"), S2("기여 합", "+∞", "warn"), S3("복사한 칸", "처음 값 유지", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3", dashed: true }],
        pulses: [{ from: "req", to: "s1", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s2", "s3"],
      },
      takeaway: "**기여 합**이 무한한 예와 **복사한 칸**의 평균이 첫 값에 머무는 예를 구별한다",
      narration: "k=1, 2, …일 때 값과 확률을 각각 2ᵏ와 2⁻ᵏ로 두자. 확률을 모두 더하면 1이다. 각 항의 기여는 1씩 무한히 쌓여 기여 합이 +∞가 된다. 이번에는 동전 기록 하나의 앞면 수를 모든 칸에 복사한다. 복사한 칸이 늘어도 처음 값이 0이나 2였다면 평균은 그대로 0이나 2다.",
      mentions: ["2ᵏ와 2⁻ᵏ", "기여 합", "복사한 칸"],
    },
    {
      label: "복습",
      title: "숫자로 줄이거나 순서를 바꾸기 전에 세 가지를 예측한다",
      subtitle: "15절 · 답은 7·8절, 9절, 11·12·13절",
      diagram: {
        nodes: [REQ("세 문제"), S1("순서 복원?", "못 한다", "accent"), S2("1.4 대 2", "평균과 최빈값", "accent"), S3("곱·제곱", "순서 교환 불가", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "req", to: "s2" }, { from: "req", to: "s3" }],
        pulses: [{ from: "req", to: "s3", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s1", "s2", "s3"],
      },
      takeaway: "**순서 복원**은 못 하고 **1.4 대 2**는 다르며 **곱·제곱**은 교환이 안 된다",
      narration: "앞면 수 1만 받으면 순서를 되찾을 수 없고(7·8절), 앞면 확률 0.7에서는 기댓값 1.4가 최빈값 2와 다르며(9절), 합은 나누어도 곱과 제곱은 순서를 교환하면 값이 달라진다(11·12·13절). 동전 기록을 다룰 때 이 셋을 먼저 확인한다.",
      mentions: ["동전 기록", "순서 복원", "1.4 대 2", "곱·제곱"],
      textOnly: ["세 문제"],
    },
  ],
};
