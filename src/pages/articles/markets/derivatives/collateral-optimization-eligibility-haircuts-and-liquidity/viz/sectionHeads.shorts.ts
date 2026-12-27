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

const overviRows = [["인정 가치 10", "할인율"], ["A는 5%", "약 10.53"], ["B는 15%", "약 11.76"]] as const;

export const HAIR_OVERVI: ShortExplainerSpec = {
  id: "fn-hair-overvi",
  tag: "시장가",
  question: "얼마를 담보로 맡길까?",
  scenes: [
    {
      label: "인정 가치 10",
      title: "인정 가치 10 · 할인율",
      subtitle: "2.2 · 담보 선택 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "인정 가치 10을 채우는 데 필요한 시장가를 구한다.",
      narration: "현금이나 채권을 담보로 맡길 때는 다른 곳에 쓰지 못해 드는 비용도 고려한다.",
      mentions: ["인정 가치 10"],
    },
    {
      label: "A는 5%",
      title: "A는 5% · 약 10.53",
      subtitle: "2.2 · 담보 선택 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "A는 5%를 할인하므로 시장가의 95%를 인정한다.",
      narration: "인정 가치 10을 채우는 데 필요한 시장가를 구한다.",
      mentions: ["인정 가치 10", "A는 5%"],
    },
    {
      label: "B는 15%",
      title: "B는 15% · 약 11.76",
      subtitle: "2.2 · 담보 선택 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "같은 **인정 가치 10**이라도 할인율이 높은 B의 시장가가 더 커야 한다.",
      narration: "A는 5%를 할인하므로 시장가의 95%를 인정한다.",
      mentions: ["인정 가치 10", "A는 5%"],
    },
  ],
};

const blackRows = [["필요한 담보", "지급 시한"], ["자산 위치", "이체 시간"], ["소유권", "다른 용도"]] as const;

export const HAIR_BLACK: ShortExplainerSpec = {
  id: "fn-hair-black",
  tag: "장부",
  question: "바로 쓸 수 있는 자산일까?",
  scenes: [
    {
      label: "필요한 담보",
      title: "필요한 담보 · 지급 시한",
      subtitle: "2.2 · 담보 선택",
      diagram: reveal(blackRows, 0),
      takeaway: "필요한 담보의 통화와 금액부터 정한다.",
      narration: "같은 금액을 맡기더라도 어떤 자산을 어느 계좌에서 가져오는지에 따라 결과가 달라진다.",
      mentions: ["필요한 담보"],
    },
    {
      label: "자산 위치",
      title: "자산 위치 · 이체 시간",
      subtitle: "2.2 · 담보 선택",
      diagram: reveal(blackRows, 1),
      takeaway: "자산 위치에 따라 결제 계좌까지 옮기는 시간이 달라진다.",
      narration: "필요한 담보의 통화와 금액부터 정한다.",
      mentions: ["필요한 담보", "자산 위치"],
    },
    {
      label: "소유권",
      title: "소유권 · 다른 용도",
      subtitle: "2.2 · 담보 선택",
      diagram: reveal(blackRows, 2),
      takeaway: "**필요한 담보**를 제때 내기 위해 자산 위치와 처분 권한을 확인한다.",
      narration: "자산 위치에 따라 결제 계좌까지 옮기는 시간이 달라진다.",
      mentions: ["필요한 담보", "자산 위치"],
    },
  ],
};

const picturRows = [["보유 자산", "계약 기준"], ["조건 미충족", "후보 제외"], ["조건 충족", "비용 비교"]] as const;

export const HAIR_PICTUR: ShortExplainerSpec = {
  id: "fn-hair-pictur",
  tag: "적격성",
  question: "후보를 어떻게 좁힐까?",
  scenes: [
    {
      label: "보유 자산",
      title: "보유 자산 · 계약 기준",
      subtitle: "2.2 · 담보 선택",
      diagram: reveal(picturRows, 0),
      takeaway: "보유 자산을 발행자와 통화, 등급과 만기로 나눈다.",
      narration: "결제를 지시하기 전에 상대방이 담보로 받을 수 있는 자산부터 추린다.",
      mentions: ["보유 자산"],
    },
    {
      label: "조건 미충족",
      title: "조건 미충족 · 후보 제외",
      subtitle: "2.2 · 담보 선택",
      diagram: reveal(picturRows, 1),
      takeaway: "조건 미충족 자산은 싸더라도 사용할 수 없다.",
      narration: "보유 자산을 발행자와 통화, 등급과 만기로 나눈다.",
      mentions: ["조건 미충족", "조건 미충족"],
    },
    {
      label: "조건 충족",
      title: "조건 충족 · 비용 비교",
      subtitle: "2.2 · 담보 선택",
      diagram: reveal(picturRows, 2),
      takeaway: "**조건 충족** 여부를 먼저 보고 이동과 교체 비용도 더한다.",
      narration: "조건 미충족 자산은 싸더라도 사용할 수 없다.",
      mentions: ["조건 미충족", "조건 미충족"],
    },
  ],
};

