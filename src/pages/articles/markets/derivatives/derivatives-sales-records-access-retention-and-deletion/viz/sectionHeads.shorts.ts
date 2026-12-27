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

const overviRows = [["설명 녹취", "18분"], ["고객 정보", "판단 근거"], ["주문 화면", "주문 조건"]] as const;

export const REC_OVERVI: ShortExplainerSpec = {
  id: "fn-rec-overvi",
  tag: "녹취",
  question: "18분 녹취에 무엇이 빠질까?",
  scenes: [
    {
      label: "설명 녹취",
      title: "설명 녹취 · 18분",
      subtitle: "3.2 · 판매 기록 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "설명 녹취에는 상담 중 오간 말이 남는다.",
      narration: "상담 내용을 녹음한 파일 외에 판매 당시의 판단을 확인하려면 어떤 자료가 필요할까?",
      mentions: ["설명 녹취"],
    },
    {
      label: "고객 정보",
      title: "고객 정보 · 판단 근거",
      subtitle: "3.2 · 판매 기록 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "고객 정보를 봐야 어떤 조건에서 권유했는지 알 수 있다.",
      narration: "설명 녹취에는 상담 중 오간 말이 남는다.",
      mentions: ["설명 녹취", "고객 정보"],
    },
    {
      label: "주문 화면",
      title: "주문 화면 · 주문 조건",
      subtitle: "3.2 · 판매 기록 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "설명 녹취만 남으면 판단 근거와 주문 조건을 확인하기 어렵다.",
      narration: "고객 정보를 봐야 어떤 조건에서 권유했는지 알 수 있다.",
      mentions: ["설명 녹취", "고객 정보"],
    },
  ],
};

const blackRows = [["고객 정보", "판단 근거"], ["통신과 거래", "상담과 체결"], ["보존 근거", "기간과 접근자"]] as const;

export const REC_BLACK: ShortExplainerSpec = {
  id: "fn-rec-black",
  tag: "기록",
  question: "어떤 자료를 함께 남길까?",
  scenes: [
    {
      label: "고객 정보",
      title: "고객 정보 · 판단 근거",
      subtitle: "3.2 · 판매 기록",
      diagram: reveal(blackRows, 0),
      takeaway: "고객 정보에는 재산과 경험, 손실 감당력 등이 있다.",
      narration: "어떤 정보를 남겨야 할지 정할 때는 열람 권한을 줄 사람도 가려야 한다.",
      mentions: ["고객 정보"],
    },
    {
      label: "통신과 거래",
      title: "통신과 거래 · 상담과 체결",
      subtitle: "3.2 · 판매 기록",
      diagram: reveal(blackRows, 1),
      takeaway: "통신과 거래 기록은 상담 내용과 실제 체결을 연결한다.",
      narration: "고객 정보에는 재산과 경험, 손실 감당력 등이 있다.",
      mentions: ["통신과 거래", "통신과 거래"],
    },
    {
      label: "보존 근거",
      title: "보존 근거 · 기간과 접근자",
      subtitle: "3.2 · 판매 기록",
      diagram: reveal(blackRows, 2),
      takeaway: "고객 정보부터 체결 기록까지 누가 보며 언제까지 보관할지 정한다.",
      narration: "통신과 거래 기록은 상담 내용과 실제 체결을 연결한다.",
      mentions: ["통신과 거래", "통신과 거래"],
    },
  ],
};

const needRows = [["판매 기록", "기간 설정"], ["이른 삭제", "증거 누락"], ["장기 보관", "유출 피해"]] as const;

