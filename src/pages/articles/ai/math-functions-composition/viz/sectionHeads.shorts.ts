import type { ShortDiagram, ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 7개(black-box, case, picture, need, names, composition, source 절).
 * 나머지 절은 절 전체를 보이는 기존 Viz가 h2 바로 아래에 있다(overview는 FunctionCompositionViz, shape는 DomainRangeViz, boundaries는 AssociativityViz).
 * 값은 모두 본문에 있는 것이다: g(x)=3x+1, f(u)=u², 2→7→49, 순서를 바꾸면 2→4→13,
 * (f∘g)(x)=f(g(x)), 딥러닝 책 연결식에 같은 2를 넣은 7→49→49(가정).
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const E = (from: string, to: string, label?: string, dashed?: boolean): ShortEdge => ({ from, to, ...(label ? { label } : {}), ...(dashed ? { dashed: true } : {}) });
const D = (nodes: ShortNode[], edges: ShortEdge[], highlight: string[], pulse?: [string, string, ("request" | "payload")?]): ShortDiagram => ({
  nodes,
  edges,
  pulses: pulse ? [{ from: pulse[0], to: pulse[1], kind: pulse[2] ?? "request" }] : undefined,
  highlight,
});

export const BLACKBOX_HEAD_SHORT: ShortExplainerSpec = {
  id: "fc-head-blackbox",
  tag: "입구와 출구",
  question: "밖에서 보이는 것은 무엇이고 아직 모르는 것은 무엇일까?",
  scenes: [
    {
      label: "입구",
      title: "시작값 2를 계산 장치에 넣는다",
      subtitle: "2절 · 안쪽은 아직 모른다",
      diagram: D([N("in", "시작값", "2", C[0], R[0], "accent"), N("box", "계산 장치", "안은 모름", C[1], R[0], "accent"), N("out", "결과", "밖에서 보임", C[1], R[1], "muted")], [E("in", "box"), E("box", "out")], ["box"], ["in", "box"]),
      takeaway: "**시작값** 2를 **계산 장치**에 넣는다",
      narration: "계산 장치 하나에 시작값 2를 넣었다고 하자(가정). 바깥에서는 시작값과 결과만 보이므로 안쪽에서 몇 번 계산했는지는 아직 알 수 없다.",
      mentions: ["시작값", "계산 장치", "결과"],
    },
    {
      label: "출구",
      title: "같은 규칙이면 2를 다시 넣어도 49가 나온다",
      subtitle: "2절 · 입구 2와 출구 49",
      diagram: D([N("in", "시작값", "2", C[0], R[0]), N("box", "계산 장치", "안은 모름", C[1], R[0]), N("out", "결과", "49", C[1], R[1], "accent")], [E("in", "box"), E("box", "out")], ["out"], ["box", "out", "payload"]),
      takeaway: "**결과**로 49가 나오며 밖에서는 이것만 확인된다",
      narration: "같은 규칙을 그대로 적용하면 2를 다시 넣어도 결과는 49다. 입구가 2이고 출구가 49라는 사실만 바깥에서 확인할 수 있다.",
      mentions: ["결과", "49"],
    },
    {
      label: "약속",
      title: "받는 값과 돌려주는 값은 실수 하나씩이다",
      subtitle: "2절 · 값의 개수와 의미",
      diagram: D(
        [N("in", "시작값", "2", C[0], R[0]), N("box", "계산 장치", "안은 모름", C[1], R[0]), N("out", "결과", "49", C[1], R[1]), N("rule", "값의 약속", "실수 하나", C[0], R[1], "accent")],
        [E("in", "box"), E("box", "out"), E("rule", "box", undefined, true)],
        ["rule"],
      ),
      takeaway: "**값의 약속**을 정해야 계산을 실행할 수 있다",
      narration: "이 장치가 받을 값은 실수 하나이고 돌려주는 값도 실수 하나라고 약속한다(가정). 숫자 세 개를 한꺼번에 넣으려면 각각 처리할지 하나로 합칠지 별도 규칙이 필요하다.",
      mentions: ["값의 약속", "실수 하나"],
    },
    {
      label: "중간값",
      title: "49가 우연이 아닌지 중간값으로 확인한다",
      subtitle: "2절 · 다음 절로 가는 질문",
      diagram: D(
        [N("in", "시작값", "2", C[0], R[0]), N("box", "계산 장치", "안을 열기", C[1], R[0], "accent"), N("out", "결과", "49", C[1], R[1]), N("rule", "값의 약속", "실수 하나", C[0], R[1]), N("mid", "중간값", "확인할 차례", C[1], R[2], "warn")],
        [E("in", "box"), E("box", "out"), E("out", "mid", undefined, true)],
        ["mid"],
        ["out", "mid"],
      ),
      takeaway: "첫 계산에서 나온 **중간값**을 다음 계산이 받았는지 확인한다",
      narration: "입구와 출구의 약속이 잡혔다. 이제 계산 장치 안에서 49가 우연한 답이 아닌지 중간값으로 확인할 차례다.",
      mentions: ["중간값", "계산 장치"],
    },
  ],
};

export const CASE_HEAD_SHORT: ShortExplainerSpec = {
  id: "fc-head-case",
  tag: "두 규칙",
  question: "2는 어떤 두 계산을 지나 49가 될까?",
  scenes: [
    {
      label: "첫 규칙",
      title: "받은 수를 세 배 하고 1을 더한다",
      subtitle: "3절 · 안쪽의 첫 규칙",
      diagram: D([N("in", "시작값", "2", C[0], R[0], "accent"), N("g", "첫 규칙", "세 배 하고 +1", C[1], R[0], "accent"), N("f", "둘째 규칙", "그 뒤에 옴", C[0], R[1], "muted")], [E("in", "g")], ["g"], ["in", "g"]),
      takeaway: "**첫 규칙**은 받은 수를 세 배 하고 1을 더한다",
      narration: "안에는 두 규칙이 들어 있다. 첫 규칙은 받은 수를 세 배 하고 1을 더하고 둘째 규칙은 그 뒤에 온다. 확인할 시작값으로는 2를 골랐다(가정).",
      mentions: ["첫 규칙", "둘째 규칙", "시작값"],
    },
    {
      label: "중간값",
      title: "2는 3×2+1=7이 된다",
      subtitle: "3절 · 바깥에서는 안 보이는 값",
      diagram: D([N("in", "시작값", "2", C[0], R[0]), N("g", "첫 규칙", "세 배 하고 +1", C[1], R[0]), N("f", "둘째 규칙", "그 뒤에 옴", C[0], R[1], "muted"), N("mid", "중간값", "3×2+1=7", C[1], R[1], "accent")], [E("in", "g"), E("g", "mid")], ["mid"], ["g", "mid", "payload"]),
      takeaway: "시작값 2는 첫 규칙을 지나 **중간값** 7이 된다",
      narration: "시작값 2는 3×2+1=7이 된다. 바깥에서 보면 이 7은 드러나지 않는다.",
      mentions: ["중간값", "첫 규칙"],
    },
    {
      label: "둘째 규칙",
      title: "7을 자기 자신과 곱해 49를 낸다",
      subtitle: "3절 · 안쪽의 둘째 규칙",
      diagram: D(
        [N("in", "시작값", "2", C[0], R[0]), N("g", "첫 규칙", "세 배 하고 +1", C[1], R[0]), N("mid", "중간값", "3×2+1=7", C[1], R[1]), N("f", "둘째 규칙", "자기와 곱함", C[0], R[1], "accent"), N("out", "결과", "7×7=49", C[0], R[2], "accent")],
        [E("in", "g"), E("g", "mid"), E("mid", "f"), E("f", "out")],
        ["f", "out"],
        ["mid", "f", "payload"],
      ),
      takeaway: "**둘째 규칙**은 7을 자기 자신과 곱해 **결과** 49를 낸다",
      narration: "다음 규칙은 중간값 7을 받아 자기 자신과 곱하므로 7×7=49가 나온다. 두 규칙 자체는 OpenStax 교재의 사례와 같다.",
      mentions: ["둘째 규칙", "결과", "중간값"],
    },
    {
      label: "따로 검사",
      title: "두 단계로 나누면 각 연결을 따로 검사한다",
      subtitle: "3절 · 7을 만들었나, 받았나",
      diagram: D(
        [N("in", "시작값", "2", C[0], R[0]), N("g", "첫 규칙", "세 배 하고 +1", C[1], R[0]), N("mid", "중간값", "3×2+1=7", C[1], R[1]), N("f", "둘째 규칙", "자기와 곱함", C[0], R[1]), N("out", "결과", "7×7=49", C[0], R[2]), N("chk", "따로 검사", "만들었나 받았나", C[1], R[2], "warn")],
        [E("in", "g"), E("g", "mid"), E("mid", "f"), E("f", "out"), E("mid", "chk", undefined, true)],
        ["chk"],
      ),
      takeaway: "**따로 검사**하면 어느 단계의 약속이 깨졌는지 보인다",
      narration: "바깥 결과만 확인하면 49만 남는다. 두 단계로 나누면 첫 계산이 7을 만들었는지와 두 번째 계산이 그 7을 받았는지를 따로 검사할 수 있다. 2→7→49라는 경로를 뒤에서도 그대로 추적한다.",
      mentions: ["따로 검사", "결과"],
    },
  ],
};

export const PICTURE_HEAD_SHORT: ShortExplainerSpec = {
  id: "fc-head-picture",
  tag: "앞 결과 넘기기",
  question: "둘째 계산이 받는 수는 무엇일까?",
  scenes: [
    {
      label: "시작",
      title: "시작할 값 2가 첫 계산으로 간다",
      subtitle: "4절 · 세 배 하고 1을 더한다",
      diagram: D([N("in", "시작값", "2", C[0], R[0], "accent"), N("g", "첫 계산", "세 배 + 1", C[1], R[0], "accent"), N("f", "둘째 계산", "제곱", C[1], R[1], "muted")], [E("in", "g")], ["g"], ["in", "g"]),
      takeaway: "**시작값** 2가 **첫 계산**으로 들어간다",
      narration: "계산 순서의 첫 칸은 시작할 값 2이고, 그 값은 세 배 하고 1을 더하는 첫 계산으로 간다. 제곱하는 둘째 계산은 그 뒤에 온다.",
      mentions: ["시작값", "첫 계산", "둘째 계산"],
    },
    {
      label: "전달",
      title: "첫 계산의 결과 7이 둘째 계산에 도착한다",
      subtitle: "4절 · 화살표 위의 값",
      diagram: D([N("in", "시작값", "2", C[0], R[0]), N("g", "첫 계산", "세 배 + 1", C[1], R[0]), N("f", "둘째 계산", "제곱", C[1], R[1], "accent")], [E("in", "g"), E("g", "f", "7")], ["f"], ["g", "f", "payload"]),
      takeaway: "**둘째 계산**에 도착하는 수는 7이다",
      narration: "첫 계산이 세 배 하고 1을 더해 7을 만들고, 둘째 계산은 받은 값을 제곱한다.",
      mentions: ["둘째 계산", "첫 계산"],
    },
    {
      label: "결과",
      title: "7을 제곱하면 49가 나온다",
      subtitle: "4절 · 계산 순서의 마지막 칸",
      diagram: D([N("in", "시작값", "2", C[0], R[0]), N("g", "첫 계산", "세 배 + 1", C[1], R[0]), N("f", "둘째 계산", "제곱", C[1], R[1]), N("out", "결과", "49", C[1], R[2], "accent")], [E("in", "g"), E("g", "f", "7"), E("f", "out")], ["out"], ["f", "out", "payload"]),
      takeaway: "받은 7을 제곱해 **결과** 49가 나온다",
      narration: "둘째 계산이 받은 값 7을 제곱하면 결과는 49다.",
      mentions: ["결과", "둘째 계산"],
    },
    {
      label: "2는 안 씀",
      title: "처음 넣었던 2를 다시 제곱하지 않는다",
      subtitle: "4절 · 각 단계는 바로 앞 결과만 받는다",
      diagram: D(
        [N("in", "시작값", "2", C[0], R[0]), N("g", "첫 계산", "세 배 + 1", C[1], R[0]), N("f", "둘째 계산", "제곱", C[1], R[1]), N("out", "결과", "49", C[1], R[2]), N("old", "처음 값 2", "다시 안 씀", C[0], R[1], "warn")],
        [E("in", "g"), E("g", "f", "7"), E("f", "out"), E("in", "old", undefined, true)],
        ["old"],
      ),
      takeaway: "**처음 값 2**가 아니라 바로 앞 결과 7을 받는다",
      narration: "두 번째 계산에 도착하는 수는 처음 넣었던 2가 아니라 7이다. 각 단계가 바로 앞 결과를 받는다는 약속 때문에 전체 결과가 49로 정해진다.",
      mentions: ["처음 값 2", "결과"],
    },
  ],
};

export const NEED_HEAD_SHORT: ShortExplainerSpec = {
  id: "fc-head-need",
  tag: "순서와 범위",
  question: "순서와 허용 범위를 왜 따로 검사할까?",
  scenes: [
    {
      label: "순서",
      title: "같은 2도 계산 순서에 따라 결과가 갈린다",
      subtitle: "5절 · 49와 13",
      diagram: D([N("in", "시작값", "2", C[0], R[0]), N("a", "세 배 먼저", "2→7→49", C[1], R[0], "accent"), N("b", "제곱 먼저", "2→4→13", C[1], R[1], "warn")], [E("in", "a"), E("in", "b", undefined, true)], ["a", "b"], ["in", "b"]),
      takeaway: "**세 배 먼저**는 49, **제곱 먼저**는 13이다",
      narration: "같은 시작값 2라도 제곱부터 하면 4가 되고 그 뒤 세 배 하고 1을 더하면 13이다. 세 배 하고 1을 더하는 계산을 먼저 하면 49다.",
      mentions: ["세 배 먼저", "제곱 먼저", "시작값"],
    },
    {
      label: "목록",
      title: "규칙의 목록만으로는 전체 계산이 정해지지 않는다",
      subtitle: "5절 · 실수가 아니라 연결 순서의 차이",
      diagram: D(
        [N("in", "시작값", "2", C[0], R[0]), N("a", "세 배 먼저", "2→7→49", C[1], R[0]), N("b", "제곱 먼저", "2→4→13", C[1], R[1]), N("list", "규칙 목록", "둘은 같음", C[0], R[1], "accent")],
        [E("in", "a"), E("in", "b", undefined, true), E("list", "b", undefined, true)],
        ["list"],
      ),
      takeaway: "**규칙 목록**은 같아도 순서가 다르면 결과가 다르다",
      narration: "49와 13의 차이는 계산 실수가 아니라 연결 순서의 차이다. 두 규칙의 목록만 가지고는 전체 계산을 정할 수 없다.",
      mentions: ["규칙 목록"],
    },
    {
      label: "범위",
      title: "다음 규칙이 받는 범위에 중간값이 드는지 본다",
      subtitle: "5절 · 첫 계산이 성공해도 끝이 아니다",
      diagram: D(
        [N("in", "시작값", "2", C[0], R[0]), N("a", "세 배 먼저", "2→7→49", C[1], R[0]), N("rng", "허용 범위", "음이 아닌 수", C[1], R[1], "accent"), N("list", "규칙 목록", "둘은 같음", C[0], R[1])],
        [E("in", "a"), E("a", "rng", "7")],
        ["rng"],
        ["a", "rng", "payload"],
      ),
      takeaway: "**허용 범위**를 어기면 다음 계산을 할 수 없다",
      narration: "다음 단계가 음이 아닌 수만 받는 규칙이라면 첫 단계가 만든 수가 그 범위에 드는지도 확인해야 한다. 첫 계산이 성공했다고 다음 계산까지 항상 가능한 것은 아니다.",
      mentions: ["허용 범위"],
    },
    {
      label: "남기기",
      title: "중간값을 남기면 어느 연결이 어겼는지 찾는다",
      subtitle: "5절 · 필요한 것 네 가지",
      diagram: D(
        [N("in", "시작값", "2", C[0], R[0]), N("a", "세 배 먼저", "2→7→49", C[1], R[0]), N("rng", "허용 범위", "음이 아닌 수", C[1], R[1]), N("mid", "중간값", "7을 남김", C[0], R[1], "accent")],
        [E("in", "a"), E("a", "rng", "7"), E("a", "mid", undefined, true)],
        ["mid"],
      ),
      takeaway: "**시작값**, 규칙, **중간값**, **허용 범위**가 필요하다",
      narration: "중간값을 남겨 두면 어느 연결에서 약속을 어겼는지 찾을 수 있다. 필요한 것은 시작값, 각 규칙, 중간 전달값, 허용 범위다.",
      mentions: ["시작값", "중간값", "허용 범위"],
    },
  ],
};

export const NAMES_HEAD_SHORT: ShortExplainerSpec = {
  id: "fc-head-names",
  tag: "이름 붙이기",
  question: "앞에서 한 일에 어떤 이름이 붙을까?",
  scenes: [
    {
      label: "함수",
      title: "규칙 g와 f에 함수라는 이름을 붙인다",
      subtitle: "6절 · g(x)=3x+1, f(u)=u²",
      diagram: D([N("in", "입력", "x와 u", C[0], R[0]), N("fn", "함수", "g와 f", C[1], R[0], "accent"), N("out", "결과", "g(x)", C[1], R[1], "muted")], [E("in", "fn"), E("fn", "out")], ["fn"], ["in", "fn"]),
      takeaway: "세 배 하고 1을 더하는 g와 제곱하는 f가 **함수**다",
      narration: "세 배 하고 1을 더하는 규칙을 g(x)=3x+1, 제곱하는 규칙을 f(u)=u²라고 쓴다. 입력 x와 u는 각 함수에 들어가는 값의 이름이고 f에 7을 넣으면 u가 7이 된다.",
      mentions: ["함수", "입력"],
    },
    {
      label: "결과",
      title: "넣어도 되는 값의 집합이 정의역이다",
      subtitle: "6절 · 허용한 입력",
      diagram: D([N("in", "입력", "x와 u", C[0], R[0]), N("fn", "함수", "g와 f", C[1], R[0]), N("out", "결과", "g(x)", C[1], R[1], "accent"), N("dom", "정의역", "넣어도 되는 값", C[0], R[1], "accent")], [E("in", "fn"), E("dom", "fn", undefined, true), E("fn", "out")], ["dom", "out"]),
      takeaway: "허용한 입력의 집합이 **정의역**이고 규칙을 적용해 얻은 값이 **결과**다",
      narration: "허용된 입력마다 결과를 하나씩 대응시키는 규칙이 함수다. 입력으로 허용한 집합을 정의역이라 부르고, 규칙을 적용해 얻은 값은 결과 g(x)다.",
      mentions: ["정의역", "결과", "함수"],
    },
    {
      label: "공역과 치역",
      title: "선언한 집합은 공역, 실제로 닿는 값은 치역이다",
      subtitle: "6절 · 다음 절에서 자세히 본다",
      diagram: D(
        [N("in", "입력", "x와 u", C[0], R[0]), N("fn", "함수", "g와 f", C[1], R[0]), N("out", "결과", "g(x)", C[1], R[1]), N("dom", "정의역", "넣어도 되는 값", C[0], R[1]), N("cod", "공역", "선언한 집합", C[0], R[2], "accent"), N("ran", "치역", "실제 나오는 값", C[1], R[2], "accent")],
        [E("in", "fn"), E("dom", "fn", undefined, true), E("fn", "out"), E("out", "ran", undefined, true)],
        ["cod", "ran"],
      ),
      takeaway: "**공역**은 약속한 집합이고 **치역**은 실제로 도달한 값이다",
      narration: "결과가 속한다고 약속한 집합이 공역이고, 정의역 전체를 넣었을 때 실제로 도달하는 값들의 집합이 치역이다.",
      mentions: ["공역", "치역"],
    },
    {
      label: "합성",
      title: "g 다음에 f를 적용하는 새 함수가 합성이다",
      subtitle: "6절 · f∘g",
      diagram: D(
        [N("in", "입력", "x와 u", C[0], R[0]), N("fn", "함수", "g와 f", C[1], R[0]), N("out", "결과", "g(x)", C[1], R[1]), N("dom", "정의역", "넣어도 되는 값", C[0], R[1]), N("comp", "합성", "f∘g", C[1], R[2], "accent")],
        [E("in", "fn"), E("dom", "fn", undefined, true), E("fn", "out"), E("out", "comp", "f에 넣음")],
        ["comp"],
        ["out", "comp", "payload"],
      ),
      takeaway: "앞 결과를 다음 규칙에 넣는 것이 **합성** f∘g다",
      narration: "앞 결과를 다음 규칙에 넣는 일에 합성(composition)이라는 이름이 붙고, g 다음에 f를 적용하는 새 함수를 f∘g로 쓴다.",
      mentions: ["합성", "f∘g"],
    },
  ],
};

export const COMPOSITION_HEAD_SHORT: ShortExplainerSpec = {
  id: "fc-head-compose",
  tag: "f(g(2))",
  question: "f(g(2))는 어떤 순서로 계산될까?",
  scenes: [
    {
      label: "안쪽",
      title: "가장 안쪽의 g가 원래 입력 2를 받는다",
      subtitle: "8절 · 안쪽부터 읽는다",
      diagram: D([N("in", "원래 입력", "2", C[0], R[0], "accent"), N("g", "안쪽 g", "먼저 적용", C[1], R[0], "accent"), N("f", "바깥 f", "나중에 적용", C[0], R[1], "muted")], [E("in", "g")], ["g"], ["in", "g"]),
      takeaway: "**안쪽 g**가 **원래 입력** 2를 먼저 받는다",
      narration: "f(g(2))를 읽을 때는 가장 안쪽부터 시작한다. g가 원래 입력 2를 받고 바깥 f는 그 뒤에 적용한다.",
      mentions: ["안쪽 g", "원래 입력", "바깥 f"],
    },
    {
      label: "중간값",
      title: "g가 7을 돌려준다",
      subtitle: "8절 · g(2)=7",
      diagram: D([N("in", "원래 입력", "2", C[0], R[0]), N("g", "안쪽 g", "먼저 적용", C[1], R[0]), N("f", "바깥 f", "나중에 적용", C[0], R[1], "muted"), N("mid", "중간값", "g(2)=7", C[1], R[1], "accent")], [E("in", "g"), E("g", "mid")], ["mid"], ["g", "mid", "payload"]),
      takeaway: "**안쪽 g**가 **중간값** 7을 돌려준다",
      narration: "g가 원래 입력 2를 받고 중간값 7을 돌려준다. 이제 남은 계산은 f(7)이다.",
      mentions: ["중간값", "안쪽 g"],
    },
    {
      label: "바깥",
      title: "바깥 f가 7을 제곱해 49를 돌려준다",
      subtitle: "8절 · f(7)=49",
      diagram: D([N("in", "원래 입력", "2", C[0], R[0]), N("g", "안쪽 g", "먼저 적용", C[1], R[0]), N("mid", "중간값", "g(2)=7", C[1], R[1]), N("f", "바깥 f", "f(7)=49", C[0], R[1], "accent")], [E("in", "g"), E("g", "mid"), E("mid", "f")], ["f"], ["mid", "f", "payload"]),
      takeaway: "**바깥 f**는 **중간값**만 입력으로 받아 49를 낸다",
      narration: "바깥의 f가 중간값 7을 입력으로 받아 제곱하고 49를 돌려준다.",
      mentions: ["바깥 f", "중간값"],
    },
    {
      label: "이름",
      title: "두 실행을 하나의 합성 f∘g로 쓴다",
      subtitle: "8절 · 실행 순서를 한 이름으로",
      diagram: D(
        [N("in", "원래 입력", "2", C[0], R[0]), N("g", "안쪽 g", "먼저 적용", C[1], R[0]), N("mid", "중간값", "g(2)=7", C[1], R[1]), N("f", "바깥 f", "f(7)=49", C[0], R[1]), N("name", "합성 f∘g", "g 다음 f", C[0], R[2], "accent")],
        [E("in", "g"), E("g", "mid"), E("mid", "f"), E("f", "name")],
        ["name"],
      ),
      takeaway: "**합성 f∘g**는 g 다음 f라는 실행 순서를 한 이름으로 묶는다",
      narration: "합성 f∘g는 g 다음 f라는 실행 순서를 한 이름으로 묶은 것이다. 이 연결이 가능하려면 g가 만든 7이 f의 정의역에 들어야 한다.",
      mentions: ["합성 f∘g"],
    },
  ],
};

export const SOURCE_HEAD_SHORT: ShortExplainerSpec = {
  id: "fc-head-source",
  tag: "교재 대응",
  question: "교재의 식에 같은 2를 넣으면 어떻게 읽힐까?",
  scenes: [
    {
      label: "정의 상자",
      title: "교재 식 (f∘g)(x)=f(g(x))에 2를 넣는다",
      subtitle: "9절 · OpenStax Precalculus 2e",
      diagram: D([N("in", "시작값", "2", C[0], R[0], "accent"), N("def", "정의 상자", "식 번호 없음", C[1], R[0], "accent"), N("sub", "대입 결과", "f(7)=49", C[1], R[1], "accent")], [E("in", "def"), E("def", "sub")], ["def", "sub"], ["in", "def"]),
      takeaway: "**정의 상자**에 x=2를 넣으면 f(g(2))=f(7)=49다",
      narration: "OpenStax Precalculus 2e의 정의 상자는 앞 출력이 다음 입력이 되는 관계를 (f∘g)(x)=f(g(x))로 쓴다. x=2를 대입하면 왼쪽은 (f∘g)(2), 오른쪽은 f(g(2))=f(7)=49다. 이 정의 상자에는 식 번호가 붙어 있지 않다. 대입 결과는 49다.",
      mentions: ["정의 상자", "대입 결과"],
    },
    {
      label: "범위",
      title: "같은 상자의 정의역 조건도 2와 7이 만족한다",
      subtitle: "9절 · 연결 전에 확인",
      diagram: D([N("in", "시작값", "2", C[0], R[0]), N("def", "정의 상자", "식 번호 없음", C[1], R[0]), N("sub", "대입 결과", "f(7)=49", C[1], R[1]), N("dom", "정의역 조건", "2와 7 통과", C[0], R[1], "accent")], [E("in", "def"), E("def", "sub"), E("sub", "dom", "7")], ["dom"], ["sub", "dom", "payload"]),
      takeaway: "**정의역 조건**은 x가 g에, g(x)가 f에 들어야 한다는 것이다",
      narration: "같은 정의 상자는 x가 g의 정의역에 들고 g(x)가 f의 정의역에 들어야 한다고 적는다. 우리 경우에는 2와 7이 각각 그 조건을 만족한다.",
      mentions: ["정의역 조건", "정의 상자"],
    },
    {
      label: "미적분",
      title: "미적분 교재는 f(g(x))와 g(f(x))를 나란히 계산한다",
      subtitle: "9절 · 2를 넣으면 49와 13",
      diagram: D(
        [N("in", "시작값", "2", C[0], R[0]), N("def", "정의 상자", "식 번호 없음", C[1], R[0]), N("sub", "대입 결과", "f(7)=49", C[1], R[1]), N("dom", "정의역 조건", "2와 7 통과", C[0], R[1]), N("calc", "미적분 1.1", "49와 13", C[0], R[2], "accent"), N("rev", "식 (1.1)", "(g∘f)(x)", C[1], R[2], "warn")],
        [E("in", "def"), E("def", "sub"), E("sub", "dom", "7"), E("calc", "rev")],
        ["calc", "rev"],
      ),
      takeaway: "**식 (1.1)**은 순서를 반대로 적었으니 49를 그대로 대입하지 않는다",
      narration: "Calculus Volume 1 §1.1(미적분 1.1)은 f(g(x))=(3x+1)²와 g(f(x))=3x²+1을 나란히 계산한다. 여기에 2를 넣으면 각각 49와 13이다. 같은 절의 식 (1.1)은 순서를 반대로 적은 (g∘f)(x)=g(f(x))이므로 기호만 보고 49를 대입하면 안 된다.",
      mentions: ["미적분 1.1", "식 (1.1)"],
    },
    {
      label: "딥러닝 책",
      title: "책의 연결식에 같은 2를 넣으면 7→49→49다",
      subtitle: "9절 · 위첨자는 계산 순서의 번호",
      diagram: D(
        [N("in", "시작값", "2", C[0], R[0]), N("def", "정의 상자", "식 번호 없음", C[1], R[0]), N("sub", "대입 결과", "f(7)=49", C[1], R[1]), N("dom", "정의역 조건", "2와 7 통과", C[0], R[1]), N("calc", "미적분 1.1", "49와 13", C[0], R[2]), N("rev", "식 (1.1)", "(g∘f)(x)", C[1], R[2]), N("book", "딥러닝 책", "7→49→49", C[1], R[3], "warn")],
        [E("in", "def"), E("def", "sub"), E("sub", "dom", "7"), E("calc", "rev"), E("rev", "book")],
        ["book"],
        ["rev", "book", "payload"],
      ),
      takeaway: "**딥러닝 책**의 연결식은 모델을 함수들의 연결로 읽는 근거다",
      narration: "Deep Learning Book 6장의 연결식 f(x)=f⁽³⁾(f⁽²⁾(f⁽¹⁾(x)))에서 위첨자는 거듭제곱이 아니라 계산 순서의 번호다. 첫 규칙에 3x+1, 둘째에 제곱, 셋째에 받은 값을 그대로 돌려주는 규칙을 놓으면(가정) 같은 2가 7→49→49로 지나간다. 이 숫자 예가 학습된 신경망이라는 뜻은 아니다.",
      mentions: ["딥러닝 책", "7→49→49"],
    },
  ],
};
