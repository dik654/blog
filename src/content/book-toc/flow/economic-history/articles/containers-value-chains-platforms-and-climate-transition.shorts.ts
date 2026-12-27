// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names,
// 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: economic-history/containers-value-chains-platforms-and-climate-transition.
 * 장 그림(물가와 운송)의 "운송과 보험" 칸(C1·R1)을 확대한다. 주인공은 장 층과 같은 "기록 한 줄"(C0·R0)이다.
 * 판매가 100과 운송·보험 8→16은 글의 설명용 가정이고, 연도와 자료 범위는 본문 값 그대로다.
 */
const ZOOM = { path: ["3권 경제사", "물가와 운송", "더 든 운송비 8은 누가 떠안을까"], origin: { x: 222, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REC = (role: string): ShortNode => N("record", "기록 한 줄", role, C[0], R[0], "accent");

const pair = (a: ShortNode, b: ShortNode, edges: readonly ShortEdge[], role: string) => ({ nodes: [REC(role), a, b], edges, zoom: ZOOM, highlight: [a.id, b.id] });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-cv-art",
  tag: "운송과 보험",
  question: "상품값 100은 누구 몫?",
  scenes: [
    {
      label: "가격",
      title: "가격은 하나, 몫은 여럿",
      subtitle: "(가정) 온라인 제품 100",
      diagram: pair(N("many", "여러 나라·기업", "몫과 통제권", C[1], R[0]), N("book", "상품 장부", "비용을 나눠 적음", C[0], R[1], "store"), [{ from: "record", to: "many" }, { from: "record", to: "book" }], "판매가 100"),
      takeaway: "**상품 장부** 하나에 **여러 나라·기업**의 몫이 있다",
      narration: "(가정) 온라인에서 100에 산 제품의 상품 장부에는 여러 나라·기업이 서로 다른 몫과 통제권을 갖고 들어 있다.",
      mentions: ["상품 장부", "여러 나라·기업"],
    },
    {
      label: "흐름",
      title: "다섯 흐름은 방향이 서로 다르다",
      subtitle: "상자 하나의 도착",
      diagram: pair(N("three", "물건·돈·정보", "가는 방향이 다름", C[1], R[0]), N("two", "위험·탄소", "밖에 남기도 함", C[1], R[1], "warn"), [{ from: "record", to: "three" }, { from: "three", to: "two", dir: "none" }], "상자 하나"),
      takeaway: "**위험·탄소**는 나뉘어도 사라지지 않을 수 있다",
      narration: "물건·돈·정보는 서로 다른 방향으로 움직인다. 위험·탄소는 여러 곳에 배분되거나 가격 밖의 사람에게 남을 수 있다.",
      mentions: ["물건·돈·정보", "위험·탄소"],
    },
    {
      label: "계산",
      title: "운송·보험만 8에서 16이 되면",
      subtitle: "(가정) 다른 몫은 그대로",
      diagram: pair(N("freight", "운송·보험", "8 → 16", C[0], R[1], "warn"), N("total", "총비용", "100 → 108", C[1], R[1], "accent"), [{ from: "freight", to: "total" }], "(가정) 여섯 몫"),
      takeaway: "**총비용**이 108이 되어 누군가 8을 더 진다",
      narration: "(가정) 운송·보험이 8에서 16이 되면 총비용은 108이다. 판매가를 지키면 누군가의 몫이 줄고, 올리면 소비자가 부담한다.",
      mentions: ["운송·보험", "총비용"],
    },
    {
      label: "시기",
      title: "상자 58개에서 긴 사슬로",
      subtitle: "1956년 4월 26일부터",
      diagram: pair(N("box", "컨테이너 58개", "뉴어크→휴스턴", C[1], R[0], "store"), N("chain", "긴 생산 사슬", "1990년대 이후", C[1], R[1], "accent"), [{ from: "record", to: "box" }, { from: "box", to: "chain" }], "1956년의 출항"),
      takeaway: "**컨테이너 58개** 뒤에 **긴 생산 사슬**이 자랐다",
      narration: "1956년 컨테이너 58개가 배에 실렸고, 표준과 통신비 하락이 겹친 1990년대 이후 긴 생산 사슬이 빠르게 커졌다.",
      mentions: ["컨테이너 58개", "긴 생산 사슬"],
    },
    {
      label: "약점",
      title: "싼 만큼 버틸 여유는 줄 수 있다",
      subtitle: "평균비용에 가려진 것",
      diagram: pair(N("one", "한 지역 생산", "대체가 어려움", C[0], R[1], "warn"), N("stock", "적은 재고", "버틸 시간 짧음", C[1], R[1], "warn"), [{ from: "record", to: "one" }, { from: "record", to: "stock" }], "낮은 평균비용"),
      takeaway: "**적은 재고**는 자금을 아끼고 시간을 줄인다",
      narration: "한 지역 생산은 단가를 낮출 수 있지만 충격 때 대체가 어렵다. 적은 재고는 평소 자금을 아끼지만 지연을 버틸 시간이 짧다.",
      mentions: ["한 지역 생산", "적은 재고"],
    },
    {
      label: "이름",
      title: "세 변화에 이름을 붙인다",
      subtitle: "운송·생산·중개",
      diagram: pair(N("std", "표준과 분절", "상자와 생산 단계", C[1], R[0], "store"), N("shift", "비용 이전", "판매자·노동자로", C[1], R[1], "warn"), [{ from: "record", to: "std" }, { from: "std", to: "shift", dir: "none" }], "세 개념"),
      takeaway: "플랫폼의 **비용 이전**은 수수료만으로 안 보인다",
      narration: "컨테이너 표준과 분절은 상자를 옮기고 생산 단계를 나누는 말이다. 비용 이전은 플랫폼이 비용 일부를 판매자나 노동자에게 넘기는 구조다.",
      mentions: ["표준과 분절", "비용 이전"],
    },
    {
      label: "번짐",
      title: "막힌 항로가 여러 장부로 번진다",
      subtitle: "지연과 대응",
      diagram: pair(N("late", "부품 지연", "라인이 멈출 수도", C[1], R[0], "warn"), N("plan", "우회·재고", "맞바꿈이 생김", C[1], R[1], "store"), [{ from: "record", to: "late" }, { from: "late", to: "plan" }], "항로 막힘"),
      takeaway: "**우회·재고**는 시간과 비용을 맞바꾼다",
      narration: "항로가 막히면 부품 지연이 생긴다. 우회·재고 같은 대응은 시간이나 회복력을 얻는 대신 연료·배출이나 비용을 늘릴 수 있다.",
      mentions: ["부품 지연", "우회·재고"],
    },
    {
      label: "세계은행",
      title: "가치사슬은 커졌고 2008년 뒤 멈칫했다",
      subtitle: "2020 세계개발보고서",
      diagram: pair(N("half", "무역의 절반", "거의 절반이라 정리", C[1], R[0], "store"), N("flat", "2008년 뒤", "확대 정체", C[1], R[1], "warn"), [{ from: "record", to: "half" }, { from: "half", to: "flat" }], "세계은행 보고서"),
      takeaway: "**2008년 뒤**에는 가치사슬 확대가 정체됐다",
      narration: "세계은행은 가치사슬이 세계 무역의 절반에 가깝다고 정리한다. 2008년 뒤에는 확대가 정체됐다.",
      mentions: ["세계은행", "2008년 뒤"],
    },
    {
      label: "세 자료",
      title: "가격 장부 밖의 비용을 대 본다",
      subtitle: "해운·노동·기후",
      diagram: pair(N("sea", "UNCTAD", "항로 병목", C[1], R[0], "store"), N("two", "ILO·IPCC", "노동·산업 감축", C[1], R[1], "store"), [{ from: "record", to: "sea" }, { from: "record", to: "two" }], "세 가지 자료"),
      takeaway: "**UNCTAD**와 **ILO·IPCC**는 다른 비용을 본다",
      narration: "UNCTAD는 해운 병목을, ILO·IPCC는 플랫폼 노동과 산업 감축을 다룬다.",
      mentions: ["UNCTAD", "ILO·IPCC"],
    },
    {
      label: "한계",
      title: "누가 먼저 내고 누가 끝내 지나",
      subtitle: "따로 추적할 것",
      diagram: pair(N("first", "먼저 내는 쪽", "납부", C[0], R[1]), N("last", "끝내 지는 쪽", "임금·가격·세금", C[1], R[1], "warn"), [{ from: "first", to: "last" }], "판매가 100의 몫"),
      takeaway: "**먼저 내는 쪽**과 **끝내 지는 쪽**은 다를 수 있다",
      narration: "비용을 먼저 내는 쪽과 임금·가격·세금을 거쳐 끝내 지는 쪽을 따로 보고, 배출과 재난 손실이 어디에 쌓이는지도 추적한다.",
      mentions: ["먼저 내는 쪽", "끝내 지는 쪽"],
    },
  ],
};