export const REC_NEED: ShortExplainerSpec = {
  id: "fn-rec-need",
  tag: "기간",
  question: "오래 둘수록 좋을까?",
  scenes: [
    {
      label: "판매 기록",
      title: "판매 기록 · 기간 설정",
      subtitle: "3.2 · 판매 기록",
      diagram: reveal(needRows, 0),
      takeaway: "판매 기록은 자료별로 필요한 기간을 따진다.",
      narration: "자료를 너무 일찍 지울 때와 필요 이상으로 오래 보관할 때의 위험을 비교한다.",
      mentions: ["판매 기록"],
    },
    {
      label: "이른 삭제",
      title: "이른 삭제 · 증거 누락",
      subtitle: "3.2 · 판매 기록",
      diagram: reveal(needRows, 1),
      takeaway: "이른 삭제로 당시 판단을 확인할 자료가 사라질 수 있다.",
      narration: "판매 기록은 자료별로 필요한 기간을 따진다.",
      mentions: ["판매 기록", "이른 삭제"],
    },
    {
      label: "장기 보관",
      title: "장기 보관 · 유출 피해",
      subtitle: "3.2 · 판매 기록",
      diagram: reveal(needRows, 2),
      takeaway: "판매 기록을 보관할 근거만으로 마케팅에 쓸 권한이 생기지는 않는다.",
      narration: "이른 삭제로 당시 판단을 확인할 자료가 사라질 수 있다.",
      mentions: ["판매 기록", "이른 삭제"],
    },
  ],
};

const namesRows = [["제공한 문서", "설명서 3판"], ["최신 4판", "당시 내용 불명"], ["사건번호", "3판 확인"]] as const;

export const REC_NAMES: ShortExplainerSpec = {
  id: "fn-rec-names",
  tag: "판본",
  question: "나중에 어느 판을 찾을까?",
  scenes: [
    {
      label: "제공한 문서",
      title: "제공한 문서 · 설명서 3판",
      subtitle: "3.2 · 판매 기록 (가정)",
      diagram: reveal(namesRows, 0),
      takeaway: "제공한 문서의 판본을 주문에 연결한다.",
      narration: "판매 경위를 밝힐 근거를 남기면서 고객 정보를 지키려면 어떤 절차가 필요할까?",
      mentions: ["제공한 문서"],
    },
    {
      label: "최신 4판",
      title: "최신 4판 · 당시 내용 불명",
      subtitle: "3.2 · 판매 기록 (가정)",
      diagram: reveal(namesRows, 1),
      takeaway: "최신 4판만 남으면 무엇이 바뀌었는지 확인하기 어렵다.",
      narration: "제공한 문서의 판본을 주문에 연결한다.",
      mentions: ["제공한 문서", "최신 4판"],
    },
    {
      label: "사건번호",
      title: "사건번호 · 3판 확인",
      subtitle: "3.2 · 판매 기록 (가정)",
      diagram: reveal(namesRows, 2),
      takeaway: "사건번호로 당시에 쓴 설명서 3판을 찾을 수 있어야 한다.",
      narration: "최신 4판만 남으면 무엇이 바뀌었는지 확인하기 어렵다.",
      mentions: ["설명서 3판", "최신 4판"],
    },
  ],
};

const sourceRows = [["열람 요청", "요구받은 날"], ["법률상 범위", "10일 이내"], ["실제 기간", "시행령 확인"]] as const;

export const REC_SOURCE: ShortExplainerSpec = {
  id: "fn-rec-source",
  tag: "규정",
  question: "10일은 어떤 기한일까?",
  scenes: [
    {
      label: "열람 요청",
      title: "열람 요청 · 요구받은 날",
      subtitle: "3.2 · 판매 기록",
      diagram: reveal(sourceRows, 0),
      takeaway: "열람 요청을 받은 날이 기산점이다.",
      narration: "판매 자료를 보존하는 기간과 열람 요청에 응해야 하는 기간은 다르다.",
      mentions: ["열람 요청"],
    },
    {
      label: "법률상 범위",
      title: "법률상 범위 · 10일 이내",
      subtitle: "3.2 · 판매 기록",
      diagram: reveal(sourceRows, 1),
      takeaway: "법률상 범위와 실제 열람 기한을 구분해야 한다.",
      narration: "열람 요청을 받은 날이 기산점이다.",
      mentions: ["법률상 범위", "법률상 범위"],
    },
    {
      label: "실제 기간",
      title: "실제 기간 · 시행령 확인",
      subtitle: "3.2 · 판매 기록",
      diagram: reveal(sourceRows, 2),
      takeaway: "법률상 범위 안에서 실제 기간은 시행령이 정한다.",
      narration: "법률상 범위와 실제 열람 기한을 구분해야 한다.",
      mentions: ["법률상 범위", "법률상 범위"],
    },
  ],
};

