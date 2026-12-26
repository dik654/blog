import type { ShortDiagram, ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 11개(black-box, case, picture, why, names, mapping, distribution, expectation, source-formulas, transform-boundary, review 절).
 * 나머지 절은 절 전체를 보이는 기존 Viz가 h2 바로 아래에 있다(overview는 RandomVariableMapViz, product-boundary는 RowPairViz,
 * square-boundary는 SquareOrderViz, limits는 DivergentSumViz).
 * 값은 모두 본문에 있는 것이다: 네 기록 HH·HT·TH·TT 비중 1/4씩, 앞면 개수 2·1·1·0, 비중표 1/4·1/2·1/4, 기댓값 1,
 * 점수 3+2×개수 → 7·5·5·3 평균 5, 앞면 확률 0.7이면 0.09·0.42·0.49와 기댓값 1.4·최빈값 2, U의 E[U]=1/2,
 * 2X+3Y = 4·5·5·6 평균 5, 강의 5·7의 식.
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
  id: "rv-head-blackbox",
  tag: "넣는 것 셋",
  question: "평균을 얻으려면 무엇을 함께 넣어야 할까?",
  scenes: [
    {
      label: "입력 셋",
      title: "가능한 기록, 숫자로 바꾸는 규칙, 각 비중을 넣는다",
      subtitle: "2절 · 입력의 세 조각",
      diagram: D([N("rec", "가능한 기록", "네 가지 순서", C[0], R[0], "accent"), N("rule", "숫자 규칙", "앞면 개수", C[1], R[0], "accent"), N("w", "각 비중", "기록마다 하나", C[0], R[1], "accent")], [E("rec", "rule"), E("rec", "w")], ["rec", "rule", "w"], ["rec", "rule"]),
      takeaway: "**가능한 기록**, **숫자 규칙**, **각 비중**이 함께 필요하다",
      narration: "입력에는 가능한 기록의 목록과 각 기록의 비중, 그리고 기록을 숫자로 바꾸는 숫자 규칙이 필요하다. 기록이 아직 나오지 않았어도 규칙은 미리 정할 수 있어서 앞·뒤에는 언제나 1을 주고 앞·앞에는 언제나 2를 준다. 던질 때마다 규칙을 새로 뽑는 것이 아니며, 무엇이 나올지 모르는 것은 기록이다.",
      mentions: ["가능한 기록", "숫자 규칙", "각 비중"],
    },
    {
      label: "비중표",
      title: "같은 숫자로 간 기록의 비중을 합하면 비중표가 나온다",
      subtitle: "2절 · 숫자별 비중표",
      diagram: D(
        [N("rec", "가능한 기록", "네 가지 순서", C[0], R[0]), N("rule", "숫자 규칙", "앞면 개수", C[1], R[0]), N("w", "각 비중", "기록마다 하나", C[0], R[1]), N("tab", "비중표", "0·1·2별 비중", C[1], R[1], "accent")],
        [E("rec", "rule"), E("rec", "w"), E("rule", "tab"), E("w", "tab")],
        ["tab"],
        ["w", "tab", "payload"],
      ),
      takeaway: "**비중표**는 숫자마다 얼마나 가능한지 남긴다",
      narration: "같은 숫자로 간 기록의 비중을 합하면 숫자별 비중표가 나온다. 표는 0번·1번·2번이 각각 얼마나 가능한지를 남긴다.",
      mentions: ["비중표"],
    },
    {
      label: "평균",
      title: "각 숫자에 비중을 곱해 더하면 평균 하나가 된다",
      subtitle: "2절 · 질문에 맞는 평균",
      diagram: D(
        [N("rule", "숫자 규칙", "앞면 개수", C[1], R[0]), N("w", "각 비중", "기록마다 하나", C[0], R[0]), N("tab", "비중표", "0·1·2별 비중", C[1], R[1]), N("mean", "평균 하나", "값×비중의 합", C[0], R[1], "accent")],
        [E("rule", "tab"), E("w", "tab"), E("tab", "mean")],
        ["mean"],
        ["tab", "mean", "payload"],
      ),
      takeaway: "**비중표**의 숫자마다 비중을 곱해 더하면 **평균 하나**다",
      narration: "비중표의 각 숫자에 그 비중을 곱해 더하면 질문에 맞는 평균 하나를 얻는다.",
      mentions: ["비중표", "평균 하나"],
    },
    {
      label: "남는 것",
      title: "평균 하나로 줄이면 표의 전체 모양은 되찾지 못한다",
      subtitle: "2절 · 어떤 정보를 남길까",
      diagram: D(
        [N("tab", "비중표", "0·1·2별 비중", C[0], R[0]), N("mean", "평균 하나", "값×비중의 합", C[1], R[0]), N("shape", "전체 모양", "되찾지 못함", C[1], R[1], "warn")],
        [E("tab", "mean"), E("mean", "shape", undefined, true)],
        ["shape"],
      ),
      takeaway: "**평균 하나**에서는 **전체 모양**을 되찾을 수 없다",
      narration: "숫자별 비중표와 숫자 하나인 평균은 구별해야 한다. 평균 하나로 줄이면 그 전체 모양을 되찾을 수 없으므로 어떤 정보를 남길지는 다음에 무엇을 물을지에 달려 있다.",
      mentions: ["비중표", "평균 하나", "전체 모양"],
    },
  ],
};

