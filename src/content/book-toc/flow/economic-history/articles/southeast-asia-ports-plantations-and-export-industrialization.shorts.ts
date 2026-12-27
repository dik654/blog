// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: economic-history/southeast-asia-ports-plantations-and-export-industrialization.
 * 장 그림(8장 교역과 생계)의 "동남아 항구" 칸(222,25)을 확대한다. 주인공은 "기록 한 줄". 100 장부의 수는 글의 가정이다.
 */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const P = (role: string): ShortNode => N("rec", "기록 한 줄", role, 0, 0, "accent");
const D = (nodes: ShortNode[], from: string, to: string, highlight: string[]): ShortDiagram => ({ nodes, edges: [{ from, to }], highlight });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-sea-art",
  tag: "동남아 항구",
  question: "20은 누구에게 남나?",
  scenes: [
    {
      label: "장부",
      title: "수출 100 중 현지에 20이 남는다면",
      subtitle: "1절 · 수출 100 (가정)",
      diagram: {
        ...D([P("수출 100"), N("cut", "뺄 몫 80", "비용 등", 1, 0, "warn"), N("left", "현지 몫 20", "임금과 소득", 1, 1, "accent")], "rec", "cut", ["cut", "left"]),
        zoom: { path: ["3권 경제사", "교역과 생계", "수출 100 중 현지에 20이 남는다면"], origin: { x: 222, y: 25 } },
      },
      takeaway: "**현지 몫 20**은 수출 100과 다른 값이다",
      narration: "(가정) 수출 100에서 뺄 몫 80을 덜면 현지 몫 20이 남는다. 특정 나라의 통계가 아니라 설명용 장부다.",
      mentions: ["수출 100", "뺄 몫 80", "현지 몫 20"],
    },
    {
      label: "나누는 자리",
      title: "항구와 산지 사이에서 몫이 갈린다",
      subtitle: "2절 · 항구와 산지",
      diagram: D([P("몫의 갈림"), N("left", "현지 몫 20", "임금과 소득", 1, 1, "muted"), N("port", "항구·상인망", "교역과 세금", 0, 1, "accent"), N("land", "농장·광산", "상품 생산", 0, 2)], "land", "port", ["port", "land"]),
      takeaway: "**항구·상인망**은 식민 지배 전부터 있었다",
      narration: "유럽 지배 전에도 항구·상인망이 교역했고, 식민 회사와 정부는 규칙을 바꿔 농장·광산의 수출을 늘렸다.",
      mentions: ["항구·상인망", "농장·광산"],
    },
    {
      label: "계산",
      title: "100에서 세 몫을 차례로 뺀다",
      subtitle: "3절 · 100−30−15−35",
      diagram: D([P("100에서 빼기"), N("left", "현지 몫 20", "임금과 소득", 1, 1, "accent"), N("cost", "생산 비용", "30", 1, 0), N("away", "운송과 밖", "15 + 35", 0, 1, "warn")], "cost", "left", ["cost", "away"]),
      takeaway: "**생산 비용** 안에도 현지 소득이 섞일 수 있다",
      narration: "생산 비용 30, 운송과 밖으로 가는 15와 35를 빼면 20이다. 각 칸에는 다시 나눠야 할 돈이 섞여 있다.",
      mentions: ["생산 비용", "운송과 밖"],
    },
    {
      label: "긴 흐름",
      title: "항구국가에서 1997년 위기까지",
      subtitle: "4절 · 시간의 흐름",
      diagram: {
        ...D([P("항구국가부터"), N("left", "현지 몫 20", "임금과 소득", 1, 1, "muted"), N("colony", "식민 상품망", "독점·노동·조세", 0, 1, "accent"), N("factory", "수출 제조", "독립 뒤", 0, 2)], "colony", "factory", ["colony", "factory"]),
        marks: [{ x: 222, y: 172, text: "→ 1997 위기", tone: "warn" }],
      },
      takeaway: "**식민 상품망**은 있던 교역망 위에 얹혔다",
      narration: "항구국가의 교역망 위에 식민 상품망이 얹혔고, 독립 뒤 수출 제조로 옮겨 가다 1997 위기를 겪었다.",
      mentions: ["항구국가", "식민 상품망", "수출 제조", "1997 위기"],
    },
    {
      label: "고도화",
      title: "판매액이 커도 남는 지식은 다를 수 있다",
      subtitle: "5절 · 수출과 고도화",
      diagram: D([P("판매액"), N("factory", "수출 제조", "주문·일자리", 0, 2), N("abroad", "나라 밖", "설계·브랜드", 1, 2, "warn")], "abroad", "factory", ["abroad"]),
      takeaway: "**수출 제조**의 판매액이 곧 국내 몫은 아니다",
      narration: "수출 제조는 주문과 일자리를 만들지만 설계·핵심 부품이 나라 밖에 있으면 국내 부가가치는 작을 수 있다.",
      mentions: ["수출 제조", "나라 밖"],
    },
    {
      label: "세 이름",
      title: "긴 변화를 세 가지 제도로 나눈다",
      subtitle: "6절 · 세 이름",
      diagram: D([P("제도 구분"), N("factory", "수출 제조 전환", "제조 수출", 1, 2, "accent"), N("tax", "항구국가 조세", "통행세·관세", 0, 1), N("hub", "식민 수출 거점", "농장·광산·항구", 1, 1)], "tax", "hub", ["tax", "hub"]),
      takeaway: "**식민 수출 거점**과 **수출 제조 전환**은 다른 구조다",
      narration: "항구국가 조세, 식민 수출 거점, 수출 제조 전환이라는 이름으로 긴 변화를 나눈다.",
      mentions: ["항구국가 조세", "식민 수출 거점", "수출 제조 전환"],
    },
    {
      label: "돈의 길",
      title: "항구의 외화가 세입과 공장으로 간다",
      subtitle: "7절 · 돈의 길",
      diagram: D([P("외화의 길"), N("factory", "공장 투자", "기계·부품", 1, 2, "accent"), N("tax", "항구 외화", "상사가 나눔", 0, 1), N("hub", "국가 세입", "도로·교육·군대", 1, 1), N("goods", "산지 상품", "농가와 광산", 0, 2)], "goods", "tax", ["goods"]),
      takeaway: "**공장 투자**에 쓴 단기 외화 빚은 위험이 될 수 있다",
      narration: "산지 상품이 항구 외화가 되고 국가 세입과 공장 투자로 갈린다. 단기 외화대출은 통화가 떨어지면 부채가 불 수 있다.",
      mentions: ["산지 상품", "항구 외화", "국가 세입", "공장 투자"],
    },
    {
      label: "강의 범위",
      title: "강의계획은 질문의 범위를 보여 준다",
      subtitle: "8절 · LSE EH434",
      diagram: D([P("질문의 범위"), N("goods", "LSE EH434", "강의계획", 0, 1, "accent"), N("tax", "다루는 질문", "교역·식민·성장", 1, 1), N("hub", "효과 방향", "정하지 않음", 1, 2, "warn")], "goods", "tax", ["goods", "tax"]),
      takeaway: "**LSE EH434**는 **효과 방향**을 정해 주지 않는다",
      narration: "LSE EH434는 교역·식민화·독립 뒤 성장을 잇는 다루는 질문을 보여 줄 뿐 효과 방향을 확정하지 않는다.",
      mentions: ["LSE EH434", "다루는 질문", "효과 방향"],
    },
    {
      label: "운송비",
      title: "싸진 뱃길로 상품이 나가고 공산품이 왔다",
      subtitle: "9절 · 하야미의 설명",
      diagram: D([P("1869 수에즈"), N("goods", "운송비 하락", "증기선·운하", 0, 1, "accent"), N("tax", "상품 수출", "쌀 등 큰 짐", 1, 1), N("hub", "서구 공산품", "수공업과 경쟁", 1, 2, "warn")], "goods", "tax", ["goods", "tax", "hub"]),
      takeaway: "**운송비 하락**은 수출과 수입 경쟁을 함께 키웠다",
      narration: "하야미는 운송비 하락이 상품 수출을 가능하게 하고 서구 공산품이 현지 수공업과 경쟁하게 했다고 설명한다.",
      mentions: ["운송비 하락", "상품 수출", "서구 공산품"],
    },
    {
      label: "경계",
      title: "열한 나라를 한 모형으로 묶지 않는다",
      subtitle: "10절 · 차이와 한계",
      diagram: D([P("다시 조사"), N("goods", "열한 나라", "경로가 다름", 0, 1, "accent"), N("tax", "100 장부", "보는 도구", 1, 1), N("hub", "실제 비율", "기업별 조사", 1, 2, "warn")], "tax", "hub", ["goods", "tax", "hub"]),
      takeaway: "**100 장부**의 수는 **실제 비율**이 아니다",
      narration: "열한 나라의 통치와 독립 경로는 다르다. 100 장부는 계약을 보는 도구이고 실제 비율은 다시 조사해야 한다.",
      mentions: ["열한 나라", "100 장부", "실제 비율"],
    },
  ],
};
