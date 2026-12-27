import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../../components/viz/short-explainer-types.ts";

// 위에서부터 한 줄씩 조건에 따른 결과를 연다. 앞줄은 비교할 수 있도록 남겨 둔다.
type Pair = readonly [before: string, after: string];

function reveal(rows: readonly [Pair, Pair, Pair], active: number): ShortDiagram {
  const labels = ["거래 한 건", "조건", "비교"];
  return {
    nodes: rows.flatMap(([before, after], i) => [
      { id: "from" + i, x: C[0], y: R[i], label: labels[i], role: before, tone: i === active ? "accent" as const : "base" as const },
      { id: "to" + i, x: C[1], y: R[i], label: i === 0 ? "확인할 것" : "결과", role: i > active ? "?" : after, tone: i > active ? "muted" as const : "store" as const },
    ]),
    edges: rows.slice(0, active + 1).map((_, i) => ({ from: "from" + i, to: "to" + i, dashed: i < active })),
    pulses: [{ from: "from" + active, to: "to" + active, kind: "request" }],
    highlight: ["from" + active, "to" + active],
  };
}

const overviRows = [["WTI 1계약", "만기까지 보유"], ["1천 배럴", "배럴당 70달러"], ["원유 값", "7만 달러"]] as const;

export const WTI_OVERVI: ShortExplainerSpec = {
  id: "fn-wti-overvi",
  tag: "만기",
  question: "얼마에 무엇을 받을까?",
  scenes: [
    {
      label: "WTI 1계약",
      title: "WTI 1계약 · 만기까지 보유",
      subtitle: "6.1 · 원유 인도 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "WTI 1계약을 만기까지 보유한 매수자는 원유를 받을 준비를 해야 한다.",
      narration: "선물 한 계약이 만기를 맞으면 어느 탱크로 원유를 받을지도 정해야 한다.",
      mentions: ["WTI 1계약", "만기까지 보유"],
    },
    {
      label: "1천 배럴",
      title: "1천 배럴 · 배럴당 70달러",
      subtitle: "6.1 · 원유 인도 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "1천 배럴에 배럴당 가격을 곱하면 원유 값이 나온다.",
      narration: "WTI 1계약을 만기까지 보유한 매수자는 원유를 받을 준비를 해야 한다.",
      mentions: ["WTI 1계약", "만기까지 보유"],
    },
    {
      label: "원유 값",
      title: "원유 값 · 7만 달러",
      subtitle: "6.1 · 원유 인도 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "1천 배럴을 받을 탱크와 송유관 일정도 필요하다.",
      narration: "1천 배럴에 배럴당 가격을 곱하면 원유 값이 나온다.",
      mentions: ["1천 배럴", "1천 배럴"],
    },
  ],
};

const blackRows = [["원유 규격", "수량과 품질"], ["쿠싱 시설", "송유관 일정"], ["정산가격", "증거금과 대금"]] as const;

export const WTI_BLACK: ShortExplainerSpec = {
  id: "fn-wti-black",
  tag: "장부",
  question: "무엇을 먼저 맞출까?",
  scenes: [
    {
      label: "원유 규격",
      title: "원유 규격 · 수량과 품질",
      subtitle: "6.1 · 원유 인도",
      diagram: reveal(blackRows, 0),
      takeaway: "원유 규격을 보면 수량과 품질이 정해진다.",
      narration: "한 계약에 필요한 수량, 설비, 일정, 대금을 네 장부에 나눠 적는다.",
      mentions: ["수량과 품질", "원유 규격"],
    },
    {
      label: "쿠싱 시설",
      title: "쿠싱 시설 · 송유관 일정",
      subtitle: "6.1 · 원유 인도",
      diagram: reveal(blackRows, 1),
      takeaway: "쿠싱 시설에서 실제로 인도할 수 있는 날도 따져야 한다.",
      narration: "원유 규격을 보면 수량과 품질이 정해진다.",
      mentions: ["수량과 품질", "원유 규격"],
    },
    {
      label: "정산가격",
      title: "정산가격 · 증거금과 대금",
      subtitle: "6.1 · 원유 인도",
      diagram: reveal(blackRows, 2),
      takeaway: "쿠싱 시설이 서로 연결되는지 확인하고 인도월 안에 일정을 잡는다.",
      narration: "쿠싱 시설에서 실제로 인도할 수 있는 날도 따져야 한다.",
      mentions: ["쿠싱 시설", "쿠싱 시설"],
    },
  ],
};

