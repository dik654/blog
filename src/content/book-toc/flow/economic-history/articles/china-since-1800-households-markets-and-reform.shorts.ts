// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names,
// 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: economic-history/china-since-1800-households-markets-and-reform.
 * 장 그림(3장 아시아의 투자)의 "중국 농가" 칸(222,25)을 확대한다. 주인공은 장 층과 같은 "기록 한 줄"(C0·R0)이다.
 * 100·60·40·10·50은 글의 설명용 가정이고(110은 100+10), 연도는 본문이 소개한 값 그대로다.
 */
const ZOOM = { path: ["3권 경제사", "아시아의 투자", "정해진 몫을 내고 더 거둔 10을 남긴다"], origin: { x: 222, y: 25 } } as const;
type Cell = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 기록 한 줄에서 시작해 s1→s2→s3→s4로 읽는다. link가 false면 나란히 놓인 항목이라 화살표를 긋지 않는다. */
function draw(record: string, cells: readonly Cell[], link = true) {
  const nodes: ShortNode[] = [{ id: "record", label: "기록 한 줄", role: record, x: C[0], y: R[0], tone: "accent" }];
  cells.forEach(([label, role, tone], i) => nodes.push({ ...SLOTS[i], label, role, tone: tone ?? "base" }));
  const ids = ["record", ...cells.map((_, i) => SLOTS[i].id)];
  return {
    nodes,
    edges: ids.slice(1).map((to, i) => ({ from: ids[i], to, ...(link || i === 0 ? {} : { dir: "none" as const }) })),
    pulses: [{ from: "record", to: "s1", kind: "request" as const }],
    zoom: ZOOM,
    highlight: [ids[ids.length - 1]],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-cn-art",
  tag: "중국 농가",
  question: "남는 몫은 어디로 이어졌나?",
  scenes: [
    { label: "몫", title: "더 거둔 10을 남기면 무엇이 달라질까", subtitle: "(가정) 수확 110자루", diagram: draw("수확 110 (가정)", [["납부 60", "그대로"], ["농가의 몫", "40 → 50", "store"]]), takeaway: "**농가의 몫**이 40에서 50으로 는다", narration: "(가정) 수확이 110자루가 되고 납부 60이 그대로면 농가의 몫은 50자루다. 이 몫의 주인이 다음 선택을 바꾼다.", mentions: ["납부 60", "농가의 몫"] },
    { label: "네 칸", title: "생산량 하나를 네 칸으로 나눈다", subtitle: "권리·납부·몫·가격", diagram: draw("네 칸 기록", [["사용권", "일정 기간"], ["내는 몫", "국가·집단"], ["남길 몫", "가족"], ["시장 가격", "따로 기록"]], false), takeaway: "**사용권**과 **시장 가격**은 생산량과 다른 칸이다", narration: "토지 사용권, 내는 몫, 남길 몫, 시장 가격을 따로 적는다.", mentions: ["사용권", "내는 몫", "남길 몫", "시장 가격"] },
    { label: "계산", title: "의무가 같아도 추가분의 주인이 유인을 만든다", subtitle: "(가정) 100 → 110", diagram: draw("(가정) 장부", [["기본 잔여", "100−60=40"], ["추가 생산", "+10", "store"], ["새 잔여", "50", "accent"]]), takeaway: "**새 잔여**는 40에 10을 더한 50이다", narration: "(가정) 기본 잔여 40에 가족이 남기는 추가 생산 10을 더하면 새 잔여는 50이다. 다른 조건은 고정했다.", mentions: ["기본 잔여", "추가 생산", "새 잔여"] },
    { label: "긴 흐름", title: "권리와 거래는 긴 시간 여러 번 바뀌었다", subtitle: "19세기부터", diagram: draw("권리의 변화", [["19세기", "전쟁·개항"], ["20세기 중엽", "개혁·집단화"], ["1978년 뒤", "단계적 실험", "store"]]), takeaway: "**1978년 뒤**의 실험 앞에 긴 역사가 있다", narration: "19세기의 전쟁과 개항, 20세기 중엽의 토지 개혁과 집단화를 거쳐 1978년 뒤의 실험이 이어진다.", mentions: ["19세기", "20세기 중엽", "1978년 뒤"] },
    { label: "순서", title: "민영화 한 번이 아니라 옆에 붙여 넓혔다", subtitle: "점진적 개혁", diagram: draw("개혁의 순서", [["기존 의무", "그대로"], ["새 거래", "옆에 허용"], ["지방 시험", "좁게 먼저"], ["갈린 기회", "호구·지역 차", "warn"]]), takeaway: "**지방 시험**으로 넓혔지만 **갈린 기회**가 남았다", narration: "기존 의무를 두고 새 거래를 허용하며 지방 시험을 넓혔다. 이익과 비용은 고르지 않아 갈린 기회가 생겼다.", mentions: ["기존 의무", "새 거래", "지방 시험", "갈린 기회"] },
    { label: "이름", title: "세 가지 방식에 이름을 붙인다", subtitle: "표준 용어", diagram: draw("용어로 적기", [["가구 책임제", "의무 뒤 처분"], ["이중 경로", "계획+시장"], ["경제특구", "지역 한정", "store"]], false), takeaway: "**가구 책임제**·**이중 경로**·**경제특구**는 서로 다르다", narration: "가구 책임제는 의무 뒤의 처분, 이중 경로는 두 거래의 병존, 경제특구는 지역 한정 시험을 가리킨다.", mentions: ["가구 책임제", "이중 경로", "경제특구"] },
    { label: "고리", title: "남은 10에서 공장과 재정까지 고리를 잇는다", subtitle: "가능성과 제한", diagram: draw("10의 다음 길", [["농가의 처분", "소비·저축"], ["향진·도시", "수요·인력"], ["특구 수출", "주문→외화"], ["지방 재정", "세입·부채", "warn"]]), takeaway: "**지방 재정**에는 세입과 부채가 함께 붙는다", narration: "농가의 처분이 달라지고 향진·도시 공장에 인력과 자금이 간다. 특구 수출과 지방 재정도 성장의 고리다.", mentions: ["농가의 처분", "향진·도시", "특구 수출", "지방 재정"] },
    { label: "연표", title: "연표로 대 보면 제도가 차례로 겹친다", subtitle: "Hofman 2018 연표", diagram: draw("연표 대조", [["1976", "비공식 시작", "muted"], ["1978·1979", "3중전회·용인"], ["1980", "첫 네 특구"], ["1984~1987", "국유기업 개혁", "store"]]), takeaway: "**1976**의 비공식 시작이 공식 용인보다 앞선다", narration: "연표의 첫 항목은 1976년의 비공식 시작이고, 1978·1979년 결정과 용인, 1980년 특구, 1984~1987년 개혁이 이어진다.", mentions: ["1976", "1978·1979", "1980", "1984~1987"] },
    { label: "질문", title: "성장률 옆에 다른 질문을 놓는다", subtitle: "LSE 과정", diagram: draw("LSE의 질문", [["지리·국가", "제도·문화"], ["젠더", "무급 돌봄"], ["이주·교육", "누구의 기회"], ["무역·재난", "함께 비교"]], false), takeaway: "**젠더**와 **이주·교육**도 경제사의 질문이다", narration: "지리·국가, 젠더, 이주·교육, 무역·재난을 따로 묻는다.", mentions: ["지리·국가", "젠더", "이주·교육", "무역·재난"] },
    { label: "한계", title: "국가 평균 아래에서 선택지는 갈린다", subtitle: "한 고리로 끝내지 않기", diagram: draw("남은 빈칸", [["연해·내륙", "다른 선택지"], ["노동자", "국유·이주"], ["마을", "사용권·수용"], ["국가 평균", "분포 안 보임", "warn"]], false), takeaway: "**국가 평균**은 누구의 선택지였는지 말해 주지 않는다", narration: "연해·내륙, 국유와 이주 노동자, 사용권을 지킨 마을과 수용을 겪은 마을은 달랐다. 국가 평균은 이를 가린다.", mentions: ["연해·내륙", "노동자", "마을", "국가 평균"] },
  ],
};
