// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: economic-history/colonial-plantations-slavery-and-extraction.
 * 장 그림(1장 곡물과 교역)의 "설탕 판매액" 칸(66,99)을 확대한다. 주인공은 "기록 한 줄".
 * 판매액 100과 그 몫은 글의 가정이고, 항해 수치·법령 내용은 본문 값 그대로다.
 */
const ZOOM = { path: ["3권 경제사", "곡물과 교역", "판매액 100을 다 나누고도 빠지는 대가"], origin: { x: 66, y: 99 } } as const;

const n = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode => ({
  id, label, role, x: col === 0 ? 2 : 158, y: [2, 76, 150, 224][row], tone,
});
const record = (role: string) => n("record", "기록 한 줄", role, 0, 0, "accent");

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-col-art",
  tag: "설탕 판매액",
  question: "100 밖에 무엇이 남나?",
  scenes: [
    {
      label: "질문",
      title: "수출이 늘면 주민도 나아질까",
      subtitle: "1절 · 설탕 수출",
      diagram: {
        zoom: ZOOM,
        nodes: [record("설탕 수출"), n("b", "생산지 주민", "생활은 별개", 0, 1, "warn")],
        edges: [{ from: "record", to: "b", dashed: true, dir: "none" }],
        highlight: ["record", "b"],
      },
      takeaway: "**설탕 수출**만으로 **생산지 주민**의 형편은 알 수 없다",
      narration: "기록 한 줄에 설탕 수출이 적힌다. 수출이 늘어도 생산지 주민의 생활이 나아졌는지는 따로 물어야 한다.",
      mentions: ["기록 한 줄", "설탕 수출", "생산지 주민"],
    },
    {
      label: "흐름",
      title: "상품 뒤에 토지와 권력이 있다",
      subtitle: "2절 · 다섯 관계",
      diagram: {
        zoom: ZOOM,
        nodes: [record("설탕 수출"), n("b", "생산지 주민", "권리를 잃음", 1, 0, "warn"), n("c", "식민 권력", "규칙을 강제", 0, 1, "accent"), n("d", "토지·노동", "상품의 바탕", 1, 1, "accent")],
        edges: [{ from: "c", to: "d" }, { from: "d", to: "b", dir: "none" }],
        highlight: ["c", "d"],
      },
      takeaway: "**식민 권력**이 **토지·노동**의 조건을 정한다",
      narration: "식민 권력이 토지·노동의 규칙을 바꾸고 강제하며, 상인과 금융이 상품을 시장으로 나른다.",
      mentions: ["식민 권력", "토지·노동"],
    },
    {
      label: "100 나누기",
      title: "판매액 100 가운데 45가 남는다",
      subtitle: "3절 · 수치 사례 (가정)",
      diagram: {
        zoom: ZOOM,
        nodes: [record("(가정) 매출 100"), n("e", "기록된 비용", "35+10+10=55", 1, 0), n("f", "소유주 잔여", "45", 1, 1, "accent"), n("c", "식민 권력", "세금 10", 0, 1)],
        edges: [{ from: "record", to: "e" }, { from: "e", to: "f" }],
        highlight: ["e", "f"],
      },
      takeaway: "**기록된 비용** 55를 빼면 **소유주 잔여**는 45다",
      narration: "(가정) 매출 100에서 기록된 비용과 세금 55를 빼면 소유주 잔여는 45다. 노예로 만든 사람의 임금 청구는 0이다.",
      mentions: ["매출 100", "기록된 비용", "소유주 잔여"],
    },
    {
      label: "장부 밖",
      title: "장부에 없는 손실이 있다",
      subtitle: "4절 · 가격과 강제",
      diagram: {
        zoom: ZOOM,
        nodes: [record("(가정) 매출 100"), n("e", "기록된 비용", "55", 1, 0), n("f", "소유주 잔여", "45", 1, 1, "accent"), n("g", "장부 밖", "권리·생명", 0, 1, "warn")],
        edges: [{ from: "record", to: "e" }, { from: "e", to: "f" }, { from: "g", to: "f", dashed: true, dir: "none" }],
        highlight: ["g"],
      },
      takeaway: "**장부 밖**의 손실은 빚으로 적히지 않는다",
      narration: "법이 사람을 재산으로 다루면 그가 잃은 권리는 장부 밖에 남고, 가격과 강제력은 함께 움직인다.",
      mentions: ["장부 밖"],
    },
    {
      label: "강제력",
      title: "떠날 자유를 막으면 잔여가 커진다",
      subtitle: "5절 · 비용을 바꾼 힘",
      diagram: {
        zoom: ZOOM,
        nodes: [record("(가정) 매출 100"), n("h", "이동 봉쇄", "떠날 수 없음", 1, 0, "warn"), n("i", "장부 임금", "낮아짐", 1, 1), n("f", "소유주 잔여", "커짐", 0, 1, "accent")],
        edges: [{ from: "h", to: "i" }, { from: "i", to: "f" }],
        highlight: ["h", "i"],
      },
      takeaway: "**이동 봉쇄**는 **장부 임금**을 낮추는 생산 조건이었다",
      narration: "이동 봉쇄로 장부 임금이 낮아지면 소유주 잔여가 커진다. 폭력의 위협이 비용표를 바꾼 것이다.",
      mentions: ["이동 봉쇄", "장부 임금", "소유주 잔여"],
    },
    {
      label: "이름",
      title: "네 가지를 이름으로 가른다",
      subtitle: "6절 · 조직·지위·이전·연결",
      diagram: {
        zoom: ZOOM,
        nodes: [record("이름 넷"), n("h", "노예제", "사람이 재산", 1, 0, "warn"), n("i", "식민 수탈", "이익 이전", 1, 1, "accent"), n("j", "플랜테이션", "수출 작물", 0, 1, "accent"), n("k", "세계 상품망", "여러 지역", 0, 2, "accent")],
        edges: [{ from: "j", to: "k", dir: "none" }],
        highlight: ["h", "i", "j", "k"],
      },
      takeaway: "**노예제**는 낮은 임금 일반과 다른 제도다",
      narration: "플랜테이션은 생산 조직, 노예제는 법적 지위, 식민 수탈은 가치 이전, 세계 상품망은 연결망을 가리킨다.",
      mentions: ["플랜테이션", "노예제", "식민 수탈", "세계 상품망"],
    },
    {
      label: "양쪽",
      title: "같은 100이 다르게 남는다",
      subtitle: "7절 · 대서양 양쪽 (가정)",
      diagram: {
        zoom: ZOOM,
        nodes: [record("(가정) 매출 100"), n("k", "운송·보험", "35", 1, 0), n("i", "제국 재정", "세금 10", 1, 1), n("f", "소유주 잔여", "45 재투자", 0, 1, "accent"), n("h", "반대편", "무임금·의존", 0, 2, "warn")],
        edges: [{ from: "record", to: "k" }, { from: "record", to: "f" }],
        highlight: ["k", "i", "h"],
      },
      takeaway: "**반대편**의 손실은 판매액 합계에서 빠지지 않는다",
      narration: "35는 운송·보험과 정제 조직으로, 10은 제국 재정으로, 45는 소유주 잔여로 간다. 반대편에는 무임금 노동과 의존이 남는다.",
      mentions: ["운송·보험", "제국 재정", "소유주 잔여", "반대편"],
    },
    {
      label: "항해 기록",
      title: "건수와 사람 수는 다른 값이다",
      subtitle: "8절 · 기록과 추정",
      diagram: {
        zoom: ZOOM,
        nodes: [record("항해 자료"), n("k", "기록 항해", "34,948건", 1, 0), n("i", "승선 추정", "약 1,252만", 1, 1, "accent"), n("j", "하선 추정", "약 1,070만", 0, 1, "accent"), n("h", "각자의 삶", "다 못 담음", 0, 2, "warn")],
        edges: [{ from: "i", to: "j", dir: "none" }],
        marks: [{ x: 222, y: 173, text: "차이 약 180만", tone: "warn", anchor: "middle" }],
        highlight: ["k", "i", "j", "h"],
      },
      takeaway: "**승선 추정**과 **하선 추정**의 차이 약 180만",
      narration: "기록 항해는 34,948건이다. 승선 추정 약 1,252만과 하선 추정 약 1,070만의 차이 약 180만이 항해 중 사망 규모다. 각자의 삶은 다 담지 못한다.",
      mentions: ["기록 항해", "34,948건", "승선 추정", "하선 추정", "각자의 삶"],
    },
    {
      label: "긴 흔적",
      title: "과거 하나로 오늘을 정하지 않는다",
      subtitle: "9절 · 두 연구",
      diagram: {
        zoom: ZOOM,
        nodes: [record("긴 흔적"), n("k", "낮은 신뢰", "Nunn 등", 1, 0, "accent"), n("i", "상품 특화", "Frankema 등", 1, 1, "accent"), n("h", "다른 요인", "전쟁·정책", 0, 1, "warn")],
        edges: [{ from: "record", to: "k", dashed: true }, { from: "h", to: "i", dashed: true, dir: "none" }],
        highlight: ["k", "i", "h"],
      },
      takeaway: "**낮은 신뢰**는 정해진 운명이 아니다",
      narration: "Nunn 등은 노예 습격 노출과 오늘의 낮은 신뢰를, Frankema 등은 상품 특화를 분석한다. 다른 요인도 함께 섞인다.",
      mentions: ["Nunn", "낮은 신뢰", "Frankema", "상품 특화", "다른 요인"],
    },
    {
      label: "한계",
      title: "한 모형을 모두에 씌우지 않는다",
      subtitle: "10절 · 제국과 계약",
      diagram: {
        zoom: ZOOM,
        nodes: [record("권리 구분"), n("k", "대서양 모형", "그대로 못 씀", 1, 0, "warn"), n("i", "기간 계약", "기간·귀환", 1, 1, "accent"), n("h", "노예제", "사람이 재산", 0, 1, "warn")],
        edges: [{ from: "h", to: "i", dashed: true, dir: "none" }],
        highlight: ["k", "i"],
      },
      takeaway: "**기간 계약**은 사람을 소유하는 **노예제**와 다르다",
      narration: "대서양 모형 하나로는 인도양과 아시아, 아프리카를 다 설명하지 못한다. 기간 계약에는 기간과 귀환 조항이 있었다.",
      mentions: ["대서양 모형", "기간 계약", "노예제"],
    },
  ],
};
