// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 shape, 장면 8 composition, 장면 9 source, 장면 10 boundaries
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/math-functions-composition(1권 2부 5장 5.1절). 장 층(chapter:derivatives)의 "함수와 합성" 칸(C1·R0)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(10개, 순서 그대로): 위 주석의 목록과 같다.
 * 무대 틀: 주인공 "숫자 묶음"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있고 이 글의 값은 2다(5.2절의 3, 5.3절의 (2, −1)과 다르다).
 * 첫 장면은 장 층의 해당 장면 상태(숫자 묶음 2, "함수와 합성" 칸에 2→7→49가 켜짐)와 같다.
 * 숫자는 모두 글에 있는 값이다: g(x)=3x+1, f(u)=u², 2→7→49, 순서를 바꾸면 2→4→13, 공역 대 치역(제곱은 0 이상), √x는 x≥0,
 * 교재 정의 (f∘g)(x)=f(g(x)), 딥러닝 책 연결식에 같은 2를 넣으면 7→49→49(가정), 결합법칙은 성립하고 교환법칙은 아니다.
 * 질문 하나: 계산 둘을 이을 때 무엇을 확인해야 할까?
 */
const ZOOM = { path: ["1권 이론", "변화율과 기울기", "함수와 합성"], origin: { x: 222, y: 25 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string): ShortNode => N("req", "숫자 묶음", role, C[0], R[0], "accent");
const S1 = (label: string, role: string, tone: ShortNode["tone"] = "base") => N("s1", label, role, C[1], R[0], tone);
const S2 = (label: string, role: string, tone: ShortNode["tone"] = "base") => N("s2", label, role, C[1], R[1], tone);
const S3 = (label: string, role: string, tone: ShortNode["tone"] = "base") => N("s3", label, role, C[0], R[1], tone);

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-fn-compose",
  tag: "함수와 합성",
  question: "계산 둘을 이을 때 무엇을 확인해야 할까?",
  scenes: [
    {
      label: "개요",
      title: "같은 2가 순서에 따라 49 또는 13이 된다",
      subtitle: "1절 · 두 계산을 이을 때 확인할 것",
      diagram: {
        nodes: [REQ("2"), S1("함수와 합성", "2→7→49", "accent"), S2("순서 반대", "2→4→13", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "req", to: "s2", dashed: true }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s1", "s2"],
      },
      takeaway: "**2→7→49**와 순서를 바꾼 **2→4→13**은 결과가 다르다",
      narration: "숫자 묶음 2에 세 배 하고 1을 더한 뒤 제곱하면 2→7→49를 지난다. 순서를 바꿔 제곱을 먼저 하면 2→4→13이 되어 결과가 달라진다. 계산을 이을 때는 무엇을 먼저 계산하는지와 그 결과를 다음 계산이 받을 수 있는지를 확인해야 한다.",
      mentions: ["숫자 묶음", "2→7→49", "2→4→13"],
    },
    {
      label: "상자",
      title: "밖에서는 2가 들어가 49가 나오는 것만 보인다",
      subtitle: "2절 · 입구와 출구의 약속",
      diagram: {
        nodes: [REQ("입구 2"), S1("계산 장치", "안은 모름"), S2("출력", "49", "accent")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s2"],
      },
      takeaway: "**계산 장치**의 안쪽은 모르고 **출력** 49만 보인다",
      narration: "숫자 묶음 2를 계산 장치 하나에 넣었더니 49가 나왔다고 하자(가정). 바깥에서는 시작값과 결과만 보이므로 안쪽에서 몇 번 계산했는지는 아직 알 수 없다. 받는 값과 돌려주는 값은 모두 실수 하나라고 약속한다(가정).",
      mentions: ["숫자 묶음", "계산 장치", "출력"],
    },
    {
      label: "사례",
      title: "2를 세 배 하고 1을 더해 7을 만든 뒤 제곱한다",
      subtitle: "3절 · 두 규칙으로 나눈 계산",
      diagram: {
        nodes: [REQ("2"), S1("첫 규칙", "3×2+1=7", "accent"), S2("둘째 규칙", "7×7=49", "accent")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2", label: "7" }],
        pulses: [{ from: "s1", to: "s2", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s1", "s2"],
      },
      takeaway: "**첫 규칙**이 7을 만들고 **둘째 규칙**이 7×7=49를 낸다",
      narration: "안에는 두 규칙이 들어 있다. 첫 규칙은 숫자 묶음 2를 세 배 하고 1을 더해 3×2+1=7을 만들고, 둘째 규칙은 받은 수를 자기 자신과 곱해 7×7=49를 낸다. 두 단계로 나누면 첫 계산이 7을 만들었는지와 둘째 계산이 그 7을 받았는지를 따로 검사할 수 있다.",
      mentions: ["숫자 묶음", "첫 규칙", "둘째 규칙"],
    },
    {
      label: "그림",
      title: "둘째 계산이 받는 수는 처음의 2가 아니라 7이다",
      subtitle: "4절 · 앞 결과가 다음 재료가 된다",
      diagram: {
        nodes: [REQ("2"), S1("첫 규칙", "결과 7"), S2("둘째 규칙", "받는 수 7", "accent"), S3("처음 값 2", "다시 안 씀", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2", label: "7" }, { from: "req", to: "s3", dashed: true }],
        pulses: [{ from: "s1", to: "s2", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s3"],
      },
      takeaway: "**둘째 규칙**은 **처음 값 2**가 아니라 7을 받는다",
      narration: "두 번째 계산에 도착하는 수는 처음 넣었던 2가 아니라 7이다. 각 단계가 바로 앞 결과를 받는다는 약속 때문에 전체 결과가 49로 정해진다.",
      mentions: ["둘째 규칙", "처음 값 2"],
    },
    {
      label: "필요",
      title: "순서가 다르면 결과가 달라지고 범위도 따로 본다",
      subtitle: "5절 · 순서와 허용 범위를 검사하는 이유",
      diagram: {
        nodes: [REQ("2"), S1("g 다음 f", "2→7→49"), S2("f 다음 g", "2→4→13", "warn"), S3("허용 범위", "중간값 검사", "accent")],
        edges: [{ from: "req", to: "s1" }, { from: "req", to: "s2", dashed: true }, { from: "s2", to: "s3" }],
        pulses: [{ from: "req", to: "s2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s2", "s3"],
      },
      takeaway: "49와 13의 차이는 **연결 순서**이고 **허용 범위**는 따로 확인한다",
      narration: "숫자 묶음 2라도 제곱부터 하면 4가 되고 그 뒤 세 배 하고 1을 더하면 13이다. 차이는 계산 실수가 아니라 연결 순서에서 나온다. 다음 단계가 음이 아닌 수만 받는다면 첫 단계가 만든 수가 그 범위에 드는지도 확인해야 한다.",
      mentions: ["숫자 묶음", "허용 범위"],
    },
    {
      label: "이름",
      title: "규칙은 함수, 허용한 입력은 정의역, 연결은 합성이다",
      subtitle: "6절 · 앞에서 한 일에 붙이는 이름",
      diagram: {
        nodes: [REQ("입력 x"), S1("함수", "g와 f", "accent"), S2("정의역", "넣어도 되는 값"), S3("합성 f∘g", "g 다음 f", "accent")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3" }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s1", "s3"],
      },
      takeaway: "세 배 하는 규칙 g와 제곱하는 규칙 f를 **함수**로, 이은 것을 **합성 f∘g**로 부른다",
      narration: "세 배 하고 1을 더하는 규칙을 g(x)=3x+1, 제곱하는 규칙을 f(u)=u²라고 쓴다. 허용한 입력의 집합이 정의역이고 g 다음에 f를 적용하는 새 함수가 합성 f∘g다. 서로 다른 입력이 같은 결과로 가도 되지만 각 입력의 결과는 하나씩이다.",
      mentions: ["함수", "정의역", "합성 f∘g"],
    },
    {
      label: "범위",
      title: "선언한 공역과 실제로 닿는 치역은 다르다",
      subtitle: "7절 · 제곱은 0 이상, g의 출력 7은 통과",
      diagram: {
        nodes: [REQ("2"), S1("g의 출력", "7, 실수"), S2("공역", "선언한 집합"), S3("치역", "0 이상만", "accent")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3" }],
        pulses: [{ from: "req", to: "s1", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s2", "s3"],
      },
      takeaway: "제곱의 **공역**은 실수 전체지만 **치역**은 0 이상이다",
      narration: "f를 실수에서 실수로 가는 제곱 함수라고 선언하면 공역은 실수 전체이지만 제곱 결과는 음수가 될 수 없어 치역은 0 이상이다. 실수 제곱근 √x는 x≥0에서만 정의된다. g의 출력 7은 f가 받는 실수에 속해 연결할 수 있다.",
      mentions: ["g의 출력", "공역", "치역"],
    },
    {
      label: "합성",
      title: "안쪽 g로 7을 만든 다음 바깥 f로 49를 만든다",
      subtitle: "8절 · f(g(2))의 실행 순서",
      diagram: {
        nodes: [REQ("2"), S1("안쪽 g", "g(2)=7", "accent"), S2("바깥 f", "f(7)=49", "accent"), S3("합성 f∘g", "g 다음 f")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2", label: "7" }, { from: "s2", to: "s3" }],
        pulses: [{ from: "s1", to: "s2", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s1", "s2"],
      },
      takeaway: "**안쪽 g**가 만든 7이 **바깥 f**의 입력이 된다",
      narration: "f(g(2))는 가장 안쪽부터 읽는다. g가 원래 입력 2를 받아 7을 돌려주고 f가 그 7을 제곱해 49를 돌려준다. 합성 f∘g는 이 실행 순서를 한 이름으로 묶은 것이다.",
      mentions: ["안쪽 g", "바깥 f", "합성 f∘g"],
    },
    {
      label: "원문",
      title: "교재의 합성 정의에 같은 2를 넣어도 49가 나온다",
      subtitle: "9절 · 교재 정의와 책의 연결식",
      diagram: {
        nodes: [REQ("2"), S1("정의 상자", "(f∘g)(2)=49", "accent"), S2("미적분 1.1", "49와 13"), S3("딥러닝 책", "7→49→49", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3" }],
        pulses: [{ from: "req", to: "s1", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s2", "s3"],
      },
      takeaway: "**정의 상자**의 식에 2를 넣어도 49이고 순서를 반대로 하면 13이다",
      narration: "OpenStax Precalculus의 정의 상자 (f∘g)(x)=f(g(x))에 x=2를 넣으면 f(7)=49다. 미적분 1.1(Calculus Volume 1)은 f(g(x))와 g(f(x))를 나란히 계산하고 2를 넣으면 49와 13이 되며, 식 (1.1)은 순서를 반대로 적었으니 조심해야 한다. 딥러닝 책의 연결식에 같은 2를 넣으면 7→49→49로 지나간다(가정).",
      mentions: ["정의 상자", "미적분 1.1", "딥러닝 책"],
    },
    {
      label: "경계",
      title: "괄호를 옮기면 같고 함수를 맞바꾸면 달라진다",
      subtitle: "10절 · 결합법칙은 성립하고 교환법칙은 아니다",
      diagram: {
        nodes: [REQ("2"), S1("순서 맞바꿈", "49가 아닌 13", "warn"), S2("괄호 이동", "결과 같음", "accent"), S3("상태·난수", "입력에 포함")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3" }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s1", "s2"],
      },
      takeaway: "**순서 맞바꿈**은 13을 내고 **괄호 이동**은 결과를 바꾸지 않는다",
      narration: "g(f(2))는 f를 먼저 계산해 2→4→13이어서 f(g(2))의 49와 다르다. f∘(g∘h)와 (f∘g)∘h는 묶는 위치만 다르고 실행 순서가 같아 모든 연결이 정의되는 입력에서 결과가 같다. 상태·난수가 끼면 그 상태까지 입력에 포함해야 한다.",
      mentions: ["순서 맞바꿈", "괄호 이동", "상태·난수"],
    },
  ],
};
