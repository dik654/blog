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

const blackRows = [["금리곡선", "지급일별 계산"], ["선도금리", "4.00%"], ["연금계수", "8.5"]] as const;

export const CUBE_BLACK: ShortExplainerSpec = {
  id: "fn-cube-black",
  tag: "곡선",
  question: "금리곡선에서 얻는 값은?",
  scenes: [
    {
      label: "금리곡선",
      title: "금리곡선 · 지급일별 계산",
      subtitle: "3.1 · 스왑션 호가 (가정)",
      diagram: reveal(blackRows, 0),
      takeaway: "금리곡선으로 지급일마다 받을 돈의 현재가치를 구한다.",
      narration: "금리 차이를 돈으로 바꾸는 데 필요한 값과 앞으로 금리가 변할 폭을 구분하자.",
      mentions: ["금리곡선"],
    },
    {
      label: "선도금리",
      title: "선도금리 · 4.00%",
      subtitle: "3.1 · 스왑션 호가 (가정)",
      diagram: reveal(blackRows, 1),
      takeaway: "선도금리는 미래에 시작할 스왑의 고정금리다.",
      narration: "금리곡선으로 지급일마다 받을 돈의 현재가치를 구한다.",
      mentions: ["금리곡선", "선도금리"],
    },
    {
      label: "연금계수",
      title: "연금계수 · 8.5",
      subtitle: "3.1 · 스왑션 호가 (가정)",
      diagram: reveal(blackRows, 2),
      takeaway: "선도금리는 행사가와 비교하고 연금계수는 차이를 돈으로 바꿀 때 쓴다.",
      narration: "선도금리는 미래에 시작할 스왑의 고정금리다.",
      mentions: ["선도금리", "연금계수"],
    },
  ],
};

const caseRows = [["행사가 차이", "10bp"], ["명목 1억 원", "차이 10만 원"], ["연금계수 8.5", "85만 원"]] as const;

export const CUBE_CASE: ShortExplainerSpec = {
  id: "fn-cube-case",
  tag: "가치",
  question: "금리 차이를 돈으로 바꾸면?",
  scenes: [
    {
      label: "행사가 차이",
      title: "행사가 차이 · 10bp",
      subtitle: "3.1 · 스왑션 호가 (가정)",
      diagram: reveal(caseRows, 0),
      takeaway: "행사가 차이 10bp를 소수로 바꾸면 0.001이다.",
      narration: "기초 스왑의 금리 차이를 먼저 금액으로 환산한 뒤 옵션의 가치와 비교한다.",
      mentions: ["행사가 차이", "10bp"],
    },
    {
      label: "명목 1억 원",
      title: "명목 1억 원 · 차이 10만 원",
      subtitle: "3.1 · 스왑션 호가 (가정)",
      diagram: reveal(caseRows, 1),
      takeaway: "명목 1억 원에 0.001을 곱한다.",
      narration: "행사가 차이 10bp를 소수로 바꾸면 0.001이다.",
      mentions: ["명목 1억 원", "명목 1억 원"],
    },
    {
      label: "연금계수 8.5",
      title: "연금계수 8.5 · 85만 원",
      subtitle: "3.1 · 스왑션 호가 (가정)",
      diagram: reveal(caseRows, 2),
      takeaway: "85만 원은 기초 스왑의 금리 차이를 돈으로 바꾼 값이다.",
      narration: "명목 1억 원에 0.001을 곱한다.",
      mentions: ["명목 1억 원", "명목 1억 원"],
    },
  ],
};

const picturRows = [["시장 호가", "모형 보정"], ["빈칸 보간", "가격과 민감도"], ["이튿날 호가", "손익 대조"]] as const;

