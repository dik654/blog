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

const overviRows = [["주문 입력", ".100초"], ["수량 수정", ".350초"], ["주문 취소", ".600초"]] as const;

export const TIME_OVERVI: ShortExplainerSpec = {
  id: "fn-time-overvi",
  tag: "주문",
  question: "주문 수량은 언제 바뀌었을까?",
  scenes: [
    {
      label: "주문 입력",
      title: "주문 입력 · .100초",
      subtitle: "4.2 · 주문 조사 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "주문 입력 시각은 10시 00분 00.100초다.",
      narration: "주문을 내고 수정하고 취소한 시각을 그보다 앞서 나눈 대화의 시각과 비교한다.",
      mentions: ["주문 입력", ".100초"],
    },
    {
      label: "수량 수정",
      title: "수량 수정 · .350초",
      subtitle: "4.2 · 주문 조사 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "수량 수정은 주문하고 0.250초 뒤에 일어났다.",
      narration: "주문 입력 시각은 10시 00분 00.100초다.",
      mentions: ["주문 입력", ".100초"],
    },
    {
      label: "주문 취소",
      title: "주문 취소 · .600초",
      subtitle: "4.2 · 주문 조사 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "주문 입력부터 주문 취소까지 0.5초가 걸렸다.",
      narration: "수량 수정은 주문하고 0.250초 뒤에 일어났다.",
      mentions: ["주문 입력", "수량 수정"],
    },
  ],
};

const blackRows = [["주문 기록", "계정 확인"], ["기기와 직원", "사용자 대조"], ["당시 대화", "지시 확인"]] as const;

export const TIME_BLACK: ShortExplainerSpec = {
  id: "fn-time-black",
  tag: "신원",
  question: "누가 주문했을까?",
  scenes: [
    {
      label: "주문 기록",
      title: "주문 기록 · 계정 확인",
      subtitle: "4.2 · 주문 조사",
      diagram: reveal(blackRows, 0),
      takeaway: "주문 기록에서 계정과 주문 시각을 찾는다.",
      narration: "거래소와 회사 안에 흩어진 자료에서 누가 무엇을 지시했는지 찾으려면 무엇이 필요할까?",
      mentions: ["주문 기록"],
    },
    {
      label: "기기와 직원",
      title: "기기와 직원 · 사용자 대조",
      subtitle: "4.2 · 주문 조사",
      diagram: reveal(blackRows, 1),
      takeaway: "기기와 직원 정보를 이용해 계정 사용자를 확인한다.",
      narration: "주문 기록에서 계정과 주문 시각을 찾는다.",
      mentions: ["기기와 직원", "기기와 직원"],
    },
    {
      label: "당시 대화",
      title: "당시 대화 · 지시 확인",
      subtitle: "4.2 · 주문 조사",
      diagram: reveal(blackRows, 2),
      takeaway: "주문 기록과 당시 대화를 대조하려면 두 기록의 사용자를 확인해야 한다.",
      narration: "기기와 직원 정보를 이용해 계정 사용자를 확인한다.",
      mentions: ["기기와 직원", "기기와 직원"],
    },
  ],
};

const needRows = [["원본 대화", "발신자와 시각"], ["화면 캡처", "속성 누락 가능"], ["변환 파일", "별도 보관"]] as const;

export const TIME_NEED: ShortExplainerSpec = {
  id: "fn-time-need",
  tag: "캡처",
  question: "화면에서 빠지는 정보는?",
  scenes: [
    {
      label: "원본 대화",
      title: "원본 대화 · 발신자와 시각",
      subtitle: "4.2 · 주문 조사",
      diagram: reveal(needRows, 0),
      takeaway: "원본 대화의 발신자와 서버 시각을 남긴다.",
      narration: "원래 파일과 화면에 표시된 내용을 비교해 보자.",
      mentions: ["원본 대화"],
    },
    {
      label: "화면 캡처",
      title: "화면 캡처 · 속성 누락 가능",
      subtitle: "4.2 · 주문 조사",
      diagram: reveal(needRows, 1),
      takeaway: "화면 캡처에는 첨부파일이나 수정 전 정보가 빠질 수 있다.",
      narration: "원본 대화의 발신자와 서버 시각을 남긴다.",
      mentions: ["원본 대화", "화면 캡처"],
    },
    {
      label: "변환 파일",
      title: "변환 파일 · 별도 보관",
      subtitle: "4.2 · 주문 조사",
      diagram: reveal(needRows, 2),
      takeaway: "화면 캡처만 있으면 수정 이력을 놓칠 수 있다.",
      narration: "화면 캡처에는 첨부파일이나 수정 전 정보가 빠질 수 있다.",
      mentions: ["화면 캡처", "화면 캡처"],
    },
  ],
};

const mechanRows = [["사건번호", "다섯 시각"], ["분석 사본", "검색어 기록"], ["제외한 자료", "판단과 승인"]] as const;

export const TIME_MECHAN: ShortExplainerSpec = {
  id: "fn-time-mechan",
  tag: "검토",
  question: "같은 과정을 다시 확인하려면?",
  scenes: [
    {
      label: "사건번호",
      title: "사건번호 · 다섯 시각",
      subtitle: "4.2 · 주문 조사",
      diagram: reveal(mechanRows, 0),
      takeaway: "사건번호에 대화와 주문, 수정과 취소, 경보를 연결한다.",
      narration: "대화부터 경보까지 다섯 시각을 한 사건번호에 연결하고 검토자가 다시 확인할 수 있게 한다.",
      mentions: ["다섯 시각", "사건번호"],
    },
    {
      label: "분석 사본",
      title: "분석 사본 · 검색어 기록",
      subtitle: "4.2 · 주문 조사",
      diagram: reveal(mechanRows, 1),
      takeaway: "분석 사본과 자료를 찾은 검색어도 기록한다.",
      narration: "사건번호에 대화와 주문, 수정과 취소, 경보를 연결한다.",
      mentions: ["분석 사본", "분석 사본"],
    },
    {
      label: "제외한 자료",
      title: "제외한 자료 · 판단과 승인",
      subtitle: "4.2 · 주문 조사",
      diagram: reveal(mechanRows, 2),
      takeaway: "다른 검토자가 사건번호로 원본과 판단 근거를 확인할 수 있어야 한다.",
      narration: "분석 사본과 자료를 찾은 검색어도 기록한다.",
      mentions: ["분석 사본", "분석 사본"],
    },
  ],
};