export const CASE_HEAD_SHORT: ShortExplainerSpec = {
  id: "rv-head-case",
  tag: "네 기록",
  question: "네 기록은 어떤 숫자로 모이고 평균은 얼마일까?",
  scenes: [
    {
      label: "숫자로",
      title: "네 기록을 앞면 개수로 바꾸면 2, 1, 1, 0이다",
      subtitle: "3절 · 비중은 각각 1/4",
      diagram: D([N("rec", "네 기록", "비중 1/4씩", C[0], R[0], "accent"), N("cnt", "앞면 개수", "2·1·1·0", C[1], R[0], "accent"), N("asm", "전제", "반반·서로 독립", C[0], R[1], "muted")], [E("rec", "cnt"), E("asm", "rec", undefined, true)], ["rec", "cnt"], ["rec", "cnt", "payload"]),
      takeaway: "**네 기록**을 **앞면 개수**로 바꾸면 2, 1, 1, 0이다",
      narration: "앞뒤 기회가 반반이고 두 던짐이 서로 영향을 주지 않는다고 정한다(가정). 앞·앞, 앞·뒤, 뒤·앞, 뒤·뒤의 비중은 각각 1/4이고 앞면 개수로 바꾸면 차례로 2, 1, 1, 0이다.",
      mentions: ["네 기록", "앞면 개수"],
    },
    {
      label: "모으기",
      title: "숫자 1에는 두 기록이 들어와 비중이 1/2가 된다",
      subtitle: "3절 · 같은 숫자의 비중을 합함",
      diagram: D(
        [N("rec", "네 기록", "비중 1/4씩", C[0], R[0]), N("cnt", "앞면 개수", "2·1·1·0", C[1], R[0]), N("one", "숫자 1", "1/4+1/4=1/2", C[1], R[1], "accent"), N("zt", "숫자 0·2", "각각 1/4", C[0], R[1], "accent")],
        [E("rec", "cnt"), E("cnt", "one"), E("cnt", "zt")],
        ["one", "zt"],
        ["cnt", "one", "payload"],
      ),
      takeaway: "**숫자 1**의 비중은 1/4+1/4=1/2이다",
      narration: "숫자 1에는 두 기록이 들어와 그 비중이 1/4+1/4=1/2이다. 숫자 0과 2에는 각각 한 기록이 들어와 비중이 1/4씩이다.",
      mentions: ["숫자 1"],
    },
    {
      label: "합 확인",
      title: "합친 뒤에도 전체 비중은 1이다",
      subtitle: "3절 · 비중을 잃지 않았다",
      diagram: D(
        [N("one", "숫자 1", "1/4+1/4=1/2", C[1], R[0]), N("zt", "숫자 0·2", "각각 1/4", C[0], R[0]), N("sum", "전체 비중", "1/4+1/2+1/4=1", C[0], R[1], "accent")],
        [E("zt", "sum"), E("one", "sum")],
        ["sum"],
        ["one", "sum", "payload"],
      ),
      takeaway: "**전체 비중**은 1/4+1/2+1/4=1이다",
      narration: "합친 뒤에도 전체 비중은 1/4+1/2+1/4=1이다. 숫자 1에 모인 1/2과 숫자 0·2의 1/4씩을 모두 더한 값이다.",
      mentions: ["전체 비중", "숫자 1"],
    },
    {
      label: "평균",
      title: "0, 1/2, 1/2을 더하면 평균 1이다",
      subtitle: "3절 · 값이 큰 숫자 2도 같은 몫을 낸다",
      diagram: D(
        [N("one", "숫자 1", "1/2 기여", C[1], R[0]), N("zt", "숫자 0·2", "0과 1/2 기여", C[0], R[0]), N("sum", "전체 비중", "합 1", C[0], R[1]), N("mean", "평균", "0+1/2+1/2=1", C[1], R[1], "accent")],
        [E("zt", "mean"), E("one", "mean"), E("zt", "sum", undefined, true)],
        ["mean"],
        ["one", "mean", "payload"],
      ),
      takeaway: "각 숫자에 비중을 곱해 더한 **평균**은 1이다",
      narration: "평균은 0에 1/4, 1에 1/2, 2에 1/4을 곱해 더한 값이어서 기여는 차례로 0, 1/2, 1/2이고 합은 1이다. 숫자 2는 비중이 작아도 값이 두 배라서 숫자 1과 같은 1/2만큼 기여한다. 이 1은 정해 둔 비중으로 낸 평균이며 네 번 실행한 앞면 총합이 반드시 4라는 약속이 아니다.",
      mentions: ["평균", "숫자 1"],
    },
    {
      label: "점수",
      title: "점수 7, 5, 5, 3의 평균도 5점이다",
      subtitle: "3절 · 같은 기록, 다른 숫자",
      diagram: D(
        [N("mean", "평균", "앞면 개수 평균 1", C[0], R[0]), N("rule", "점수 규칙", "3점+개수×2점", C[1], R[0], "accent"), N("score", "점수", "7·5·5·3, 평균 5", C[1], R[1], "accent")],
        [E("mean", "rule"), E("rule", "score")],
        ["rule", "score"],
        ["rule", "score", "payload"],
      ),
      takeaway: "**점수 규칙**을 쓴 **점수**의 평균도 5점이다",
      narration: "같은 기록에 점수 규칙을 둔다. 시작할 때 3점을 주고 앞면 한 번마다 2점을 더하면(가정) 점수는 7, 5, 5, 3이고 비중은 여전히 각각 1/4이라 점수의 평균은 (7+5+5+3)/4=5점이다. 앞면 개수의 평균 1에 2를 곱하고 3을 더해도 5점이다.",
      mentions: ["평균", "점수 규칙", "점수"],
    },
  ],
};