const needRows = [["오늘 담보", "남은 자금"], ["현금 전부 사용", "지급 여력 감소"], ["국채 전부 사용", "조달 여력 감소"]] as const;

export const HAIR_NEED: ShortExplainerSpec = {
  id: "fn-hair-need",
  tag: "여유",
  question: "현금을 다 맡겨도 될까?",
  scenes: [
    {
      label: "오늘 담보",
      title: "오늘 담보 · 남은 자금",
      subtitle: "2.2 · 담보 선택",
      diagram: reveal(needRows, 0),
      takeaway: "오늘 담보를 무엇으로 내느냐에 따라 내일 쓸 자금이 달라진다.",
      narration: "오늘 담보로 내고 남은 현금이 다음 날 지급에도 충분한지 살핀다.",
      mentions: ["오늘 담보"],
    },
    {
      label: "현금 전부 사용",
      title: "현금 전부 사용 · 지급 여력 감소",
      subtitle: "2.2 · 담보 선택",
      diagram: reveal(needRows, 1),
      takeaway: "현금 전부 사용 시 추가 지급을 위해 현금을 새로 구해야 한다.",
      narration: "오늘 담보를 무엇으로 내느냐에 따라 내일 쓸 자금이 달라진다.",
      mentions: ["현금 전부 사용", "현금 전부 사용"],
    },
    {
      label: "국채 전부 사용",
      title: "국채 전부 사용 · 조달 여력 감소",
      subtitle: "2.2 · 담보 선택",
      diagram: reveal(needRows, 2),
      takeaway: "**오늘 담보**를 낸 뒤에도 다음 날 증거금과 영업 대금을 지급할 수 있어야 한다.",
      narration: "현금 전부 사용 시 추가 지급을 위해 현금을 새로 구해야 한다.",
      mentions: ["현금 전부 사용", "현금 전부 사용"],
    },
  ],
};

const namesRows = [["배정 목표", "비용 절감"], ["적격성", "가능한 조합"], ["유동성 완충", "현금 여유"]] as const;

export const HAIR_NAMES: ShortExplainerSpec = {
  id: "fn-hair-names",
  tag: "기준",
  question: "무엇을 줄이고 남길까?",
  scenes: [
    {
      label: "배정 목표",
      title: "배정 목표 · 비용 절감",
      subtitle: "2.2 · 담보 선택",
      diagram: reveal(namesRows, 0),
      takeaway: "배정 목표는 필요한 담보를 가능한 한 낮은 비용으로 제공하는 것이다.",
      narration: "비용을 어디까지 낮출 수 있는지는 계약 조건과 필요한 유동성에 달려 있다.",
      mentions: ["배정 목표"],
    },
    {
      label: "적격성",
      title: "적격성 · 가능한 조합",
      subtitle: "2.2 · 담보 선택",
      diagram: reveal(namesRows, 1),
      takeaway: "적격성 조건과 한도를 충족하는 조합만 남긴다.",
      narration: "배정 목표는 필요한 담보를 가능한 한 낮은 비용으로 제공하는 것이다.",
      mentions: ["배정 목표", "적격성"],
    },
    {
      label: "유동성 완충",
      title: "유동성 완충 · 현금 여유",
      subtitle: "2.2 · 담보 선택",
      diagram: reveal(namesRows, 2),
      takeaway: "**유동성 완충**을 확보하면서 전체 비용이 가장 낮은 조합을 찾는다.",
      narration: "적격성 조건과 한도를 충족하는 조합만 남긴다.",
      mentions: ["유동성 완충", "유동성 완충"],
    },
  ],
};

const sourceRows = [["상대방 신용", "담보 가치"], ["동반 하락", "보호 감소"], ["집중 한도", "과도한 편중 방지"]] as const;

