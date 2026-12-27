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

const costRows = [["현물 100", "선물 108"], ["이자 5", "비용 증가"], ["배당 2", "비용 감소"]] as const;

export const CARRY_COST: ShortExplainerSpec = {
  id: "fn-carry-cost",
  tag: "비용",
  question: "왜 100에 3을 더할까?",
  scenes: [
    {
      label: "현물 100",
      title: "두 가격을 확인한다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: reveal(costRows, 0),
      takeaway: "현물 100과 선물 108의 차이는 8이다.",
      narration: "선물 108을 보고 1년 뒤에 지수가 8% 오른다는 전망부터 떠올리면 이 차이를 놓친다.",
      mentions: ["현물 100", "선물 108"],
    },
    {
      label: "이자 5",
      title: "자금을 마련한다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: reveal(costRows, 1),
      takeaway: "주식을 사려고 빌린 돈에 이자 5가 든다.",
      narration: "현물 100과 선물 108의 차이는 8이다.",
      mentions: ["현물 100", "선물 108"],
    },
    {
      label: "배당 2",
      title: "보유 수입을 뺀다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: reveal(costRows, 2),
      takeaway: "배당 2를 받으면 순비용은 3이다.",
      narration: "현물 100에 이자 5를 더하고 배당 2를 빼면 103이 든다.",
      mentions: ["현물 100", "이자 5"],
    },
  ],
};

const timeRows = [["주식 매수", "돈이 오갈 때"], ["오늘 100", "차입해 지급"], ["1년 뒤 105", "원리금 상환"]] as const;

export const CARRY_TIME: ShortExplainerSpec = {
  id: "fn-carry-time",
  tag: "시점",
  question: "원리금은 언제 갚을까?",
  scenes: [
    {
      label: "주식 매수",
      title: "돈이 드는 날을 표시한다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: reveal(timeRows, 0),
      takeaway: "주식 매수 대금과 상환 날짜를 나눈다.",
      narration: "선물 매수자는 처음에 주식 대금을 전부 치르지 않아도 증거금과 일일정산에 쓸 돈이 필요하다.",
      mentions: ["주식 매수"],
    },
    {
      label: "오늘 100",
      title: "지금 지불한다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: reveal(timeRows, 1),
      takeaway: "오늘 100을 빌려 주식을 산다.",
      narration: "주식 매수 대금과 상환 날짜를 나눈다.",
      mentions: ["오늘 100", "오늘 100"],
    },
    {
      label: "1년 뒤 105",
      title: "만기에 갚는다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: reveal(timeRows, 2),
      takeaway: "1년 뒤 105를 갚기 전에 배당 2도 받는다.",
      narration: "오늘 100을 빌리면 1년 뒤 105를 갚는다. 그사이 배당 2를 받는다.",
      mentions: ["1년 뒤 105", "1년 뒤 105"],
    },
  ],
};

const netRows = [["매도 108", "원리금 105"], ["매도 대금", "3 남음"], ["배당 2 추가", "총 5 남음"]] as const;

export const CARRY_NET: ShortExplainerSpec = {
  id: "fn-carry-net",
  tag: "차액",
  question: "무엇이 5를 남길까?",
  scenes: [
    {
      label: "매도 108",
      title: "팔 값을 고정한다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: reveal(netRows, 0),
      takeaway: "원리금 105와 매도 가격 108을 비교한다.",
      narration: "연 5% 단리로 자금을 빌리며 배당은 확정됐다. 세금과 비용, 계약 불이행 위험은 없다고 두자.",
      mentions: ["원리금 105"],
    },
    {
      label: "매도 대금",
      title: "빚을 갚는다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: reveal(netRows, 1),
      takeaway: "매도 대금에서 빚을 갚으면 3이 남는다.",
      narration: "원리금 105와 매도 가격 108을 비교한다.",
      mentions: ["원리금 105", "매도 대금"],
    },
    {
      label: "배당 2 추가",
      title: "배당을 더한다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: reveal(netRows, 2),
      takeaway: "여기에 배당 2를 더하면 5다.",
      narration: "매도 대금에서 원리금 105를 갚고 배당 2를 더하면 5가 남는다.",
      mentions: ["원리금 105", "매도 대금"],
    },
  ],
};

