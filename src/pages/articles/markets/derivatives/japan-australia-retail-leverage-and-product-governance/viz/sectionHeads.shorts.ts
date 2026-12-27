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

const overviRows = [["현금 100", "한도 비교"], ["일본 장외 FX", "2,500"], ["호주 소매 CFD", "3,000 또는 200"]] as const;

export const LEV_OVERVI: ShortExplainerSpec = {
  id: "fn-lev-overvi",
  tag: "비교",
  question: "현금 100으로 어디까지일까?",
  scenes: [
    {
      label: "현금 100",
      title: "현금 100 · 한도 비교",
      subtitle: "1.3 · 배율 비교 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "현금 100으로 거래할 수 있는 최대 금액을 비교한다.",
      narration: "레버리지 한도를 비교할 때는 어느 고객과 상품에 적용하는지 함께 살핀다.",
      mentions: ["현금 100"],
    },
    {
      label: "일본 장외 FX",
      title: "일본 장외 FX · 2,500",
      subtitle: "1.3 · 배율 비교 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "일본 장외 FX에서 개인의 최대 노출은 현금의 25배다.",
      narration: "현금 100으로 거래할 수 있는 최대 금액을 비교한다.",
      mentions: ["일본 장외 FX", "일본 장외 FX"],
    },
    {
      label: "호주 소매 CFD",
      title: "호주 소매 CFD · 3,000 또는 200",
      subtitle: "1.3 · 배율 비교 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "**호주 소매 CFD**도 주요 통화쌍을 거래할 때와 암호자산을 거래할 때 한도가 다르다.",
      narration: "일본 장외 FX에서 개인의 최대 노출은 현금의 25배다.",
      mentions: ["호주 소매 CFD", "호주 소매 CFD"],
    },
  ],
};

const blackRows = [["명목금액 100", "현금 4"], ["증거금률", "4%"], ["최대 배수", "25배"]] as const;

export const LEV_BLACK: ShortExplainerSpec = {
  id: "fn-lev-black",
  tag: "증거금",
  question: "현금 4로 얼마나 거래할까?",
  scenes: [
    {
      label: "명목금액 100",
      title: "명목금액 100 · 현금 4",
      subtitle: "1.3 · 배율 비교 (가정)",
      diagram: reveal(blackRows, 0),
      takeaway: "명목금액 100을 거래할 때 필요한 현금을 본다.",
      narration: "최대 배수를 정하는 기준을 하나씩 확인한다.",
      mentions: ["명목금액 100", "최대 배수"],
    },
    {
      label: "증거금률",
      title: "증거금률 · 4%",
      subtitle: "1.3 · 배율 비교 (가정)",
      diagram: reveal(blackRows, 1),
      takeaway: "증거금률은 증거금을 명목금액으로 나누면 나온다.",
      narration: "명목금액 100을 거래할 때 필요한 현금을 본다.",
      mentions: ["명목금액 100", "증거금률"],
    },
    {
      label: "최대 배수",
      title: "최대 배수 · 25배",
      subtitle: "1.3 · 배율 비교 (가정)",
      diagram: reveal(blackRows, 2),
      takeaway: "**증거금률**이 낮을수록 같은 현금으로 더 큰 금액에 노출된다.",
      narration: "증거금률은 증거금을 명목금액으로 나누면 나온다.",
      mentions: ["증거금률", "증거금률"],
    },
  ],
};

const picturRows = [["일본 장외 FX", "로스컷 규칙"], ["호주 소매 CFD", "계좌 청산"], ["판매 경로", "목표시장 확인"]] as const;

export const LEV_PICTUR: ShortExplainerSpec = {
  id: "fn-lev-pictur",
  tag: "보호",
  question: "청산과 판매는 어떻게 볼까?",
  scenes: [
    {
      label: "일본 장외 FX",
      title: "일본 장외 FX · 로스컷 규칙",
      subtitle: "1.3 · 배율 비교",
      diagram: reveal(picturRows, 0),
      takeaway: "일본 장외 FX에서 업체는 손실을 제한할 청산 규칙을 정한다.",
      narration: "일본의 개인 장외 외환 거래와 호주의 소매 차액결제계약에 적용되는 규칙을 구분한다.",
      mentions: ["일본 장외 FX"],
    },
    {
      label: "호주 소매 CFD",
      title: "호주 소매 CFD · 계좌 청산",
      subtitle: "1.3 · 배율 비교",
      diagram: reveal(picturRows, 1),
      takeaway: "호주 소매 CFD는 계좌 청산과 음수 잔액 보호를 함께 살핀다.",
      narration: "일본 장외 FX에서 업체는 손실을 제한할 청산 규칙을 정한다.",
      mentions: ["호주 소매 CFD", "호주 소매 CFD"],
    },
    {
      label: "판매 경로",
      title: "판매 경로 · 목표시장 확인",
      subtitle: "1.3 · 배율 비교",
      diagram: reveal(picturRows, 2),
      takeaway: "**판매 경로**를 확인할 때는 상품을 구매한 고객이 목표시장에 속하는지도 본다.",
      narration: "호주 소매 CFD는 계좌 청산과 음수 잔액 보호를 함께 살핀다.",
      mentions: ["호주 소매 CFD", "호주 소매 CFD"],
    },
  ],
};