const sourceRows = [["CFTC 요청", "사건별 확인"], ["통신 기록", "메신저와 녹음"], ["원본 파일", "속성 보존"]] as const;

export const TIME_SOURCE: ShortExplainerSpec = {
  id: "fn-time-source",
  tag: "미국",
  question: "제출할 자료의 형식은?",
  scenes: [
    {
      label: "CFTC 요청",
      title: "CFTC 요청 · 사건별 확인",
      subtitle: "4.2 · 주문 조사",
      diagram: reveal(sourceRows, 0),
      takeaway: "CFTC 요청을 확인해 제출할 전자 자료의 범위를 정한다.",
      narration: "미국 상품선물거래위원회(CFTC)의 집행 매뉴얼에서 제출 자료의 종류와 형식을 확인한다.",
      mentions: ["CFTC 요청"],
    },
    {
      label: "통신 기록",
      title: "통신 기록 · 메신저와 녹음",
      subtitle: "4.2 · 주문 조사",
      diagram: reveal(sourceRows, 1),
      takeaway: "통신 기록에는 메신저 대화 외에 음성 자료도 포함될 수 있다.",
      narration: "CFTC 요청을 확인해 제출할 전자 자료의 범위를 정한다.",
      mentions: ["CFTC 요청", "통신 기록"],
    },
    {
      label: "원본 파일",
      title: "원본 파일 · 속성 보존",
      subtitle: "4.2 · 주문 조사",
      diagram: reveal(sourceRows, 2),
      takeaway: "CFTC 요청마다 대상과 형식을 따로 확인한다.",
      narration: "통신 기록에는 메신저 대화 외에 음성 자료도 포함될 수 있다.",
      mentions: ["CFTC 요청", "통신 기록"],
    },
  ],
};

const comparRows = [["MiFIR", "제25조"], ["투자회사", "주문·거래 5년"], ["거래시설", "주문과 체결"]] as const;

export const TIME_COMPAR: ShortExplainerSpec = {
  id: "fn-time-compar",
  tag: "규정",
  question: "EU에서 누가 무엇을 남길까?",
  scenes: [
    {
      label: "MiFIR",
      title: "MiFIR · 제25조",
      subtitle: "4.2 · 주문 조사",
      diagram: reveal(comparRows, 0),
      takeaway: "MiFIR 적용 대상과 각자의 역할을 먼저 가린다.",
      narration: "미국의 자료 제출 지침과 유럽연합의 주문 기록 보관 의무가 각각 누구에게 적용되는지 살핀다.",
      mentions: ["MiFIR"],
    },
    {
      label: "투자회사",
      title: "투자회사 · 주문·거래 5년",
      subtitle: "4.2 · 주문 조사",
      diagram: reveal(comparRows, 1),
      takeaway: "투자회사는 감독당국이 주문과 거래 자료를 이용할 수 있게 한다.",
      narration: "MiFIR 적용 대상과 각자의 역할을 먼저 가린다.",
      mentions: ["MiFIR", "투자회사"],
    },
    {
      label: "거래시설",
      title: "거래시설 · 주문과 체결",
      subtitle: "4.2 · 주문 조사",
      diagram: reveal(comparRows, 2),
      takeaway: "투자회사에 적용하는 5년을 다른 관할에 그대로 쓰지 않는다.",
      narration: "투자회사는 감독당국이 주문과 거래 자료를 이용할 수 있게 한다.",
      mentions: ["투자회사", "투자회사"],
    },
  ],
};

const limitsRows = [["빠른 취소", "사건 순서"], ["시장 변화", "위험 관리 가능"], ["판단 근거", "반증과 호가"]] as const;

export const TIME_LIMITS: ShortExplainerSpec = {
  id: "fn-time-limits",
  tag: "판단",
  question: "취소 시각으로 의도를 알까?",
  scenes: [
    {
      label: "빠른 취소",
      title: "빠른 취소 · 사건 순서",
      subtitle: "4.2 · 주문 조사",
      diagram: reveal(limitsRows, 0),
      takeaway: "빠른 취소는 기록에서 바로 드러난다.",
      narration: "같은 시각에 일어난 행동도 시장 상황에 따라 다르게 해석할 수 있다.",
      mentions: ["빠른 취소"],
    },
    {
      label: "시장 변화",
      title: "시장 변화 · 위험 관리 가능",
      subtitle: "4.2 · 주문 조사",
      diagram: reveal(limitsRows, 1),
      takeaway: "시장 변화에 따른 위험 관리였을 가능성도 살핀다.",
      narration: "빠른 취소는 기록에서 바로 드러난다.",
      mentions: ["빠른 취소", "시장 변화"],
    },
    {
      label: "판단 근거",
      title: "판단 근거 · 반증과 호가",
      subtitle: "4.2 · 주문 조사",
      diagram: reveal(limitsRows, 2),
      takeaway: "빠른 취소만으로 주문 의도를 단정할 수 없다.",
      narration: "시장 변화에 따른 위험 관리였을 가능성도 살핀다.",
      mentions: ["빠른 취소", "시장 변화"],
    },
  ],
};