export const PICTURE_HEAD_SHORT: ShortExplainerSpec = {
  id: "rv-head-picture",
  tag: "비중의 이동",
  question: "같은 숫자로 모이면 비중은 어디로 갈까?",
  scenes: [
    {
      label: "네 기록",
      title: "네 기록에 비중 1/4씩이 놓여 있다",
      subtitle: "4절 · 그림의 첫 장면",
      diagram: D([N("rec", "네 기록", "비중 1/4씩", C[0], R[0], "accent"), N("tot", "전체 비중", "합 1", C[1], R[0], "accent"), N("asm", "전제", "공정·독립 두 던짐", C[0], R[1], "muted")], [E("rec", "tot"), E("asm", "rec", undefined, true)], ["rec", "tot"], ["rec", "tot", "payload"]),
      takeaway: "**네 기록**의 비중을 모두 더하면 **전체 비중** 1이다",
      narration: "그림은 먼저 네 기록과 그 비중을 보인다. 비중은 각각 1/4이고 전부 더한 전체 비중은 1이다.",
      mentions: ["네 기록", "전체 비중"],
    },
    {
      label: "개수로",
      title: "각 기록이 앞면 개수로 옮겨 간다",
      subtitle: "4절 · 기록 → 숫자",
      diagram: D(
        [N("rec", "네 기록", "비중 1/4씩", C[0], R[0]), N("tot", "전체 비중", "합 1", C[1], R[0]), N("cnt", "앞면 개수", "2·1·1·0", C[0], R[1], "accent")],
        [E("rec", "tot"), E("rec", "cnt")],
        ["cnt"],
        ["rec", "cnt", "payload"],
      ),
      takeaway: "각 기록이 **네 기록**에서 **앞면 개수**로 옮겨 간다",
      narration: "다음 장면은 각 기록을 앞면 개수로 옮긴다. 앞·앞은 2, 앞·뒤와 뒤·앞은 1, 뒤·뒤는 0이다.",
      mentions: ["앞면 개수", "네 기록"],
    },
    {
      label: "비중 모음",
      title: "같은 숫자로 간 기록의 비중을 모은다",
      subtitle: "4절 · 1/4·1/2·1/4",
      diagram: D(
        [N("rec", "네 기록", "비중 1/4씩", C[0], R[0]), N("tot", "전체 비중", "합 1", C[1], R[0]), N("cnt", "앞면 개수", "2·1·1·0", C[0], R[1]), N("pool", "숫자별 비중", "1/4·1/2·1/4", C[1], R[1], "accent")],
        [E("rec", "tot"), E("rec", "cnt"), E("cnt", "pool")],
        ["pool"],
        ["cnt", "pool", "payload"],
      ),
      takeaway: "**숫자별 비중**은 0에 1/4, 1에 1/2, 2에 1/4이다",
      narration: "그다음은 같은 숫자로 간 비중을 모은다. 숫자별 비중은 0에 1/4, 1에 1/2, 2에 1/4이다.",
      mentions: ["숫자별 비중"],
    },
    {
      label: "평균 기여",
      title: "값마다 평균에 얼마나 기여하는지 확인한다",
      subtitle: "4절 · 마지막 장면",
      diagram: D(
        [N("cnt", "앞면 개수", "2·1·1·0", C[0], R[0]), N("pool", "숫자별 비중", "1/4·1/2·1/4", C[1], R[0]), N("contrib", "평균 기여", "0·1/2·1/2", C[0], R[1], "accent")],
        [E("cnt", "pool"), E("pool", "contrib")],
        ["contrib"],
        ["pool", "contrib", "payload"],
      ),
      takeaway: "**평균 기여**를 더하면 평균 1이다",
      narration: "마지막 장면에서는 각 값이 평균에 얼마나 기여하는지 확인한다. 평균 기여는 0, 1/2, 1/2이고 더하면 평균은 1이다.",
      mentions: ["평균 기여"],
    },
    {
      label: "지우면",
      title: "합쳐도 두 비중은 모두 남는다",
      subtitle: "4절 · 비중을 잃으면 합이 모자란다",
      diagram: D(
        [N("pool", "숫자별 비중", "1/4·1/2·1/4", C[0], R[0]), N("contrib", "평균 기여", "0·1/2·1/2", C[1], R[0]), N("tot", "전체 비중", "합 1", C[0], R[1]), N("cut", "하나 지우기", "1보다 작아짐", C[1], R[1], "warn")],
        [E("pool", "tot"), E("pool", "cut", undefined, true)],
        ["cut"],
      ),
      takeaway: "**하나 지우기**는 **전체 비중**을 1보다 작게 만든다",
      narration: "앞·뒤와 뒤·앞이 하나의 숫자로 합쳐져도 두 비중은 모두 남는다. 같은 숫자가 되었다는 이유로 둘 중 하나의 1/4을 지우면 전체 비중이 1보다 작아진다. 값을 합치는 일과 비중을 잃는 일을 혼동하지 않아야 한다.",
      mentions: ["하나 지우기", "전체 비중"],
    },
  ],
};

export const WHY_HEAD_SHORT: ShortExplainerSpec = {
  id: "rv-head-why",
  tag: "줄이는 만큼",
  question: "기록을 어디까지 줄여도 될까?",
  scenes: [
    {
      label: "점수만",
      title: "점수 계산에는 앞면 개수만 있으면 된다",
      subtitle: "5절 · 같은 값을 만드는 기록을 모은다",
      diagram: D([N("need", "필요한 질문", "점수 계산", C[0], R[0], "accent"), N("cnt", "앞면 개수", "순서는 버림", C[1], R[0], "accent"), N("same", "같은 값 모음", "표가 짧아짐", C[0], R[1], "accent")], [E("need", "cnt"), E("cnt", "same")], ["need", "cnt", "same"], ["need", "cnt"]),
      takeaway: "**앞면 개수**만으로 **필요한 질문**에 답한다",
      narration: "필요한 질문이 점수 계산이라면 앞면 개수만으로 답할 수 있으므로 모든 순서를 들고 계산할 필요는 없다. 같은 값을 만드는 기록을 모으면 표가 짧아진다.",
      mentions: ["앞면 개수", "필요한 질문"],
    },
    {
      label: "순서 질문",
      title: "첫 던짐을 다시 물으면 숫자 1만으로는 답할 수 없다",
      subtitle: "5절 · 줄이면 잃는 것",
      diagram: D(
        [N("need", "필요한 질문", "점수 계산", C[0], R[0]), N("cnt", "앞면 개수", "순서는 버림", C[1], R[0]), N("same", "같은 값 모음", "표가 짧아짐", C[0], R[1]), N("ask", "첫 던짐", "1만으론 못 답함", C[1], R[1], "warn")],
        [E("need", "cnt"), E("cnt", "same"), E("cnt", "ask", undefined, true)],
        ["ask"],
      ),
      takeaway: "**첫 던짐**이 무엇이었는지는 숫자 1에 남지 않는다",
      narration: "다만 첫 던짐이 무엇이었는지 다시 물으면 숫자 1만으로는 답할 수 없다.",
      mentions: ["첫 던짐"],
    },
    {
      label: "다른 숫자",
      title: "그 질문에는 다른 숫자를 함께 보관한다",
      subtitle: "5절 · 숫자는 하나가 아니어도 된다",
      diagram: D(
        [N("need", "필요한 질문", "점수 계산", C[0], R[0]), N("cnt", "앞면 개수", "순서는 버림", C[1], R[0]), N("ask", "첫 던짐", "1만으론 못 답함", C[1], R[1]), N("first", "첫 결과 숫자", "앞면 1·뒷면 0", C[0], R[1], "accent")],
        [E("need", "cnt"), E("cnt", "ask", undefined, true), E("first", "ask")],
        ["first"],
        ["ask", "first", "payload"],
      ),
      takeaway: "**첫 결과 숫자**를 함께 두면 첫 던짐에 답할 수 있다",
      narration: "그 질문까지 필요하면 첫 결과가 앞면일 때 1, 뒷면일 때 0이라는 다른 숫자를 함께 보관할 수 있다. 한 기록을 반드시 숫자 하나로만 바꾸어야 하는 것은 아니며, 어떤 숫자를 만들고 어떤 정보를 지울지 고르는 일이다.",
      mentions: ["첫 결과 숫자", "첫 던짐"],
    },
    {
      label: "비중도",
      title: "값 목록이 같아도 비중이 다르면 평균이 달라진다",
      subtitle: "5절 · 규칙 둘을 함께 확인",
      diagram: D(
        [N("list", "값 목록", "0·1·2", C[0], R[0], "accent"), N("wt", "비중 규칙", "평균을 정함", C[1], R[0], "accent"), N("cnt", "숫자 규칙", "기록→숫자", C[0], R[1])],
        [E("list", "wt"), E("cnt", "wt")],
        ["list", "wt"],
      ),
      takeaway: "**숫자 규칙**과 **비중 규칙**을 함께 확인한다",
      narration: "가능한 숫자들의 이름만 나열해서는 평균을 정할 수 없다. 값 목록이 0·1·2로 같아도 각 기록에 배정한 비중이 달라지면 평균이 달라지므로 숫자로 바꾸는 규칙과 비중을 정하는 규칙을 함께 확인해야 한다.",
      mentions: ["값 목록", "숫자 규칙", "비중 규칙"],
    },
  ],
};

