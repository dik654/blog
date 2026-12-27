import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 절 머리의 흐름 그림(case 절은 OilShockGapViz가 맡는다). 주인공 "기록 한 줄"은 C0·R0에 있고,
 * 숫자·연대·이름은 모두 본문에 있는 값이다. 다른 지역 사례끼리 인과로 잇지 않는다.
 */

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-mena-over",
  tag: "1절 출발 장부",
  question: "석유 100은 다 정부 돈일까?",
  scenes: [
    {
      label: "빼기",
      title: "먼저 빠지는 돈이 있다",
      subtitle: "(가정) 판매액 100",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "석유 판매 100", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "빠지는 돈", role: "30과 10", x: C[1], y: R[0], tone: "accent" },
          { id: "n2", label: "정부 수입", role: "60", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
        highlight: ["n1", "n2"],
      },
      takeaway: "**정부 수입**은 100이 아니라 60이다",
      narration: "(가정) 석유 판매액 100에서 빠지는 돈은 생산·운송과 외국 기업 몫 30, 기존 부채 상환 10이다. 30과 10을 빼고 나면 정부 수입은 60이다. 판매액 100과 같은 돈이 아니다.",
      mentions: ["빠지는 돈", "정부 수입", "60"],
    },
    {
      label: "지출",
      title: "60을 두 곳에 쓴다",
      subtitle: "서비스와 기반시설",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "석유 판매 100", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "빠지는 돈", role: "30과 10", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "정부 수입", role: "60", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "지출", role: "40과 20", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
        highlight: ["n3"],
      },
      takeaway: "**지출** 40과 20을 더하면 장부가 맞는다",
      narration: "지출은 공공서비스 40과 기반시설 20이다. 이 해에는 들어온 60과 나간 60이 맞는다.",
      mentions: ["지출"],
    },
    {
      label: "다음 해",
      title: "가격이 내려도 같이 쓸 수 있을까",
      subtitle: "장부가 맞아도 남는 질문",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "석유 판매 100", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "빠지는 돈", role: "30과 10", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "정부 수입", role: "60", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "지출", role: "40과 20", x: C[0], y: R[1], tone: "base" },
          { id: "n4", label: "가격 하락", role: "같은 지출?", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }],
        pulses: [{ from: "n3", to: "n4", kind: "payload" }],
        highlight: ["n4"],
      },
      takeaway: "**가격 하락** 뒤의 지출은 따로 따진다",
      narration: "장부가 맞아도 가격 하락 뒤에 같은 지출을 이어 갈 수 있는지는 다른 문제다.",
      mentions: ["가격 하락"],
    },
  ],
};

