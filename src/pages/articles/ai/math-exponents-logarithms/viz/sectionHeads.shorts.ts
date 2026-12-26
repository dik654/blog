import type { ShortDiagram, ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 13개(black-box, case, picture, need, names, exponents, logarithms, log-identities, log-bases, applications, source, numerical, boundaries 절).
 * overview 절은 절 전체를 보이는 HalvingCountViz가 h2 바로 아래에 있다.
 * 값은 모두 본문에 있는 것이다: 시작 1·배율 1/2·세 번 → 1/8, 지수 −3(밑 1/2이면 3), 1/2×1/4=1/8과 1+2=3, 2³×2²=2⁵, 3²×2³=72,
 * log₂(1/8)=−3, log₂((1/2)(1/4))=−1−2=−3, ln(1/8)÷ln2=−3, 3 bit와 3ln2≈2.079442 nat, 최저 θ 0.5→0.590616,
 * −log₂q가 0·1·3, CPython 3.9.6 num≈−2.07944154·den≈0.69314718, 0.5**2000=0.0, 2000·ln0.5≈−1386.294361.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const E = (from: string, to: string, label?: string, dashed?: boolean): ShortEdge => ({ from, to, ...(label ? { label } : {}), ...(dashed ? { dashed: true } : {}) });
const D = (nodes: ShortNode[], edges: ShortEdge[], highlight: string[], pulse?: [string, string, ("request" | "payload")?]): ShortDiagram => ({
  nodes,
  edges,
  pulses: pulse ? [{ from: pulse[0], to: pulse[1], kind: pulse[2] ?? "request" }] : undefined,
  highlight,
});
const A = (id: string, label: string, role: string, tone: ShortNode["tone"] = "base") => N(id, label, role, C[0], R[0], tone);
const B = (id: string, label: string, role: string, tone: ShortNode["tone"] = "base") => N(id, label, role, C[1], R[0], tone);
const Cc = (id: string, label: string, role: string, tone: ShortNode["tone"] = "base") => N(id, label, role, C[1], R[1], tone);
const Dd = (id: string, label: string, role: string, tone: ShortNode["tone"] = "base") => N(id, label, role, C[0], R[1], tone);
const Ee = (id: string, label: string, role: string, tone: ShortNode["tone"] = "base") => N(id, label, role, C[0], R[2], tone);

export const BLACKBOX_HEAD_SHORT: ShortExplainerSpec = {
  id: "el-head-blackbox",
  tag: "입력과 출력",
  question: "시작값과 배율을 주면 무엇이 나올까?",
  scenes: [
    {
      label: "한 번",
      title: "시작값 1에 배율 1/2를 한 번 곱한다",
      subtitle: "2절 · 곱하면서 횟수도 센다",
      diagram: D([A("in", "시작값", "1", "accent"), B("one", "한 번 적용", "×1/2, 횟수 +1", "accent"), Cc("coin", "공정한 동전", "1/2는 가정", "muted")], [E("in", "one"), E("coin", "one", undefined, true)], ["one"], ["in", "one"]),
      takeaway: "**한 번 적용**하면 남은 값은 1/2이고 횟수는 1이다",
      narration: "시작값은 1이고 매번 곱할 값은 1/2이다. 여기서 1/2은 측정값이 아니라 설명을 위해 정한 공정한 동전의 확률이다(가정). 한 번 적용하면 남은 값이 1/2이 되고 횟수도 하나 센다.",
      mentions: ["시작값", "한 번 적용", "공정한 동전"],
    },
    {
      label: "세 번",
      title: "세 번 적용하면 남은 값 1/8과 횟수 3이 나온다",
      subtitle: "2절 · 입력 셋, 출력 둘",
      diagram: D([A("in", "시작값", "1"), B("one", "한 번 적용", "×1/2, 횟수 +1"), Cc("three", "세 번 적용", "남은 값 1/8", "accent"), Dd("cnt", "횟수", "3", "accent")], [E("in", "one"), E("one", "three"), E("three", "cnt")], ["three", "cnt"], ["one", "three", "payload"]),
      takeaway: "**세 번 적용**한 출력은 남은 값 1/8과 **횟수** 3이다",
      narration: "입력은 시작값 1, 배율 1/2, 세 번의 적용이다. 남은 값에 1/2을 곱하면서 적용 횟수도 하나씩 세므로 출력은 남은 값 1/8과 횟수 3이다.",
      mentions: ["세 번 적용", "횟수"],
    },
    {
      label: "되짚기",
      title: "1/8에서 거꾸로 따라가면 횟수 3이 되돌아온다",
      subtitle: "2절 · 시작값과 배율이 정해져 있어야 한다",
      diagram: D(
        [A("in", "시작값", "1"), B("one", "한 번 적용", "×1/2, 횟수 +1"), Cc("three", "세 번 적용", "남은 값 1/8"), Dd("cnt", "횟수", "3"), Ee("back", "되짚기", "1/8에서 3번", "warn")],
        [E("in", "one"), E("one", "three"), E("three", "cnt"), E("cnt", "back", undefined, true)],
        ["back"],
      ),
      takeaway: "**되짚기**의 답은 3이고 시작값과 배율이 필요하다",
      narration: "남은 값 1/8을 받은 뒤 절반으로 몇 번 줄였는지 물을 수도 있다. 1→1/2→1/4→1/8을 되짚으면 답은 3이고, 시작값과 배율이 정해져 있어야 이 횟수를 되찾을 수 있다.",
      mentions: ["되짚기", "시작값"],
    },
  ],
};

export const CASE_HEAD_SHORT: ShortExplainerSpec = {
  id: "el-head-case",
  tag: "세 결과",
  question: "모두 앞면일 가능성은 어떻게 세고 어떻게 곱할까?",
  scenes: [
    {
      label: "순서",
      title: "세 번의 결과는 여덟 순서이고 모두 앞면은 하나다",
      subtitle: "3절 · 각 순서의 가능성이 같다는 가정",
      diagram: D([A("flip", "세 번 던짐", "앞과 뒤", "accent"), B("eight", "여덟 순서", "앞앞앞 … 뒤뒤뒤"), Cc("one", "앞앞앞", "한 가지, 1/8", "accent")], [E("flip", "eight"), E("eight", "one")], ["one"], ["eight", "one", "payload"]),
      takeaway: "**여덟 순서** 중 **앞앞앞** 하나라서 1/8이다",
      narration: "세 번 던짐의 결과를 앞과 뒤로 적으면 가능한 순서는 여덟 순서다. 앞의 가정에서는 각 순서의 가능성이 같고 앞앞앞은 그중 하나이므로 전체 가능성은 1/8이다.",
      mentions: ["세 번 던짐", "여덟 순서", "앞앞앞"],
    },
    {
      label: "곱셈",
      title: "첫 앞면 1/2에 이어 같은 1/2를 두 번 더 곱해도 1/8이다",
      subtitle: "3절 · 앞 결과를 알아도 다음 가능성이 같다",
      diagram: D([A("flip", "세 번 던짐", "앞과 뒤"), B("eight", "여덟 순서", "앞앞앞 … 뒤뒤뒤"), Cc("one", "앞앞앞", "한 가지, 1/8"), Dd("mul", "곱셈", "1/2×1/2×1/2", "accent")], [E("flip", "eight"), E("eight", "one"), E("one", "mul", undefined, true)], ["mul"], ["one", "mul", "payload"]),
      takeaway: "**곱셈**도 같은 1/8=0.125가 나온다",
      narration: "곱셈으로 계산해도 같다. 앞앞앞은 첫 앞면에 1/2, 앞 결과를 알고 나서도 다음 앞면에 1/2, 앞앞을 알고 나서도 마지막 앞면에 1/2을 곱하면 1/8=0.125다.",
      mentions: ["곱셈", "앞앞앞"],
    },
    {
      label: "횟수",
      title: "1/2과 1/4를 곱하면 1/8이고 횟수는 1+2=3이다",
      subtitle: "3절 · 양의 곱이 횟수의 합으로 바뀐다",
      diagram: D(
        [A("flip", "세 번 던짐", "앞과 뒤"), B("one", "앞앞앞", "한 가지, 1/8"), Cc("mul", "곱셈", "1/2×1/2×1/2"), Dd("part", "두 구간", "1/2×1/4=1/8", "accent"), Ee("cnt", "횟수의 합", "1+2=3", "accent")],
        [E("flip", "one"), E("one", "mul"), E("mul", "part", undefined, true), E("part", "cnt")],
        ["part", "cnt"],
      ),
      takeaway: "**두 구간**의 양은 곱하고 **횟수의 합**은 3이다",
      narration: "한 번 줄인 부분과 두 번 줄인 부분을 따로 계산하면 남은 양은 1/2과 1/4이고 곱은 1/8이다. 횟수로 기록하면 1+2=3이어서, 앞부분과 뒷부분을 이을 때 양의 곱이 횟수의 합으로 바뀐다.",
      mentions: ["두 구간", "횟수의 합"],
    },
  ],
};

export const PICTURE_HEAD_SHORT: ShortExplainerSpec = {
  id: "el-head-picture",
  tag: "막대와 눈금",
  question: "위 막대와 아래 눈금은 같은 수일까?",
  scenes: [
    {
      label: "두 눈금",
      title: "위 막대는 남은 양, 아래 눈금은 줄인 횟수다",
      subtitle: "4절 · 같은 상황의 두 기록",
      diagram: D([A("bar", "위 막대", "남은 양", "accent"), B("tick", "아래 눈금", "줄인 횟수", "accent"), Cc("note", "같은 길이", "기준 1", "muted")], [E("bar", "tick", undefined, true), E("bar", "note")], ["bar", "tick"], ["bar", "tick", "payload"]),
      takeaway: "**위 막대**와 **아래 눈금**은 같은 수를 뜻하지 않는다",
      narration: "위 막대는 남은 양을 같은 길이의 기준으로 그린 것이고 아래쪽은 절반으로 줄인 횟수 눈금이다. 두 눈금은 같은 수를 뜻하지 않으며 한쪽 기록을 다른 쪽으로 바꾸어 읽는다.",
      mentions: ["위 막대", "아래 눈금", "같은 길이"],
    },
    {
      label: "1/8과 3",
      title: "막대가 1/8인 장면에서 눈금은 3이다",
      subtitle: "4절 · 값은 다르고 상황은 같다",
      diagram: D([A("bar", "위 막대", "남은 양"), B("tick", "아래 눈금", "줄인 횟수"), Cc("pair", "1/8과 3", "같은 장면", "accent")], [E("bar", "tick", undefined, true), E("tick", "pair")], ["pair"], ["tick", "pair", "payload"]),
      takeaway: "**1/8과 3**은 한 장면의 서로 다른 기록이다",
      narration: "위 막대가 1/8인 장면에서 아래 눈금의 값은 3이다. 같은 장면을 가리키지만 값은 다르므로 한쪽 기록을 다른 쪽으로 바꾸어 읽는다.",
      mentions: ["위 막대", "1/8과 3"],
    },
    {
      label: "차이",
      title: "눈금이 한 칸 늘 때 줄어든 양은 같지 않다",
      subtitle: "4절 · 1에서 1/2로는 1/2, 1/4에서 1/8로는 1/8",
      diagram: D(
        [A("bar", "위 막대", "남은 양"), B("tick", "아래 눈금", "줄인 횟수"), Cc("pair", "1/8과 3", "같은 장면"), Dd("gap", "줄어든 차이", "1/2 대 1/8", "warn"), Ee("same", "같은 것", "비율과 한 칸", "accent")],
        [E("bar", "tick", undefined, true), E("tick", "pair"), E("pair", "gap", undefined, true), E("gap", "same")],
        ["gap", "same"],
      ),
      takeaway: "**줄어든 차이**는 다르고 **같은 것**은 비율과 한 칸이다",
      narration: "아래 눈금이 한 칸 늘 때 위 막대는 동일한 길이만큼 줄지 않는다. 1에서 1/2로 줄어든 차이는 1/2이고 1/4에서 1/8로 줄어든 차이는 1/8이다. 같은 것은 남은 양의 비율과 아래쪽의 한 칸 간격이다.",
      mentions: ["줄어든 차이", "같은 것"],
    },
  ],
};

export const NEED_HEAD_SHORT: ShortExplainerSpec = {
  id: "el-head-need",
  tag: "작은 양",
  question: "아주 작은 양을 왜 횟수로 적을까?",
  scenes: [
    {
      label: "2000번",
      title: "절반으로 2000번 줄인 양은 횟수 2000으로 보관한다",
      subtitle: "5절 · 같은 양의 다른 기록",
      diagram: D([A("half", "절반 2000번", "분모 2의 2000제곱", "accent"), B("cnt", "횟수 기록", "2000", "accent"), Cc("same", "같은 양", "다른 기록", "muted")], [E("half", "cnt"), E("cnt", "same", undefined, true)], ["cnt"], ["half", "cnt", "payload"]),
      takeaway: "**횟수 기록** 2000은 원래 양의 다른 기록이다",
      narration: "절반 2000번 줄이면 분모는 2를 2000번 곱한 수다. 이런 양을 소수로 직접 쓰는 대신 줄인 횟수 2000을 보관할 수 있고, 이 방법이 원래 양을 바꾸는 것은 아니라 같은 양의 다른 기록이다.",
      mentions: ["절반 2000번", "횟수 기록", "같은 양"],
    },
    {
      label: "2001번",
      title: "2001번은 횟수의 차이 1에서 읽는다",
      subtitle: "5절 · 작은 소수를 구별하지 못해도 횟수는 구별한다",
      diagram: D([A("half", "절반 2000번", "분모 2의 2000제곱"), B("cnt", "횟수 기록", "2000"), Cc("next", "2001번", "횟수 차이 1", "accent"), Dd("dec", "작은 소수", "구별 못 할 수도", "warn")], [E("half", "cnt"), E("cnt", "next"), E("half", "dec", undefined, true)], ["next", "dec"], ["cnt", "next", "payload"]),
      takeaway: "**2001번**은 그보다 다시 절반이고 차이는 횟수 1이다",
      narration: "2001번 줄인 양이 2000번 줄인 양의 다시 절반이라는 사실도 두 횟수의 차이 1에서 읽을 수 있다. 계산 장치가 작은 소수를 구별하지 못하더라도 횟수 기록은 구별할 수 있다.",
      mentions: ["2001번", "작은 소수"],
    },
    {
      label: "한계",
      title: "1/3은 정수 횟수에 안 맞고 되돌리면 같은 범위에 막힌다",
      subtitle: "5절 · 횟수 기록의 한계",
      diagram: D(
        [A("half", "절반 2000번", "분모 2의 2000제곱"), B("cnt", "횟수 기록", "2000"), Cc("next", "2001번", "횟수 차이 1"), Dd("third", "1/3", "1과 2 사이", "warn"), Ee("back", "되돌려 저장", "같은 범위에 막힘", "warn")],
        [E("half", "cnt"), E("cnt", "next"), E("cnt", "third", undefined, true), E("third", "back", undefined, true)],
        ["third", "back"],
      ),
      takeaway: "**1/3**은 횟수를 1과 2 사이로 넓혀야 적을 수 있다",
      narration: "1/3은 한 번 줄인 1/2과 두 번 줄인 1/4 사이에 있어 횟수를 정수에만 묶을 수 없다. 마지막에 소수로 되돌려 저장하면 같은 표현 범위에 다시 막힐 수 있다.",
      mentions: ["1/3", "되돌려 저장"],
    },
  ],
};

export const NAMES_HEAD_SHORT: ShortExplainerSpec = {
  id: "el-head-names",
  tag: "이름 붙이기",
  question: "앞에서 한 일은 수학에서 무엇이라 부를까?",
  scenes: [
    {
      label: "거듭제곱",
      title: "같은 배율을 거듭 적용하는 계산이 거듭제곱이다",
      subtitle: "6절 · (1/2)³=1/8",
      diagram: D([A("rep", "배율 반복", "1/2를 세 번", "accent"), B("pow", "거듭제곱", "(1/2)³=1/8", "accent"), Cc("res", "남은 양", "1/8")], [E("rep", "pow"), E("pow", "res")], ["pow"], ["rep", "pow", "payload"]),
      takeaway: "**거듭제곱**은 같은 배율의 반복이고 (1/2)³=1/8이다",
      narration: "앞에서 한 배율 반복, 곧 1/2를 세 번 곱한 계산에는 이름이 있다. 같은 배율을 거듭 적용하는 계산을 거듭제곱이라 하고 이 사례의 남은 양은 (1/2)³=1/8이다.",
      mentions: ["배율 반복", "거듭제곱", "남은 양"],
    },
    {
      label: "밑·지수",
      title: "반복할 배율이 밑이고 적용 정도가 지수다",
      subtitle: "6절 · 밑 1/2, 지수 3",
      diagram: D([A("rep", "배율 반복", "1/2를 세 번"), B("pow", "거듭제곱", "(1/2)³=1/8"), Cc("bi", "밑과 지수", "밑 1/2, 지수 3", "accent")], [E("rep", "pow"), E("pow", "bi")], ["bi"], ["pow", "bi", "payload"]),
      takeaway: "**밑과 지수**는 각각 1/2와 3이다",
      narration: "반복할 배율은 밑이고 적용 정도는 지수다. 거듭제곱 (1/2)³에서 밑은 1/2이고 지수는 3이다.",
      mentions: ["밑과 지수", "거듭제곱"],
    },
    {
      label: "로그",
      title: "결과에서 지수를 되묻는 계산이 로그이고 밑에 따라 값이 다르다",
      subtitle: "6절 · 밑 2면 −3, 밑 1/2면 3",
      diagram: D(
        [A("rep", "배율 반복", "1/2를 세 번"), B("pow", "거듭제곱", "(1/2)³=1/8"), Cc("bi", "밑과 지수", "밑 1/2, 지수 3"), Dd("ask", "로그 질문", "1/8이면 몇 번?", "accent"), Ee("base", "밑 확인", "2면 −3, 1/2면 3", "warn")],
        [E("rep", "pow"), E("pow", "bi"), E("bi", "ask", undefined, true), E("ask", "base")],
        ["ask", "base"],
      ),
      takeaway: "**로그 질문**은 밑을 함께 확인해야 답이 정해진다",
      narration: "결과에서 필요한 지수를 되묻는 계산이 로그다. 밑을 2로 정하면 1/8을 만들 지수는 −3이고 밑을 1/2로 정하면 3이므로, 로그를 읽을 때는 결과 숫자와 함께 밑 확인이 필요하다.",
      mentions: ["로그 질문", "밑 확인"],
    },
  ],
};

export const EXPONENTS_HEAD_SHORT: ShortExplainerSpec = {
  id: "el-head-exponents",
  tag: "지수 넓히기",
  question: "같은 밑의 곱은 지수에서 어떻게 보일까?",
  scenes: [
    {
      label: "더하기",
      title: "2를 세 번 곱한 뒤 두 번 더 곱하면 지수는 3+2=5다",
      subtitle: "7절 · 2³×2²=2⁵",
      diagram: D([A("three", "2를 세 번", "2×2×2=8"), B("two", "두 번 더", "8×4=32"), Cc("five", "합친 지수", "3+2=5", "accent")], [E("three", "two"), E("two", "five")], ["five"], ["two", "five", "payload"]),
      takeaway: "**합친 지수**는 이어 붙인 횟수 5이다",
      narration: "2를 세 번 곱한 2³은 2×2×2=8이다. 2를 두 번 더 곱하면 8×4=32이고 전체 다섯 번이므로 합친 지수는 3+2=5, 곧 2⁵이다.",
      mentions: ["2를 세 번", "합친 지수"],
    },
    {
      label: "넓히기",
      title: "이 관계를 지키려면 0, 음수, 분수 지수의 값이 정해진다",
      subtitle: "7절 · a⁰=1, 2⁻³=1/8, 2^(1/2)=√2",
      diagram: D([A("three", "2를 세 번", "2×2×2=8"), B("two", "두 번 더", "8×4=32"), Cc("five", "합친 지수", "3+2=5"), Dd("zero", "0과 음수", "a⁰=1, 2⁻³=1/8", "accent"), Ee("frac", "분수 지수", "2^(1/2)=√2", "accent")], [E("three", "two"), E("two", "five"), E("five", "zero", undefined, true), E("zero", "frac")], ["zero", "frac"]),
      takeaway: "**0과 음수** 지수도 **분수 지수**도 같은 규칙을 지킨다",
      narration: "aᵐa⁰=aᵐ을 지키려면 a⁰=1이어야 하고 음수 지수는 반대 배율이라 2⁻³=1/8이다. 분수 지수 2^(1/2)는 두 번 곱해 2가 되는 양의 값 √2다. 0과 음수 지수가 결과를 음수로 만드는 것은 아니다.",
      mentions: ["0과 음수", "분수 지수"],
    },
    {
      label: "밑이 다름",
      title: "밑이 다르면 지수만 더할 수 없다",
      subtitle: "7절 · 3²×2³=72",
      diagram: D(
        [A("three", "2를 세 번", "2×2×2=8"), B("five", "합친 지수", "3+2=5"), Cc("zero", "0과 음수", "a⁰=1, 2⁻³=1/8"), Dd("diff", "밑이 다름", "3²×2³=72", "warn"), Ee("same", "같은 밑", "더하는 조건", "accent")],
        [E("three", "five"), E("five", "zero"), E("three", "diff", undefined, true), E("diff", "same")],
        ["diff", "same"],
      ),
      takeaway: "**같은 밑**일 때만 지수를 더하고 **밑이 다름**이면 72다",
      narration: "3²×3³=9×27=243=3⁵처럼 밑이 같을 때만 지수 2와 3을 더한다. 3²×2³은 9×8=72이며 3⁵나 2⁵으로 바꿀 수 없다. 밑이 다름을 먼저 확인해야 한다.",
      mentions: ["밑이 다름", "같은 밑"],
    },
  ],
};

export const LOGARITHMS_HEAD_SHORT: ShortExplainerSpec = {
  id: "el-head-logarithms",
  tag: "거꾸로 묻기",
  question: "결과 1/8에서 필요한 지수를 어떻게 되찾을까?",
  scenes: [
    {
      label: "밑 2",
      title: "밑 2로 1/8을 만들려면 2⁻³이므로 로그값은 −3이다",
      subtitle: "8절 · 세 번 곱하는 방향의 반대",
      diagram: D([A("res", "결과 1/8", "남은 양"), B("two", "밑 2 기준", "log₂(1/8)=−3", "accent"), Cc("inv", "역방향", "2⁻³=1/8")], [E("res", "two"), E("two", "inv", undefined, true)], ["two"], ["res", "two", "payload"]),
      takeaway: "**밑 2 기준**의 로그값은 −3이다",
      narration: "결과 1/8에서 밑 2를 기준으로 지수를 되찾으려면 세 번 곱하는 방향과 반대로 가는 역방향이다. 2⁻³=1/8이므로 log₂(1/8)=−3이다.",
      mentions: ["결과 1/8", "밑 2 기준", "역방향"],
    },
    {
      label: "밑 1/2",
      title: "처음 쓴 밑 1/2에서는 같은 양의 로그값이 3이다",
      subtitle: "8절 · 같은 양, 다른 기준",
      diagram: D([A("res", "결과 1/8", "남은 양"), B("two", "밑 2 기준", "log₂(1/8)=−3"), Cc("half", "밑 1/2 기준", "(1/2)³=1/8, 값 3", "accent")], [E("res", "two"), E("res", "half", undefined, true)], ["half"], ["res", "half", "payload"]),
      takeaway: "**밑 1/2 기준**에서는 같은 1/8의 로그값이 3이다",
      narration: "(1/2)³=1/8이므로 밑 1/2에서 로그값은 3이다. 같은 양에 서로 다른 기준을 사용했으므로 결과 1/8과 함께 밑을 확인해야 한다.",
      mentions: ["결과 1/8", "밑 1/2 기준"],
    },
    {
      label: "조건",
      title: "입력은 양수이고 밑은 양수이면서 1이 아니어야 한다",
      subtitle: "8절 · 0과 음수 입력, 밑 1과 −2",
      diagram: D(
        [A("res", "결과 1/8", "남은 양"), B("two", "밑 2 기준", "log₂(1/8)=−3"), Cc("half", "밑 1/2 기준", "값 3"), Dd("cond", "정의 조건", "x>0, a>0, a≠1", "warn"), Ee("zero", "log₂0", "실수 값 없음", "warn")],
        [E("res", "two"), E("res", "half", undefined, true), E("half", "cond"), E("cond", "zero", undefined, true)],
        ["cond", "zero"],
      ),
      takeaway: "**정의 조건**을 벗어나면 **log₂0**처럼 실수 값이 없다",
      narration: "밑 1은 어떤 지수를 넣어도 1이라 지수를 하나로 되찾을 수 없고 밑 −2도 이 정의를 만족하지 않는다. log₂0과 log₂(−4)도 실수 값이 없다. x가 0으로 다가갈 때의 극한과 x=0에서 함수값이 있다는 주장은 다르다.",
      mentions: ["정의 조건", "log₂0"],
    },
  ],
};

export const IDENTITIES_HEAD_SHORT: ShortExplainerSpec = {
  id: "el-head-identities",
  tag: "곱과 합",
  question: "곱의 로그는 왜 로그의 합이 될까?",
  scenes: [
    {
      label: "지수",
      title: "u=aᵐ와 v=aⁿ을 곱하면 지수가 m+n이 된다",
      subtitle: "9절 · 같은 밑의 거듭제곱을 먼저 잇는다",
      diagram: D([A("uv", "두 양", "1/2과 1/4"), B("exp", "지수 연결", "uv=aᵐ⁺ⁿ", "accent"), Cc("div", "나눗셈", "지수의 차 m−n")], [E("uv", "exp"), E("uv", "div", undefined, true)], ["exp"], ["uv", "exp", "payload"]),
      takeaway: "**지수 연결**에서 m+n이 나온다",
      narration: "두 양 u=aᵐ, v=aⁿ이면 uv=aᵐ⁺ⁿ이다. 나눗셈이면 지수의 차 m−n이다. 결과 숫자를 외우기보다 같은 밑의 거듭제곱을 먼저 연결하면 규칙의 이유가 보인다.",
      mentions: ["두 양", "지수 연결", "나눗셈"],
    },
    {
      label: "로그 합",
      title: "log₂((1/2)(1/4))는 −1과 −2를 더한 −3이다",
      subtitle: "9절 · 곱은 합, 나눗셈은 차",
      diagram: D([A("uv", "두 양", "1/2과 1/4"), B("exp", "지수 연결", "uv=aᵐ⁺ⁿ"), Cc("sum", "곱의 로그", "−1+(−2)=−3", "accent")], [E("uv", "exp"), E("exp", "sum")], ["sum"], ["exp", "sum", "payload"]),
      takeaway: "**곱의 로그**는 −3이고 3번 곱한 결과와 같다",
      narration: "두 양의 곱 uv에서 로그는 필요한 지수를 돌려주므로 logₐ(uv)=m+n이다. 이 사례에서 log₂(1/2)=−1, log₂(1/4)=−2이어서 곱의 로그는 −3이다. 나누면 지수가 m−n이 되어 차로 바뀐다.",
      mentions: ["곱의 로그", "두 양"],
    },
    {
      label: "함정",
      title: "합의 로그는 로그의 합이 아니고 음수 두 개는 정의가 안 된다",
      subtitle: "9절 · u=v=1과 ln(−2)+ln(−8)",
      diagram: D(
        [A("uv", "두 양", "1/2과 1/4"), B("exp", "지수 연결", "uv=aᵐ⁺ⁿ"), Cc("sum", "곱의 로그", "−1+(−2)=−3"), Dd("add", "합의 로그", "log₂2=1, 합은 0", "warn"), Ee("neg", "음수 두 개", "ln(−2) 없음", "warn")],
        [E("uv", "exp"), E("exp", "sum"), E("sum", "add", undefined, true), E("add", "neg", undefined, true)],
        ["add", "neg"],
      ),
      takeaway: "**합의 로그**와 **음수 두 개**에는 곱의 규칙이 없다",
      narration: "u=v=1을 넣으면 합의 로그 log₂2는 1이지만 로그의 합은 0이다. ln((−2)(−8))은 ln16으로 정의되지만 음수 두 개의 로그는 실수 식으로 만들 수 없어, 곱이 양수라는 사실만으로 각각의 입력 조건이 충족되지는 않는다.",
      mentions: ["합의 로그", "음수 두 개"],
    },
  ],
};

export const BASES_HEAD_SHORT: ShortExplainerSpec = {
  id: "el-head-bases",
  tag: "밑 바꾸기",
  question: "같은 양을 다른 밑으로 재면 무엇이 달라질까?",
  scenes: [
    {
      label: "ln2",
      title: "자연로그를 ln2로 나누면 밑 2의 로그가 된다",
      subtitle: "10절 · ln(1/8)=−3ln2",
      diagram: D([A("nat", "자연로그", "ln(1/8)=−3ln2"), B("div", "ln2로 나눔", "결과 −3", "accent"), Cc("two", "밑 2의 로그", "log₂(1/8)")], [E("nat", "div"), E("div", "two")], ["div"], ["nat", "div", "payload"]),
      takeaway: "**ln2로 나눔**으로 log₂(1/8)=−3을 얻는다",
      narration: "자연로그는 자연상수 e를 밑으로 쓰는 로그이고 ln이라 적는다. 계산기가 주는 ln(1/8)은 −3ln2이므로 ln2로 나누면 밑 2의 로그 −3이 된다.",
      mentions: ["자연로그", "ln2로 나눔", "밑 2의 로그"],
    },
    {
      label: "단위",
      title: "확률 1/8의 비용은 3 bit 또는 약 2.079442 nat이다",
      subtitle: "10절 · 양의 상수배",
      diagram: D([A("nat", "자연로그", "ln(1/8)=−3ln2"), B("div", "ln2로 나눔", "결과 −3"), Cc("unit", "비트와 낫", "3과 2.079442", "accent")], [E("nat", "div"), E("div", "unit")], ["unit"], ["div", "unit", "payload"]),
      takeaway: "**비트와 낫**은 같은 비용의 두 단위다",
      narration: "한 사건의 음의 로그를 밑 2로 재면 단위는 bit, 자연로그로 재면 nat이다. 확률 1/8의 비용은 3 bit 또는 3ln2≈2.079442 nat이고, 두 단위 사이는 양의 상수배라 단독 목적함수의 최소 위치를 보존한다.",
      mentions: ["비트와 낫", "자연로그"],
    },
    {
      label: "한 항만",
      title: "다른 비용과 더할 때 한 항만 바꾸면 최저 위치가 옮겨진다",
      subtitle: "10절 · 0.5에서 0.590616으로",
      diagram: D(
        [A("nat", "자연로그", "ln(1/8)=−3ln2"), B("div", "ln2로 나눔", "결과 −3"), Cc("unit", "비트와 낫", "3과 2.079442"), Dd("whole", "전체 ÷ln2", "최저 0.5 그대로", "accent"), Ee("part", "첫 항만 ÷ln2", "최저 0.590616", "warn")],
        [E("nat", "div"), E("div", "unit"), E("unit", "whole", undefined, true), E("whole", "part")],
        ["whole", "part"],
      ),
      takeaway: "**첫 항만 ÷ln2**는 두 항의 균형을 바꾼다",
      narration: "설명용 모형(가정)에서 비용 (θ−1)²에 θ²를 더한 식의 최저 위치는 0.5다. 전체 ÷ln2는 최저 위치가 그대로지만 첫 항만 ÷ln2하면 최저 위치가 θ=1/(1+ln2)≈0.590616으로 옮겨진다.",
      mentions: ["전체 ÷ln2", "첫 항만 ÷ln2"],
    },
  ],
};

export const APPLICATIONS_HEAD_SHORT: ShortExplainerSpec = {
  id: "el-head-applications",
  tag: "예측 비용",
  question: "낮게 예측한 실제 사건에는 왜 큰 비용이 붙을까?",
  scenes: [
    {
      label: "비용",
      title: "실제 사건에 준 확률 q가 작을수록 비용 −log₂q가 크다",
      subtitle: "11절 · q=1이면 0, 1/2이면 1, 1/8이면 3",
      diagram: D([A("real", "실제 사건", "모형이 준 확률 q"), B("cost", "비용", "−log₂q", "accent"), Cc("vals", "세 가지 q", "비용 0, 1, 3", "accent")], [E("real", "cost"), E("cost", "vals")], ["vals"], ["real", "cost", "payload"]),
      takeaway: "**세 가지 q**의 비용은 0, 1, 3이다",
      narration: "실제 사건에 모형이 준 확률을 q라고 하면 비용 −log₂q는 q=1이면 0, q=1/2이면 1, q=1/8이면 3이다. 덜 일어날 것이라고 본 사건이 일어날수록 큰 값을 받는다.",
      mentions: ["실제 사건", "세 가지 q"],
    },
    {
      label: "이름",
      title: "한 사건의 비용은 놀람도, 평균은 교차 엔트로피다",
      subtitle: "11절 · 참분포로 평균내기",
      diagram: D([A("real", "실제 사건", "모형이 준 확률 q"), B("cost", "비용", "−log₂q"), Cc("sur", "놀람도", "한 사건의 비용", "accent"), Dd("ce", "교차 엔트로피", "참분포로 평균", "accent")], [E("real", "cost"), E("cost", "sur"), E("sur", "ce")], ["sur", "ce"], ["sur", "ce", "payload"]),
      takeaway: "**놀람도**를 평균내면 **교차 엔트로피**가 된다",
      narration: "한 사건의 이런 정보량을 놀람도라 부르고, 참분포로 이 비용을 평균내면 교차 엔트로피가 된다. 관측한 자료의 결합 확률은 우도로 읽고 그 로그를 더해 모형을 비교할 수 있다.",
      mentions: ["놀람도", "교차 엔트로피"],
    },
    {
      label: "q=0",
      title: "q=0에는 유한한 실수 로그가 없다",
      subtitle: "11절 · 무한 비용으로 다루는 확장과 구분한다",
      diagram: D(
        [A("real", "실제 사건", "모형이 준 확률 q"), B("cost", "비용", "−log₂q"), Cc("sur", "놀람도", "한 사건의 비용"), Dd("ce", "교차 엔트로피", "참분포로 평균"), Ee("zero", "q가 0", "유한한 값 없음", "warn")],
        [E("real", "cost"), E("cost", "sur"), E("sur", "ce"), E("ce", "zero", undefined, true)],
        ["zero"],
      ),
      takeaway: "**q가 0**이면 비용은 제한 없이 커지고 값은 없다",
      narration: "밑이 1보다 클 때 q가 양수 쪽에서 0으로 다가가면 놀람도 −log q는 제한 없이 커진다. q가 0일 때 유한한 실수 로그가 생기는 것은 아니며, 무한한 비용으로 다루는 확장과 라이브러리가 내는 오류는 구분한다.",
      mentions: ["q가 0", "놀람도"],
    },
  ],
};

export const SOURCE_HEAD_SHORT: ShortExplainerSpec = {
  id: "el-head-source",
  tag: "원문 대입",
  question: "교재와 CPython은 같은 1/8에서 어떻게 −3을 낼까?",
  scenes: [
    {
      label: "교재",
      title: "OpenStax의 역관계에 x=1/8, 밑 2를 넣으면 y=−3이다",
      subtitle: "12절 · §6.3과 연습문제 27",
      diagram: D([A("in", "1/8과 밑 2", "대입할 값"), B("book", "OpenStax", "§6.3 역관계 y=−3", "accent"), Cc("ex", "연습문제 27", "log₂x=−3", "muted")], [E("in", "book"), E("book", "ex", undefined, true)], ["book"], ["in", "book", "payload"]),
      takeaway: "**OpenStax**의 정의에 넣으면 y=−3이다",
      narration: "OpenStax College Algebra 2e §6.3은 log_b(x)=y와 bʸ=x의 관계를 정의하고 2³=8을 log₂8=3으로 바꾼다. 같은 정의에 1/8과 밑 2, 곧 x=1/8, b=2를 넣으면 y=−3이고 연습문제 27의 log₂x=−3도 같은 1/8을 되돌린다.",
      mentions: ["1/8과 밑 2", "OpenStax", "연습문제 27"],
    },
    {
      label: "유도",
      title: "§6.5의 곱 유도에 1/2와 1/4를 넣으면 −1−2=−3이다",
      subtitle: "12절 · M=bᵐ, N=bⁿ",
      diagram: D([A("in", "1/8과 밑 2", "대입할 값"), B("book", "OpenStax", "§6.3 역관계 y=−3"), Cc("der", "곱 유도", "m=−1, n=−2", "accent")], [E("in", "book"), E("book", "der")], ["der"], ["book", "der", "payload"]),
      takeaway: "**곱 유도**의 합은 −3이다",
      narration: "OpenStax §6.5의 곱 유도는 M=bᵐ, N=bⁿ을 넣어 곱의 로그를 m+n으로 바꾼다. M=1/2, N=1/4, b=2를 넣으면 m=−1, n=−2이고 합은 −3이다. 밑 변환식에 자연로그를 넣어도 ln(1/8)/ln2로 같은 값이다.",
      mentions: ["곱 유도", "OpenStax"],
    },
    {
      label: "CPython",
      title: "CPython은 두 자연로그를 나눠 −3을 내고 0.0에는 오류를 낸다",
      subtitle: "12절 · math_log_impl의 num÷den",
      diagram: D(
        [A("in", "1/8과 밑 2", "대입할 값"), B("book", "OpenStax", "§6.3 역관계 y=−3"), Cc("der", "곱 유도", "m=−1, n=−2"), Dd("cp", "CPython", "num÷den=−3", "accent"), Ee("zero", "입력 0", "ValueError", "warn")],
        [E("in", "book"), E("book", "der"), E("der", "cp", undefined, true), E("cp", "zero", undefined, true)],
        ["cp", "zero"],
      ),
      takeaway: "**CPython**은 num÷den으로 −3을 내고 **입력 0**은 오류다",
      narration: "CPython v3.9.6의 math_log_impl에서 x=0.125의 num은 약 −2.07944154, base 2의 den은 약 0.69314718이고 나눈 값은 −3이다. 입력 0에서는 m_log의 −∞가 그대로 반환되지 않고 ValueError가 난다.",
      mentions: ["CPython", "입력 0"],
    },
  ],
};

export const NUMERICAL_HEAD_SHORT: ShortExplainerSpec = {
  id: "el-head-numerical",
  tag: "2000번의 곱",
  question: "2000번 곱한 확률은 컴퓨터에 무엇이 남을까?",
  scenes: [
    {
      label: "직접 곱",
      title: "0.5를 2000번 곱하면 이 환경에서는 0.0이 된다",
      subtitle: "13절 · CPython 3.9.6 float, 언더플로",
      diagram: D([A("in", "0.5의 2000번", "2⁻²⁰⁰⁰, 양수"), B("dir", "직접 곱", "0.5 ** 2000 = 0.0", "warn"), Cc("under", "언더플로", "표현 범위 밖", "warn")], [E("in", "dir"), E("dir", "under")], ["dir", "under"], ["in", "dir", "payload"]),
      takeaway: "**직접 곱**은 0.0으로 반올림된다",
      narration: "0.5의 2000번 곱 2⁻²⁰⁰⁰은 수학적으로 양수지만 가장 작은 양수 float 2⁻¹⁰⁷⁴보다 훨씬 작아 직접 곱하면 0으로 반올림되며 이를 언더플로라고 한다.",
      mentions: ["0.5의 2000번", "직접 곱", "언더플로"],
    },
    {
      label: "로그 합",
      title: "먼저 로그로 바꾸면 −1386.294361이 남아 2001번과 구별된다",
      subtitle: "13절 · 2000·ln(0.5)와 2001·ln(0.5)",
      diagram: D([A("in", "0.5의 2000번", "2⁻²⁰⁰⁰, 양수"), B("dir", "직접 곱", "0.5 ** 2000 = 0.0"), Cc("log", "로그 합산", "약 −1386.294361", "accent"), Dd("nxt", "2001번", "약 −1386.987508", "accent")], [E("in", "dir"), E("in", "log", undefined, true), E("log", "nxt")], ["log", "nxt"], ["in", "log", "payload"]),
      takeaway: "**로그 합산**은 2000번과 **2001번**을 구별한다",
      narration: "2000·ln(0.5)는 약 −1386.294361이고 2001번은 약 −1386.987508이어서 두 값이 구별된다. 이미 0이 된 곱에 math.log를 적용하면 ValueError가 나므로 먼저 로그로 바꾸어 더해야 하고, exp로 되돌리면 다시 0.0이다.",
      mentions: ["로그 합산", "2001번"],
    },
    {
      label: "한계",
      title: "합은 별도 식이 필요하고 1을 더하며 잃은 값은 못 되찾는다",
      subtitle: "13절 · log-sum-exp와 log1p",
      diagram: D(
        [A("in", "0.5의 2000번", "2⁻²⁰⁰⁰, 양수"), B("dir", "직접 곱", "0.5 ** 2000 = 0.0"), Cc("log", "로그 합산", "약 −1386.294361"), Dd("lse", "log-sum-exp", "확률의 합은 별도", "warn"), Ee("l1p", "log1p", "10⁻²⁰의 로그", "accent")],
        [E("in", "dir"), E("in", "log", undefined, true), E("log", "lse", undefined, true), E("lse", "l1p")],
        ["lse", "l1p"],
      ),
      takeaway: "**log-sum-exp**와 **log1p**는 곱의 변환과 다른 문제다",
      narration: "원래 확률의 합은 로그값을 그냥 더할 수 없고 log-sum-exp라는 별도 식이 필요하다. 같은 실행에서 1+10⁻²⁰은 1로 반올림되어 math.log가 0이었지만 log1p(10⁻²⁰)는 약 10⁻²⁰을 반환했다.",
      mentions: ["log-sum-exp", "log1p"],
    },
  ],
};

export const BOUNDARIES_HEAD_SHORT: ShortExplainerSpec = {
  id: "el-head-boundaries",
  tag: "조건 확인",
  question: "연산을 바꾸기 전에 무엇을 확인할까?",
  scenes: [
    {
      label: "곱의 근거",
      title: "로그는 곱을 합으로 바꿀 뿐 곱할 근거는 주지 않는다",
      subtitle: "14절 · 복사한 세 칸",
      diagram: D([A("log", "로그 변환", "양수의 곱→합", "accent"), B("copy", "복사한 세 칸", "모두 앞면 1/2", "warn"), Cc("ind", "독립 근거", "따로 확인", "muted")], [E("log", "copy", undefined, true), E("copy", "ind")], ["copy"], ["log", "copy"]),
      takeaway: "**복사한 세 칸**은 1/2이라 1/8로 곱할 수 없다",
      narration: "로그 변환은 양수의 곱을 같은 밑의 로그 합으로 바꾸지만 확률을 곱할 독립 근거를 만들어 주지는 않는다. 한 번 던진 결과를 세 칸에 복사했다면 모두 앞면일 확률은 1/2이다.",
      mentions: ["로그 변환", "복사한 세 칸", "독립 근거"],
    },
    {
      label: "밑과 비용",
      title: "밑을 바꾸는 식에서 부호와 단독 비용을 확인한다",
      subtitle: "14절 · 밑 1/2와 한 항의 변경",
      diagram: D([A("log", "로그 변환", "양수의 곱→합"), B("copy", "복사한 세 칸", "모두 앞면 1/2"), Cc("half", "밑 1/2", "부호가 뒤집힘", "warn"), Dd("one", "한 항 변경", "상대 비중이 바뀜", "warn")], [E("log", "copy", undefined, true), E("copy", "half"), E("half", "one", undefined, true)], ["half", "one"]),
      takeaway: "**밑 1/2**은 부호를, **한 항 변경**은 비중을 바꾼다",
      narration: "밑을 바꾸는 식에서도 부호를 확인해야 한다. 밑 1/2로 바꾸면 ln(1/2)가 음수라 값의 부호가 뒤집히고, 여러 비용 중 한 항 변경은 단독 비용의 양의 상수배와 구별해야 한다.",
      mentions: ["밑 1/2", "한 항 변경"],
    },
    {
      label: "범위 밖",
      title: "여기서는 실수 로그와 작은 확률의 계산만 다뤘다",
      subtitle: "14절 · 따로 읽어야 할 것",
      diagram: D(
        [A("log", "로그 변환", "양수의 곱→합"), B("copy", "복사한 세 칸", "모두 앞면 1/2"), Cc("half", "밑 1/2", "부호가 뒤집힘"), Dd("one", "한 항 변경", "상대 비중이 바뀜"), Ee("out", "범위 밖", "복소·압축 등", "warn")],
        [E("log", "copy", undefined, true), E("copy", "half"), E("half", "one", undefined, true), E("one", "out", undefined, true)],
        ["out"],
      ),
      takeaway: "**범위 밖**은 정의와 조건을 따로 읽는다",
      narration: "음수와 복소 로그, 정보이론의 공리와 압축 정리, 장비별 수치 라이브러리의 근사 알고리즘은 로그 변환의 이 네 식에서 바로 따라오지 않는다. 각 범위 밖 대상의 정의와 추가 조건을 따로 읽어야 한다.",
      mentions: ["범위 밖", "로그 변환"],
    },
  ],
};