export const NAMES_HEAD_SHORT: ShortExplainerSpec = {
  id: "rv-head-names",
  tag: "이름 붙이기",
  question: "앞에서 한 일에는 어떤 이름이 붙을까?",
  scenes: [
    {
      label: "기록 전체",
      title: "가능한 기록 전체가 표본공간, 그중 하나가 결과이다",
      subtitle: "6절 · 기록의 이름",
      diagram: D([N("om", "표본공간 Ω", "가능한 기록 전체", C[0], R[0], "accent"), N("w", "결과 ω", "그중 하나", C[1], R[0], "accent"), N("ht", "기호 H·T", "앞면 H·뒷면 T", C[0], R[1], "muted")], [E("om", "w"), E("ht", "om", undefined, true)], ["om", "w"], ["om", "w"]),
      takeaway: "**표본공간 Ω**의 원소 하나가 **결과 ω**이다",
      narration: "가능한 순서 기록 전체를 표본공간 Ω라 하고 그중 하나를 결과 ω라 쓴다. 앞면은 H, 뒷면은 T로 적는다.",
      mentions: ["표본공간 Ω", "결과 ω"],
    },
    {
      label: "확률변수",
      title: "기록을 숫자로 바꾸는 함수가 확률변수 X이다",
      subtitle: "6절 · 함수와 그 출력",
      diagram: D(
        [N("om", "표본공간 Ω", "가능한 기록 전체", C[0], R[0]), N("w", "결과 ω", "그중 하나", C[1], R[0]), N("rv", "확률변수 X", "기록→숫자 함수", C[0], R[1], "accent"), N("real", "실현값 x", "x=X(ω)", C[1], R[1], "accent")],
        [E("om", "w"), E("w", "rv"), E("rv", "real")],
        ["rv", "real"],
        ["rv", "real", "payload"],
      ),
      takeaway: "**확률변수 X**는 함수이고 **실현값 x**는 그 출력이다",
      narration: "각 기록을 정한 숫자로 바꾸는 함수가 확률변수 X이고, 그 함수를 한 기록에 적용한 숫자가 실현값 x=X(ω)이다. X는 함수 전체이고 X(HT)=1은 그 함수에 특정 기록을 넣은 결과여서 둘은 같은 종류의 대상이 아니다.",
      mentions: ["확률변수 X", "실현값 x"],
    },
    {
      label: "분포",
      title: "같은 숫자로 간 비중을 모은 표가 분포이다",
      subtitle: "6절 · 확률질량함수",
      diagram: D(
        [N("rv", "확률변수 X", "기록→숫자 함수", C[0], R[0]), N("real", "실현값 x", "x=X(ω)", C[1], R[0]), N("pmf", "pₓ(x)", "PMF·값별 비중표", C[0], R[1], "accent")],
        [E("rv", "real"), E("real", "pmf")],
        ["pmf"],
        ["real", "pmf", "payload"],
      ),
      takeaway: "값별 비중표를 이산 값의 **pₓ(x)**라고 쓴다",
      narration: "같은 숫자로 간 비중을 모은 표가 X의 분포이고, 이산 값에서는 확률질량함수(PMF)라 부르며 pₓ(x)라고 쓴다.",
      mentions: ["pₓ(x)"],
    },
    {
      label: "평균",
      title: "값에 비중을 곱해 더한 평균이 기댓값이다",
      subtitle: "6절 · 기댓값과 최빈값",
      diagram: D(
        [N("pmf", "pₓ(x)", "PMF·값별 비중표", C[0], R[0]), N("ex", "E[X]", "기댓값·평균", C[1], R[0], "accent"), N("mode", "최빈값", "비중 최대인 값", C[0], R[1], "accent")],
        [E("pmf", "ex"), E("pmf", "mode")],
        ["ex", "mode"],
        ["pmf", "ex", "payload"],
      ),
      takeaway: "**E[X]**는 가중 평균이고 **최빈값**은 비중이 가장 큰 값이다",
      narration: "각 값에 비중을 곱해 더한 평균이 기댓값(expectation) E[X]이고, 그 표에서 가장 큰 확률을 가진 값은 최빈값(mode)이다. 둘은 따로 정의되는 양이다.",
      mentions: ["E[X]", "최빈값"],
    },
    {
      label: "선형성",
      title: "기댓값은 합과 고정 배수를 보존한다",
      subtitle: "6절 · 기댓값의 선형성",
      diagram: D(
        [N("ex", "E[X]", "기댓값·평균", C[0], R[0]), N("lin", "선형성", "합·배수 보존", C[1], R[0], "accent"), N("sec", "11절", "성립 범위 확인", C[0], R[1], "muted")],
        [E("ex", "lin"), E("lin", "sec")],
        ["lin"],
        ["ex", "lin", "payload"],
      ),
      takeaway: "**선형성**은 기댓값이 합과 고정 배수를 보존하는 성질이다",
      narration: "기댓값이 합과 고정 배수를 보존하는 성질을 기댓값의 선형성(linearity)이라 부른다. 11절에서 이 성질이 어디까지 성립하는지 계산으로 확인한다.",
      mentions: ["선형성", "11절"],
    },
  ],
};

