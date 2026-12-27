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

const overviRows = [["주가 100", "행사가 100"], ["주가 120", "20 수령"], ["주가 80", "0 수령"]] as const;

export const COPY_OVERVI: ShortExplainerSpec = {
  id: "fn-copy-overvi",
  tag: "지급",
  question: "콜은 만기에 얼마를 줄까?",
  scenes: [
    {
      label: "주가 100",
      title: "주가 100 · 행사가 100",
      subtitle: "3.1 · 옵션 복제 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "오늘 주가 100과 행사가 100이 같다.",
      narration: "주가가 오를 때와 내릴 때를 나눠 만기에 받을 돈을 적어 보자.",
      mentions: ["행사가 100", "주가 100"],
    },
    {
      label: "주가 120",
      title: "주가 120 · 20 수령",
      subtitle: "3.1 · 옵션 복제 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "주가 120이면 100을 내고 120짜리 주식을 살 수 있다.",
      narration: "오늘 주가 100과 행사가 100이 같다.",
      mentions: ["행사가 100", "주가 100"],
    },
    {
      label: "주가 80",
      title: "주가 80 · 0 수령",
      subtitle: "3.1 · 옵션 복제 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "주가 120이면 20을 받고 주가 80이면 **행사하지 않아 0**이다.",
      narration: "주가 120이면 100을 내고 120짜리 주식을 살 수 있다.",
      mentions: ["주가 120", "주가 120"],
    },
  ],
};

const picturRows = [["주가 100", "가중평균"], ["120과 80", "각각 0.5"], ["20과 0", "평균 10"]] as const;

export const COPY_PICTUR: ShortExplainerSpec = {
  id: "fn-copy-pictur",
  tag: "가중치",
  question: "0.5는 어디서 올까?",
  scenes: [
    {
      label: "주가 100",
      title: "주가 100 · 가중평균",
      subtitle: "3.1 · 옵션 복제 (가정)",
      diagram: reveal(picturRows, 0),
      takeaway: "지금 주가 100을 두 경우의 가중평균으로 나타내 보자.",
      narration: "콜의 가격을 10으로 계산할 때 실제로 주가가 오를 확률을 넣지 않았다. 어떻게 가능했을까?",
      mentions: ["주가 100", "가중평균"],
    },
    {
      label: "120과 80",
      title: "120과 80 · 각각 0.5",
      subtitle: "3.1 · 옵션 복제 (가정)",
      diagram: reveal(picturRows, 1),
      takeaway: "120과 80에 각각 0.5를 곱해 더하면 100이다.",
      narration: "지금 주가 100을 두 경우의 가중평균으로 나타내 보자.",
      mentions: ["120과 80", "120과 80"],
    },
    {
      label: "20과 0",
      title: "20과 0 · 평균 10",
      subtitle: "3.1 · 옵션 복제 (가정)",
      diagram: reveal(picturRows, 2),
      takeaway: "주가를 맞춘 가중치로 **20과 0**을 평균하면 10이다. 실제 상승 확률은 모른다.",
      narration: "120과 80에 각각 0.5를 곱해 더하면 100이다.",
      mentions: ["120과 80", "120과 80"],
    },
  ],
};

const needRows = [["같은 만기 지급", "가격 차이"], ["콜 매도", "14 받음"], ["복제 비용", "10 지급"]] as const;

export const COPY_NEED: ShortExplainerSpec = {
  id: "fn-copy-need",
  tag: "주문",
  question: "콜이 더 비싸다면?",
  scenes: [
    {
      label: "같은 만기 지급",
      title: "같은 만기 지급 · 가격 차이",
      subtitle: "3.1 · 옵션 복제 (가정)",
      diagram: reveal(needRows, 0),
      takeaway: "같은 만기 지급을 주는 두 거래의 가격 차이를 본다.",
      narration: "두 거래가 같은 날 같은 금액을 지급한다면 가격 차이를 이용할 수 있다.",
      mentions: ["같은 만기 지급", "가격 차이"],
    },
    {
      label: "콜 매도",
      title: "콜 매도 · 14 받음",
      subtitle: "3.1 · 옵션 복제 (가정)",
      diagram: reveal(needRows, 1),
      takeaway: "시장에서 콜 매도로 14를 받으면 만기에 지급할 의무가 생긴다.",
      narration: "같은 만기 지급을 주는 두 거래의 가격 차이를 본다.",
      mentions: ["같은 만기 지급", "가격 차이"],
    },
    {
      label: "복제 비용",
      title: "복제 비용 · 10 지급",
      subtitle: "3.1 · 옵션 복제 (가정)",
      diagram: reveal(needRows, 2),
      takeaway: "**콜 매도**로 14를 받고 복제에 10을 쓰면 4가 남는다. 계약 이행과 거래가 가능해야 한다.",
      narration: "시장에서 콜 매도로 14를 받으면 만기에 지급할 의무가 생긴다.",
      mentions: ["콜 매도", "콜 매도"],
    },
  ],
};

const sourceRows = [["이항모형", "120과 80"], ["두 경우만", "복제 가능"], ["중간 급등락", "반영에 한계"]] as const;

