// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need,
// 장면 6 names, 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortDiagram, ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: economic-history/decolonization-oil-shocks-and-debt. 장 그림(2장 산업과 외채)의 "석유와 외채" 칸(66,99)을 확대한다.
 * 주인공은 왼쪽 위의 "기록 한 줄"이다. 40·80·30, 5%·12%, 수출 100·80은 글의 가정이다.
 */
type Box = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortNode["tone"]];

function draw(record: string, boxes: readonly Box[], edges: readonly (readonly [string, string])[], highlight: readonly string[]): ShortDiagram {
  const nodes: ShortNode[] = ([["record", "기록 한 줄", record, 0, 0, "accent"], ...boxes] as readonly Box[]).map(
    ([id, label, role, col, row, tone]) => ({ id, label, role, x: C[col], y: R[row], tone: tone ?? "base" }),
  );
  return { nodes, edges: edges.map(([from, to]) => ({ from, to })), highlight };
}

const scenes: ShortScene[] = [
  {
    label: "독립",
    title: "국기를 바꿔도 외화 장부는 남는다",
    subtitle: "1절 · 권한과 구조",
    diagram: {
      ...draw("(가정) 값 2배", [["gov", "독립 정부", "법·예산 결정", 1, 0], ["book", "외화 장부", "가격·대출 조건", 0, 1, "store"]], [["record", "book"]], ["gov", "book"]),
      zoom: { path: ["3권 경제사", "산업과 외채", "석유와 외채"], origin: { x: 66, y: 99 } },
    },
    takeaway: "**독립 정부**가 생겨도 **외화 장부**의 제약은 남는다",
    narration: "(가정) 석유 값이 두 배가 됐다는 기록 한 줄을 따라간다. 법과 예산은 독립 정부가 정하지만, 외화 장부는 국제 시세와 대출 조건에 묶여 있다.",
    mentions: ["기록 한 줄", "독립 정부", "외화 장부"],
  },
  {
    label: "장부",
    title: "들어오는 외화와 나가는 외화를 적는다",
    subtitle: "2절 · 수출과 지급",
    diagram: draw("(가정) 값 2배", [["out", "수출", "외화를 번다", 1, 0], ["book", "외화 장부", "들고 남", 0, 1, "store"], ["pay", "수입·원리금", "외화를 쓴다", 1, 1]], [["out", "book"], ["book", "pay"]], ["out", "pay"]),
    takeaway: "**수출**로 벌고 **수입·원리금**으로 쓴다",
    narration: "외화 장부에는 수출로 번 외화가 들어오고 수입과 원리금으로 나가는 외화가 적힌다.",
    mentions: ["외화 장부", "수출", "원리금"],
  },
  {
    label: "충격",
    title: "석유 40이 80이 되면 흑자가 적자가 된다",
    subtitle: "3절 · 100과 130 (가정)",
    diagram: draw("석유 40 → 80", [["out", "수출", "100", 1, 0], ["book", "외화 장부", "+10 → −30", 0, 1, "warn"], ["pay", "총수입", "90 → 130", 1, 1]], [["out", "book"], ["book", "pay"]], ["book", "pay"]),
    takeaway: "**총수입**이 130이 되어 흑자 10이 −30으로 바뀐다",
    narration: "(가정) 수출 100은 그대로인데 석유가 40에서 80으로 올라 총수입이 90에서 130이 된다. 외화 장부는 +10에서 −30으로 바뀐다.",
    mentions: ["수출", "총수입", "외화 장부", "−30"],
  },
  {
    label: "두 축",
    title: "정할 권한과 낼 능력은 다른 축이다",
    subtitle: "4절 · 주권과 제약",
    diagram: draw("부족 30", [["gov", "결정 권한", "어디서 줄일지", 1, 0], ["world", "세계 가격", "혼자 못 정함", 1, 1], ["book", "외화 장부", "부족 30", 0, 1, "warn"]], [["gov", "book"], ["world", "book"]], ["gov", "world"]),
    takeaway: "**결정 권한**은 생겼지만 **세계 가격**은 남는다",
    narration: "부족 30을 어디서 줄일지는 결정 권한으로 정한다. 그러나 유가 같은 세계 가격은 혼자 정하지 못한다.",
    mentions: ["결정 권한", "세계 가격"],
  },
  {
    label: "대출",
    title: "시간을 당겨 쓰면 만기와 통화가 따라온다",
    subtitle: "5절 · 개발 투자",
    diagram: draw("부족 30", [["loan", "달러 대출", "변동금리", 1, 1, "warn"], ["plant", "장기 시설", "효과는 나중", 0, 1]], [["loan", "plant"]], ["loan", "plant"]),
    takeaway: "**장기 시설**을 **달러 대출**로 지으면 어긋난다",
    narration: "장기 시설의 효과는 나중에 나는데, 달러 대출은 변동금리에 먼저 갚을 날이 온다. 통화와 만기의 어긋남이 생긴다.",
    mentions: ["장기 시설", "달러 대출"],
  },
  {
    label: "재순환",
    title: "산유국의 달러가 대출로 돌아온다",
    subtitle: "6절 · 이름 붙이기",
    diagram: draw("네 이름을 붙임", [["oil", "산유국", "늘어난 달러", 1, 0], ["bank", "국제 은행", "예금을 대출로", 1, 1], ["loan", "외채", "미래 외화 지급", 0, 1, "warn"]], [["oil", "bank"], ["bank", "loan"]], ["oil", "bank"]),
    takeaway: "**산유국** 달러가 **국제 은행**을 거쳐 **외채**가 된다",
    narration: "산유국의 늘어난 달러가 국제 은행 예금을 거쳐 다시 대출로 흐르고, 빌린 쪽에는 외채가 남는다. 이 흐름이 페트로달러 재순환이다.",
    mentions: ["산유국", "국제 은행", "외채"],
  },
  {
    label: "금리",
    title: "금리가 오르고 수출이 줄면 비율이 세 배",
    subtitle: "7절 · 6.5%에서 19.5% (가정)",
    diagram: draw("외채 130", [["loan", "외채", "금리 5 → 12%", 0, 1, "warn"], ["int", "연 이자", "6.5 → 15.6", 1, 1], ["ratio", "이자/수출", "6.5 → 19.5%", 1, 2, "warn"]], [["loan", "int"], ["int", "ratio"]], ["int", "ratio"]),
    takeaway: "**연 이자**가 15.6이 되고 **이자/수출**은 19.5%",
    narration: "(가정) 외채 130의 금리가 12%로 오르면 연 이자는 6.5에서 15.6이 된다. 수출까지 80으로 줄면 이자/수출은 19.5%다.",
    mentions: ["외채", "연 이자", "이자/수출"],
  },
  {
    label: "연표",
    title: "1979년 긴축, 1982년 멕시코의 통보",
    subtitle: "8절 · 1945~1996",
    diagram: draw("1945년부터", [["tight", "1979.10", "통화 긴축", 1, 1], ["mex", "1982.8", "멕시코 통보", 0, 2, "warn"]], [["record", "tight"], ["tight", "mex"]], ["tight", "mex"]),
    takeaway: "**통화 긴축** 뒤 **멕시코 통보**가 위기를 드러냈다",
    narration: "1945년에 시작한 시간표에서 1979년 10월 연방준비제도의 통화 긴축이 있었고, 1982년 8월 멕시코 통보로 위기가 본격화했다. 이것은 순서일 뿐 단일 원인은 아니다.",
    mentions: ["1945", "통화 긴축", "멕시코 통보"],
  },
  {
    label: "비교",
    title: "같은 충격이 나라마다 다른 결과를 냈다",
    subtitle: "9절 · 산유국과 비산유국",
    diagram: draw("석유 충격", [["exporter", "산유국", "외화 흑자", 1, 0], ["importer", "비산유국", "수입비 부담", 1, 1]], [["record", "exporter"], ["record", "importer"]], ["exporter", "importer"]),
    takeaway: "**산유국**과 **비산유국**의 결과는 정책·제도로도 갈렸다",
    narration: "석유 충격은 산유국에는 외화 흑자, 비산유국에는 수입비 부담이었지만, 그 뒤의 결과는 자원과 정책, 제도에 따라서도 달랐다.",
    mentions: ["석유 충격", "산유국", "비산유국"],
  },
  {
    label: "한계",
    title: "원인도 처방도 하나가 아니다",
    subtitle: "10절 · 범위 긋기",
    diagram: draw("외채 130", [["home", "국내 선택", "사업·부패·환율", 0, 1], ["abroad", "외부 조건", "유가·금리·대출", 1, 1]], [["record", "home"], ["record", "abroad"]], ["home", "abroad"]),
    takeaway: "**국내 선택**과 **외부 조건**이 함께 결과를 바꿨다",
    narration: "외채 130이라는 숫자 하나로는 지속 가능성을 가릴 수 없다. 국내 선택과 외부 조건을 함께 봐야 한다.",
    mentions: ["외채 130", "국내 선택", "외부 조건"],
  },
];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-do-art",
  tag: "석유와 외채",
  question: "석유 값이 뛰면 30은 어디서?",
  scenes,
};