const moveRows = [["같은 만기 지급", "복제비용 103"], ["현물 매수", "오를 압력"], ["선물 매도", "내릴 압력"]] as const;

export const CARRY_MOVE: ShortExplainerSpec = {
  id: "fn-carry-move",
  tag: "주문",
  question: "어느 가격이 움직일까?",
  scenes: [
    {
      label: "같은 만기 지급",
      title: "같은 자산을 비교한다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: reveal(moveRows, 0),
      takeaway: "같은 만기 지급을 만드는 두 방법의 비용을 비교한다.",
      narration: "약속이 이행되고 실제로 거래할 수 있어야 한다. 돈을 빌리고 빌려줄 때 조건도 비슷해야 한다.",
      mentions: ["같은 만기 지급"],
    },
    {
      label: "현물 매수",
      title: "싼 쪽을 산다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: reveal(moveRows, 1),
      takeaway: "현물 매수 주문이 늘면 현물 가격이 오를 수 있다.",
      narration: "같은 만기 지급을 만드는 두 방법의 비용을 비교한다.",
      mentions: ["같은 만기 지급", "현물 매수"],
    },
    {
      label: "선물 매도",
      title: "비싼 쪽을 판다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: reveal(moveRows, 2),
      takeaway: "선물 매도 주문이 늘면 선물 가격이 내릴 수 있다.",
      narration: "선물이 비쌀 때 현물 매수와 선물 매도가 늘면 두 가격의 차이가 줄어든다.",
      mentions: ["현물 매수", "선물 매도"],
    },
  ],
};

const basisRows = [["선물 108", "무엇을 뺄까?"], ["현물 100", "베이시스 8"], ["공정가치 103", "초과분 5"]] as const;

export const CARRY_BASIS: ShortExplainerSpec = {
  id: "fn-carry-basis",
  tag: "기준",
  question: "8과 5는 어떻게 다를까?",
  scenes: [
    {
      label: "선물 108",
      title: "같은 가격에서 시작한다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: reveal(basisRows, 0),
      takeaway: "선물 108에서 비교할 가격을 뺀다.",
      narration: "주식 보유에 든 순비용 3이 두 기준의 차이다. 베이시스의 부호는 정의에 따라 바뀐다.",
      mentions: ["선물 108"],
    },
    {
      label: "현물 100",
      title: "현물과 비교한다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: reveal(basisRows, 1),
      takeaway: "현물 100을 빼면 베이시스는 8이다.",
      narration: "선물 108에서 비교할 가격을 뺀다.",
      mentions: ["선물 108", "현물 100"],
    },
    {
      label: "공정가치 103",
      title: "보유비용까지 넣는다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: reveal(basisRows, 2),
      takeaway: "공정가치 103을 빼면 5가 남는다.",
      narration: "여기서 베이시스 8은 선물에서 현물을 뺀 값이다. 공정가치와의 차이는 5다.",
      mentions: ["공정가치 103", "공정가치 103"],
    },
  ],
};

const fairRows = [["공정가치 103", "호가와 비교"], ["호가 108", "5 높음"], ["호가 99", "4 낮음"]] as const;