export const BLACK_BOX_SPEC: ShortExplainerSpec = {
  id: "hi-mena-box",
  tag: "2절 네 가지 숫자",
  question: "생산 가치는 누구 몫일까?",
  scenes: [
    {
      label: "기업",
      title: "생산 가치에서 기업 몫이 갈린다",
      subtitle: "유전에서 나온 값",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "생산 가치 100", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "기업 몫", role: "비용과 이윤", x: C[1], y: R[0], tone: "accent" },
          { id: "n2", label: "국가 수입", role: "세금·로열티", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
        highlight: ["n1", "n2"],
      },
      takeaway: "**국가 수입**은 세금·로열티로 들어온다",
      narration: "유전에서 나온 생산 가치 100에서 먼저 기업 몫이 갈린다. 기업의 비용과 이윤이다. 국가 수입에는 로열티와 세금, 국영기업의 수입이 잡힌다.",
      mentions: ["생산 가치", "기업 몫", "국가 수입"],
    },
    {
      label: "지출",
      title: "수입은 다시 흘러나간다",
      subtitle: "예산에서 생활로",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "생산 가치 100", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "기업 몫", role: "비용과 이윤", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "국가 수입", role: "세금·로열티", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "정부 지출", role: "임금·보조금", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
        highlight: ["n3"],
      },
      takeaway: "**정부 지출**을 거쳐야 생활에 닿는다",
      narration: "정부 지출은 임금·보조금·교육·인프라·저축과 부채 상환으로 나간다.",
      mentions: ["정부 지출"],
    },
    {
      label: "밖",
      title: "산유국이 아닌 곳",
      subtitle: "한 모형으로 합치지 않는다",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "생산 가치 100", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "기업 몫", role: "비용과 이윤", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "국가 수입", role: "세금·로열티", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "정부 지출", role: "임금·보조금", x: C[0], y: R[1], tone: "base" },
          { id: "n4", label: "비산유국", role: "다른 외화 길", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }],
        pulses: [{ from: "n3", to: "n4", kind: "payload" }],
        highlight: ["n4"],
      },
      takeaway: "**비산유국**은 외화가 들어오는 길이 다르다",
      narration: "비산유국인 이집트·레반트·마그레브는 농업·제조·운하·관광·송금으로 외화를 번다. 걸프의 석유 모형을 씌울 수 없다.",
      mentions: ["비산유국"],
    },
  ],
};

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "hi-mena-pic",
  tag: "4절 긴 흐름",
  question: "외채는 석유 앞에 있었다?",
  scenes: [
    {
      label: "개혁",
      title: "토지와 세금을 새로 정한다",
      subtitle: "19세기 오스만·이집트",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "19세기부터", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "토지·조세", role: "개혁", x: C[1], y: R[0], tone: "accent" },
          { id: "n2", label: "외채", role: "면화·운하", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
        highlight: ["n1", "n2"],
      },
      takeaway: "**외채**와 함께 유럽의 통제도 커졌다",
      narration: "19세기 오스만과 이집트는 토지·조세·군사 개혁으로 농민의 권리와 국가 수입을 새로 정했다. 면화·운하·철도 투자는 세계시장과 이어졌지만 외채도 키웠다.",
      mentions: ["토지·조세", "외채"],
    },
    {
      label: "통제",
      title: "빚을 관리하는 기관이 선다",
      subtitle: "1876년·1881년",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "19세기부터", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "토지·조세", role: "개혁", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "외채", role: "면화·운하", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "재정 통제", role: "1876·1881", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
        highlight: ["n3"],
      },
      takeaway: "**재정 통제**가 채권자 쪽 기관에 맡겨졌다",
      narration: "재정 통제는 1876년 이집트의 공공부채금고, 1881년 오스만의 공공부채관리국으로 나타났다.",
      mentions: ["재정 통제"],
    },
    {
      label: "계약",
      title: "석유의 몫을 정하는 규칙",
      subtitle: "20세기",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "19세기부터", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "토지·조세", role: "개혁", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "외채", role: "면화·운하", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "재정 통제", role: "1876·1881", x: C[0], y: R[1], tone: "base" },
          { id: "n4", label: "석유 양허", role: "20세기 계약", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }],
        pulses: [{ from: "n3", to: "n4", kind: "payload" }],
        highlight: ["n4"],
      },
      takeaway: "**석유 양허**가 소유·가격·세금을 정했다",
      narration: "석유 양허 계약은 외국 회사와 산유국 사이의 소유·가격·세금 규칙이었다.",
      mentions: ["석유 양허"],
    },
    {
      label: "몫",
      title: "국유화와 협상 뒤",
      subtitle: "OPEC 1960년",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "19세기부터", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "토지·조세", role: "개혁", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "외채", role: "면화·운하", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "재정 통제", role: "1876·1881", x: C[0], y: R[1], tone: "base" },
          { id: "n4", label: "석유 양허", role: "20세기 계약", x: C[0], y: R[2], tone: "base" },
          { id: "n5", label: "국가 몫", role: "국유화 뒤 증가", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }, { from: "n4", to: "n5" }],
        pulses: [{ from: "n4", to: "n5", kind: "payload" }],
        highlight: ["n5"],
      },
      takeaway: "**국가 몫**이 커지며 도시·복지의 바탕이 됐다",
      narration: "독립과 국유화, 1960년에 생긴 OPEC의 협상을 거치며 국가 몫이 커졌다.",
      mentions: ["국가 몫"],
    },
  ],
};

