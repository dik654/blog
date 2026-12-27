// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["5권 정산과 손실", "거래의 근거", "신용 구간"], origin: { x: 66, y: 173 } },
    nodes: [
      { id: "trade", x: C[0], y: R[0], label: "거래 한 건", role: trade, tone: "accent" },
      { id: "test", x: C[1], y: R[0], label: "확인할 것", role: test, tone: "base" },
      { id: "a", x: C[0], y: R[1], label: "한쪽", role: a, tone: "base" },
      { id: "first", x: C[1], y: R[1], label: "결과", role: first, tone: "store" },
      { id: "b", x: C[0], y: R[2], label: "다른 쪽", role: b, tone: "base" },
      { id: "second", x: C[1], y: R[2], label: "결과", role: second, tone: "store" },
    ],
    edges: [{ from: "trade", to: "test" }, { from: "a", to: "first" }, { from: "b", to: "second" }],
    pulses: [
      { from: "trade", to: "test", kind: "request" },
      { from: "a", to: "first", kind: "request", delay: 0.25 },
      { from: "b", to: "second", kind: "request", delay: 0.5 },
    ],
    highlight: ["first", "second"],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "fn-debt",
  tag: "신용 구간",
  question: "손실 7을 어떻게 나눌까?",
  scenes: [
    {
      label: "배분",
      title: "어느 구간부터 손실을 입을까?",
      subtitle: "3.4 · 신용 구간 (가정)",
      diagram: compare("명목 100", "손실 7", "처음 두 구간", "3과 4", "셋째 구간", "손실 없음"),
      takeaway: "처음 두 구간에서 손실을 모두 떠안는다.",
      narration: "회사채 여러 개를 한데 묶었을 때 손실을 먼저 떠안는 계약은 어느 쪽일까?",
      mentions: ["처음 두 구간"],
    },
    {
      label: "계약",
      title: "계약마다 어떤 값을 확인할까?",
      subtitle: "3.4 · 신용 구간",
      diagram: compare("회사 부도", "회수액 확인", "구간별 계약", "손실 배분", "개별 CDS", "경매 결제"),
      takeaway: "회사 부도 뒤 구간별 계약과 개별 CDS에서 확인할 값은 다르다.",
      narration: "개별 회사의 부도와 회수액, 전체 손실, 손실을 맡을 구간, 계약을 결제할 가격을 구분한다.",
      mentions: ["구간별 계약", "개별 CDS"],
    },
    {
      label: "구간",
      title: "각자 얼마를 맡을까?",
      subtitle: "3.4 · 신용 구간 (가정)",
      diagram: compare("손실 0∼3", "3 부담", "손실 3∼7", "4 부담", "손실 7∼10", "0 부담"),
      takeaway: "손실 7∼10 구간은 전체 손실이 7을 넘어야 손실을 입는다.",
      narration: "각 구간은 시작점을 넘어선 손실 중 구간의 폭만큼만 부담한다.",
      mentions: ["손실 7∼10"],
    },
    {
      label: "결제",
      title: "최종가격 35로 결제한다면?",
      subtitle: "3.4 · 신용 구간 (가정)",
      diagram: compare("개별 CDS", "액면 100", "최종가격 35", "손실률 65%", "1천만 달러", "650만 달러"),
      takeaway: "개별 CDS의 지급액은 미지급분 등을 제외하고 650만 달러다.",
      narration: "여러 회사의 손실을 합산하는 사례와 개별 신용사건 뒤 현금을 지급하는 사례를 비교한다.",
      mentions: ["650만 달러", "개별 CDS"],
    },
    {
      label: "집중",
      title: "손실이 7을 넘는다면?",
      subtitle: "3.4 · 신용 구간",
      diagram: compare("여러 회사", "부도 시점", "개별 부도", "손실 분산 가능", "동시 부도", "상위 구간 손실"),
      takeaway: "동시 부도로 손실이 7을 넘으면 상위 구간도 손실을 입는다.",
      narration: "평균 손실이 같아도 손실이 한꺼번에 몰리면 더 높은 구간까지 영향을 받는다.",
      mentions: ["동시 부도"],
    },
    {
      label: "모형",
      title: "경기가 나쁘면 누가 부도날까?",
      subtitle: "3.4 · 신용 구간 (가정)",
      diagram: compare("경기 충격", "M=−2", "ρ=0", "1곳", "ρ=0.6", "6곳"),
      takeaway: "이 예에서는 경기 충격이 같아도 공통 요인 비중에 따라 부도 수가 달라진다.",
      narration: "계약이 맡은 손실 구간과 시장가격을 설명하는 모형, 현금결제에 쓸 가격을 구분한다.",
      mentions: ["경기 충격"],
    },
    {
      label: "기록",
      title: "두 계산은 어디에 적을까?",
      subtitle: "3.4 · 신용 구간 (가정)",
      diagram: compare("포트폴리오", "손실 7", "구간별 배분", "3·4·0", "별도 CDS", "최종가격 35"),
      takeaway: "구간별 배분은 계약마다 적고 별도 CDS는 최종가격과 결제일을 확인한다.",
      narration: "손실 배분을 기록할 때와 개별 계약의 지급액을 정할 때 확인할 자료가 다르다.",
      mentions: ["구간별 배분", "별도 CDS"],
    },
    {
      label: "기준",
      title: "베이스 상관은 어떻게 구할까?",
      subtitle: "3.4 · 신용 구간",
      diagram: compare("세 구간", "시장가치 합", "가상 0∼10", "모형 가격", "두 값 일치", "상관 역산"),
      takeaway: "세 구간의 시장가치 합과 가상 구간의 모형 가격을 맞춘다.",
      narration: "국제결제은행(BIS)의 설명에 따라 실제 거래되는 여러 구간을 하나로 합쳐 보자.",
      mentions: ["시장가치 합", "모형 가격"],
    },
    {
      label: "절차",
      title: "신용사건 여부는 누가 정할까?",
      subtitle: "3.4 · 신용 구간",
      diagram: compare("개별 CDS", "계약 확인", "결정위원회", "신용사건 판단", "경매 조건", "일정과 채무"),
      takeaway: "결정위원회 판단 뒤 계약에 적용할 경매 조건을 확인한다.",
      narration: "계약의 가격을 매길 때와 실제 부도 뒤 지급할 금액을 정할 때는 서로 다른 값을 쓴다.",
      mentions: ["결정위원회", "경매 조건"],
    },
    {
      label: "한계",
      title: "상관 30%가 부도확률일까?",
      subtitle: "3.4 · 신용 구간 (가정)",
      diagram: compare("상관 30%", "모형 입력", "시장 호가", "가격 보정", "공동부도 확률", "별도 추정"),
      takeaway: "상관 30%만으로 두 회사가 함께 부도날 확률을 알 수 없다.",
      narration: "시장 호가를 재현하는 곡선과 미래의 공동부도를 예측하는 확률표는 어떻게 다를까?",
      mentions: ["상관 30%", "시장 호가"],
    },
  ],
};