export const COPY_SOURCE: ShortExplainerSpec = {
  id: "fn-copy-source",
  tag: "모형",
  question: "두 값으로 충분할까?",
  scenes: [
    {
      label: "이항모형",
      title: "이항모형 · 120과 80",
      subtitle: "3.1 · 옵션 복제 (가정)",
      diagram: reveal(sourceRows, 0),
      takeaway: "이항모형에서는 주가가 120과 80 중 하나가 된다고 놓았다.",
      narration: "옵션의 성질과 이항모형을 차례로 살펴야 블랙숄즈 모형에 어떤 가정이 더 필요한지 보인다.",
      mentions: ["120과 80", "이항모형"],
    },
    {
      label: "두 경우만",
      title: "두 경우만 · 복제 가능",
      subtitle: "3.1 · 옵션 복제 (가정)",
      diagram: reveal(sourceRows, 1),
      takeaway: "두 경우만 맞추려면 주식 수량과 현금을 정하면 된다.",
      narration: "이항모형에서는 주가가 120과 80 중 하나가 된다고 놓았다.",
      mentions: ["120과 80", "두 경우만"],
    },
    {
      label: "중간 급등락",
      title: "중간 급등락 · 반영에 한계",
      subtitle: "3.1 · 옵션 복제 (가정)",
      diagram: reveal(sourceRows, 2),
      takeaway: "**이항모형**에서 두 값은 복제를 연습하기 위한 가정이다. 현실의 모든 급등락을 담지는 못한다.",
      narration: "두 경우만 맞추려면 주식 수량과 현금을 정하면 된다.",
      mentions: ["두 경우만", "두 경우만"],
    },
  ],
};

const comparRows = [["금리 0", "풋콜 등식"], ["콜 10", "현금 100"], ["주식 100", "풋 10"]] as const;

export const COPY_COMPAR: ShortExplainerSpec = {
  id: "fn-copy-compar",
  tag: "검산",
  question: "콜이 10이면 풋은?",
  scenes: [
    {
      label: "금리 0",
      title: "금리 0 · 풋콜 등식",
      subtitle: "3.1 · 옵션 복제 (가정)",
      diagram: reveal(comparRows, 0),
      takeaway: "금리 0이면 만기에 쓸 현금 100의 오늘 가치도 100이다.",
      narration: "콜과 현금을 합친 금액이 주식과 풋을 합친 금액과 같은지 검산한다.",
      mentions: ["금리 0"],
    },
    {
      label: "콜 10",
      title: "콜 10 · 현금 100",
      subtitle: "3.1 · 옵션 복제 (가정)",
      diagram: reveal(comparRows, 1),
      takeaway: "콜 10과 현금 100을 더하면 110이다.",
      narration: "금리 0이면 만기에 쓸 현금 100의 오늘 가치도 100이다.",
      mentions: ["현금 100", "금리 0"],
    },
    {
      label: "주식 100",
      title: "주식 100 · 풋 10",
      subtitle: "3.1 · 옵션 복제 (가정)",
      diagram: reveal(comparRows, 2),
      takeaway: "금리 0이고 배당이 없을 때 **콜 10**에 100을 더한 값과 주식 100에 풋 10을 더한 값이 같다.",
      narration: "콜 10과 현금 100을 더하면 110이다.",
      mentions: ["현금 100", "주식 100"],
    },
  ],
};

const limitsRows = [["실제 시장", "모형의 가정"], ["미국형 행사", "만기 전 가능"], ["매매 비용", "복제 비용 변화"]] as const;

export const COPY_LIMITS: ShortExplainerSpec = {
  id: "fn-copy-limits",
  tag: "제약",
  question: "실제로도 꼭 같을까?",
  scenes: [
    {
      label: "실제 시장",
      title: "실제 시장 · 모형의 가정",
      subtitle: "3.1 · 옵션 복제",
      diagram: reveal(limitsRows, 0),
      takeaway: "실제 시장에서는 거래비용과 변동성, 유동성도 살핀다.",
      narration: "자주 거래할 수 있다는 가정이나 변동성이 일정하다는 가정이 깨지면 어떤 위험이 남을까?",
      mentions: ["실제 시장"],
    },
    {
      label: "미국형 행사",
      title: "미국형 행사 · 만기 전 가능",
      subtitle: "3.1 · 옵션 복제",
      diagram: reveal(limitsRows, 1),
      takeaway: "미국형 행사 조건이라면 만기 전에도 권리를 쓸 수 있다.",
      narration: "실제 시장에서는 거래비용과 변동성, 유동성도 살핀다.",
      mentions: ["미국형 행사", "미국형 행사"],
    },
    {
      label: "매매 비용",
      title: "매매 비용 · 복제 비용 변화",
      subtitle: "3.1 · 옵션 복제",
      diagram: reveal(limitsRows, 2),
      takeaway: "**미국형 행사**와 배당, 차입비용에 따라 등식의 적용이 달라진다. 모형 가격은 비교 기준이다.",
      narration: "미국형 행사 조건이라면 만기 전에도 권리를 쓸 수 있다.",
      mentions: ["미국형 행사", "미국형 행사"],
    },
  ],
};