export const HAIR_SOURCE: ShortExplainerSpec = {
  id: "fn-hair-source",
  tag: "신용",
  question: "언제 담보가 약해질까?",
  scenes: [
    {
      label: "상대방 신용",
      title: "상대방 신용 · 담보 가치",
      subtitle: "2.2 · 담보 선택",
      diagram: reveal(sourceRows, 0),
      takeaway: "상대방 신용이 나빠질 때 담보 가격도 떨어지는지 살핀다.",
      narration: "바젤은행감독위원회(BCBS)와 국제증권감독기구(IOSCO)의 비청산 증거금 원칙을 살핀다.",
      mentions: ["상대방 신용"],
    },
    {
      label: "동반 하락",
      title: "동반 하락 · 보호 감소",
      subtitle: "2.2 · 담보 선택",
      diagram: reveal(sourceRows, 1),
      takeaway: "동반 하락 시 담보가 필요한 순간에 가치가 줄어든다.",
      narration: "상대방 신용이 나빠질 때 담보 가격도 떨어지는지 살핀다.",
      mentions: ["상대방 신용", "동반 하락"],
    },
    {
      label: "집중 한도",
      title: "집중 한도 · 과도한 편중 방지",
      subtitle: "2.2 · 담보 선택",
      diagram: reveal(sourceRows, 2),
      takeaway: "**동반 하락** 위험이 크면 가격이 낮아도 좋은 담보가 되기 어렵다.",
      narration: "동반 하락 시 담보가 필요한 순간에 가치가 줄어든다.",
      mentions: ["동반 하락", "동반 하락"],
    },
  ],
};

const comparRows = [["배정 결과", "위치와 승인"], ["결제 가능", "도착 확인"], ["결제 실패", "대체 자산"]] as const;

export const HAIR_COMPAR: ShortExplainerSpec = {
  id: "fn-hair-compar",
  tag: "운영",
  question: "결제에 실패하면 어떻게 할까?",
  scenes: [
    {
      label: "배정 결과",
      title: "배정 결과 · 위치와 승인",
      subtitle: "2.2 · 담보 선택",
      diagram: reveal(comparRows, 0),
      takeaway: "배정 결과에는 보관 계좌와 시각, 승인 내역을 붙인다.",
      narration: "국제스왑파생상품협회(ISDA)의 운영 지침에 따라 자산을 실제로 옮길 수 있는지 확인한다.",
      mentions: ["배정 결과"],
    },
    {
      label: "결제 가능",
      title: "결제 가능 · 도착 확인",
      subtitle: "2.2 · 담보 선택",
      diagram: reveal(comparRows, 1),
      takeaway: "결제 가능 시각에 자산이 도착했는지 확인한다.",
      narration: "배정 결과에는 보관 계좌와 시각, 승인 내역을 붙인다.",
      mentions: ["배정 결과", "결제 가능"],
    },
    {
      label: "결제 실패",
      title: "결제 실패 · 대체 자산",
      subtitle: "2.2 · 담보 선택",
      diagram: reveal(comparRows, 2),
      takeaway: "**결제 실패** 때는 대체 자산으로 다시 지시하고 추가 비용도 반영한다.",
      narration: "결제 가능 시각에 자산이 도착했는지 확인한다.",
      mentions: ["결제 가능", "결제 실패"],
    },
  ],
};

const limitsRows = [["같은 우량자산", "수요 증가"], ["자산 매각", "비용 상승"], ["현금 조달", "금리 상승"]] as const;

export const HAIR_LIMITS: ShortExplainerSpec = {
  id: "fn-hair-limits",
  tag: "시장",
  question: "여러 회사가 함께 찾으면?",
  scenes: [
    {
      label: "같은 우량자산",
      title: "같은 우량자산 · 수요 증가",
      subtitle: "2.2 · 담보 선택",
      diagram: reveal(limitsRows, 0),
      takeaway: "같은 우량자산을 동시에 찾으면 자금 조달 환경도 달라진다.",
      narration: "결제와 소유권에 문제가 생기거나 시장이 급변하면 배정 계획을 다시 세워야 한다.",
      mentions: ["같은 우량자산"],
    },
    {
      label: "자산 매각",
      title: "자산 매각 · 비용 상승",
      subtitle: "2.2 · 담보 선택",
      diagram: reveal(limitsRows, 1),
      takeaway: "자산 매각 비용이 오르면 이전의 최저비용 조합도 달라진다.",
      narration: "같은 우량자산을 동시에 찾으면 자금 조달 환경도 달라진다.",
      mentions: ["같은 우량자산", "자산 매각"],
    },
    {
      label: "현금 조달",
      title: "현금 조달 · 금리 상승",
      subtitle: "2.2 · 담보 선택",
      diagram: reveal(limitsRows, 2),
      takeaway: "여러 회사가 **같은 우량자산**을 찾으면 시장 전체의 유동성 위험이 커질 수 있다.",
      narration: "자산 매각 비용이 오르면 이전의 최저비용 조합도 달라진다.",
      mentions: ["같은 우량자산", "자산 매각"],
    },
  ],
};