export const CUBE_PICTUR: ShortExplainerSpec = {
  id: "fn-cube-pictur",
  tag: "호가",
  question: "가격을 어떻게 검증할까?",
  scenes: [
    {
      label: "시장 호가",
      title: "시장 호가 · 모형 보정",
      subtitle: "3.1 · 스왑션 호가",
      diagram: reveal(picturRows, 0),
      takeaway: "시장 호가의 단위와 시각에 맞춰 금리곡선을 고른다.",
      narration: "시장 호가를 받을 때부터 이 거래를 장부에 적고 이튿날 손익을 검토할 때까지 무엇을 확인할까?",
      mentions: ["시장 호가"],
    },
    {
      label: "빈칸 보간",
      title: "빈칸 보간 · 가격과 민감도",
      subtitle: "3.1 · 스왑션 호가",
      diagram: reveal(picturRows, 1),
      takeaway: "빈칸 보간에 쓴 모형이 가격과 민감도에 영향을 준다.",
      narration: "시장 호가의 단위와 시각에 맞춰 금리곡선을 고른다.",
      mentions: ["가격과 민감도", "시장 호가"],
    },
    {
      label: "이튿날 호가",
      title: "이튿날 호가 · 손익 대조",
      subtitle: "3.1 · 스왑션 호가",
      diagram: reveal(picturRows, 2),
      takeaway: "이튿날 호가와 손익을 비교해 보간과 모형의 가정을 검증한다.",
      narration: "빈칸 보간에 쓴 모형이 가격과 민감도에 영향을 준다.",
      mentions: ["가격과 민감도", "이튿날 호가"],
    },
  ],
};

const needRows = [["선도금리 4%", "등가격 부근"], ["로그정규 20%", "정규 약 80bp"], ["정규 70bp", "약 17.5%"]] as const;

export const CUBE_NEED: ShortExplainerSpec = {
  id: "fn-cube-need",
  tag: "단위",
  question: "70bp와 20%가 같을까?",
  scenes: [
    {
      label: "선도금리 4%",
      title: "선도금리 4% · 등가격 부근",
      subtitle: "3.1 · 스왑션 호가 (가정)",
      diagram: reveal(needRows, 0),
      takeaway: "선도금리 4%에 로그정규 변동성을 곱해 근삿값을 구한다.",
      narration: "변동성 숫자를 비교하려면 금리 변화의 단위와 분포에 관한 가정부터 맞춰야 한다.",
      mentions: ["선도금리 4%"],
    },
    {
      label: "로그정규 20%",
      title: "로그정규 20% · 정규 약 80bp",
      subtitle: "3.1 · 스왑션 호가 (가정)",
      diagram: reveal(needRows, 1),
      takeaway: "로그정규 20%는 이 조건에서 정규 약 80bp다.",
      narration: "선도금리 4%에 로그정규 변동성을 곱해 근삿값을 구한다.",
      mentions: ["정규 약 80bp", "로그정규 20%"],
    },
    {
      label: "정규 70bp",
      title: "정규 70bp · 약 17.5%",
      subtitle: "3.1 · 스왑션 호가 (가정)",
      diagram: reveal(needRows, 2),
      takeaway: "정규 70bp는 로그정규로 약 17.5%다.",
      narration: "로그정규 20%는 이 조건에서 정규 약 80bp다.",
      mentions: ["정규 약 80bp", "로그정규 20%"],
    },
  ],
};

const namesRows = [["변동성 큐브", "세 좌표 확인"], ["실제 호가", "관측값 확인"], ["호가 없음", "보간값 검토"]] as const;

export const CUBE_NAMES: ShortExplainerSpec = {
  id: "fn-cube-names",
  tag: "자료",
  question: "언제 큐브를 쓸까?",
  scenes: [
    {
      label: "변동성 큐브",
      title: "변동성 큐브 · 세 좌표 확인",
      subtitle: "3.1 · 스왑션 호가",
      diagram: reveal(namesRows, 0),
      takeaway: "변동성 큐브를 읽으려면 호가 방식도 알아야 한다.",
      narration: "금액과 변동성의 분포 가정, 시장 호가를 읽는 위치를 구분한다.",
      mentions: ["변동성 큐브"],
    },
    {
      label: "실제 호가",
      title: "실제 호가 · 관측값 확인",
      subtitle: "3.1 · 스왑션 호가",
      diagram: reveal(namesRows, 1),
      takeaway: "실제 호가가 있으면 시각과 단위를 본다.",
      narration: "변동성 큐브를 읽으려면 호가 방식도 알아야 한다.",
      mentions: ["변동성 큐브", "실제 호가"],
    },
    {
      label: "호가 없음",
      title: "호가 없음 · 보간값 검토",
      subtitle: "3.1 · 스왑션 호가",
      diagram: reveal(namesRows, 2),
      takeaway: "변동성 큐브에 숫자가 있어도 직접 관측한 값인지 확인한다.",
      narration: "실제 호가가 있으면 시각과 단위를 본다.",
      mentions: ["변동성 큐브", "실제 호가"],
    },
  ],
};