export const MAPPING_HEAD_SHORT: ShortExplainerSpec = {
  id: "rv-head-mapping",
  tag: "고정한 함수",
  question: "같은 기록을 넣으면 늘 같은 숫자가 나올까?",
  scenes: [
    {
      label: "같은 입력",
      title: "HT를 다시 넣어도 X는 다시 1을 준다",
      subtitle: "7절 · 함수 X는 고정되어 있다",
      diagram: D([N("ht", "기록 HT", "넣는 입력", C[0], R[0], "accent"), N("fx", "함수 X", "앞면 수", C[1], R[0], "accent"), N("o1", "출력 1", "X(HT)=1", C[1], R[1], "accent")], [E("ht", "fx"), E("fx", "o1")], ["ht", "fx", "o1"], ["fx", "o1", "payload"]),
      takeaway: "**함수 X**는 같은 **기록 HT**에 늘 **출력 1**을 준다",
      narration: "네 기록의 앞면 수는 X(HH)=2, X(HT)=1, X(TH)=1, X(TT)=0이다. HT를 다시 넣으면 다시 1이다. 확률변수라는 이름은 이 함수가 입력을 받을 때마다 임의로 값을 바꾼다는 뜻이 아니고, 입력이 될 결과의 불확실성이 X의 값으로 옮겨 온다.",
      mentions: ["함수 X", "기록 HT", "출력 1"],
    },
    {
      label: "같은 출력",
      title: "서로 다른 두 입력이 같은 출력 1로 간다",
      subtitle: "7절 · 순서는 복원되지 않는다",
      diagram: D(
        [N("ht", "기록 HT", "넣는 입력", C[0], R[0]), N("fx", "함수 X", "앞면 수", C[1], R[0]), N("o1", "출력 1", "X(HT)=1", C[1], R[1]), N("th", "기록 TH", "다른 입력", C[0], R[1], "warn")],
        [E("ht", "fx"), E("fx", "o1"), E("th", "o1", undefined, true)],
        ["th"],
        ["th", "o1", "payload"],
      ),
      takeaway: "**출력 1**만으로는 **기록 HT**와 TH를 구별할 수 없다",
      narration: "X(TH)도 1이므로 서로 다른 두 입력이 같은 출력으로 간다. 출력 1만으로 원래 순서를 복원할 수 없다.",
      mentions: ["출력 1", "기록 HT"],
    },
    {
      label: "다른 규칙",
      title: "같은 기록에 뒷면 수 규칙도 정의할 수 있다",
      subtitle: "7절 · 규칙은 하나가 아니다",
      diagram: D(
        [N("ht", "기록 HT", "넣는 입력", C[0], R[0]), N("fx", "함수 X", "앞면 수", C[1], R[0]), N("fy", "함수 Y", "뒷면 수 2−X", C[0], R[1], "accent"), N("y0", "Y(HH)", "값 0", C[1], R[1], "accent")],
        [E("ht", "fx"), E("ht", "fy"), E("fy", "y0")],
        ["fy", "y0"],
        ["fy", "y0", "payload"],
      ),
      takeaway: "**함수 Y**는 2−X로 뒷면 수를 주고 Y(HH)는 0이다",
      narration: "기록을 입력으로 받는 규칙은 둘 이상 정의할 수 있다. 뒷면 수 Y(ω)=2−X(ω)는 같은 기록에 다른 숫자를 주며 Y(HH)=0이다.",
      mentions: ["함수 Y", "Y(HH)"],
    },
    {
      label: "보관",
      title: "원래 기록을 따로 두면 정보는 사라지지 않는다",
      subtitle: "7절 · 출력의 한계",
      diagram: D(
        [N("fx", "함수 X", "앞면 수", C[0], R[0]), N("o1", "출력 1", "X(HT)=1", C[1], R[0]), N("keep", "원래 기록", "따로 보관", C[0], R[1], "accent")],
        [E("fx", "o1"), E("keep", "fx")],
        ["keep"],
      ),
      takeaway: "**원래 기록**을 보관하면 순서도 남는다",
      narration: "원래 기록을 따로 보관해 두었다면 정보가 물리적으로 사라진 것은 아니다. 함수 X의 값만 받은 사람이 순서를 구별할 수 없다는 뜻이며, 함수의 출력이 입력 정보를 모두 보존하는지에 관한 경계이다.",
      mentions: ["원래 기록", "함수 X"],
    },
  ],
};

export const DISTRIBUTION_HEAD_SHORT: ShortExplainerSpec = {
  id: "rv-head-distribution",
  tag: "값별 확률",
  question: "값 1의 확률은 무엇을 모은 것일까?",
  scenes: [
    {
      label: "사건",
      title: "X가 1이 되는 기록은 HT와 TH이다",
      subtitle: "8절 · 사건 {X=1}",
      diagram: D(
        [N("ev", "사건 {X=1}", "값 1이 되는 기록", C[0], R[0], "accent"), N("ht", "기록 HT", "비중 1/4", C[1], R[0], "accent"), N("th", "기록 TH", "비중 1/4", C[1], R[1], "accent")],
        [E("ev", "ht"), E("ev", "th")],
        ["ev", "ht", "th"],
        ["ev", "ht"],
      ),
      takeaway: "**사건 {X=1}**은 숫자가 아니라 기록들의 집합이다",
      narration: "사건 {X=1}은 함수 이름이나 숫자 하나가 아니라 X가 1이 되는 기록들의 집합이다. 여기서는 기록 HT와 기록 TH이다.",
      mentions: ["사건 {X=1}", "기록 HT", "기록 TH"],
    },
    {
      label: "더하기",
      title: "두 기록은 동시에 일어날 수 없으므로 확률을 더한다",
      subtitle: "8절 · pₓ(1)=1/2",
      diagram: D(
        [N("ev", "사건 {X=1}", "값 1이 되는 기록", C[0], R[0]), N("ht", "기록 HT", "비중 1/4", C[1], R[0]), N("th", "기록 TH", "비중 1/4", C[1], R[1]), N("add", "합산", "1/4+1/4=1/2", C[0], R[1], "accent")],
        [E("ev", "ht"), E("ev", "th"), E("ht", "add"), E("th", "add")],
        ["add"],
        ["th", "add", "payload"],
      ),
      takeaway: "**합산**한 값 1/2가 값 1의 확률이다",
      narration: "기록 HT와 기록 TH는 동시에 하나의 실행 결과일 수 없으므로 원래 비중을 합산한다. 값 1의 확률 pₓ(1)은 1/4+1/4=1/2이다.",
      mentions: ["합산", "기록 HT"],
    },
    {
      label: "0과 2",
      title: "값 0과 값 2는 기록 하나씩이 모인다",
      subtitle: "8절 · 합이 1인지 확인",
      diagram: D(
        [N("add", "합산", "값 1은 1/2", C[0], R[0]), N("v0", "값 0", "TT 1/4", C[0], R[1], "accent"), N("v2", "값 2", "HH 1/4", C[1], R[1], "accent")],
        [E("add", "v0", undefined, true), E("add", "v2", undefined, true)],
        ["v0", "v2"],
      ),
      takeaway: "**값 0**과 **값 2**는 각각 1/4이고 세 값의 합은 1이다",
      narration: "값 0에는 TT, 값 2에는 HH 하나씩이 가서 각각 1/4이다. 0·1·2의 확률 합은 1/4+1/2+1/4=1이어서 어느 기록도 잃거나 중복하지 않았다.",
      mentions: ["값 0", "값 2"],
    },
    {
      label: "새 배정",
      title: "값마다 1/3씩 새로 배정하지 않는다",
      subtitle: "8절 · 비중표는 원래 법칙에서 나온다",
      diagram: D(
        [N("v0", "값 0", "TT 1/4", C[0], R[0]), N("v2", "값 2", "HH 1/4", C[1], R[0]), N("add", "합산", "값 1은 1/2", C[0], R[1]), N("third", "1/3씩 배정", "원래 법칙을 버림", C[1], R[1], "warn")],
        [E("add", "third", undefined, true)],
        ["third"],
      ),
      takeaway: "**1/3씩 배정**하면 합친 1/2을 잃는다",
      narration: "비중표는 X를 정한 뒤 원래 확률법칙에서 따라 나온다. X가 0·1·2를 만들었다는 이유만으로 각각에 1/3씩 배정하지 않으며, 값 1이 되는 두 기록의 비중을 합친 1/2을 유지해야 한다.",
      mentions: ["1/3씩 배정"],
    },
  ],
};

