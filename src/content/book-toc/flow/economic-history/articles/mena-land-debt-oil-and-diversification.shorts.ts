// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: economic-history/mena-land-debt-oil-and-diversification.
 * 장 그림(4장 수출과 세금)의 "산유국의 수입" 칸(222,99)을 확대한다. 주인공은 장 층과 같은 "기록 한 줄"(C0·R0)이다.
 * 100·30·10·60·70 장부는 글의 설명용 가정이고, 연대와 1.80달러는 본문 값 그대로다.
 */
const ZOOM = { path: ["3권 경제사", "수출과 세금", "석유를 판 돈에서 정부 몫을 다시 센다"], origin: { x: 222, y: 99 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-mena-art",
  tag: "산유국의 수입",
  question: "석유 100은 다 정부 돈일까?",
  scenes: [
    {
      label: "출발",
      title: "석유를 판 돈에서 정부 몫을 다시 센다",
      subtitle: "1절 · (가정) 판매액 100",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "정부 몫 60", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "석유 판매액", role: "100", x: C[1], y: R[0], tone: "accent" },
          { id: "n2", label: "정부 가용액", role: "30·10 뺌", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }], zoom: ZOOM,
        highlight: ["n1", "n2"],
      },
      takeaway: "**석유 판매액** 100이 다 정부 돈은 아니다",
      narration: "(가정) 석유 판매액 100에서 생산·기업의 몫 30과 부채 상환 10을 빼면 정부 가용액은 60이다.",
      mentions: ["석유 판매액", "정부 가용액"],
    },
    {
      label: "갈래",
      title: "생산 가치는 여러 주머니로 갈린다",
      subtitle: "2절 · 네 가지 숫자",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "생산 가치 100", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "기업 몫", role: "비용과 이윤", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "국가 수입", role: "세금·로열티", x: C[1], y: R[1], tone: "accent" },
          { id: "n3", label: "가구 생활", role: "임금·보조금", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }], zoom: ZOOM,
        highlight: ["n2", "n3"],
      },
      takeaway: "**국가 수입**은 가구 생활과 같은 숫자가 아니다",
      narration: "생산 가치에서 기업 몫을 뺀 국가 수입이 임금과 보조금이 되어야 가구 생활에 닿는다.",
      mentions: ["국가 수입", "기업 몫", "가구 생활"],
    },
    {
      label: "충격",
      title: "가격이 30 내리면 가용액은 절반",
      subtitle: "3절 · (가정) 70으로",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "판매 70", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "석유 판매액", role: "100 → 70", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "정부 가용액", role: "60 → 30", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "부족", role: "지출 60에 30", x: C[0], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }], zoom: ZOOM,
        highlight: ["n3"],
      },
      takeaway: "**정부 가용액**이 30이면 **부족** 30이 난다",
      narration: "(가정) 판매가 70으로 줄고 30과 10이 그대로면 정부 가용액은 30이다. 지출 60에 비해 부족 30이 생긴다.",
      mentions: ["정부 가용액", "부족"],
    },
    {
      label: "과거",
      title: "석유보다 먼저 빚과 통제가 있었다",
      subtitle: "4절 · 19세기부터",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "긴 시간의 장부", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "토지·조세", role: "19세기 개혁", x: C[1], y: R[0], tone: "accent" },
          { id: "n2", label: "외채", role: "1876·1881", x: C[1], y: R[1], tone: "accent" },
          { id: "n3", label: "석유·OPEC", role: "국가 몫 증가", x: C[0], y: R[1], tone: "base" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }], zoom: ZOOM,
        highlight: ["n1", "n2"],
      },
      takeaway: "**외채** 통제 뒤에 석유 계약이 겹쳤다",
      narration: "토지·조세 개혁과 외채 통제가 먼저 있었고, 뒤에 석유·OPEC을 거치며 국가 몫이 커졌다.",
      mentions: ["토지·조세", "외채", "석유·OPEC"],
    },
    {
      label: "계약",
      title: "양이 같아도 돌아오는 몫은 다르다",
      subtitle: "5절 · 계약과 예산",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "같은 매장량", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "계약·회계", role: "몫이 갈림", x: C[1], y: R[0], tone: "accent" },
          { id: "n2", label: "예산 공개", role: "주민 몫", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "국부펀드", role: "다른 지갑", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }], zoom: ZOOM,
        highlight: ["n1", "n3"],
      },
      takeaway: "**계약·회계**가 다르면 주민 몫도 다르다",
      narration: "매장량이 같아도 계약·회계와 예산 공개에 따라 주민에게 가는 몫이 다르고, 국부펀드는 올해 예산과 다른 지갑이다.",
      mentions: ["계약·회계", "예산 공개", "국부펀드"],
    },
    {
      label: "이름",
      title: "세 이름이 장부의 길을 가리킨다",
      subtitle: "6절 · 양허·연결·다각화",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "세 이름", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "석유 양허", role: "캘 권리", x: C[1], y: R[0], tone: "accent" },
          { id: "n2", label: "재정 연결", role: "값에서 예산", x: C[1], y: R[1], tone: "accent" },
          { id: "n3", label: "다각화", role: "원천 넓히기", x: C[0], y: R[1], tone: "base" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }], zoom: ZOOM,
        highlight: ["n1", "n2"],
      },
      takeaway: "**석유 양허**·**재정 연결**·**다각화**를 갈라 둔다",
      narration: "석유 양허는 캘 권리를 주는 계약이고, 재정 연결은 값이 예산에 닿는 길이며, 다각화는 원천을 넓히는 일이다.",
      mentions: ["석유 양허", "재정 연결", "다각화"],
    },
    {
      label: "흐름",
      title: "쓴 돈이 국내에만 남지 않는다",
      subtitle: "7절 · 송금과 해외자산",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "정부 수입 60", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "임금·장비", role: "발주 20", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "송금", role: "가족에게", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "해외자산", role: "미래 청구권", x: C[0], y: R[1], tone: "accent" },
          { id: "n4", label: "수입국 대출", role: "다른 나라 부채", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }],
        pulses: [{ from: "n3", to: "n4", kind: "payload" }], zoom: ZOOM,
        highlight: ["n3", "n4"],
      },
      takeaway: "**해외자산**이 다른 나라의 대출이 된다",
      narration: "발주한 돈은 임금·장비로 갈리고 일부는 송금된다. 해외자산에 쌓인 달러는 수입국 대출로 돌아간다.",
      mentions: ["해외자산", "수입국 대출", "송금", "임금·장비"],
    },
    {
      label: "시선",
      title: "국가 장부 밖의 사람을 묻는다",
      subtitle: "8절 · LSE 과정",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "석유 장부", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "토지·노동", role: "법적 권리", x: C[1], y: R[0], tone: "accent" },
          { id: "n2", label: "주민 생활", role: "교육·공동체", x: C[1], y: R[1], tone: "accent" },
          { id: "n3", label: "지역 자료", role: "파피루스 등", x: C[0], y: R[1], tone: "base" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }], zoom: ZOOM,
        highlight: ["n1", "n2"],
      },
      takeaway: "**지역 자료**로 **주민 생활**을 다시 묻는다",
      narration: "LSE 과정은 토지·노동 권리에서 출발해 주민 생활을 지역 자료와 함께 본다.",
      mentions: ["토지·노동", "주민 생활", "지역 자료"],
    },
    {
      label: "검토",
      title: "값과 소유가 바뀐 뒤의 과제",
      subtitle: "9절 · IMF 검토",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "IMF 2003", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "1.80달러", role: "1960년대", x: C[1], y: R[0], tone: "accent" },
          { id: "n2", label: "소유권", role: "1970년대 이전", x: C[1], y: R[1], tone: "accent" },
          { id: "n3", label: "다각화", role: "남은 과제", x: C[0], y: R[1], tone: "base" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }], zoom: ZOOM,
        highlight: ["n1", "n2"],
      },
      takeaway: "**소유권**이 옮겨 가도 **다각화**는 남는다",
      narration: "1960년대의 1.80달러 고정 가격에서 소유권 이전으로 바뀌었고, 검토는 다각화 과제를 함께 적는다.",
      mentions: ["1.80달러", "소유권", "다각화"],
    },
    {
      label: "한계",
      title: "한 지역을 한 장부로 읽지 않는다",
      subtitle: "10절 · 나라마다 다르다",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "지역 평균", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "걸프", role: "석유·이주", x: C[1], y: R[0], tone: "accent" },
          { id: "n2", label: "이집트", role: "인구와 운하", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "예멘·시리아", role: "전쟁 경제", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }], zoom: ZOOM,
        highlight: ["n1", "n3"],
      },
      takeaway: "**지역 평균**은 서로 다른 장부를 지운다",
      narration: "걸프, 이집트, 예멘·시리아는 장부가 서로 달라 지역 평균 하나로 묶을 수 없다.",
      mentions: ["지역 평균", "걸프", "이집트", "예멘·시리아"],
    },
  ],
};