const comparRows = [["LSEG 큐브", "만기와 기간"], ["세 번째 축", "행사가·델타"], ["변동성", "두 호가 방식"]] as const;

export const CUBE_COMPAR: ShortExplainerSpec = {
  id: "fn-cube-compar",
  tag: "축",
  question: "행사가 외에 어떤 축이 있을까?",
  scenes: [
    {
      label: "LSEG 큐브",
      title: "LSEG 큐브 · 만기와 기간",
      subtitle: "3.1 · 스왑션 호가",
      diagram: reveal(comparRows, 0),
      takeaway: "LSEG 큐브에서도 옵션 만기와 스왑 기간을 구분한다.",
      narration: "런던증권거래소그룹(LSEG)의 자료를 열어 필요한 변동성을 어느 축에서 찾을지 확인한다.",
      mentions: ["LSEG 큐브", "변동성"],
    },
    {
      label: "세 번째 축",
      title: "세 번째 축 · 행사가·델타",
      subtitle: "3.1 · 스왑션 호가",
      diagram: reveal(comparRows, 1),
      takeaway: "세 번째 축의 단위를 확인해야 같은 위치를 찾을 수 있다.",
      narration: "LSEG 큐브에서도 옵션 만기와 스왑 기간을 구분한다.",
      mentions: ["LSEG 큐브", "세 번째 축"],
    },
    {
      label: "변동성",
      title: "변동성 · 두 호가 방식",
      subtitle: "3.1 · 스왑션 호가",
      diagram: reveal(comparRows, 2),
      takeaway: "LSEG 큐브는 세 번째 축에 행사가 또는 델타를 쓴다.",
      narration: "세 번째 축의 단위를 확인해야 같은 위치를 찾을 수 있다.",
      mentions: ["LSEG 큐브", "세 번째 축"],
    },
  ],
};

const limitsRows = [["먼 만기", "드문 호가"], ["보간과 외삽", "모형 의존"], ["실제 거래", "가격과 수량"]] as const;

export const CUBE_LIMITS: ShortExplainerSpec = {
  id: "fn-cube-limits",
  tag: "거래",
  question: "곡면의 가격에 거래할 수 있을까?",
  scenes: [
    {
      label: "먼 만기",
      title: "먼 만기 · 드문 호가",
      subtitle: "3.1 · 스왑션 호가",
      diagram: reveal(limitsRows, 0),
      takeaway: "먼 만기에서는 실제로 관찰한 호가가 적을 수 있다.",
      narration: "실제 호가가 드문 구간에는 보간과 외삽으로 구한 값이 많아진다.",
      mentions: ["보간과 외삽", "먼 만기"],
    },
    {
      label: "보간과 외삽",
      title: "보간과 외삽 · 모형 의존",
      subtitle: "3.1 · 스왑션 호가",
      diagram: reveal(limitsRows, 1),
      takeaway: "보간과 외삽은 모두 모형의 영향을 받는다.",
      narration: "먼 만기에서는 실제로 관찰한 호가가 적을 수 있다.",
      mentions: ["보간과 외삽", "보간과 외삽"],
    },
    {
      label: "실제 거래",
      title: "실제 거래 · 가격과 수량",
      subtitle: "3.1 · 스왑션 호가",
      diagram: reveal(limitsRows, 2),
      takeaway: "실제 거래에서는 매수·매도 가격 차이와 거래할 수량도 살핀다.",
      narration: "보간과 외삽은 모두 모형의 영향을 받는다.",
      mentions: ["보간과 외삽", "보간과 외삽"],
    },
  ],
};