const caseRows = [["1천 배럴", "7만 달러"], ["배럴당 0.12", "이동비 120"], ["달러 합계", "70,120"]] as const;

export const WTI_CASE: ShortExplainerSpec = {
  id: "fn-wti-case",
  tag: "이동비",
  question: "얼마가 더 들까?",
  scenes: [
    {
      label: "1천 배럴",
      title: "1천 배럴 · 7만 달러",
      subtitle: "6.1 · 원유 인도 (가정)",
      diagram: reveal(caseRows, 0),
      takeaway: "1천 배럴에 드는 원유 값은 7만 달러로 가정했다.",
      narration: "원유 값에 시설 간 이전 비용을 더하면 두 항목에 드는 총액이 나온다.",
      mentions: ["1천 배럴", "7만 달러"],
    },
    {
      label: "배럴당 0.12",
      title: "배럴당 0.12 · 이동비 120",
      subtitle: "6.1 · 원유 인도 (가정)",
      diagram: reveal(caseRows, 1),
      takeaway: "배럴당 0.12달러를 곱하면 이동비 120달러가 나온다.",
      narration: "1천 배럴에 드는 원유 값은 7만 달러로 가정했다.",
      mentions: ["배럴당 0.12", "배럴당 0.12"],
    },
    {
      label: "달러 합계",
      title: "달러 합계 · 70,120",
      subtitle: "6.1 · 원유 인도 (가정)",
      diagram: reveal(caseRows, 2),
      takeaway: "이동비 120달러를 더하면 총 70,120달러가 든다.",
      narration: "배럴당 0.12달러를 곱하면 이동비 120달러가 나온다.",
      mentions: ["배럴당 0.12", "배럴당 0.12"],
    },
  ],
};

const namesRows = [["쿠싱 허브", "지정 연결점"], ["시설 간 이전", "원유를 이송"], ["인도 통지", "상대와 의무"]] as const;

export const WTI_NAMES: ShortExplainerSpec = {
  id: "fn-wti-names",
  tag: "이름",
  question: "어디서 누가 넘길까?",
  scenes: [
    {
      label: "쿠싱 허브",
      title: "쿠싱 허브 · 지정 연결점",
      subtitle: "6.1 · 원유 인도",
      diagram: reveal(namesRows, 0),
      takeaway: "쿠싱 허브에는 지정 시설과 송유관이 연결돼 있다.",
      narration: "거래소가 인도 장소와 인도 방법, 의사를 알리는 문서를 각각 어떻게 부르는지 알아본다.",
      mentions: ["쿠싱 허브"],
    },
    {
      label: "시설 간 이전",
      title: "시설 간 이전 · 원유를 이송",
      subtitle: "6.1 · 원유 인도",
      diagram: reveal(namesRows, 1),
      takeaway: "시설 간 이전은 연결된 탱크 사이로 원유를 보내는 방법이다.",
      narration: "쿠싱 허브에는 지정 시설과 송유관이 연결돼 있다.",
      mentions: ["시설 간 이전", "시설 간 이전"],
    },
    {
      label: "인도 통지",
      title: "인도 통지 · 상대와 의무",
      subtitle: "6.1 · 원유 인도",
      diagram: reveal(namesRows, 2),
      takeaway: "인도 통지를 받은 청산회원은 지정된 상대와 인도 절차를 밟는다.",
      narration: "시설 간 이전은 연결된 탱크 사이로 원유를 보내는 방법이다.",
      mentions: ["시설 간 이전", "시설 간 이전"],
    },
  ],
};

const sourceRows = [["T+3", "전액 증거금"], ["인도월", "소유권 이전"], ["다음 달 20일", "대금 지급 원칙"]] as const;