const needRows = [["소매 고객", "현재 보호"], ["전문 고객", "요건 확인"], ["분쟁 절차", "변경 가능"]] as const;

export const LEV_NEED: ShortExplainerSpec = {
  id: "fn-lev-need",
  tag: "분류",
  question: "고객 유형이 바뀌면?",
  scenes: [
    {
      label: "소매 고객",
      title: "소매 고객 · 현재 보호",
      subtitle: "1.3 · 배율 비교",
      diagram: reveal(needRows, 0),
      takeaway: "소매 고객에게 제공되는 보호 절차를 확인한다.",
      narration: "한도가 늘어날 때 달라지거나 사라질 수 있는 권리도 살핀다.",
      mentions: ["소매 고객"],
    },
    {
      label: "전문 고객",
      title: "전문 고객 · 요건 확인",
      subtitle: "1.3 · 배율 비교",
      diagram: reveal(needRows, 1),
      takeaway: "전문 고객에 해당하는지 금융회사가 확인해야 한다.",
      narration: "소매 고객에게 제공되는 보호 절차를 확인한다.",
      mentions: ["소매 고객", "전문 고객"],
    },
    {
      label: "분쟁 절차",
      title: "분쟁 절차 · 변경 가능",
      subtitle: "1.3 · 배율 비교",
      diagram: reveal(needRows, 2),
      takeaway: "**전문 고객**으로 바뀌면 음수 잔액 보호가 유지되는지도 살펴야 한다.",
      narration: "전문 고객에 해당하는지 금융회사가 확인해야 한다.",
      mentions: ["전문 고객", "전문 고객"],
    },
  ],
};

const namesRows = [["상품 한도", "노출 크기"], ["목표시장", "소비자 특성"], ["판매 결과", "대상과 대조"]] as const;

export const LEV_NAMES: ShortExplainerSpec = {
  id: "fn-lev-names",
  tag: "판매",
  question: "어떤 사람에게 팔 수 있을까?",
  scenes: [
    {
      label: "상품 한도",
      title: "상품 한도 · 노출 크기",
      subtitle: "1.3 · 배율 비교",
      diagram: reveal(namesRows, 0),
      takeaway: "상품 한도를 적용하면 최대 노출을 알 수 있다.",
      narration: "명목금액을 제한하는 규칙과 판매할 고객을 정하는 절차를 구별한다.",
      mentions: ["상품 한도"],
    },
    {
      label: "목표시장",
      title: "목표시장 · 소비자 특성",
      subtitle: "1.3 · 배율 비교",
      diagram: reveal(namesRows, 1),
      takeaway: "목표시장은 해당 상품이 적합할 수 있는 소비자 범위다.",
      narration: "상품 한도를 적용하면 최대 노출을 알 수 있다.",
      mentions: ["상품 한도", "목표시장"],
    },
    {
      label: "판매 결과",
      title: "판매 결과 · 대상과 대조",
      subtitle: "1.3 · 배율 비교",
      diagram: reveal(namesRows, 2),
      takeaway: "**목표시장**은 고객의 목적과 재산 상황, 필요를 고려해 정한다.",
      narration: "목표시장은 해당 상품이 적합할 수 있는 소비자 범위다.",
      mentions: ["목표시장", "목표시장"],
    },
  ],
};

const mechanRows = [["노출 2,500", "125"], ["노출 3,000", "150"], ["노출 200", "10"]] as const;

export const LEV_MECHAN: ShortExplainerSpec = {
  id: "fn-lev-mechan",
  tag: "충격",
  question: "5% 움직이면 얼마를 잃을까?",
  scenes: [
    {
      label: "노출 2,500",
      title: "노출 2,500 · 125",
      subtitle: "1.3 · 배율 비교 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "노출 2,500에 5%를 곱하면 현금 100을 넘는다.",
      narration: "먼저 고객 유형과 상품, 계약 상대인 법인을 확인해야 한다.",
      mentions: ["노출 2,500"],
    },
    {
      label: "노출 3,000",
      title: "노출 3,000 · 150",
      subtitle: "1.3 · 배율 비교 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "노출 3,000인 경우도 단순 손실이 현금보다 크다.",
      narration: "노출 2,500에 5%를 곱하면 현금 100을 넘는다.",
      mentions: ["노출 2,500", "노출 3,000"],
    },
    {
      label: "노출 200",
      title: "노출 200 · 10",
      subtitle: "1.3 · 배율 비교 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "**노출 3,000**에서 150은 비용과 청산, 잔액 보호를 적용하기 전의 단순 손실이다.",
      narration: "노출 3,000인 경우도 단순 손실이 현금보다 크다.",
      mentions: ["노출 3,000", "노출 3,000"],
    },
  ],
};

const sourceRows = [["개인 장외 FX", "통화쌍 공통"], ["증거금률", "4% 이상"], ["레버리지", "25배 이하"]] as const;

