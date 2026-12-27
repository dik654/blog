// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need,
// 장면 6 names, 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: economic-history/firms-banks-insurance-and-institutional-investors. 장 그림(5장 생계와 위험)의 "공장 화재" 칸(66,99)을 확대한다.
 * 주인공은 왼쪽 위의 "기록 한 줄"이다. 100·30·60·10·40·90은 글의 설명용 가정이고, 52·82와 연도는 8절의 영란은행 연구 값이다.
 */
type Box = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortNode["tone"]];

function draw(boxes: readonly Box[], edges: readonly (readonly [string, string])[], highlight: readonly string[]): ShortDiagram {
  const nodes: ShortNode[] = boxes.map(([id, label, role, col, row, tone]) => ({ id, label, role, x: C[col], y: R[row], tone: tone ?? "base" }));
  return { nodes, edges: edges.map(([from, to]) => ({ from, to })), highlight };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-fin-art",
  tag: "공장 화재",
  question: "손실은 누가 지나?",
  scenes: [
    {
      label: "조달",
      title: "공장 100은 세 곳의 돈으로 선다",
      subtitle: "1절 · 모은 돈 (가정)",
      diagram: { ...draw([["record", "기록 한 줄", "100 조달", 0, 0, "accent"], ["parts", "세 가지 돈", "30·60·10", 1, 1]], [["record", "parts"]], ["record", "parts"]), zoom: { path: ["3권 경제사", "생계와 위험", "공장 화재"], origin: { x: 66, y: 99 } } },
      takeaway: "**세 가지 돈**이 모여 공장 **100**이 된다",
      narration: "(가정) 공장에 100이 필요하다는 기록 한 줄을 따라간다. 세 가지 돈 30·60·10이 그 100을 채운다.",
      mentions: ["기록 한 줄", "100", "30·60·10"],
    },
    {
      label: "청구권",
      title: "같은 돈이라도 받을 권리가 다르다",
      subtitle: "2절 · 세 가지 권리",
      diagram: draw([["record", "기록 한 줄", "청구권", 0, 0, "accent"], ["stock", "주식", "남는 몫", 1, 0], ["loan", "대출·보험", "약속·조건부", 1, 1]], [["record", "stock"], ["record", "loan"]], ["stock", "loan"]),
      takeaway: "**주식**은 남는 몫, **대출·보험**은 약속과 조건을 따른다",
      narration: "주식은 남는 몫을 갖는 권리다. 대출은 만기와 이자가 정해진 약속이고 보험은 계약한 사고에만 지급하는 조건부 권리다.",
      mentions: ["주식", "대출·보험", "남는 몫"],
    },
    {
      label: "화재",
      title: "손실 40 가운데 30을 보험이 메운다",
      subtitle: "3절 · 사고 장부 (가정)",
      diagram: draw([["record", "기록 한 줄", "화재 −40", 0, 0, "accent"], ["ins", "보험금", "+30", 1, 0, "store"], ["net", "남은 자산", "90", 1, 1]], [["record", "ins"], ["ins", "net"]], ["ins", "net"]),
      takeaway: "**보험금** 30을 받아 **남은 자산**은 **90**이다",
      narration: "(가정) 화재 −40에 보험금 +30을 더하면 남은 자산은 90이고 대출 60의 청구권은 따로 남는다.",
      mentions: ["화재 −40", "보험금", "남은 자산", "90"],
    },
    {
      label: "역사",
      title: "동업에서 기관투자자로 통로가 넓어진다",
      subtitle: "4절 · 긴 흐름",
      diagram: draw([["record", "기록 한 줄", "돈 모으기", 0, 0, "accent"], ["partner", "가족 동업", "개인 책임", 1, 0], ["corp", "주식회사", "기관투자자", 1, 1]], [["record", "partner"], ["partner", "corp"]], ["partner", "corp"]),
      takeaway: "**가족 동업**에서 **주식회사**와 **기관투자자**로",
      narration: "가족 동업은 책임이 개인 재산까지 번질 수 있었다. 주식회사와 유한책임, 이어 기관투자자가 돈의 통로를 넓혔다.",
      mentions: ["가족 동업", "주식회사", "기관투자자"],
    },
    {
      label: "취약성",
      title: "나눠 진 위험에도 약한 고리가 남는다",
      subtitle: "5절 · 새 위험",
      diagram: draw([["record", "기록 한 줄", "남는 위험", 0, 0, "accent"], ["run", "인출 집중", "현금 부족", 1, 0, "warn"], ["cluster", "사고 집중", "풀링 약화", 1, 1, "warn"]], [["record", "run"], ["record", "cluster"]], ["run", "cluster"]),
      takeaway: "**인출 집중**과 **사고 집중**은 약속을 흔든다",
      narration: "예금 인출이 겹치면 은행은 현금이 부족할 수 있다. 사고 집중이 오면 보험의 풀링도 약해진다.",
      mentions: ["인출 집중", "사고 집중", "풀링"],
    },
    {
      label: "이름",
      title: "세 가지 변화에 이름을 붙인다",
      subtitle: "6절 · 세 도구",
      diagram: draw([["record", "기록 한 줄", "자본 결합", 0, 0, "accent"], ["bank", "책임 체제", "은행 손실", 1, 0], ["inst", "기관투자", "장기 저축", 1, 1]], [["record", "bank"], ["record", "inst"]], ["bank", "inst"]),
      takeaway: "**자본 결합**, **책임 체제**, **기관투자**를 나눈다",
      narration: "법인에 돈을 모으는 자본 결합, 은행 손실을 누가 지는지 정한 책임 체제, 장기 저축을 옮기는 기관투자를 구분한다.",
      mentions: ["자본 결합", "책임 체제", "기관투자"],
    },
    {
      label: "경로",
      title: "저축이 설비가 되고 손실은 순서를 따른다",
      subtitle: "7절 · 돈이 도는 길",
      diagram: draw([["record", "기록 한 줄", "가계 저축", 0, 0, "accent"], ["firm", "기업 설비", "100 → 매출", 1, 0], ["order", "손실 순서", "보험→주주", 1, 1, "warn"]], [["record", "firm"], ["firm", "order"]], ["firm", "order"]),
      takeaway: "**가계 저축**이 **기업 설비**가 되어 매출을 만든다",
      narration: "가계 저축은 기관을 거쳐 기업 설비가 된다. 손실이 나면 보험의 보장 범위를 먼저 가리고 자산과 부채의 손실 순서를 따른다.",
      mentions: ["가계 저축", "기업 설비", "손실 순서"],
    },
    {
      label: "영국",
      title: "무한책임과 유한책임이 함께 있었다",
      subtitle: "8절 · 영란은행 연구",
      diagram: draw([["record", "기록 한 줄", "1875년", 0, 0, "accent"], ["two", "유한·무한", "52 · 82", 1, 0], ["end", "1878년", "공존 종료", 1, 1, "warn"]], [["record", "two"], ["two", "end"]], ["two", "end"]),
      takeaway: "**1875년**의 공존은 **1878년** 파산으로 끝난다",
      narration: "1875년 영국과 아일랜드에는 유한·무한 은행이 52곳과 82곳 있었고, 1878년 글래스고 시티 은행 파산으로 공존이 끝났다.",
      mentions: ["1875년", "유한·무한", "1878년"],
    },
    {
      label: "과정",
      title: "기업의 시장 이용과 큰 투자자를 함께 본다",
      subtitle: "9절 · LSE 과정",
      diagram: draw([["record", "기록 한 줄", "LSE 과정", 0, 0, "accent"], ["market", "자본시장", "기업의 이용", 1, 0], ["grow", "기관투자자", "성장", 1, 1]], [["record", "market"], ["market", "grow"]], ["market", "grow"]),
      takeaway: "**자본시장** 이용과 **기관투자자** 성장은 한 흐름이다",
      narration: "LSE 과정은 19세기 이후 기업의 자본시장 이용과 기관투자자의 발전을 미국·영국 중심으로 다룬다.",
      mentions: ["LSE 과정", "자본시장", "기관투자자"],
    },
    {
      label: "한계",
      title: "영국·미국 밖에도 장기 자금의 길이 있다",
      subtitle: "10절 · 범위 긋기",
      diagram: draw([["record", "기록 한 줄", "다른 경로", 0, 0, "accent"], ["coop", "협동조합", "국가은행", 1, 0], ["who", "누가 부담", "의결권·구제", 1, 1, "warn"]], [["record", "coop"], ["record", "who"]], ["coop", "who"]),
      takeaway: "**협동조합**의 길이 있고 **누가 부담**하는지도 다르다",
      narration: "다른 경로도 있어 가족기업·협동조합·국가은행도 장기 자금을 댔다. 조달 구조가 같아도 의결권과 구제, 누가 부담하는지는 다를 수 있다.",
      mentions: ["다른 경로", "협동조합", "누가 부담"],
    },
  ],
};