export const WTI_SOURCE: ShortExplainerSpec = {
  id: "fn-wti-source",
  tag: "규정 지급",
  question: "증거금이 곧 대금일까?",
  scenes: [
    {
      label: "T+3",
      title: "T+3 · 전액 증거금",
      subtitle: "6.1 · 원유 인도",
      diagram: reveal(sourceRows, 0),
      takeaway: "T+3 영업일에 매수 청산회원이 매수자에게서 전액 증거금을 받는다.",
      narration: "거래소 규정에서 계약 크기와 인도 방법, 증거금과 대금 지급일을 확인한다.",
      mentions: ["전액 증거금", "T+3"],
    },
    {
      label: "인도월",
      title: "인도월 · 소유권 이전",
      subtitle: "6.1 · 원유 인도",
      diagram: reveal(sourceRows, 1),
      takeaway: "인도월 안에 원유를 넘길 때 소유권 이전도 먼저 확인해 준다.",
      narration: "T+3 영업일에 매수 청산회원이 매수자에게서 전액 증거금을 받는다.",
      mentions: ["전액 증거금", "소유권 이전"],
    },
    {
      label: "다음 달 20일",
      title: "다음 달 20일 · 대금 지급 원칙",
      subtitle: "6.1 · 원유 인도",
      diagram: reveal(sourceRows, 2),
      takeaway: "다음 달 20일이 주말이나 휴일이면 지급일을 조정한다.",
      narration: "인도월 안에 원유를 넘길 때 소유권 이전도 먼저 확인해 준다.",
      mentions: ["다음 달 20일", "다음 달 20일"],
    },
  ],
};

const comparRows = [["거래소 규정", "인도할 의무"], ["EIA 통계", "작업 가능 용량"], ["시설별 일정", "당일 인수량"]] as const;

export const WTI_COMPAR: ShortExplainerSpec = {
  id: "fn-wti-compar",
  tag: "통계",
  question: "어떤 수치를 비교할까?",
  scenes: [
    {
      label: "거래소 규정",
      title: "거래소 규정 · 인도할 의무",
      subtitle: "6.1 · 원유 인도",
      diagram: reveal(comparRows, 0),
      takeaway: "거래소 규정은 누가 무엇을 인도할지 정한다.",
      narration: "쿠싱에서 인도할 수 있는 계약이라도 시설마다 실제로 받을 여유는 다르다.",
      mentions: ["거래소 규정"],
    },
    {
      label: "EIA 통계",
      title: "EIA 통계 · 작업 가능 용량",
      subtitle: "6.1 · 원유 인도",
      diagram: reveal(comparRows, 1),
      takeaway: "EIA 통계는 탱크 바닥 물량을 제외한 작업 가능 용량을 보여 준다.",
      narration: "거래소 규정은 누가 무엇을 인도할지 정한다.",
      mentions: ["작업 가능 용량", "거래소 규정"],
    },
    {
      label: "시설별 일정",
      title: "시설별 일정 · 당일 인수량",
      subtitle: "6.1 · 원유 인도",
      diagram: reveal(comparRows, 2),
      takeaway: "EIA 통계만으로 특정일에 예약할 수 있는 공간까지 알 수는 없다.",
      narration: "EIA 통계는 탱크 바닥 물량을 제외한 작업 가능 용량을 보여 준다.",
      mentions: ["작업 가능 용량", "EIA 통계"],
    },
  ],
};

const limitsRows = [["쿠싱 인수", "규격 충족"], ["정유소 위치", "지역 가격 차이"], ["운송 계약", "지연과 비용"]] as const;

export const WTI_LIMITS: ShortExplainerSpec = {
  id: "fn-wti-limits",
  tag: "추가 비용",
  question: "정유소까지 얼마가 들까?",
  scenes: [
    {
      label: "쿠싱 인수",
      title: "쿠싱 인수 · 규격 충족",
      subtitle: "6.1 · 원유 인도",
      diagram: reveal(limitsRows, 0),
      takeaway: "쿠싱 인수 조건을 맞춘 원유라도 정유소마다 쓰임새가 다르다.",
      narration: "쿠싱에서 원유를 받은 뒤 정유소까지 보내는 데도 돈과 시간이 든다.",
      mentions: ["쿠싱 인수"],
    },
    {
      label: "정유소 위치",
      title: "정유소 위치 · 지역 가격 차이",
      subtitle: "6.1 · 원유 인도",
      diagram: reveal(limitsRows, 1),
      takeaway: "정유소 위치에 따라 운송비와 지역 가격 차이가 달라진다.",
      narration: "쿠싱 인수 조건을 맞춘 원유라도 정유소마다 쓰임새가 다르다.",
      mentions: ["지역 가격 차이", "정유소 위치"],
    },
    {
      label: "운송 계약",
      title: "운송 계약 · 지연과 비용",
      subtitle: "6.1 · 원유 인도",
      diagram: reveal(limitsRows, 2),
      takeaway: "쿠싱 인수 뒤에도 정유소까지 수송할 물량과 일정을 따로 잡아야 한다.",
      narration: "정유소 위치에 따라 운송비와 지역 가격 차이가 달라진다.",
      mentions: ["지역 가격 차이", "정유소 위치"],
    },
  ],
};