export const CARRY_FAIR: ShortExplainerSpec = {
  id: "fn-carry-fair",
  tag: "공식",
  question: "호가 99는 얼마나 쌀까?",
  scenes: [
    {
      label: "공정가치 103",
      title: "공정가치를 구한다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: reveal(fairRows, 0),
      takeaway: "100에 5를 더한 뒤 2를 빼면 공정가치 103이 나온다.",
      narration: "호가 99에서 반대 거래가 가능한지는 현물을 빌려 팔 수 있는지, 배당을 얼마 돌려줘야 하는지에 달려 있다.",
      mentions: ["공정가치 103", "호가 99"],
    },
    {
      label: "호가 108",
      title: "높은 호가를 본다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: reveal(fairRows, 1),
      takeaway: "호가 108에서 103을 빼면 5다.",
      narration: "100에 5를 더한 뒤 2를 빼면 공정가치 103이 나온다.",
      mentions: ["공정가치 103", "호가 108"],
    },
    {
      label: "호가 99",
      title: "낮은 호가를 본다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: reveal(fairRows, 2),
      takeaway: "호가 99에서 103을 빼면 −4다.",
      narration: "1년을 360일로 세면 공정가치 103은 100에 이자 5를 더하고 배당 2를 뺀 값이다.",
      mentions: ["공정가치 103", "호가 99"],
    },
  ],
};

const viewRows = [["선물 계약", "비교할 대상"], ["가격 결정", "같은 지급 비용"], ["시장 전망", "미래 가격 분포"]] as const;

export const CARRY_VIEW: ShortExplainerSpec = {
  id: "fn-carry-view",
  tag: "전망",
  question: "미래를 맞혀야 할까?",
  scenes: [
    {
      label: "선물 계약",
      title: "두 질문을 나눈다",
      subtitle: "2.1 · 보유 비용",
      diagram: reveal(viewRows, 0),
      takeaway: "선물 계약의 가격을 정할 때 무엇과 비교할까?",
      narration: "선도와 선물의 정의를 살펴본 뒤 무차익 가격과 헤지, 옵션으로 이어진다.",
      mentions: ["선물 계약"],
    },
    {
      label: "가격 결정",
      title: "가격을 정한다",
      subtitle: "2.1 · 보유 비용",
      diagram: reveal(viewRows, 1),
      takeaway: "가격 결정의 기준은 같은 지급을 만드는 데 드는 비용이다.",
      narration: "선물 계약의 가격을 정할 때 무엇과 비교할까?",
      mentions: ["선물 계약", "가격 결정"],
    },
    {
      label: "시장 전망",
      title: "전망을 세운다",
      subtitle: "2.1 · 보유 비용",
      diagram: reveal(viewRows, 2),
      takeaway: "시장 전망에는 미래 가격이 어떤 확률로 나올지 따져야 한다.",
      narration: "가격 결정에는 지급이 같은 거래를 비교하고, 전망에는 미래 가격 분포를 추정한다.",
      mentions: ["미래 가격 분포", "가격 결정"],
    },
  ],
};

const realRows = [["차액 5", "실제 거래 조건"], ["차입금리 상승", "이자 증가"], ["일일정산", "중간 자금 필요"]] as const;

export const CARRY_REAL: ShortExplainerSpec = {
  id: "fn-carry-real",
  tag: "한계",
  question: "차액 5를 다 얻을까?",
  scenes: [
    {
      label: "차액 5",
      title: "가정을 푼다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: reveal(realRows, 0),
      takeaway: "차액 5는 돈을 연 5%로 빌린 결과다.",
      narration: "원자재라면 창고, 운송, 보험, 재고를 당장 쓸 수 있는 이점도 고려한다.",
      mentions: ["차액 5"],
    },
    {
      label: "차입금리 상승",
      title: "금리를 바꾼다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: reveal(realRows, 1),
      takeaway: "차입금리 상승으로 이자가 늘면 남는 몫이 준다.",
      narration: "차액 5는 돈을 연 5%로 빌린 결과다.",
      mentions: ["차입금리 상승", "차입금리 상승"],
    },
    {
      label: "일일정산",
      title: "중간 정산을 넣는다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: reveal(realRows, 2),
      takeaway: "일일정산에 쓸 돈도 마련해야 한다.",
      narration: "돈을 빌리는 조건과 일일정산에 필요한 돈까지 따져야 차액 5가 남을지 알 수 있다.",
      mentions: ["차액 5", "일일정산"],
    },
  ],
};