export const EXPECTATION_HEAD_SHORT: ShortExplainerSpec = {
  id: "rv-head-expectation",
  tag: "평균의 두 길",
  question: "네 행으로 계산해도 세 값으로 계산해도 평균이 같을까?",
  scenes: [
    {
      label: "네 행",
      title: "원래 네 행으로 계산하면 평균은 1이다",
      subtitle: "9절 · 2×1/4+1×1/4+1×1/4+0×1/4",
      diagram: D([N("rows", "네 행 계산", "합 1", C[0], R[0], "accent"), N("w", "각 행 비중", "1/4씩", C[1], R[0], "accent"), N("q", "질문", "두 길이 같은가", C[0], R[1], "muted")], [E("w", "rows"), E("q", "rows", undefined, true)], ["rows", "w"], ["w", "rows", "payload"]),
      takeaway: "**네 행 계산**의 평균은 1이다",
      narration: "원래 네 행에 각 행 비중 1/4을 곱하면 기댓값은 2×1/4+1×1/4+1×1/4+0×1/4=1이다.",
      mentions: ["네 행 계산", "각 행 비중"],
    },
    {
      label: "세 값",
      title: "같은 값을 미리 합친 표로 계산해도 평균은 1이다",
      subtitle: "9절 · 0×1/4+1×1/2+2×1/4",
      diagram: D(
        [N("rows", "네 행 계산", "합 1", C[0], R[0]), N("w", "각 행 비중", "1/4씩", C[1], R[0]), N("tab", "세 값 계산", "합 1", C[0], R[1], "accent"), N("merge", "묶은 비중", "1/4+1/4=1/2", C[1], R[1], "accent")],
        [E("w", "rows"), E("w", "merge"), E("merge", "tab")],
        ["tab", "merge"],
        ["merge", "tab", "payload"],
      ),
      takeaway: "**묶은 비중**을 곱한 **세 값 계산**도 1이다",
      narration: "같은 값을 미리 합친 표를 쓰면 0×1/4+1×1/2+2×1/4=1이다. 같은 숫자에 곱할 비중을 먼저 합했을 뿐이어서 두 길의 값이 같다.",
      mentions: ["세 값 계산", "묶은 비중"],
    },
    {
      label: "앞면 0.7",
      title: "비중이 바뀌면 기댓값은 1.4, 최빈값은 2가 된다",
      subtitle: "9절 · 기댓값과 최빈값은 다른 양",
      diagram: D(
        [N("tab", "세 값 계산", "합 1", C[0], R[0]), N("p7", "앞면 0.7", "최빈값 2", C[1], R[0], "accent"), N("e14", "기댓값 1.4", "0.42+2×0.49", C[1], R[1], "accent")],
        [E("tab", "p7"), E("p7", "e14")],
        ["p7", "e14"],
        ["p7", "e14", "payload"],
      ),
      takeaway: "**앞면 0.7**이면 **기댓값 1.4**와 **최빈값** 2가 갈라진다",
      narration: "각 던짐의 앞면 확률을 0.7로 바꾸고 두 던짐이 독립이라고 정하면(가정) X의 0·1·2 확률은 0.09·0.42·0.49이고 기댓값은 0.42+2×0.49=1.4이다. 가장 큰 확률을 가진 최빈값은 2이며, 1.4는 한 번의 실행에서 나올 수 있는 앞면 개수도 아니다.",
      mentions: ["앞면 0.7", "기댓값 1.4", "최빈값"],
    },
    {
      label: "변수 U",
      title: "기댓값은 다음 값을 맞히는 예언이 아니다",
      subtitle: "9절 · E[U]=1/2",
      diagram: D(
        [N("p7", "앞면 0.7", "최빈값 2", C[0], R[0]), N("e14", "기댓값 1.4", "0.42+2×0.49", C[1], R[0]), N("u", "변수 U", "첫 결과 H 1·T 0", C[0], R[1], "warn"), N("eu", "E[U]", "공정하면 1/2", C[1], R[1], "warn")],
        [E("u", "eu")],
        ["u", "eu"],
        ["u", "eu", "payload"],
      ),
      takeaway: "**E[U]**=1/2이지만 한 실행의 **변수 U**는 0이나 1이다",
      narration: "첫 결과가 H이면 1, T이면 0을 주는 변수 U는 공정한 던짐에서 E[U]=1/2이지만 한 실행의 U는 0이나 1이다. 기댓값은 다음 값을 맞히는 예언으로 정의하지 않는다.",
      mentions: ["변수 U", "E[U]"],
    },
  ],
};