export const NEED_SPEC: ShortExplainerSpec = {
  id: "hi-mena-need",
  tag: "5절 계약과 예산",
  question: "석유가 많으면 다 잘살까?",
  scenes: [
    {
      label: "계약",
      title: "양이 같아도 몫은 다르다",
      subtitle: "생산계약과 회계",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "같은 매장량", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "계약·회계", role: "몫이 갈림", x: C[1], y: R[0], tone: "accent" },
          { id: "n2", label: "예산 공개", role: "돌아올 몫", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
        highlight: ["n1", "n2"],
      },
      takeaway: "**예산 공개**가 돌아올 몫을 가른다",
      narration: "같은 매장량이어도 생산계약과 국영기업의 계약·회계, 세금 징수가 다르면 돌아오는 몫이 달라진다. 예산 공개가 다르면 주민이 받는 몫도 다르게 흘러간다.",
      mentions: ["계약·회계", "같은 매장량", "예산 공개"],
    },
    {
      label: "환율",
      title: "석유가 다른 산업을 누른다",
      subtitle: "값싼 수입",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "같은 매장량", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "계약·회계", role: "몫이 갈림", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "예산 공개", role: "돌아올 몫", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "환율 상승", role: "수출이 어려움", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
        highlight: ["n3"],
      },
      takeaway: "**환율 상승**은 비석유 수출을 어렵게 한다",
      narration: "환율 상승과 값싼 수입품은 석유가 아닌 상품을 내다 팔기 어렵게 만들 수 있다.",
      mentions: ["환율 상승"],
    },
    {
      label: "세대",
      title: "쌓은 돈과 올해 돈",
      subtitle: "두 지갑",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "같은 매장량", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "계약·회계", role: "몫이 갈림", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "예산 공개", role: "돌아올 몫", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "환율 상승", role: "수출이 어려움", x: C[0], y: R[1], tone: "base" },
          { id: "n4", label: "국부펀드", role: "올해 예산 아님", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }],
        pulses: [{ from: "n3", to: "n4", kind: "payload" }],
        highlight: ["n4"],
      },
      takeaway: "**국부펀드**와 올해 예산은 다른 지갑이다",
      narration: "국부펀드의 자산은 뒤 세대 몫과 얽혀 있어 지금 쓰는 예산과 같은 지갑으로 보지 않는다.",
      mentions: ["국부펀드"],
    },
  ],
};

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-mena-names",
  tag: "6절 세 이름",
  question: "장부의 길에 붙은 이름",
  scenes: [
    {
      label: "양허",
      title: "누가 캐고 무엇을 받는가",
      subtitle: "지역과 기간의 권리",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "석유 장부", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "석유 양허", role: "캘 권리", x: C[1], y: R[0], tone: "accent" },
          { id: "n2", label: "재정 연결", role: "값에서 예산", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
        highlight: ["n1", "n2"],
      },
      takeaway: "**재정 연결**은 가격이 예산에 닿는 길이다",
      narration: "석유 양허로 국가는 일정 지역과 기간의 권리를 주고 로열티·세금·생산 몫을 받는다. 수출 가격이 정부 수입과 지출로 옮겨 가는 길이 자원 재정 연결, 줄여서 재정 연결이다.",
      mentions: ["석유 양허", "재정 연결"],
    },
    {
      label: "넓히기",
      title: "원천을 여럿으로",
      subtitle: "GDP만으로는 부족",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "석유 장부", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "석유 양허", role: "캘 권리", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "재정 연결", role: "값에서 예산", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "다각화", role: "원천 넓히기", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
        highlight: ["n3"],
      },
      takeaway: "**다각화**는 수출·세입·고용까지 넓히는 일이다",
      narration: "다각화는 GDP에 비석유 서비스가 느는 것만이 아니라 수출·세입·생산성·고용의 원천을 넓히는 일이다.",
      mentions: ["다각화"],
    },
    {
      label: "확인",
      title: "석유 돈이 없어도 남는가",
      subtitle: "국내 서비스의 함정",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "석유 장부", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "석유 양허", role: "캘 권리", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "재정 연결", role: "값에서 예산", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "다각화", role: "원천 넓히기", x: C[0], y: R[1], tone: "base" },
          { id: "n4", label: "민간 고용", role: "석유 없이도?", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }],
        pulses: [{ from: "n3", to: "n4", kind: "payload" }],
        highlight: ["n4"],
      },
      takeaway: "**민간 고용**이 석유 지출 없이 이어지는지 본다",
      narration: "석유 돈으로 유지되는 서비스는 가격 충격에서 벗어나지 못한다. 그래서 민간 고용의 원천도 본다.",
      mentions: ["민간 고용"],
    },
  ],
};