const comparRows = [["도입 안내", "고난도 상품"], ["녹취 후 숙려", "2영업일 이상"], ["숙려 뒤", "의사 재확인"]] as const;

export const REC_COMPAR: ShortExplainerSpec = {
  id: "fn-rec-compar",
  tag: "제도",
  question: "녹취 뒤 무엇을 확인할까?",
  scenes: [
    {
      label: "도입 안내",
      title: "도입 안내 · 고난도 상품",
      subtitle: "3.2 · 판매 기록",
      diagram: reveal(comparRows, 0),
      takeaway: "도입 안내에 나온 적용 대상과 예외를 확인한다.",
      narration: "금융위원회의 제도 도입 안내에서 녹취한 뒤 고객의 뜻을 다시 확인하는 절차를 살핀다.",
      mentions: ["도입 안내"],
    },
    {
      label: "녹취 후 숙려",
      title: "녹취 후 숙려 · 2영업일 이상",
      subtitle: "3.2 · 판매 기록",
      diagram: reveal(comparRows, 1),
      takeaway: "녹취 후 숙려 기간에 고객은 청약 여부를 다시 생각할 수 있다.",
      narration: "도입 안내에 나온 적용 대상과 예외를 확인한다.",
      mentions: ["녹취 후 숙려", "녹취 후 숙려"],
    },
    {
      label: "숙려 뒤",
      title: "숙려 뒤 · 의사 재확인",
      subtitle: "3.2 · 판매 기록",
      diagram: reveal(comparRows, 2),
      takeaway: "도입 안내는 숙려 뒤 청약 의사를 다시 확인하도록 설명한다.",
      narration: "녹취 후 숙려 기간에 고객은 청약 여부를 다시 생각할 수 있다.",
      mentions: ["녹취 후 숙려", "녹취 후 숙려"],
    },
  ],
};

const limitsRows = [["상담 녹취", "발언 확인"], ["이해 여부", "질문과 답변"], ["손실 감당력", "고객 자료"]] as const;

export const REC_LIMITS: ShortExplainerSpec = {
  id: "fn-rec-limits",
  tag: "한계",
  question: "녹음으로 알 수 없는 것은?",
  scenes: [
    {
      label: "상담 녹취",
      title: "상담 녹취 · 발언 확인",
      subtitle: "3.2 · 판매 기록",
      diagram: reveal(limitsRows, 0),
      takeaway: "상담 녹취로 어떤 말을 했는지 확인한다.",
      narration: "기록에서 바로 확인할 수 있는 사실과 다른 자료를 더 살펴야 판단할 수 있는 일을 구분한다.",
      mentions: ["상담 녹취"],
    },
    {
      label: "이해 여부",
      title: "이해 여부 · 질문과 답변",
      subtitle: "3.2 · 판매 기록",
      diagram: reveal(limitsRows, 1),
      takeaway: "이해 여부를 판단하려면 답을 유도한 질문이었는지도 살핀다.",
      narration: "상담 녹취로 어떤 말을 했는지 확인한다.",
      mentions: ["상담 녹취", "이해 여부"],
    },
    {
      label: "손실 감당력",
      title: "손실 감당력 · 고객 자료",
      subtitle: "3.2 · 판매 기록",
      diagram: reveal(limitsRows, 2),
      takeaway: "상담 녹취만으로 이해 여부나 손실 감당력을 단정할 수 없다.",
      narration: "이해 여부를 판단하려면 답을 유도한 질문이었는지도 살핀다.",
      mentions: ["손실 감당력", "손실 감당력"],
    },
  ],
};