export const LEV_SOURCE: ShortExplainerSpec = {
  id: "fn-lev-source",
  tag: "규정",
  question: "일본의 한도가 보장하는 것은?",
  scenes: [
    {
      label: "개인 장외 FX",
      title: "개인 장외 FX · 통화쌍 공통",
      subtitle: "1.3 · 배율 비교",
      diagram: reveal(sourceRows, 0),
      takeaway: "개인 장외 FX의 규정과 거래소 FX의 규정을 구별한다.",
      narration: "증거금률의 역수를 구하면 레버리지 한도가 나온다.",
      mentions: ["개인 장외 FX", "증거금률"],
    },
    {
      label: "증거금률",
      title: "증거금률 · 4% 이상",
      subtitle: "1.3 · 배율 비교",
      diagram: reveal(sourceRows, 1),
      takeaway: "증거금률은 신규 거래 때뿐 아니라 거래를 유지할 때도 적용된다.",
      narration: "개인 장외 FX의 규정과 거래소 FX의 규정을 구별한다.",
      mentions: ["개인 장외 FX", "증거금률"],
    },
    {
      label: "레버리지",
      title: "레버리지 · 25배 이하",
      subtitle: "1.3 · 배율 비교",
      diagram: reveal(sourceRows, 2),
      takeaway: "**레버리지** 한도가 있어도 환율이 급변하면 로스컷 뒤 손실이 증거금을 넘을 수 있다.",
      narration: "증거금률은 신규 거래 때뿐 아니라 거래를 유지할 때도 적용된다.",
      mentions: ["증거금률", "레버리지"],
    },
  ],
};

const comparRows = [["호주 소매 CFD", "상품별 한도"], ["주요 통화쌍", "30배"], ["암호자산", "2배"]] as const;

export const LEV_COMPAR: ShortExplainerSpec = {
  id: "fn-lev-compar",
  tag: "기준",
  question: "호주에서는 무엇을 살필까?",
  scenes: [
    {
      label: "호주 소매 CFD",
      title: "호주 소매 CFD · 상품별 한도",
      subtitle: "1.3 · 배율 비교",
      diagram: reveal(comparRows, 0),
      takeaway: "호주 소매 CFD의 현행 조치에는 만료 예정일이 있다.",
      narration: "감독기관은 상품의 조건과 실제로 누구에게 판매하는지를 함께 살핀다.",
      mentions: ["호주 소매 CFD"],
    },
    {
      label: "주요 통화쌍",
      title: "주요 통화쌍 · 30배",
      subtitle: "1.3 · 배율 비교",
      diagram: reveal(comparRows, 1),
      takeaway: "주요 통화쌍과 암호자산에 적용되는 배수가 다르다.",
      narration: "호주 소매 CFD의 현행 조치에는 만료 예정일이 있다.",
      mentions: ["호주 소매 CFD", "주요 통화쌍"],
    },
    {
      label: "암호자산",
      title: "암호자산 · 2배",
      subtitle: "1.3 · 배율 비교",
      diagram: reveal(comparRows, 2),
      takeaway: "**상품별 한도**와 별도로 실제 판매가 목표시장에 맞는지도 감독한다.",
      narration: "주요 통화쌍과 암호자산에 적용되는 배수가 다르다.",
      mentions: ["상품별 한도", "주요 통화쌍"],
    },
  ],
};

const limitsRows = [["배수 비교", "25배와 30배"], ["적용 대상", "고객과 상품"], ["손실 차이", "유동성과 청산"]] as const;

export const LEV_LIMITS: ShortExplainerSpec = {
  id: "fn-lev-limits",
  tag: "한계",
  question: "더 낮은 배수가 더 안전할까?",
  scenes: [
    {
      label: "배수 비교",
      title: "배수 비교 · 25배와 30배",
      subtitle: "1.3 · 배율 비교 (가정)",
      diagram: reveal(limitsRows, 0),
      takeaway: "배수 비교에 앞서 상품별 규칙을 확인한다.",
      narration: "거래할 상품과 청산 방식, 보호 규칙이 실제로 적용되는 범위까지 비교한다.",
      mentions: ["배수 비교"],
    },
    {
      label: "적용 대상",
      title: "적용 대상 · 고객과 상품",
      subtitle: "1.3 · 배율 비교 (가정)",
      diagram: reveal(limitsRows, 1),
      takeaway: "적용 대상과 계좌 보호 범위가 다르면 손실도 달라질 수 있다.",
      narration: "배수 비교에 앞서 상품별 규칙을 확인한다.",
      mentions: ["배수 비교", "적용 대상"],
    },
    {
      label: "손실 차이",
      title: "손실 차이 · 유동성과 청산",
      subtitle: "1.3 · 배율 비교 (가정)",
      diagram: reveal(limitsRows, 2),
      takeaway: "**배수 비교**만으로는 거래가 끊기거나 가격이 급변할 때 얼마를 잃을지 알 수 없다.",
      narration: "적용 대상과 계좌 보호 범위가 다르면 손실도 달라질 수 있다.",
      mentions: ["배수 비교", "적용 대상"],
    },
  ],
};