export const MECHANISM_SPEC: ShortExplainerSpec = {
  id: "hi-mena-mech",
  tag: "7절 돈의 흐름",
  question: "정부가 쓴 60은 어디로?",
  scenes: [
    {
      label: "발주",
      title: "발주한 돈이 갈라진다",
      subtitle: "국내 기업과 장비",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "정부 수입 60", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "기반시설", role: "20 발주", x: C[1], y: R[0], tone: "accent" },
          { id: "n2", label: "임금·장비", role: "국내와 수입", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
        highlight: ["n1", "n2"],
      },
      takeaway: "**기반시설** 발주가 국내와 수입으로 갈린다",
      narration: "정부가 기반시설 20을 발주하면 국내 기업, 수입 장비, 이주 노동의 임금·장비 몫으로 나뉜다.",
      mentions: ["기반시설", "임금·장비"],
    },
    {
      label: "송금",
      title: "임금 일부는 나라 밖으로",
      subtitle: "이주 노동",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "정부 수입 60", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "기반시설", role: "20 발주", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "임금·장비", role: "국내와 수입", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "송금", role: "가족에게", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
        highlight: ["n3"],
      },
      takeaway: "**송금**은 국내에 남지 않는다",
      narration: "임금 일부는 가족에게 송금된다.",
      mentions: ["송금"],
    },
    {
      label: "적립",
      title: "쌓은 돈은 자산이 된다",
      subtitle: "국부펀드",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "정부 수입 60", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "기반시설", role: "20 발주", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "임금·장비", role: "국내와 수입", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "송금", role: "가족에게", x: C[0], y: R[1], tone: "base" },
          { id: "n4", label: "해외자산", role: "미래 청구권", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }],
        pulses: [{ from: "n3", to: "n4", kind: "payload" }],
        highlight: ["n4"],
      },
      takeaway: "**해외자산**은 앞으로 받을 청구권이다",
      narration: "국부펀드에 쌓은 돈은 해외자산을 사서 미래의 청구권으로 바뀐다.",
      mentions: ["해외자산"],
    },
    {
      label: "재순환",
      title: "다른 나라에는 빚이 된다",
      subtitle: "IMF와 은행을 거쳐",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "정부 수입 60", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "기반시설", role: "20 발주", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "임금·장비", role: "국내와 수입", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "송금", role: "가족에게", x: C[0], y: R[1], tone: "base" },
          { id: "n4", label: "해외자산", role: "미래 청구권", x: C[0], y: R[2], tone: "base" },
          { id: "n5", label: "수입국 대출", role: "다른 나라 부채", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }, { from: "n4", to: "n5" }],
        pulses: [{ from: "n4", to: "n5", kind: "payload" }],
        highlight: ["n5"],
      },
      takeaway: "산유국의 돈이 **수입국 대출**로 돌아간다",
      narration: "해외로 나간 달러가 IMF와 국제 은행을 거쳐 수입국 대출로 돌아간다. 이 흐름이 페트로달러 재순환이다.",
      mentions: ["수입국 대출"],
    },
  ],
};

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "hi-mena-src",
  tag: "8절 LSE 과정",
  question: "어디서부터 물어야 할까?",
  scenes: [
    {
      label: "과정",
      title: "국가 장부 밖의 설명",
      subtitle: "LSE의 경제사 과정",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "석유 장부", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "LSE 과정", role: "강의 설명", x: C[1], y: R[0], tone: "accent" },
          { id: "n2", label: "토지·노동", role: "법적 권리", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
        highlight: ["n1", "n2"],
      },
      takeaway: "**토지·노동** 권리에서 질문을 연다",
      narration: "LSE 과정은 중동·북아프리카의 장기 경제사를 여러 질문으로 다룬다. 토지·노동의 법적 권리를 먼저 다룬다.",
      mentions: ["LSE 과정", "토지·노동"],
    },
    {
      label: "생활",
      title: "사람들이 어떻게 살았나",
      subtitle: "교육과 공동체",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "석유 장부", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "LSE 과정", role: "강의 설명", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "토지·노동", role: "법적 권리", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "주민 생활", role: "교육·불평등", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
        highlight: ["n3"],
      },
      takeaway: "**주민 생활**은 평균 장부에 보이지 않는다",
      narration: "교육·불평등·인구 변화와 종교 공동체의 주민 생활을 함께 본다.",
      mentions: ["주민 생활"],
    },
    {
      label: "자료",
      title: "아래에서 본 흔적",
      subtitle: "문서와 고고학",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "석유 장부", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "LSE 과정", role: "강의 설명", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "토지·노동", role: "법적 권리", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "주민 생활", role: "교육·불평등", x: C[0], y: R[1], tone: "base" },
          { id: "n4", label: "지역 자료", role: "파피루스 등", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }],
        pulses: [{ from: "n3", to: "n4", kind: "payload" }],
        highlight: ["n4"],
      },
      takeaway: "**지역 자료**를 함께 읽어야 한다",
      narration: "문서·파피루스·연대기·고고학 같은 지역 자료를 함께 본다.",
      mentions: ["지역 자료"],
    },
  ],
};

