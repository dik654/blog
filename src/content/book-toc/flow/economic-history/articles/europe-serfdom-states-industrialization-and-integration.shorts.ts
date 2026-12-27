// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec, ShortNode, ShortScene, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림. 7장 토지와 노동 그림의 "유럽의 농가" 칸(222, 99)을 확대한다.
 * 주인공은 "기록 한 줄"이고 생산·잔여 숫자는 글의 설명용 가정이다.
 */
type Box = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortTone];
const path = ["3권 경제사", "토지와 노동", "생산이 늘어도 현금으로 낼 돈이 더 크면"];

const rec = (role: string): Box => ["record", "기록 한 줄", role, 0, 0, "accent"];
const left = (role: string): Box => ["left", "남는 몫", role, 0, 1];
const rural = (role: string): Box => ["rural", "농촌", role, 1, 0];
const state = (role: string): Box => ["state", "도시·국가", role, 1, 1];
const industry: Box = ["industry", "산업화", "지역별 시점", 1, 2];
const union: Box = ["union", "관세동맹", "1834 발효", 0, 2];
const war: Box = ["war", "전쟁 비용", "징병·부채", 0, 3, "warn"];
const converge: Box = ["converge", "불균등 수렴", "속도 차이", 1, 3];

function scene(
  [label, title, subtitle]: readonly [string, string, string],
  boxes: readonly Box[],
  links: readonly (readonly [string, string])[],
  fresh: readonly string[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
): ShortScene {
  const nodes = boxes.map(([id, name, role, col, row, tone]): ShortNode => ({
    id, label: name, role, x: C[col], y: R[row], tone: tone ?? (fresh.includes(id) ? "accent" : "base"),
  }));
  const last = links.at(-1);
  return {
    label, title, subtitle,
    diagram: {
      zoom: { path, origin: { x: 222, y: 99 } },
      nodes,
      edges: links.map(([from, to]) => ({ from, to })),
      pulses: last ? [{ from: last[0], to: last[1], kind: "payload" }] : [],
      highlight: fresh,
    },
    takeaway, narration, mentions,
  };
}

const first = [["record", "left"]] as const;
const two = [...first, ["record", "rural"], ["rural", "state"]] as const;
const picture = [...two, ["state", "industry"], ["industry", "union"]] as const;
const need = [...picture, ["union", "war"]] as const;
const named = [...need, ["war", "converge"]] as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-eu-art",
  tag: "유럽의 농가",
  question: "남는 몫은 왜 달랐을까?",
  scenes: [
    scene(["남는 몫", "같은 수확에서 남는 몫을 본다", "(가정) 수확 100"],
      [rec("수확 100"), left("20")], first, ["left"],
      "**남는 몫**은 뺄 것이 정한다",
      "(가정) 수확 100을 적은 기록 한 줄을 따라간다. 의무와 세금, 종자와 생계를 빼면 남는 몫은 20이다.", ["기록 한 줄", "남는 몫", "수확 100"]),
    scene(["네 칸", "기록의 바깥을 나눠 본다", "농촌과 도시·국가"],
      [rec("수확 100"), left("20"), rural("의무"), state("전쟁 세금")], two, ["rural", "state"],
      "**농촌**과 **도시·국가**를 함께 본다",
      "농촌의 의무와 도시의 규칙, 전쟁 세금과 산업 자본은 지역마다 다른 순서로 얽혔다. 먼저 농촌과 도시·국가가 놓인다.", ["농촌", "도시·국가"]),
    scene(["두 장부", "생산이 늘고 남는 몫은 준다", "(가정) 생산 110"],
      [rec("생산 110"), left("20 → 15"), rural("의무"), state("전쟁 세금")], two, ["left"],
      "**생산 110**에서 15만 남는다",
      "(가정) 시장 장부의 생산 110에서 임대료와 세금, 투입비와 생계를 빼면 남는 몫은 15다.", ["생산 110", "남는 몫"]),
    scene(["겹친 그림", "산업과 시장 통합은 시차를 둔다", "19세기"],
      [rec("생산 110"), left("20 → 15"), rural("의무"), state("경쟁"), industry, union], picture, ["industry", "union"],
      "**산업화**의 시계는 하나가 아니다",
      "산업화의 시점은 지역마다 달랐다. 독일 관세동맹은 1834년에 발효한 뒤에도 차례로 넓어졌다.", ["산업화", "관세동맹"]),
    scene(["비용", "경쟁 설명에 비용을 더한다", "전쟁과 배제"],
      [rec("생산 110"), left("20 → 15"), rural("의무"), state("경쟁"), industry, union, war], need, ["war"],
      "**전쟁 비용**도 경쟁의 일부다",
      "국가 경쟁은 개선 압력이 될 수 있지만 징병과 부채 같은 전쟁 비용도 낳았다.", ["전쟁 비용"]),
    scene(["세 이름", "차이를 견줄 이름을 붙인다", "비교 도구 세 가지"],
      [rec("생산 110"), left("20 → 15"), rural("의무 지역차"), state("재정 경쟁"), industry, union, war, converge], named, ["converge"],
      "**불균등 수렴**까지 이름이 셋이다",
      "농촌의 의무 지역차, 재정 경쟁, 그리고 소득과 자산이 다른 속도로 움직이는 불균등 수렴이다.", ["의무 지역차", "재정 경쟁", "불균등 수렴"]),
    scene(["현금의 길", "농가의 현금이 공장까지 간다", "세금·국채·투자"],
      [rec("현금 납부"), left("20 → 15"), rural("시장 판매"), state("국채 발행"), industry, union, war, converge], named, ["rural", "state"],
      "**시장 판매**가 국채와 투자로 이어진다",
      "농가가 현금을 내려고 시장 판매를 늘리면 국가는 세원으로 국채 발행을 하고 은행과 상인은 자금을 공장에도 보낸다.", ["시장 판매", "국채 발행"]),
    scene(["강의 범위", "무엇을 함께 물을지 정한다", "LSE EH314"],
      [rec("질문 범위"), rural("봉건제"), state("국가·의회"), ["course", "LSE EH314", "2026/27", 1, 2]], [["record", "rural"], ["rural", "state"], ["state", "course"]], ["course"],
      "**LSE EH314**는 범위를 준다",
      "LSE EH314는 봉건제와 국가·의회를 같은 질문으로 묶는다. 효과를 직접 잰 연구는 아니다.", ["LSE EH314", "봉건제", "국가·의회"]),
    scene(["금융 비교", "화폐와 금융의 길도 여럿이다", "LSE EH204"],
      [rec("질문 범위"), rural("봉건제"), state("국가·의회"), ["course", "LSE EH314", "2026/27", 1, 2], ["money", "LSE EH204", "800년~현대", 0, 2]], [["record", "rural"], ["rural", "state"], ["state", "course"], ["course", "money"]], ["money"],
      "**LSE EH204**는 여러 길을 견준다",
      "LSE EH204는 800년부터 현대까지 여러 나라의 통화와 은행, 위기를 비교한다.", ["LSE EH204"]),
    scene(["한계", "평균 하나로 닫지 않는다", "지역별 자료"],
      [rec("생산 110"), left("20 → 15"), ["average", "평균 소득", "차이를 가림", 1, 0, "warn"], ["village", "마을 자료", "장부·법원", 1, 1]], [["record", "left"], ["record", "average"], ["average", "village"]], ["average", "village"],
      "**마을 자료**로 다시 확인한다",
      "(가정) 생산 110의 장부는 실제 지대가 아니다. 평균 소득 대신 마을 자료로 지역의 생활을 확인해야 한다.", ["평균 소득", "마을 자료", "생산 110"]),
  ],
};
