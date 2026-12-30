// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 outcomes, 장면 8 conditional-probability, 장면 9 chain-rule, 장면 10 source-formulas, 장면 11 independence-boundary, 장면 12 conditional-independence, 장면 13 limits, 장면 14 review
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/math-probability-expectation-variance(1권 2부 6장 6.2절). 장 층(chapter:probability)의 "확률·조건부" 칸(C1·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(14개, 순서 그대로): 위 주석의 목록과 같다.
 * 무대 틀: 주인공 "동전 기록"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있고 이 글의 값은 네 기록(앞앞·앞뒤·뒤앞·뒤뒤, 각 1/4)이다.
 * 첫 장면은 장 층의 해당 장면 상태(동전 기록 네 기록, "확률·조건부" 칸에 1/2과 2/3이 켜짐)와 같다.
 * 숫자는 모두 글에 있는 값이다: 각 기록 1/4, 정확히 한 번 1/4+1/4=1/2, 첫 결과 앞면 뒤 (1/4)/(1/2)=1/2,
 * 적어도 한 번 뒤 (1/2)/(3/4)=2/3, 앞면 확률 0.7이면 0.42, 항아리 (2/3)(1/2)=1/3과 (2/3)²=4/9, 3/8·1/8·1/8·3/8(가정),
 * 두 결과가 같다는 조건 뒤 둘째 H가 1/2에서 1, 세 사건의 곱 1/8, 연속 모형의 [0.4,0.6] 확률 0.2.
 * 질문 하나: 같은 두 번의 던짐에서 질문마다 무엇이 남을까?
 */
const ZOOM = { path: ["1권 이론", "확률과 로그", "확률·조건부"], origin: { x: 222, y: 99 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => N("req", "동전 기록", role, C[0], R[0], tone);
const S1 = (label: string, role: string, tone: ShortNode["tone"] = "base") => N("s1", label, role, C[1], R[0], tone);
const S2 = (label: string, role: string, tone: ShortNode["tone"] = "base") => N("s2", label, role, C[1], R[1], tone);
const S3 = (label: string, role: string, tone: ShortNode["tone"] = "base") => N("s3", label, role, C[0], R[1], tone);
const S4 = (label: string, role: string, tone: ShortNode["tone"] = "base") => N("s4", label, role, C[0], R[2], tone);

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-prob-cond",
  tag: "확률·조건부",
  question: "같은 두 번의 던짐에서 질문마다 무엇이 남을까?",
  scenes: [
    {
      label: "개요",
      title: "동전을 두 번 던져 앞면이 정확히 한 번 나올 확률은?",
      subtitle: "1절 · 앞뒤가 반반인 동전을 두 번 독립적으로 던진다",
      diagram: {
        nodes: [REQ("각각 1/4"), S1("정확히 한 번", "조건 없이 1/2"), S2("첫째가 앞면", "2개 중 1개", "accent"), S3("앞면 한 번 이상", "3개 중 2개", "accent")],
        edges: [{ from: "req", to: "s1" }, { from: "req", to: "s2" }, { from: "req", to: "s3" }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s1", "s2"],
      },
      takeaway: "**정확히 한 번**일 확률은 첫째가 앞면이면 1/2, 앞면이 한 번 이상이면 2/3이다",
      narration: "이번에는 동전을 두 번만 던진다. 네 가지 동전 기록의 확률은 각각 1/4이다. 앞면이 정확히 한 번 나올 확률은 1/2이다. 첫째가 앞면인 두 기록 중에는 앞·뒤만 남는다. 앞면이 한 번 이상인 세 기록 중에는 앞·뒤와 뒤·앞이 해당한다.",
      mentions: ["동전 기록", "정확히 한 번", "첫째가 앞면"],
    },
    {
      label: "상자",
      title: "첫째가 앞면이라는 조건에 맞는 기록만 남긴다",
      subtitle: "2절 · 순서를 적어야 앞·뒤와 뒤·앞을 구별할 수 있다",
      diagram: {
        nodes: [REQ("순서를 적음"), S1("첫째가 앞면", "앞·앞과 앞·뒤"), S2("앞·뒤의 비율", "1/2", "accent")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s2"],
      },
      takeaway: "**앞·앞**과 **앞·뒤** 중 앞면이 한 번인 기록은 **앞·뒤** 하나다",
      narration: "동전 기록을 셀 때는 순서와 각 기록의 비중, 이미 아는 조건을 함께 확인한다. 첫째가 앞면인 두 기록은 앞·앞과 앞·뒤다. 두 기록의 비중이 같으므로 앞면이 한 번일 확률은 1/2이다. 실제로 나온 기록 하나와 가능한 기록 전체를 구별해야 한다.",
      mentions: ["동전 기록", "앞·앞", "앞·뒤"],
    },
    {
      label: "사례",
      title: "네 기록에 같은 비중을 주고 두 질문을 겹친다",
      subtitle: "3절 · 1/2과 2/3",
      diagram: {
        nodes: [REQ("각각 1/4"), S1("정확히 한 번", "1/4+1/4=1/2", "accent"), S2("첫째가 앞면", "(1/4)/(1/2)=1/2"), S3("적어도 한 번", "(1/2)/(3/4)=2/3", "accent")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3" }],
        pulses: [{ from: "s1", to: "s2", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s2", "s3"],
      },
      takeaway: "**정확히 한 번** 앞면일 확률은 어떤 정보를 듣느냐에 따라 1/2 또는 2/3이 된다",
      narration: "네 기록의 비중을 각각 1/4로 두자. 첫째가 앞면이면 앞·앞과 앞·뒤가 남는다. 이 중 정확히 한 번 앞면인 기록은 하나라서 확률은 1/2이다. 적어도 한 번 앞면이라고만 들으면 뒤·앞도 남으므로 세 기록 중 둘, 곧 2/3이다.",
      mentions: ["첫째가 앞면", "적어도 한 번"],
    },
    {
      label: "그림",
      title: "지운 칸과 새 전체 안의 비중을 함께 본다",
      subtitle: "4절 · 칸은 그대로고 비교 범위만 바뀐다",
      diagram: {
        nodes: [REQ("같은 네 칸"), S1("흐린 칸", "제외한 기록", "warn"), S2("새 전체", "남은 칸의 합 1", "accent"), S3("칸의 몫", "둘이면 1/2", "accent")],
        edges: [{ from: "req", to: "s1", dashed: true }, { from: "s1", to: "s2" }, { from: "s2", to: "s3" }],
        pulses: [{ from: "s2", to: "s3", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s1", "s2", "s3"],
      },
      takeaway: "**새 전체**의 합을 1로 다시 맞춰 **칸의 몫**을 읽는다",
      narration: "받은 정보와 맞지 않는 칸은 흐린 칸으로 두고 비교에서 뺀다. 남은 칸의 비중을 다시 합해 1이 되게 읽으면 두 칸이 남을 때 각각 1/2이고 세 칸이 남을 때 각각 1/3이다. 처음의 1/4을 그대로 읽으면 원래 전체의 몫과 새 전체 안의 몫이 섞인다.",
      mentions: ["흐린 칸", "새 전체", "칸의 몫"],
    },
    {
      label: "이유",
      title: "경우의 목록만으로는 비율을 정할 수 없다",
      subtitle: "5절 · 비중과 겹침",
      diagram: {
        nodes: [REQ("목록만 있음"), S1("비중 정하기", "목록과 별개", "accent"), S2("개수 세기", "비중이 다르면 틀림", "warn"), S3("겹친 칸", "앞앞을 두 번 셈", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2", dashed: true }, { from: "s2", to: "s3" }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s2", "s3"],
      },
      takeaway: "**개수 세기**와 **겹친 칸**은 비율을 틀리게 만든다",
      narration: "같은 네 기록에 서로 다른 비중을 줄 수도 있어서 가능한 기록을 적는 일과 비중 정하기는 별개다. 비중이 다르면 개수 세기가 틀리고, 첫 앞면인 두 칸과 둘째 앞면인 두 칸을 그냥 더하면 앞앞을 두 번 센다. 조건을 넣는 일은 동전을 다시 던지는 일이 아니다.",
      mentions: ["비중 정하기", "개수 세기", "겹친 칸"],
    },
    {
      label: "이름",
      title: "실험·표본공간·사건·조건부확률·독립에 이름을 붙인다",
      subtitle: "6절 · 지금까지 한 일의 이름",
      diagram: {
        nodes: [REQ("순서 기록"), S1("표본공간", "네 기록 전부", "accent"), S2("사건 A", "{HT,TH} 묶음", "accent"), S3("조건부확률", "P(A|B)", "accent"), S4("서로 독립", "정보를 안 줌")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3" }, { from: "s3", to: "s4" }],
        pulses: [{ from: "s1", to: "s2", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s1", "s2"],
      },
      takeaway: "**표본공간**은 기록 전체이고 **사건 A**는 그 일부의 묶음이다",
      narration: "두 번 던지고 순서를 적은 동전 기록에서 가능한 기록 전체가 표본공간 Ω이다. 사건 A는 {HT,TH}처럼 질문에 답이 되는 기록들의 집합이며, 그 위에 비중을 주는 규칙이 확률법칙 P이다. B라는 정보 안에서 A의 비율이 조건부확률이고, 한 사건을 알아도 다른 사건의 비율이 바뀌지 않는 관계가 서로 독립이다.",
      mentions: ["동전 기록", "표본공간", "사건 A", "조건부확률", "서로 독립"],
    },
    {
      label: "합과 중복",
      title: "같은 네 기록에서 확률의 합과 중복을 검사한다",
      subtitle: "7절 · 1과 3/4과 0.42",
      diagram: {
        nodes: [REQ("각각 1/4"), S1("합 확인", "4×1/4=1", "accent"), S2("합집합", "겹침 한 번만", "accent"), S3("0.7 가정", "정확히 한 번 0.42", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3" }],
        pulses: [{ from: "s1", to: "s2", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s1", "s2", "s3"],
      },
      takeaway: "**합집합**에서는 앞면이 한 번 이상일 확률을, **0.7 가정**에서는 딱 한 번일 확률을 구한다",
      narration: "네 기록의 비중이 각각 1/4일 때 첫째 또는 둘째가 앞면인 합집합의 확률은 1/2+1/2−1/4=3/4이다. 두 번 센 HH를 한 번 뺐다. 이제 두 던짐은 독립이고 앞면 확률은 각각 0.7이라고 하자. 정확히 한 번 앞면인 HT와 TH만 더하면 0.21+0.21=0.42다.",
      mentions: ["합집합", "0.7 가정"],
    },
    {
      label: "조건부",
      title: "새 전체의 비중으로 나누면 남은 합이 다시 1이 된다",
      subtitle: "8절 · (1/4)/(1/2)",
      diagram: {
        nodes: [REQ("A=정확히 한 번"), S1("겹친 칸", "A∩B=HT 1/4", "accent"), S2("새 전체", "P(B)=1/2", "accent"), S3("나눗셈", "(1/4)/(1/2)=1/2", "accent"), S4("분모 0", "비율을 못 정함", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s3" }, { from: "s2", to: "s3" }, { from: "s3", to: "s4", dashed: true }],
        pulses: [{ from: "s2", to: "s3", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s3", "s4"],
      },
      takeaway: "**나눗셈**의 분모는 **새 전체**이고 **분모 0**이면 정하지 않는다",
      narration: "A는 정확히 한 번 앞면, B는 첫 결과가 앞면이다. A와 B가 겹친 칸은 HT 하나로 1/4이고 새 전체 B의 비중은 1/2이므로 나눗셈의 결과는 1/2이다. P(B)=0이면 분모 0이 되어 0/0은 유일한 비율을 정하지 못하므로 이 식을 쓰지 않는다.",
      mentions: ["겹친 칸", "새 전체", "나눗셈", "분모 0"],
    },
    {
      label: "연쇄법칙",
      title: "조건부 비율에 이전 전체를 곱해 한 경로를 복원한다",
      subtitle: "9절 · 1/4과 항아리 1/3",
      diagram: {
        nodes: [REQ("HT 경로"), S1("첫 기록", "P(H)=1/2", "accent"), S2("뒤 비율", "P(T|H)=1/2", "accent"), S3("곱", "1/2×1/2=1/4", "accent"), S4("항아리", "(2/3)(1/2)=1/3", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3" }, { from: "s3", to: "s4", dashed: true }],
        pulses: [{ from: "s2", to: "s3", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s3", "s4"],
      },
      takeaway: "**첫 기록**에 **뒤 비율**을 **곱**하면 HT의 1/4이 복원된다",
      narration: "조건부 식을 거꾸로 읽으면 첫 기록의 확률 1/2에 그 뒤 비율 1/2을 곱해 HT의 1/4을 되찾는다. 곱한다는 사실이 독립을 뜻하지는 않는다. 항아리에서 빨강 2개와 파랑 1개를 되돌리지 않고 뽑으면(가정) (2/3)(1/2)=1/3이고, 조건을 지워 (2/3)²=4/9로 쓰면 틀린다.",
      mentions: ["첫 기록", "뒤 비율", "항아리"],
    },
    {
      label: "원문",
      title: "원문에서 조건과 곱의 범위를 같은 기록에 적용한다",
      subtitle: "10절 · MIT 6.041SC 강의 1·2",
      diagram: {
        nodes: [REQ("같은 사례"), S1("강의 1", "P(Ω)=1, 더하기", "accent"), S2("강의 2", "P(B)≠0 필요", "accent"), S3("세 사건 곱", "C를 Ω로 둠", "accent")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3" }],
        pulses: [{ from: "s2", to: "s3", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s1", "s2", "s3"],
      },
      takeaway: "**강의 1**의 공리와 **강의 2**의 조건·곱 식에 같은 기록을 넣는다",
      narration: "강의 1의 규칙에 HT와 TH를 넣으면 1/4+1/4=1/2이다. 강의 2는 P(B)≠0을 명시하고, 세 사건 곱의 마지막 사건을 확실한 사건 Ω로 두면 동전 기록 HT의 확률이 (1/2)(1/2)×1=1/4로 복원된다. 이 선택은 원문에 없는 세 번째 던짐을 관측했다는 뜻이 아니다.",
      mentions: ["동전 기록", "강의 1", "강의 2", "세 사건 곱"],
    },
    {
      label: "독립",
      title: "정보를 주지 않는 것과 함께 일어날 수 없는 것은 다르다",
      subtitle: "11절 · 독립, 상호배타, 3/8",
      diagram: {
        nodes: [REQ("두 사건"), S1("곱의 등식", "독립: 1/4=곱", "accent"), S2("상호배타", "H와 T 교집합 0", "warn"), S3("3/8 가정", "첫 H 알면 3/4", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "req", to: "s2", dashed: true }, { from: "s1", to: "s3", dashed: true }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s2", "s3"],
      },
      takeaway: "독립이면 HH의 확률이 1/4이므로 **3/8 가정**에서는 **곱의 등식**이 성립하지 않는다",
      narration: "동전 기록에서 첫 H와 둘째 H의 확률이 각각 1/2이라고 하자. 두 사건이 독립이면 HH의 확률은 1/2×1/2=1/4이다. HH의 확률이 3/8이면 첫 H를 알 때 둘째 H의 확률은 (3/8)÷(1/2)=3/4이다. 상호배타는 첫 던짐의 H와 T처럼 두 사건이 함께 일어날 수 없다는 뜻이다.",
      mentions: ["동전 기록", "곱의 등식", "상호배타", "3/8 가정"],
    },
    {
      label: "조건 독립",
      title: "같은 네 기록에서 조건을 붙이면 독립도 달라질 수 있다",
      subtitle: "12절 · D={HH,TT}",
      diagram: {
        nodes: [REQ("각각 1/4"), S1("같은 결과", "D={HH,TT}", "accent"), S2("첫 H까지", "둘째 H가 1", "warn"), S3("세 사건", "곱 1/8≠1/4", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3", dashed: true }],
        pulses: [{ from: "s1", to: "s2", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s2", "s3"],
      },
      takeaway: "**같은 결과** 조건 뒤 **첫 H까지** 알면 둘째 H가 1/2에서 1이 된다",
      narration: "원래 독립인 첫 H와 둘째 H에 두 결과가 같았다는 조건 D를 붙이면 남는 기록은 HH와 TT뿐이다. D만 알면 둘째 H는 1/2인데 첫 H까지 알면 1이다. 두 사건씩은 독립이어도 세 사건을 함께 보면 교집합 1/4과 곱 1/8이 달라 독립이 아니다.",
      mentions: ["같은 결과", "첫 H까지", "세 사건"],
    },
    {
      label: "한계",
      title: "정한 모형의 답과 현실에서 확인한 비율을 나눈다",
      subtitle: "13절 · 가정, 합이 1, 연속 모형",
      diagram: {
        nodes: [REQ("작은 모형"), S1("공정·독립", "계산용 가정", "warn"), S2("합이 1", "내부 일관성만", "accent"), S3("연속 모형", "점 0, 구간 0.2", "warn")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3", dashed: true }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s1", "s3"],
      },
      takeaway: "확률의 **합이 1**이어도 **연속 모형**에서는 한 점의 확률이 0일 수 있다",
      narration: "공정·독립은 이번 계산의 가정이고, 표의 합이 1이라는 검사는 내부적으로 일관된 확률법칙인지만 확인한다. [0,1]에 고르게 배정한 연속 모형에서는 정확히 0.5의 확률이 0이어도 [0.4,0.6]에 속할 확률은 0.2이다. 동전 기록을 숫자로 바꾸는 일은 다음 글에서 이어진다.",
      mentions: ["동전 기록", "공정·독립", "합이 1", "연속 모형"],
    },
    {
      label: "복습",
      title: "정보를 바꾸기 전에 남을 기록을 고른다",
      subtitle: "14절 · 8, 11, 12절의 세 문제",
      diagram: {
        nodes: [REQ("세 문제"), S1("적어도 한 번", "정확히 한 번 2/3", "accent"), S2("3/8 사례", "독립 아님, 3/4", "accent"), S3("조건 붙이기", "같은 결과면 1", "accent")],
        edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3" }],
        pulses: [{ from: "s2", to: "s3", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s1", "s2", "s3"],
      },
      takeaway: "**적어도 한 번** 앞면이라고 들으면 정확히 한 번 앞면일 확률은 2/3이다",
      narration: "첫 문제에서는 동전 기록 네 가지가 나올 확률이 같다. 적어도 한 번 앞면이면 분모가 3/4로 바뀌어 (1/2)÷(3/4)=2/3이다. 둘째 문제의 3/8 사례에서는 첫 H를 알면 둘째 H의 확률이 3/4이다. 마지막 조건 붙이기 문제에서는 두 결과가 같고 첫째가 H이므로 둘째도 반드시 H다.",
      mentions: ["동전 기록", "적어도 한 번", "3/8 사례", "조건 붙이기"],
    },
  ],
};