export const SOURCE_HEAD_SHORT: ShortExplainerSpec = {
  id: "rv-head-source",
  tag: "원문 식에 넣기",
  question: "원문의 식에 우리 값을 넣으면 무엇이 나올까?",
  scenes: [
    {
      label: "값 모으기",
      title: "강의 5의 PMF 식에 x=1을 넣으면 HT와 TH가 골라진다",
      subtitle: "10절 · PDF 1쪽",
      diagram: D([N("l5", "강의 5 1쪽", "pₓ(x) 만드는 식", C[0], R[0], "accent"), N("x1", "x=1 대입", "HT와 TH 합 1/2", C[1], R[0], "accent"), N("pick", "골라진 기록", "HT·TH 각 1/4", C[1], R[1], "accent")], [E("l5", "x1"), E("x1", "pick")], ["l5", "x1", "pick"], ["l5", "x1", "payload"]),
      takeaway: "**강의 5 1쪽**의 식에 **x=1 대입**하면 1/4+1/4이다",
      narration: "MIT 6.041SC 강의 5 1쪽(PDF) 오른쪽 아래는 같은 x로 가는 결과를 모으고 그 확률을 더하라는 절차를 제시한다. x=1을 넣으면 HT와 TH를 고르고 두 1/4을 합하는 바로 그 계산이다.",
      mentions: ["강의 5 1쪽", "x=1 대입"],
    },
    {
      label: "평균 식",
      title: "E[X]의 식에 0·1·2와 비중을 넣으면 1이다",
      subtitle: "10절 · PDF 2쪽",
      diagram: D(
        [N("l5", "강의 5 1쪽", "pₓ(x) 만드는 식", C[0], R[0]), N("x1", "x=1 대입", "HT와 TH 합 1/2", C[1], R[0]), N("l52", "강의 5 2쪽", "E[X]=Σ x·pₓ(x)", C[0], R[1], "accent"), N("e1", "0·1·2 대입", "평균 1", C[1], R[1], "accent")],
        [E("l5", "x1"), E("l52", "e1")],
        ["l52", "e1"],
        ["l52", "e1", "payload"],
      ),
      takeaway: "**강의 5 2쪽**의 식에 비중을 넣으면 **0·1·2 대입** 결과 1이다",
      narration: "강의 5 2쪽(PDF) 오른쪽 위에는 E[X]=Σₓ x pₓ(x)가 있다. x=0, 1, 2와 비중 1/4, 1/2, 1/4을 넣으면 1이다.",
      mentions: ["강의 5 2쪽", "0·1·2 대입"],
    },
    {
      label: "함수의 평균",
      title: "g(x)를 넣으면 새 비중표 없이 5점과 3/2가 나온다",
      subtitle: "10절 · E[g(X)]",
      diagram: D(
        [N("l52", "강의 5 2쪽", "E[g(X)] 식", C[0], R[0]), N("g1", "2x+3", "합 5점", C[1], R[0], "accent"), N("g2", "x²", "합 3/2", C[1], R[1], "accent")],
        [E("l52", "g1"), E("l52", "g2")],
        ["g1", "g2"],
        ["l52", "g1", "payload"],
      ),
      takeaway: "**2x+3**은 5점, **x²**는 3/2로 원래 pₓ를 그대로 쓴다",
      narration: "강의 5 2쪽 왼쪽 아래의 E[g(X)]=Σₓ g(x)pₓ(x)에 점수 규칙 g(x)=2x+3을 넣으면 3×1/4+5×1/2+7×1/4=5점이다. g(x)=x²를 넣으면 0×1/4+1×1/2+4×1/4=3/2이고, 새로운 점수의 비중표는 따로 만들지 않아도 된다.",
      mentions: ["강의 5 2쪽", "2x+3", "x²"],
    },
    {
      label: "경계",
      title: "원문과 본문의 사례를 같은 것으로 주장하지 않는다",
      subtitle: "10절 · 인용의 한계",
      diagram: D(
        [N("dice", "사면체 주사위", "원문 그림은 최솟값", C[1], R[0], "warn"), N("coin", "두 동전", "본문의 가정 사례", C[1], R[1], "accent"), N("l52", "순서 주의문", "모든 경우는 아님", C[0], R[0], "warn")],
        [E("dice", "coin", undefined, true), E("l52", "dice", undefined, true)],
        ["dice", "l52"],
      ),
      takeaway: "**사면체 주사위**와 **두 동전**은 같은 실험이 아니다",
      narration: "강의 그림은 두 사면체 주사위의 최솟값이며 본문은 같은 절차를 두 동전의 앞면 수에 직접 적용한 가정 사례이다. 원문의 순서 주의문도 모든 비선형 함수와 모든 분포에서 두 값이 반드시 다르다는 뜻으로 넓히지 않는다.",
      mentions: ["사면체 주사위", "두 동전", "순서 주의문"],
    },
  ],
};