export const COMPARE_SPEC: ShortExplainerSpec = {
  id: "hi-mena-cmp",
  tag: "9절 IMF 검토",
  question: "수입이 늘면 구조도 바뀔까?",
  scenes: [
    {
      label: "고정",
      title: "회사가 값을 정하던 때",
      subtitle: "1960년대",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "IMF 2003", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "1.80달러", role: "1960년대 고정", x: C[1], y: R[0], tone: "accent" },
          { id: "n2", label: "게시가격", role: "1970 재협상", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
        highlight: ["n1", "n2"],
      },
      takeaway: "**게시가격**은 로열티 계산의 기준이다",
      narration: "1960년대에 국제 석유회사들은 배럴당 1.80달러로 가격을 고정했다. 1970년에는 산유국 로열티를 계산하는 게시가격을 다시 협상했다.",
      mentions: ["1.80달러", "게시가격"],
    },
    {
      label: "이전",
      title: "소유권이 옮겨 간다",
      subtitle: "1973년 뒤",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "IMF 2003", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "1.80달러", role: "1960년대 고정", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "게시가격", role: "1970 재협상", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "소유권", role: "산유국으로", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
        highlight: ["n3"],
      },
      takeaway: "**소유권**이 산유국으로 넘어갔다",
      narration: "1973년 가격 충격과 그 뒤의 소유권 이전이 새 시대를 열었다.",
      mentions: ["소유권"],
    },
    {
      label: "과제",
      title: "석유 밖으로 넓힌다",
      subtitle: "2003년 검토",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "IMF 2003", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "1.80달러", role: "1960년대 고정", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "게시가격", role: "1970 재협상", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "소유권", role: "산유국으로", x: C[0], y: R[1], tone: "base" },
          { id: "n4", label: "다각화", role: "2003년의 과제", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }],
        pulses: [{ from: "n3", to: "n4", kind: "payload" }],
        highlight: ["n4"],
      },
      takeaway: "**다각화**가 대부분 산유국의 방향이었다",
      narration: "대부분의 MENA 산유국은 경제정책을 다각화에 맞춰 왔다고 검토는 적는다.",
      mentions: ["다각화"],
    },
    {
      label: "최근",
      title: "지금은 새 자료로 본다",
      subtitle: "GCC 6개국",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "IMF 2003", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "1.80달러", role: "1960년대 고정", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "게시가격", role: "1970 재협상", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "소유권", role: "산유국으로", x: C[0], y: R[1], tone: "base" },
          { id: "n4", label: "다각화", role: "2003년의 과제", x: C[0], y: R[2], tone: "base" },
          { id: "n5", label: "GCC 보고", role: "2025년", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }, { from: "n4", to: "n5" }],
        pulses: [{ from: "n4", to: "n5", kind: "payload" }],
        highlight: ["n5"],
      },
      takeaway: "**GCC 보고**에서는 나라마다 차이가 크다",
      narration: "2025년의 GCC 보고는 비탄화수소 수출이 GDP의 5~7%부터 60% 넘게까지 갈린다고 쓴다.",
      mentions: ["GCC 보고"],
    },
  ],
};

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-mena-lim",
  tag: "10절 한계",
  question: "한 지역, 한 장부일까?",
  scenes: [
    {
      label: "평균",
      title: "평균은 구조를 지운다",
      subtitle: "모로코와 이집트",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "지역 평균", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "모로코", role: "제조·농업", x: C[1], y: R[0], tone: "accent" },
          { id: "n2", label: "이집트", role: "인구와 운하", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
        highlight: ["n1", "n2"],
      },
      takeaway: "**지역 평균**은 다른 장부를 한데 섞는다",
      narration: "모로코의 제조·농업과 이집트의 인구·운하는 지역 평균에서 지워진다.",
      mentions: ["지역 평균", "모로코", "이집트"],
    },
    {
      label: "걸프",
      title: "석유와 이주 노동의 장부",
      subtitle: "레바논은 금융",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "지역 평균", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "모로코", role: "제조·농업", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "이집트", role: "인구와 운하", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "걸프", role: "석유·이주", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
        highlight: ["n3"],
      },
      takeaway: "**걸프**의 장부는 지역 전체가 아니다",
      narration: "걸프는 석유와 이주 노동이, 레바논은 금융이 장부의 중심이다.",
      mentions: ["걸프"],
    },
    {
      label: "전쟁",
      title: "전쟁이 바꾼 살림",
      subtitle: "또 다른 장부",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "지역 평균", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "모로코", role: "제조·농업", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "이집트", role: "인구와 운하", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "걸프", role: "석유·이주", x: C[0], y: R[1], tone: "base" },
          { id: "n4", label: "예멘·시리아", role: "전쟁 경제", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }],
        pulses: [{ from: "n3", to: "n4", kind: "payload" }],
        highlight: ["n4"],
      },
      takeaway: "**예멘·시리아**는 전쟁 경제다",
      narration: "예멘·시리아의 전쟁 경제도 따로 읽어야 한다.",
      mentions: ["예멘·시리아"],
    },
    {
      label: "선택",
      title: "바깥 힘만으로는 다 못 읽는다",
      subtitle: "노동운동·농민·기업",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "지역 평균", x: C[0], y: R[0], tone: "accent" },
          { id: "n1", label: "모로코", role: "제조·농업", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "이집트", role: "인구와 운하", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "걸프", role: "석유·이주", x: C[0], y: R[1], tone: "base" },
          { id: "n4", label: "예멘·시리아", role: "전쟁 경제", x: C[0], y: R[2], tone: "base" },
          { id: "n5", label: "현지 선택", role: "결과를 바꿈", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "record", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }, { from: "n4", to: "n5" }],
        pulses: [{ from: "n4", to: "n5", kind: "payload" }],
        highlight: ["n5"],
      },
      takeaway: "**현지 선택**도 결과를 바꿨다",
      narration: "식민 경계와 외부 개입은 중요하지만 현지 선택도 결과를 바꿨다. 자원 저주라는 말 하나로 닫지 않는다.",
      mentions: ["현지 선택"],
    },
  ],
};
