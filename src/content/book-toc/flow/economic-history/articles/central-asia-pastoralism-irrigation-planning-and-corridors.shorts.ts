// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortDiagram, ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: economic-history/central-asia-pastoralism-irrigation-planning-and-corridors.
 * 장 그림(8장 교역과 생계)의 "중앙아시아" 칸(222,99)을 확대한다. 주인공은 "기록 한 줄"이다.
 * 물 100·70의 배분은 글의 설명용 가정이고 나머지 값은 글에 있는 것만 쓴다.
 */
const ZOOM = { path: ["3권 경제사", "교역과 생계", "중앙아시아"], origin: { x: 222, y: 99 } } as const;

type Cell = readonly [label: string, role: string, tone?: ShortNode["tone"]];

function draw(note: string, left: Cell, right: Cell, link: "flow" | "pair" = "flow"): ShortDiagram {
  const node = (id: string, [label, role, tone]: Cell, x: number, y: number): ShortNode => ({ id, label, role, x, y, tone: tone ?? "base" });
  return {
    nodes: [node("record", ["기록 한 줄", note, "accent"], C[0], R[0]), node("a", left, C[0], R[1]), node("b", right, C[1], R[1])],
    edges: [{ from: "record", to: "a", dir: "none" }, link === "flow" ? { from: "a", to: "b" } : { from: "a", to: "b", dir: "none" }],
    pulses: [{ from: "record", to: "a", kind: "request" }, ...(link === "flow" ? [{ from: "a", to: "b", kind: "payload" as const, delay: 0.32 }] : [])],
    highlight: ["a", "b"],
    zoom: ZOOM,
  };
}

function scene(label: string, title: string, subtitle: string, diagram: ShortDiagram, takeaway: string, narration: string, mentions: readonly string[]): ShortScene {
  return { label, title, subtitle, diagram, takeaway, narration, mentions };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-ca-art",
  tag: "중앙아시아",
  question: "줄어든 물은 누구 몫일까?",
  scenes: [
    scene("물 100", "물 100을 면화와 나머지가 나눈다", "1절 · 물 장부 (가정)",
      draw("물 100 → 70", ["면화", "60"], ["나머지", "식량 25·생활 15"], "pair"),
      "**면화**에 60을 쓰면 **나머지** 몫은 40이다",
      "(가정) 기록 한 줄에 물 100이 적혀 있다. 면화가 60을 쓰고, 나머지는 식량 25와 생활·생태 15다. 총량이 70이 되면 이 몫이 함께 바뀐다.",
      ["기록 한 줄", "면화", "나머지"]),
    scene("권리", "목초를 옮겨 쓰는 권리와 생산 할당", "2절 · 나눠 볼 것",
      draw("무엇이 움직이나", ["목초 이동권", "계절 따라"], ["생산 할당", "철도·국경"], "pair"),
      "**목초 이동권**과 **생산 할당**을 따로 본다",
      "초원에서는 계절 따라 물과 풀을 옮겨 쓰는 목초 이동권이 중요하다. 러시아 제국과 소련은 철도·국경과 생산 할당을 새로 정했다.",
      ["목초 이동권", "생산 할당"]),
    scene("물 70", "면화에 55를 먼저 주면 남는 것은 15", "3절 · 두 장부 (가정)",
      draw("총량 70", ["면화 55", "5만 줄어듦"], ["남은 15", "식량 10·생활 5"]),
      "**남은 15**가 식량과 생활·생태의 전부다",
      "(가정) 총량 70에서 면화 55를 먼저 떼면 남은 15를 식량 10과 가정·생태계 5로 나눈다. 면화 밖의 몫은 40에서 15로 25 줄었다.",
      ["총량 70", "면화 55", "남은 15"]),
    scene("긴 흐름", "교역 연결의 방향이 시대마다 바뀐다", "4절 · 긴 시간",
      draw("교역의 방향", ["제국·소련", "북쪽 철도"], ["독립 뒤", "새 회랑"]),
      "**제국·소련**의 북쪽 철도 뒤에 새 회랑이 온다",
      "16세기 이후 해상무역이 커졌고, 제국·소련 시기에는 북쪽 중심 철도가 강해졌다. 독립 뒤에는 중국·유럽·카스피해를 잇는 새 회랑이 생긴다.",
      ["제국·소련", "독립 뒤", "새 회랑"]),
    scene("두 장부", "산출과 생활비용은 따로 적는다", "5절 · 성과표",
      draw("무엇을 셌나", ["산출 장부", "면화·전력·광물"], ["생활 장부", "물·건강·이동"], "pair"),
      "**산출 장부**만으로 **생활 장부**를 알 수 없다",
      "산출 장부에는 면화·전력·광물이 오른다. 하류 주민이 겪은 염분·먼지·질병은 생활 장부에 따로 적어야 보인다.",
      ["산출 장부", "생활 장부"]),
    scene("이름", "보완, 외부비용, 회랑 의존", "6절 · 세 도구",
      draw("세 가지 이름", ["보완·외부비용", "목축·계획 할당"], ["회랑 의존", "여러 국경"], "pair"),
      "**보완·외부비용**과 **회랑 의존**으로 읽는다",
      "목축·관개 보완성과 계획 할당의 외부비용은 보완·외부비용 칸에, 여러 국경을 거치는 내륙 회랑 의존은 회랑 의존 칸에 둔다.",
      ["보완·외부비용", "회랑 의존"]),
    scene("외화", "수출과 송금이 예산으로 간다", "7절 · 외화의 길",
      draw("물에서 외화로", ["수출·송금", "면화·에너지"], ["국가 예산", "수입을 나눔"]),
      "**수출·송금**의 수입이 **국가 예산**에 닿는다",
      "면화와 곡물은 철도로, 에너지는 파이프라인으로 나간다. 수출·송금의 수입은 여러 손을 거쳐 국가 예산과 세수에 닿는다.",
      ["수출·송금", "국가 예산"]),
    scene("원문", "세계은행은 관개 확대와 아랄해를 함께 적는다", "8절 · 2004 보고서",
      draw("원문 대조", ["세계은행", "관개 면적 확대"], ["아랄해", "면적 50% 감소"]),
      "**세계은행** 요약은 생산과 **아랄해** 비용을 함께 적는다",
      "세계은행 2004년 보고서 Box 1은 1970~1989년 관개 확대를 적는다. 강물 대부분이 관개로 가며 아랄해 면적이 50% 줄었다고 쓴다.",
      ["세계은행", "아랄해"]),
    scene("교역축", "ADB는 시기별 교역축을 나눠 본다", "9절 · ADB 연구",
      draw("교역축 대조", ["ADB 연구", "1500년 이후"], ["문전 비용", "통관·환적"], "pair"),
      "**ADB 연구**의 노선과 **문전 비용**은 따로 본다",
      "ADB 연구는 1500년 이후 해상 우위, 북향 연결, 새 회랑을 한 연표에 둔다. 새 선로가 있어도 문전 비용은 통관과 환적에 달려 있다.",
      ["ADB 연구", "문전 비용"]),
    scene("남은 것", "다섯 공화국은 제약이 서로 다르다", "10절 · 한계",
      draw("남은 질문", ["다섯 나라", "서로 다른 제약"], ["실제 권리", "자료로 확인"], "pair"),
      "**다섯 나라**의 **실제 권리**는 장부 밖에 남는다",
      "다섯 나라의 초원·산악·오아시스는 제약이 다르다. 물 100의 장부는 협상 주체와 생태계의 실제 권리를 대신하지 않는다.",
      ["다섯 나라", "실제 권리"]),
  ],
};
