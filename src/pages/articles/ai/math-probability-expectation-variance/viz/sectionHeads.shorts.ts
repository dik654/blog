import type { ShortDiagram, ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 12개(black-box, case, picture, why, names, conditional-probability, chain-rule, source-formulas,
 * independence-boundary, conditional-independence, limits, review 절).
 * 나머지 두 절은 절 전체를 보이는 기존 Viz가 h2 바로 아래에 있다(overview는 ProbabilityTreeViz, outcomes는 AreaGridViz).
 * 값은 모두 본문에 있는 것이다: 네 기록 HH·HT·TH·TT 각 1/4, 정확히 한 번 1/2, 첫 결과 앞면이면 (1/4)/(1/2)=1/2,
 * 적어도 한 번이면 (1/2)/(3/4)=2/3, 0.7 사례 0.42, 항아리 (2/3)(1/2)=1/3과 (2/3)²=4/9, 3/8·1/8·1/8·3/8(가정),
 * D={HH,TT} 조건에서 P(V|D)=1/2 대 P(V|U∩D)=1, 세 사건의 곱 1/8, [0,1]에서 [0.4,0.6]의 확률 0.2.
 * 상자 자리는 슬롯이다: in은 C0·R0, s1은 C1·R0, s2는 C1·R1, s3은 C0·R1, s4는 C0·R2.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const IN = (label: string, role: string, tone: ShortNode["tone"] = "base") => N("in", label, role, C[0], R[0], tone);
const S1 = (label: string, role: string, tone: ShortNode["tone"] = "base") => N("s1", label, role, C[1], R[0], tone);
const S2 = (label: string, role: string, tone: ShortNode["tone"] = "base") => N("s2", label, role, C[1], R[1], tone);
const S3 = (label: string, role: string, tone: ShortNode["tone"] = "base") => N("s3", label, role, C[0], R[1], tone);
const S4 = (label: string, role: string, tone: ShortNode["tone"] = "base") => N("s4", label, role, C[0], R[2], tone);
const E = (from: string, to: string, label?: string, dashed?: boolean): ShortEdge => ({ from, to, ...(label ? { label } : {}), ...(dashed ? { dashed: true } : {}) });
const D = (nodes: ShortNode[], edges: ShortEdge[], highlight: string[], pulse?: [string, string, ("request" | "payload")?]): ShortDiagram => ({
  nodes,
  edges,
  pulses: pulse ? [{ from: pulse[0], to: pulse[1], kind: pulse[2] ?? "request" }] : undefined,
  highlight,
});

export const BLACKBOX_HEAD_SHORT: ShortExplainerSpec = {
  id: "pr-head-blackbox",
  tag: "입구와 출구",
  question: "무엇을 넣으면 어떤 비율이 나올까?",
  scenes: [
    {
      label: "입구",
      title: "동전 두 번의 기록이 들어가 비율 하나가 나온다",
      subtitle: "2절 · 입구와 출구",
      diagram: D([IN("동전 두 번", "순서를 적음", "accent"), S1("계산 장치", "안은 아직 모름", "accent"), S2("비율", "원하는 기록의 몫", "muted")], [E("in", "s1"), E("s1", "s2")], ["s1"], ["in", "s1"]),
      takeaway: "**동전 두 번**의 기록이 **계산 장치**에 들어간다",
      narration: "동전을 두 번 던지고 순서대로 적은 기록이 입구로 들어간다. 출구에서는 원하는 기록이 차지하는 비율 하나가 나온다.",
      mentions: ["동전 두 번", "계산 장치", "비율"],
    },
    {
      label: "넣는 것",
      title: "넣는 것은 절차, 기록, 비중, 셀 기록 네 가지다",
      subtitle: "2절 · 이미 아는 정보는 조건으로",
      diagram: D([IN("동전 두 번", "순서를 적음"), S1("계산 장치", "안은 아직 모름"), S2("비율", "원하는 기록의 몫"), S3("넣는 것", "네 가지와 조건", "accent")], [E("in", "s1"), E("s1", "s2"), E("s3", "s1", undefined, true)], ["s3"]),
      takeaway: "**넣는 것**은 네 가지이고 아는 정보는 조건으로 넣는다",
      narration: "넣는 것은 무엇을 한 번 실행할지, 어떤 기록들을 구별할지, 각 기록에 얼마의 비중을 줄지, 어떤 기록을 답으로 셀지 네 가지다. 이미 아는 정보가 있으면 비교할 전체를 줄이는 조건도 함께 넣는다.",
      mentions: ["넣는 것"],
    },
    {
      label: "목록과 실행",
      title: "기록 목록과 이번에 나온 기록 하나는 다르다",
      subtitle: "2절 · 기록 규칙을 먼저 정한다",
      diagram: D([IN("동전 두 번", "순서를 적음"), S1("기록 목록", "가능한 답 전부", "accent"), S2("이번 실행", "그중 하나", "accent"), S3("기록 규칙", "순서까지 적기", "warn")], [E("in", "s1"), E("s1", "s2"), E("s3", "s1", undefined, true)], ["s1", "s2"], ["s1", "s2", "payload"]),
      takeaway: "**기록 목록**은 그대로 두고 **이번 실행**은 그중 하나만 남긴다",
      narration: "이번에 앞뒤가 나왔다고 해서 뒤앞이라는 가능성이 기록 목록에서 사라지지는 않는다. 앞면의 개수만 적으면 앞뒤와 뒤앞이 모두 1이 되어 첫 결과를 물을 수 없으니, 기록 규칙은 묻고 싶은 질문을 구별할 만큼 정해야 한다.",
      mentions: ["기록 목록", "이번 실행", "기록 규칙"],
    },
  ],
};

export const CASE_HEAD_SHORT: ShortExplainerSpec = {
  id: "pr-head-case",
  tag: "네 기록 1/4씩",
  question: "같은 네 기록에서 받은 정보에 따라 비율이 어떻게 달라질까?",
  scenes: [
    {
      label: "한 번",
      title: "정확히 한 번 앞면인 두 기록의 비중은 1/4+1/4=1/2이다",
      subtitle: "3절 · 네 기록에 같은 비중",
      diagram: D([IN("네 기록", "각각 1/4", "accent"), S1("앞뒤·뒤앞", "각각 1/4", "accent"), S2("정확히 한 번", "1/4+1/4=1/2", "accent")], [E("in", "s1"), E("s1", "s2")], ["s1", "s2"], ["s1", "s2", "payload"]),
      takeaway: "**정확히 한 번**은 앞뒤와 뒤앞의 비중을 더한 1/2이다",
      narration: "각 던짐의 앞뒤가 반반이고 첫 결과를 알아도 둘째의 기회는 바뀌지 않는다고 정한다(가정). 네 기록 앞앞, 앞뒤, 뒤앞, 뒤뒤는 각각 1/4이다. 앞뒤와 뒤앞이 정확히 한 번 앞면이므로 비중을 더하면 1/2이다.",
      mentions: ["네 기록", "정확히 한 번", "1/2"],
    },
    {
      label: "첫 앞면",
      title: "첫 결과가 앞면이라는 정보를 받아도 비율은 1/2이다",
      subtitle: "3절 · 남은 두 기록으로 다시 나눈다",
      diagram: D([IN("네 기록", "각각 1/4"), S2("정확히 한 번", "1/4+1/4=1/2"), S3("첫 결과 앞면", "앞앞·앞뒤만 남음", "accent"), S4("새 비율", "(1/4)/(1/2)=1/2", "accent")], [E("in", "s3"), E("s2", "s3"), E("s3", "s4")], ["s3", "s4"], ["s3", "s4", "payload"]),
      takeaway: "**첫 결과 앞면**이면 남은 합 1/2로 나눠 **새 비율** 1/2이다",
      narration: "비교할 목록은 앞앞과 앞뒤로 줄고 그 비중의 합은 1/2이다. 그 안에서 정확히 한 번 앞면인 것은 앞뒤 하나이고 원래 비중은 1/4이므로 새 비율은 (1/4)/(1/2)=1/2이다. 정보를 받았다고 비율이 반드시 변하는 것은 아니다.",
      mentions: ["첫 결과 앞면", "새 비율"],
    },
    {
      label: "적어도 한 번",
      title: "적어도 한 번 앞면이라는 정보를 받으면 비율은 2/3이다",
      subtitle: "3절 · 뒤뒤만 제외한다(가정)",
      diagram: D([IN("네 기록", "각각 1/4"), S2("정확히 한 번", "1/4+1/4=1/2"), S3("적어도 한 번", "뒤뒤만 제외", "accent"), S4("새 비율", "(1/2)/(3/4)=2/3", "accent")], [E("in", "s3"), E("s2", "s3"), E("s3", "s4")], ["s3", "s4"], ["s3", "s4", "payload"]),
      takeaway: "**적어도 한 번**이면 세 기록이 남아 **새 비율**은 2/3이다",
      narration: "알려 준 내용이 적어도 한 번 앞면이라면(가정) 제외할 수 있는 것은 뒤뒤뿐이다. 세 기록이 남고 그중 두 기록이 정확히 한 번 앞면이므로 새 비율은 2/3이다. 같은 던짐을 물어도 받은 정보가 다르면 비교할 전체가 달라진다.",
      mentions: ["적어도 한 번", "새 비율"],
    },
  ],
};

export const PICTURE_HEAD_SHORT: ShortExplainerSpec = {
  id: "pr-head-picture",
  tag: "지운 칸과 새 전체",
  question: "정보를 받으면 그림의 칸은 어떻게 바뀔까?",
  scenes: [
    {
      label: "흐린 칸",
      title: "받은 정보와 맞지 않는 칸은 흐리게 두고 비교에서 뺀다",
      subtitle: "4절 · 기록은 그대로다",
      diagram: D([IN("네 칸", "같은 순서 기록", "accent"), S1("굵은 칸", "정확히 한 번", "accent"), S2("흐린 칸", "제외한 기록", "warn")], [E("in", "s1"), E("in", "s2", undefined, true)], ["s1", "s2"], ["in", "s1"]),
      takeaway: "**흐린 칸**은 지운 기록이고 기록 자체는 그대로다",
      narration: "그림의 네 칸은 같은 순서 기록이다. 굵은 칸은 정확히 한 번 앞면인 기록이고 흐린 칸은 받은 정보와 맞지 않아 제외한 기록이다. 기록을 바꾸는 것이 아니라 어느 칸을 비교에 넣는지만 바뀐다.",
      mentions: ["네 칸", "굵은 칸", "흐린 칸"],
    },
    {
      label: "새 전체",
      title: "남은 칸의 비중을 다시 합해 1이 되게 읽는다",
      subtitle: "4절 · 원래 전체와 섞지 않는다",
      diagram: D([IN("네 칸", "같은 순서 기록"), S1("흐린 칸", "제외한 기록"), S2("새 전체", "남은 칸의 합 1", "accent")], [E("in", "s1", undefined, true), E("s1", "s2")], ["s2"], ["s1", "s2", "payload"]),
      takeaway: "**새 전체**는 남은 칸의 비중을 합해 다시 1로 맞춘 것이다",
      narration: "조건을 넣은 장면에서는 흐린 칸을 뺀 남은 칸의 비중을 다시 합해 1이 되게 표시한다. 처음의 1/4을 그대로 읽으면 원래 전체에서의 몫과 새 전체 안의 몫을 섞게 된다.",
      mentions: ["새 전체", "흐린 칸"],
    },
    {
      label: "칸의 몫",
      title: "두 칸이 남으면 각각 1/2, 세 칸이 남으면 각각 1/3이다",
      subtitle: "4절 · 새 전체 안의 몫",
      diagram: D([IN("네 칸", "같은 순서 기록"), S1("흐린 칸", "제외한 기록"), S2("새 전체", "남은 칸의 합 1"), S3("칸의 몫", "둘이면 1/2", "accent")], [E("in", "s1", undefined, true), E("s1", "s2"), E("s2", "s3")], ["s3"], ["s2", "s3", "payload"]),
      takeaway: "**칸의 몫**은 두 칸이면 1/2, 세 칸이면 1/3이다",
      narration: "비중이 같은 두 칸을 남겼다면 새 전체 안에서 각 칸의 몫은 1/2이고, 세 칸을 남겼다면 각각 1/3이다. 정보를 받기 전의 1/4과 받은 뒤의 몫은 서로 다른 전체에서 잰 값이다.",
      mentions: ["칸의 몫", "새 전체"],
    },
  ],
};

export const WHY_HEAD_SHORT: ShortExplainerSpec = {
  id: "pr-head-why",
  tag: "목록과 비중",
  question: "기록의 목록만으로 비율을 정할 수 없는 이유는 무엇일까?",
  scenes: [
    {
      label: "비중",
      title: "같은 네 기록에도 서로 다른 비중을 줄 수 있다",
      subtitle: "5절 · 목록과 비중은 별개의 단계",
      diagram: D([IN("네 기록", "목록만 있음", "accent"), S1("비중", "목록과 별개", "accent"), S3("기록 적기", "가능한 답 전부", "accent")], [E("in", "s3"), E("in", "s1")], ["s1", "s3"], ["in", "s1"]),
      takeaway: "기록을 적는 일과 **비중**을 정하는 일은 별개다",
      narration: "같은 네 기록에도 서로 다른 비중을 줄 수 있다. 앞면이 더 자주 나오도록 정한 절차라면 앞앞과 뒤뒤를 똑같이 취급할 이유가 없다. 기록 적기는 가능한 경우를 빠짐없이 쓰는 일이고, 그 경우가 얼마나 자주 나올지 정하는 일과는 별개의 단계다.",
      mentions: ["네 기록", "비중", "기록 적기"],
    },
    {
      label: "개수 세기",
      title: "비중이 다르면 남은 칸의 개수만 세는 방법이 틀린다",
      subtitle: "5절 · 두 칸을 실제로 더한다",
      diagram: D([IN("네 기록", "목록만 있음"), S1("비중", "목록과 별개"), S2("개수 세기", "비중이 다르면 틀림", "warn")], [E("in", "s1"), E("s1", "s2", undefined, true)], ["s2"]),
      takeaway: "**개수 세기**는 비중이 같을 때만 맞는다",
      narration: "정확히 한 번 앞면인 두 칸을 찾았더라도 두 칸의 비중을 실제로 더해야 한다. 받은 정보로 범위를 줄일 때도 남은 칸의 개수가 아니라 남은 전체의 비중으로 나눈다.",
      mentions: ["개수 세기", "비중"],
    },
    {
      label: "겹친 칸",
      title: "겹친 칸을 그냥 더하면 앞앞을 두 번 센다",
      subtitle: "5절 · 조건은 다시 던지는 일이 아니다",
      diagram: D([IN("네 기록", "목록만 있음"), S1("비중", "목록과 별개"), S2("겹친 칸", "앞앞을 두 번 셈", "warn"), S3("정보 받기", "다시 던지기 아님", "accent")], [E("in", "s1"), E("s1", "s2", undefined, true), E("s2", "s3")], ["s2", "s3"], ["s2", "s3", "payload"]),
      takeaway: "**겹친 칸**은 한 번 빼야 하고 **정보 받기**는 범위만 바꾼다",
      narration: "첫 결과가 앞면인 두 칸과 둘째 결과가 앞면인 두 칸을 그냥 합하면 앞앞을 두 번 센다. 조건을 넣는 일은 동전을 다시 던지는 일이 아니라 이미 실행된 절차에 대한 정보를 받아 비교 범위를 바꾸는 일이며, 첫 결과를 강제로 앞면으로 만드는 실험과 같은 문제라고 단정할 수 없다.",
      mentions: ["겹친 칸", "정보 받기"],
    },
  ],
};

export const NAMES_HEAD_SHORT: ShortExplainerSpec = {
  id: "pr-head-names",
  tag: "용어와 기호",
  question: "지금까지 한 일에는 어떤 이름이 붙을까?",
  scenes: [
    {
      label: "표본공간",
      title: "가능한 기록 전체가 표본공간이고 그중 하나가 결과다",
      subtitle: "6절 · 실험과 결과",
      diagram: D([IN("실험", "두 번 던짐", "accent"), S1("표본공간", "네 기록 전부", "accent"), S2("결과", "그중 하나 HT", "accent")], [E("in", "s1"), E("s1", "s2")], ["s1", "s2"], ["in", "s1"]),
      takeaway: "**실험**의 가능한 기록 전체가 **표본공간**이다",
      narration: "두 번 던지고 순서를 적는 절차를 실험이라 부른다. 가능한 기록 전체가 표본공간 Ω이고 그중 하나가 결과 ω이며, 예를 들어 HT는 첫 던짐이 앞면이고 둘째가 뒷면인 결과 하나다.",
      mentions: ["실험", "표본공간", "결과"],
    },
    {
      label: "사건",
      title: "질문에 답이 되는 기록의 묶음이 사건이다",
      subtitle: "6절 · 사건과 확률법칙",
      diagram: D([IN("실험", "두 번 던짐"), S1("표본공간", "네 기록 전부"), S2("사건", "{HT,TH} 묶음", "accent"), S3("확률법칙", "기록마다 비중", "accent")], [E("in", "s1"), E("s1", "s2"), E("s2", "s3")], ["s2", "s3"], ["s2", "s3", "payload"]),
      takeaway: "**사건**은 기록의 집합이고 **확률법칙**이 비중을 정한다",
      narration: "A={HT,TH}처럼 현재 질문에 답이 되는 기록들을 모은 집합이 사건이다. 사건마다 얼마의 비중을 줄지 정하는 규칙이 확률법칙 P이고, 이산 사례에서는 각 기록의 확률을 더해 사건의 확률을 구한다.",
      mentions: ["사건", "확률법칙"],
    },
    {
      label: "조건부",
      title: "정보 안에서 차지하는 비율이 조건부확률이다",
      subtitle: "6절 · 조건부확률과 독립",
      diagram: D([IN("실험", "두 번 던짐"), S2("사건", "{HT,TH} 묶음"), S3("조건부확률", "P(A|B)", "accent"), S4("독립", "정보를 안 줌", "accent")], [E("in", "s2"), E("s2", "s3"), E("s3", "s4")], ["s3", "s4"], ["s2", "s3", "payload"]),
      takeaway: "**조건부확률**은 B 안에서 A의 비율이고 **독립**은 정보를 주지 않는 관계다",
      narration: "B라는 정보 안에서 A가 차지하는 비율이 조건부확률 P(A|B)이다. 한 사건을 알아도 다른 사건의 비율이 바뀌지 않는 관계가 독립이며, 같은 실행에서 동시에 참일 수 없는 상호배타와는 다르다.",
      mentions: ["조건부확률", "독립", "사건"],
    },
  ],
};

export const CONDITIONAL_HEAD_SHORT: ShortExplainerSpec = {
  id: "pr-head-cond",
  tag: "새 전체로 나누기",
  question: "원래 전체의 1/4을 왜 새 전체의 1/2로 나눌까?",
  scenes: [
    {
      label: "겹친 칸",
      title: "A와 B가 겹치는 기록은 HT 하나이고 비중은 1/4이다",
      subtitle: "8절 · A는 정확히 한 번, B는 첫 결과 앞면",
      diagram: D([IN("네 기록", "공정·독립", "accent"), S1("겹친 칸", "A∩B=HT 1/4", "accent"), S2("새 전체", "P(B)=1/2", "accent")], [E("in", "s1"), E("in", "s2", undefined, true)], ["s1", "s2"], ["in", "s1"]),
      takeaway: "**겹친 칸**은 HT 하나이고 **새 전체** B의 비중은 1/2이다",
      narration: "A는 정확히 한 번 앞면이고 B는 첫 결과가 앞면이다. A와 B가 겹치는 기록은 HT 하나이고 비중은 1/4이다. B 전체는 HH와 HT라서 P(B)=1/2이다.",
      mentions: ["겹친 칸", "새 전체"],
    },
    {
      label: "나눗셈",
      title: "관심 있는 비중을 새 전체의 비중으로 나눈다",
      subtitle: "8절 · 남은 합을 다시 1로",
      diagram: D([IN("네 기록", "공정·독립"), S1("겹친 칸", "A∩B=HT 1/4"), S2("새 전체", "P(B)=1/2"), S3("나눗셈", "(1/4)/(1/2)=1/2", "accent")], [E("in", "s1"), E("s1", "s3"), E("s2", "s3")], ["s3"], ["s2", "s3", "payload"]),
      takeaway: "**나눗셈**의 결과 1/2가 B 안에서 A가 차지하는 비율이다",
      narration: "겹친 칸의 비중 1/4을 새 전체의 비중 1/2로 나눈다. 조건 B 밖의 기록을 지운 뒤 남은 전체를 1로 맞추면 관심 있는 기록에도 같은 배율이 적용되어 (1/4)/(1/2)=1/2이다.",
      mentions: ["나눗셈", "겹친 칸", "새 전체"],
    },
    {
      label: "분모 0",
      title: "새 전체의 확률이 0이면 이 나눗셈으로 비율을 정하지 않는다",
      subtitle: "8절 · 다른 정보 C에서는 2/3",
      diagram: D([IN("네 기록", "공정·독립"), S2("새 전체", "P(B)=0이면", "warn"), S3("나눗셈", "0/0은 못 정함", "warn"), S4("다른 정보", "(1/2)/(3/4)=2/3", "accent")], [E("in", "s3"), E("s2", "s3", undefined, true), E("s3", "s4")], ["s3", "s4"]),
      takeaway: "**새 전체**가 0이면 답을 임의로 0이나 1로 정하지 않는다",
      narration: "P(B)=0이면 분자도 0이어도 0/0은 유일한 비율을 정하지 못하므로 나눗셈을 쓰지 않는다. 연속값에 대한 조건을 다루는 다른 정의가 있지만 이 사건 비율식을 그대로 쓰는 것은 아니다. C={HH,HT,TH}라는 다른 정보에서는 (1/2)/(3/4)=2/3이다.",
      mentions: ["새 전체", "나눗셈", "다른 정보"],
    },
  ],
};

export const CHAIN_HEAD_SHORT: ShortExplainerSpec = {
  id: "pr-head-chain",
  tag: "곱으로 복원",
  question: "조건부 비율에 앞 비중을 곱하면 무엇이 복원될까?",
  scenes: [
    {
      label: "경로",
      title: "나눗셈을 거꾸로 읽으면 첫 H의 1/2에 T의 비율 1/2을 곱한다",
      subtitle: "9절 · P(A∩B)=P(B)P(A|B)",
      diagram: D([IN("HT 경로", "첫 H, 뒤 T", "accent"), S1("첫 기록", "P(H)=1/2", "accent"), S2("뒤 비율", "P(T|H)=1/2", "accent")], [E("in", "s1"), E("s1", "s2")], ["s1", "s2"], ["s1", "s2", "payload"]),
      takeaway: "**첫 기록**의 1/2에 **뒤 비율** 1/2을 곱한다",
      narration: "조건부확률의 나눗셈을 거꾸로 읽으면 P(A∩B)=P(B)P(A|B)이다. HT 경로에서는 첫 기록 H의 확률 1/2에 뒤 비율, 곧 그 뒤 T의 조건부확률 1/2을 곱한다.",
      mentions: ["HT 경로", "첫 기록", "뒤 비율"],
    },
    {
      label: "복원",
      title: "곱하면 HT의 확률 1/4이 복원되고 독립을 뜻하지는 않는다",
      subtitle: "9절 · 긴 기록도 같은 복원",
      diagram: D([IN("HT 경로", "첫 H, 뒤 T"), S1("첫 기록", "P(H)=1/2"), S2("뒤 비율", "P(T|H)=1/2"), S3("곱", "1/2×1/2=1/4", "accent")], [E("in", "s1"), E("s1", "s2"), E("s2", "s3")], ["s3"], ["s2", "s3", "payload"]),
      takeaway: "**곱**은 1/4을 복원하며 곱한다는 사실이 독립은 아니다",
      narration: "첫 기록의 1/2에 뒤 비율 1/2을 곱한 1/2×1/2=1/4가 HT의 확률이다. 곱한다는 사실 자체가 독립을 뜻하지는 않는다. 두 번째 비율에 이전 정보를 남겼기 때문이며, 기록이 길어지면 조건의 범위도 한 단계씩 늘어난다.",
      mentions: ["곱", "첫 기록", "뒤 비율"],
    },
    {
      label: "항아리",
      title: "빨강 2개와 파랑 1개에서 두 번 뽑으면 (2/3)(1/2)=1/3이다",
      subtitle: "9절 · 되돌려 놓지 않는 추출(가정)",
      diagram: D([IN("항아리", "빨강 2·파랑 1", "accent"), S1("첫 빨강", "2/3", "accent"), S2("남은 공", "빨강 1·파랑 1", "accent"), S3("곱", "2/3×1/2=1/3", "accent")], [E("in", "s1"), E("s1", "s2"), E("s2", "s3")], ["s2", "s3"], ["s2", "s3", "payload"]),
      takeaway: "**첫 빨강** 뒤 **남은 공**에서 빨강은 1/2이어서 곱은 1/3이다",
      narration: "항아리에서 빨강 2개와 파랑 1개 중 두 개를 되돌려 놓지 않고 뽑는다(가정). 첫 빨강은 2/3이지만 그 뒤에는 빨강 1개와 파랑 1개가 남아서 다음 빨강은 1/2이고, 두 번 빨강일 확률은 (2/3)(1/2)=1/3이다.",
      mentions: ["항아리", "첫 빨강", "남은 공", "곱"],
    },
    {
      label: "조건 지움",
      title: "조건을 지우고 (2/3)²을 쓰면 4/9로 틀린다",
      subtitle: "9절 · 앞 추출이 바꾼 구성을 놓친다",
      diagram: D([IN("항아리", "빨강 2·파랑 1"), S1("첫 빨강", "2/3"), S2("남은 공", "빨강 1·파랑 1"), S3("곱", "2/3×1/2=1/3"), S4("조건 지움", "(2/3)²=4/9 틀림", "warn")], [E("in", "s1"), E("s1", "s2"), E("s2", "s3"), E("s3", "s4", undefined, true)], ["s4"]),
      takeaway: "**조건 지움**은 앞 추출이 바꾼 구성을 놓쳐 4/9가 된다",
      narration: "두 번째 비율 자리에 처음 항아리의 2/3을 그대로 쓰면 4/9이고, 첫 빨강 뒤의 남은 공에서 구한 1/3과 다르다. 앞 추출이 바꾼 구성을 놓친 값이다.",
      mentions: ["조건 지움", "남은 공"],
    },
  ],
};

export const SOURCE_HEAD_SHORT: ShortExplainerSpec = {
  id: "pr-head-source",
  tag: "원문 대조",
  question: "MIT 강의의 식에 같은 네 기록을 넣으면 어떻게 될까?",
  scenes: [
    {
      label: "강의 1",
      title: "겹치지 않는 두 사건의 확률은 더한다",
      subtitle: "10절 · PDF 2쪽의 확률 공리",
      diagram: D([IN("네 기록", "같은 사례", "accent"), S1("강의 1", "P(Ω)=1, 더하기", "accent"), S2("대입", "1/4+1/4=1/2", "accent")], [E("in", "s1"), E("s1", "s2")], ["s1", "s2"], ["s1", "s2", "payload"]),
      takeaway: "**강의 1**의 규칙에 HT와 TH를 **대입**하면 1/2이다",
      narration: "MIT 6.041SC 강의 1의 PDF 2쪽은 전체의 확률을 1로 두고 서로 겹치지 않는 사건의 확률은 더한다고 제시한다. HT와 TH를 넣으면 1/4+1/4=1/2이다. 같은 쪽의 경우의 수 비율은 모든 결과가 같은 확률일 때만 쓰며, 이 글은 네 기록에는 그 조건을 정했지만 0.7 사례에는 정하지 않았다.",
      mentions: ["강의 1", "대입", "네 기록"],
    },
    {
      label: "강의 2",
      title: "조건부 정의에는 P(B)≠0이라는 조건이 붙는다",
      subtitle: "10절 · PDF 1쪽의 조건부 정의",
      diagram: D([IN("네 기록", "같은 사례"), S1("강의 2", "P(B)≠0 필요", "accent"), S2("대입", "분자 1/4 분모 1/2", "accent")], [E("in", "s1"), E("s1", "s2")], ["s1", "s2"], ["s1", "s2", "payload"]),
      takeaway: "**강의 2**의 정의에 **대입**하면 분자 1/4, 분모 1/2이다",
      narration: "강의 2의 PDF 1쪽은 P(A|B)=P(A∩B)/P(B)와 함께 P(B)≠0을 명시한다. A={HT,TH}, B={HH,HT}를 넣으면 분자는 1/4, 분모는 1/2이다. 이 조건을 뒤집으면 정의가 성립하지 않는다.",
      mentions: ["강의 2", "대입"],
    },
    {
      label: "세 사건 곱",
      title: "마지막 사건을 확실한 사건으로 두면 곱이 HT의 1/4이 된다",
      subtitle: "10절 · PDF 2쪽의 곱셈 규칙",
      diagram: D([IN("네 기록", "같은 사례"), S1("세 사건 곱", "C를 Ω로 둠", "accent"), S2("대입", "1/4가 복원", "accent")], [E("in", "s1"), E("s1", "s2")], ["s1", "s2"], ["s1", "s2", "payload"]),
      takeaway: "**세 사건 곱**에서 C=Ω이면 **대입** 결과가 1/4이다",
      narration: "같은 PDF 2쪽의 세 사건 곱 식 P(A∩B∩C)=P(A)P(B|A)P(C|A∩B)에서 A를 첫 H, B를 둘째 T로 읽고 C를 확실한 사건 Ω로 두면 마지막 비율이 1이어서 (1/2)(1/2)×1=1/4가 복원된다. 이 선택은 같은 두 던짐 사례를 식에 넣기 위한 것일 뿐 원문에 없는 세 번째 던짐을 관측했다는 뜻은 아니다.",
      mentions: ["세 사건 곱", "대입"],
    },
  ],
};

export const INDEPENDENCE_HEAD_SHORT: ShortExplainerSpec = {
  id: "pr-head-indep",
  tag: "독립과 배타",
  question: "정보를 주지 않는 것과 함께 일어날 수 없는 것은 어떻게 다를까?",
  scenes: [
    {
      label: "독립",
      title: "첫 H와 둘째 H는 교집합 1/4이 곱 1/2×1/2과 같다",
      subtitle: "11절 · 곱으로 확인하는 독립",
      diagram: D([IN("두 사건", "각각 1/2", "accent"), S1("독립", "1/4=1/2×1/2", "accent"), S2("교집합 HH", "확률 1/4", "accent")], [E("in", "s2"), E("s2", "s1")], ["s1", "s2"], ["in", "s2"]),
      takeaway: "**독립**은 교집합의 확률이 각 확률의 곱과 같은 관계다",
      narration: "첫 H인 U와 둘째 H인 V는 확률이 각각 1/2이고 교집합 HH는 확률이 1/4이다. P(U∩V)=P(U)P(V)이므로 두 사건은 독립이다.",
      mentions: ["두 사건", "교집합 HH", "독립"],
    },
    {
      label: "상호배타",
      title: "같은 첫 던짐의 H와 T는 함께 일어날 수 없어 독립일 수 없다",
      subtitle: "11절 · 교집합이 빈 관계",
      diagram: D([IN("두 사건", "각각 1/2"), S1("독립", "1/4=1/2×1/2"), S2("상호배타", "H와 T 교집합 0", "warn")], [E("in", "s1"), E("in", "s2", undefined, true)], ["s2"], ["in", "s2"]),
      takeaway: "**상호배타**는 곱 1/4과 달리 교집합 확률이 0이라 **독립**이 아니다",
      narration: "같은 첫 던짐의 H와 T는 확률이 각각 1/2이지만 교집합이 비어 확률이 0이다. 0은 곱 1/2×1/2=1/4와 다르므로 확률이 양수인 배타적 사건은 독립일 수 없다. 한쪽이 일어났다고 알면 다른 쪽이 일어나지 않았음을 알게 된다는 점에서 독립과 정반대다.",
      mentions: ["상호배타", "독립"],
    },
    {
      label: "3/8 가정",
      title: "각 던짐이 반반이어도 HH가 3/8이면 독립이 아니다",
      subtitle: "11절 · 주변 확률만으로는 부족하다(가정)",
      diagram: D([IN("두 사건", "각각 1/2"), S1("독립", "1/4=1/2×1/2"), S3("3/8 가정", "첫 H 알면 3/4", "warn")], [E("in", "s1"), E("s1", "s3", undefined, true)], ["s3"], ["s1", "s3", "payload"]),
      takeaway: "**3/8 가정**은 반반이어도 **독립**이 아닌 모형을 만든다",
      narration: "HH, HT, TH, TT에 각각 3/8, 1/8, 1/8, 3/8을 주면(가정) 첫 H와 둘째 H의 확률은 여전히 각각 1/2이지만 HH는 곱 1/4과 다른 3/8이다. 첫 H를 알면 둘째 H의 비율은 3/4로 올라가므로 독립을 보장하려면 곱의 등식을 직접 확인해야 한다.",
      mentions: ["3/8 가정", "독립"],
    },
  ],
};

export const CONDITIONAL_INDEPENDENCE_HEAD_SHORT: ShortExplainerSpec = {
  id: "pr-head-condind",
  tag: "조건을 붙이면",
  question: "원래 독립이던 두 사건에 조건을 붙이면 어떻게 될까?",
  scenes: [
    {
      label: "같은 결과",
      title: "두 결과가 같았다는 조건을 붙이면 남는 기록은 둘이다",
      subtitle: "12절 · D={HH,TT}",
      diagram: D([IN("네 기록", "각각 1/4", "accent"), S1("같은 결과", "D={HH,TT}", "accent"), S2("남는 기록", "둘뿐", "accent")], [E("in", "s1"), E("s1", "s2")], ["s1", "s2"], ["in", "s1"]),
      takeaway: "**같은 결과** D를 조건으로 붙이면 **남는 기록**은 HH와 TT다",
      narration: "원래 모형에서 첫 H인 U와 둘째 H인 V는 독립이다. 여기에 두 결과가 같았다는 사건 D={HH,TT}를 조건으로 붙이면 남는 기록은 두 개다.",
      mentions: ["같은 결과", "남는 기록"],
    },
    {
      label: "첫 H까지",
      title: "첫 H까지 알면 둘째 H의 확률이 1/2에서 1로 바뀐다",
      subtitle: "12절 · 새 조건 안에서는 독립이 아니다",
      diagram: D([IN("네 기록", "각각 1/4"), S1("같은 결과", "D={HH,TT}"), S2("남는 기록", "둘뿐"), S3("첫 H까지", "둘째 H가 1", "warn")], [E("in", "s1"), E("s1", "s2"), E("s2", "s3")], ["s3"], ["s2", "s3", "payload"]),
      takeaway: "**첫 H까지** 알면 P(V|U∩D)=1이어서 독립이 깨진다",
      narration: "남는 기록이 HH와 TT뿐인 이 조건에서 D만 알았을 때 P(V|D)=1/2인데 U까지 알면 P(V|U∩D)=1이다. 원래 독립이던 관계를 새 조건 안에서도 독립이라고 이어 쓰면 틀리므로 어느 정보를 이미 알고 있는지까지 포함해 관계를 말해야 한다.",
      mentions: ["첫 H까지", "남는 기록"],
    },
    {
      label: "세 사건",
      title: "두 사건씩은 독립이어도 세 사건 전체는 독립이 아니다",
      subtitle: "12절 · 쌍별 독립과 전체 독립",
      diagram: D([IN("네 기록", "각각 1/4"), S1("세 사건", "U·V·D 각 1/2", "accent"), S2("쌍마다", "교집합 1/4=곱", "accent"), S3("전체 곱", "1/4≠1/8", "warn")], [E("in", "s1"), E("s1", "s2"), E("s2", "s3")], ["s2", "s3"], ["s2", "s3", "payload"]),
      takeaway: "**쌍마다** 곱과 같아도 **전체 곱** 1/8과 1/4이 어긋난다",
      narration: "U, V, D의 확률은 각각 1/2이고 두 사건씩의 교집합은 모두 HH 하나라서 1/4로 곱과 같다. 그러나 세 사건 전체의 교집합도 HH라서 1/4인데 세 확률의 곱은 1/8이다. 쌍별 독립만으로는 세 사건 전체의 독립을 확인했다고 결론 내리지 않는다.",
      mentions: ["세 사건", "쌍마다", "전체 곱"],
    },
  ],
};

export const LIMITS_HEAD_SHORT: ShortExplainerSpec = {
  id: "pr-head-limits",
  tag: "모형과 현실",
  question: "정한 모형의 답은 현실에 어디까지 적용될까?",
  scenes: [
    {
      label: "가정",
      title: "공정과 독립은 계산을 위해 둔 가정이다",
      subtitle: "13절 · 합이 1이라는 검사의 한계",
      diagram: D([IN("작은 모형", "네 기록", "accent"), S1("가정", "공정·독립", "accent"), S2("합이 1", "내부 일관성만", "accent")], [E("in", "s1"), E("s1", "s2")], ["s1", "s2"], ["in", "s1"]),
      takeaway: "**합이 1**인 표는 모형의 일관성만 보인다",
      narration: "공정함과 독립은 이번 계산의 가정이다. 현실의 던짐이나 데이터가 같은 조건인지 확인하려면 수집 방법과 관측을 봐야 한다. 표의 합이 1이라는 검사는 내부적으로 일관된 확률법칙인지 확인할 뿐 그 법칙이 현실을 잘 설명한다는 증명은 아니다.",
      mentions: ["가정", "합이 1"],
    },
    {
      label: "연속 모형",
      title: "연속 모형에서는 한 점의 확률이 0이어도 구간은 양수일 수 있다",
      subtitle: "13절 · 확률 0과 빈 사건",
      diagram: D([IN("작은 모형", "네 기록"), S1("가정", "공정·독립"), S2("합이 1", "내부 일관성만"), S3("연속 모형", "점 0, 구간 0.2", "warn")], [E("in", "s1"), E("s1", "s2"), E("s2", "s3", undefined, true)], ["s3"], ["s2", "s3", "payload"]),
      takeaway: "**연속 모형**의 [0.4,0.6] 확률은 0.2이고 점 0.5는 0이다",
      narration: "네 경우는 유한해서 각 기록의 점확률 합으로 사건의 확률을 구했다. [0,1]에 고르게 배정한 연속 모형에서는 정확히 0.5인 사건의 확률이 0이지만 [0.4,0.6]에 속할 확률은 0.2이다. 확률 0을 언제나 빈 사건과 같은 뜻으로 읽지는 않는다.",
      mentions: ["연속 모형"],
    },
    {
      label: "다음 글",
      title: "기록을 숫자로 바꾸는 일과 표본 추정은 다음 글에서 이어진다",
      subtitle: "13절 · 읽는 순서",
      diagram: D([IN("작은 모형", "네 기록"), S1("가정", "공정·독립"), S3("다음 글", "숫자로 바꾸기", "accent"), S4("그다음 글", "표본으로 추정", "accent")], [E("in", "s1"), E("in", "s3"), E("s3", "s4")], ["s3", "s4"], ["in", "s3"]),
      takeaway: "**다음 글**은 기록을 숫자로 바꾸고 **그다음 글**은 표본으로 추정한다",
      narration: "순서 기록을 앞면 수처럼 숫자로 바꾸고 그 숫자의 평균을 내는 일은 다음 글에서 이어진다. 일부 실행을 보고 전체 비율과 흔들림을 추정하는 문제는 그다음 글에서 다룬다.",
      mentions: ["다음 글", "그다음 글"],
    },
  ],
};

export const REVIEW_HEAD_SHORT: ShortExplainerSpec = {
  id: "pr-head-review",
  tag: "세 문제",
  question: "정보를 바꾸기 전에 어떤 기록을 남길까?",
  scenes: [
    {
      label: "8절 문제",
      title: "적어도 한 번 앞면이라고 들으면 분모는 3/4이고 답은 2/3이다",
      subtitle: "14절 · 정보를 바꾸면 분모가 바뀐다",
      diagram: D([IN("세 문제", "답은 8·11·12절", "accent"), S1("적어도 한 번", "분모 3/4, 답 2/3", "accent"), S2("남는 기록", "세 개", "accent")], [E("in", "s1"), E("s1", "s2")], ["s1", "s2"], ["in", "s1"]),
      takeaway: "**적어도 한 번**이면 분모는 3/4, 답은 2/3이다",
      narration: "세 문제 가운데 첫째는 공정한 두 독립 던짐에서 첫 결과가 앞면이라는 정보 대신 적어도 한 번 앞면이라고 들은 경우다. 남는 기록은 세 개이고 분모는 3/4이며 정확히 한 번 앞면일 확률은 (1/2)/(3/4)=2/3이다(8절).",
      mentions: ["세 문제", "적어도 한 번"],
    },
    {
      label: "11절 문제",
      title: "HH가 3/8이면 독립이 아니고 첫 H를 알면 둘째 H는 3/4이다",
      subtitle: "14절 · 반반이라는 사실만으로는 부족",
      diagram: D([IN("세 문제", "답은 8·11·12절"), S1("적어도 한 번", "분모 3/4, 답 2/3"), S2("3/8 사례", "독립 아님, 3/4", "accent")], [E("in", "s1"), E("s1", "s2")], ["s2"], ["s1", "s2", "payload"]),
      takeaway: "**3/8 사례**는 곱 1/4과 달라 독립이 아니다",
      narration: "각 던짐의 앞면 확률이 1/2인데 HH의 확률이 3/8이면 곱 1/4과 달라서 두 던짐을 독립이라 할 수 없다. 첫 H를 알면 둘째 H의 확률은 (3/8)/(1/2)=3/4이다(11절).",
      mentions: ["3/8 사례"],
    },
    {
      label: "12절 문제",
      title: "같은 결과라는 조건을 붙이면 둘째 H는 1/2이 아니라 1이다",
      subtitle: "14절 · 쌍별 독립도 전체 독립을 보장하지 않는다",
      diagram: D([IN("세 문제", "답은 8·11·12절"), S1("적어도 한 번", "분모 3/4, 답 2/3"), S2("3/8 사례", "독립 아님, 3/4"), S3("조건 붙이기", "둘째 H가 1", "accent")], [E("in", "s1"), E("s1", "s2"), E("s2", "s3")], ["s3"], ["s2", "s3", "payload"]),
      takeaway: "**조건 붙이기**는 독립을 깨고 쌍별 독립은 전체 독립이 아니다",
      narration: "원래 독립인 두 던짐에 두 결과가 같음이라는 조건을 붙이면 첫 H를 알 때 둘째 H의 확률은 1/2이 아니라 1이다. 두 사건씩의 독립만으로 세 사건 전체의 독립이 보장되지도 않는다(12절).",
      mentions: ["조건 붙이기"],
    },
  ],
};