export const TRANSFORM_HEAD_SHORT: ShortExplainerSpec = {
  id: "rv-head-transform",
  tag: "합은 나눈다",
  question: "서로 묶인 두 숫자의 합도 나누어 계산할 수 있을까?",
  scenes: [
    {
      label: "X와 Y",
      title: "앞면 수와 뒷면 수는 독립이 아니지만 평균은 1이다",
      subtitle: "11절 · Y=2−X",
      diagram: D([N("xy", "X와 Y", "앞면 수·뒷면 수", C[0], R[0], "accent"), N("dep", "독립 아님", "X=2면 Y=0", C[1], R[0], "warn"), N("ex", "E[X]=E[Y]", "둘 다 1", C[1], R[1], "accent")], [E("xy", "dep"), E("xy", "ex")], ["xy", "dep", "ex"], ["xy", "ex", "payload"]),
      takeaway: "**X와 Y**는 **독립 아님**이지만 평균은 둘 다 1이다",
      narration: "앞면 수 X와 뒷면 수 Y=2−X를 함께 본다. X가 2이면 Y는 반드시 0이므로 둘은 독립이 아니다. 그래도 E[X]=E[Y]=1이다.",
      mentions: ["X와 Y", "독립 아님", "E[X]=E[Y]"],
    },
    {
      label: "네 행",
      title: "실제 네 행의 2X+3Y는 4, 5, 5, 6이다",
      subtitle: "11절 · 평균은 5",
      diagram: D(
        [N("xy", "X와 Y", "앞면 수·뒷면 수", C[0], R[0]), N("rows", "2X+3Y", "4·5·5·6", C[1], R[0], "accent"), N("avg", "행 평균", "(4+5+5+6)/4=5", C[0], R[1], "accent")],
        [E("xy", "rows"), E("rows", "avg")],
        ["rows", "avg"],
        ["rows", "avg", "payload"],
      ),
      takeaway: "**2X+3Y**의 네 값을 각각 비중 1/4로 평균하면 5이다",
      narration: "실제 네 행의 2X+3Y는 4, 5, 5, 6이고 각각 비중 1/4로 낸 행 평균은 (4+5+5+6)/4=5이다.",
      mentions: ["2X+3Y", "행 평균"],
    },
    {
      label: "나누기",
      title: "평균을 나누어 계산해도 2·1+3·1=5이다",
      subtitle: "11절 · 분배법칙",
      diagram: D(
        [N("rows", "2X+3Y", "4·5·5·6", C[0], R[0]), N("avg", "행 평균", "(4+5+5+6)/4=5", C[1], R[0]), N("split", "나누어 계산", "2·1+3·1=5", C[0], R[1], "accent"), N("cond", "필요한 조건", "고정 배수·유한", C[1], R[1], "warn")],
        [E("rows", "avg"), E("avg", "split"), E("split", "cond", undefined, true)],
        ["split", "cond"],
        ["avg", "split", "payload"],
      ),
      takeaway: "**나누어 계산**에는 독립이 아니라 **필요한 조건**이 있다",
      narration: "E[2X+3Y]=2×1+3×1=5로 나누어 계산해도 같다. 같은 기록의 비중을 곱한 합에 분배법칙을 쓰는 것이어서 결합확률을 두 확률의 곱으로 바꾸는 단계가 없다. 필요한 조건은 관련 변수의 절댓값 기댓값이 유한하고 계수가 고정된 상수라는 것이다.",
      mentions: ["나누어 계산", "필요한 조건"],
    },
    {
      label: "AI 평균",
      title: "선형성은 표본의 편향까지 없애지 않는다",
      subtitle: "11절 · 예제 평균에 쓸 때",
      diagram: D(
        [N("split", "나누어 계산", "2·1+3·1=5", C[0], R[0]), N("ai", "예제 평균", "변화량의 평균", C[1], R[0], "accent"), N("bias", "편향·흔들림", "고르는 법에 달림", C[1], R[1], "warn")],
        [E("split", "ai"), E("ai", "bias", undefined, true)],
        ["bias"],
      ),
      takeaway: "**예제 평균**의 **편향·흔들림**은 선형성이 없애지 않는다",
      narration: "AI의 여러 예제에서 나온 변화량을 평균할 때도 합의 기댓값을 각 항의 기댓값으로 나누는 데 이 성질을 쓴다. 다만 그 평균이 원하는 모집단의 평균을 추정하는지는 예제를 고르는 방법에 달려 있고, 선형성만으로 표본의 편향이나 흔들림까지 없어지지는 않는다.",
      mentions: ["예제 평균", "편향·흔들림"],
    },
  ],
};

export const REVIEW_HEAD_SHORT: ShortExplainerSpec = {
  id: "rv-head-review",
  tag: "계산 전 예측",
  question: "계산하기 전에 무엇을 먼저 따져 볼까?",
  scenes: [
    {
      label: "순서",
      title: "앞면 수 1만 받으면 순서를 되찾을 수 있을까?",
      subtitle: "15절 · 답은 7·8절",
      diagram: D([N("q1", "앞면 수 1", "순서 복원?", C[0], R[0], "accent"), N("a1", "답 7·8절", "HT와 TH는 못 가름", C[1], R[0], "accent"), N("set", "세 문제", "계산 전 예측", C[0], R[1], "muted")], [E("q1", "a1"), E("set", "q1", undefined, true)], ["q1", "a1"], ["q1", "a1"]),
      takeaway: "**앞면 수 1**만으로는 순서를 되찾지 못한다",
      narration: "두 던짐의 앞면 수가 1이라는 값만 받았다. 원래 기록의 순서를 되찾을 수 있을까, 같은 숫자의 비중을 모을 때 어느 두 기록을 합쳐야 할까? 답 7·8절에 있다.",
      mentions: ["앞면 수 1", "답 7·8절"],
    },
    {
      label: "평균과 최빈값",
      title: "앞면 확률 0.7에서 기댓값은 최빈값과 같을까?",
      subtitle: "15절 · 답은 9절",
      diagram: D(
        [N("q1", "앞면 수 1", "순서 복원?", C[0], R[0]), N("a1", "답 7·8절", "HT와 TH는 못 가름", C[1], R[0]), N("q2", "앞면 0.7", "독립한 두 던짐", C[0], R[1], "accent"), N("a2", "답 9절", "1.4와 2, 다르다", C[1], R[1], "accent")],
        [E("q1", "a1"), E("q2", "a2")],
        ["q2", "a2"],
        ["q2", "a2"],
      ),
      takeaway: "**앞면 0.7**이면 기댓값 1.4와 최빈값 2가 다르다",
      narration: "각 던짐의 앞면 확률이 0.7이고 서로 독립이다. 앞면 수의 기댓값은 최빈값과 같을까, 한 번의 실행에서 그 기댓값 자체가 나올 수 있을까? 답 9절에 있다.",
      mentions: ["앞면 0.7", "답 9절"],
    },
    {
      label: "곱과 제곱",
      title: "곱 XY와 제곱 X²에도 같은 순서 교환을 쓸 수 있을까?",
      subtitle: "15절 · 답은 11·12·13절",
      diagram: D(
        [N("q2", "앞면 0.7", "독립한 두 던짐", C[0], R[0]), N("a2", "답 9절", "1.4와 2, 다르다", C[1], R[0]), N("q3", "XY와 X²", "순서 교환?", C[0], R[1], "warn"), N("a3", "답 11·12·13절", "1/2 대 1, 3/2 대 1", C[1], R[1], "warn")],
        [E("q2", "a2"), E("q3", "a3")],
        ["q3", "a3"],
        ["q3", "a3"],
      ),
      takeaway: "**XY와 X²**는 순서 교환이 안 되고 숫자가 차이를 보인다",
      narration: "같은 앞면 수 X와 뒷면 수 Y=2−X의 합에서는 평균을 나누어 계산했다. 곱 XY와 제곱 X²에도 같은 순서 교환을 적용할 수 있을까? 어떤 숫자가 차이를 드러내는지는 답 11·12·13절에서 본다.",
      mentions: ["XY와 X²", "답 11·12·13절"],
    },
  ],
};
