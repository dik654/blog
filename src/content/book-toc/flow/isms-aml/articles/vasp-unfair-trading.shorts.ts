// 장면 1 overview, 장면 2 information-order-boundary, 장면 3 manipulation-surveillance-case, 장면 4 market-release
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../record-path.ts";

const drawTradeReview = recordPath([
  ["잔액", "남은 수량", "일곱 개"],
  ["시각", "공지 기록", "매수 기록"],
  ["검토", "감시 경보", "검토 자료"],
  ["시험", "검토 자료", "주문 이력"],
], {
  path: ["2권 거래 검토", "8장 자산 기록", "주문 검토"], origin: { x: 66, y: 99 },
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "trade-review", tag: "주문 검토", question: "남은 일곱 개로 매수 시각까지 알 수 있을까?",
  scenes: [
    {
      label: "잔액", title: "지갑에는 일곱 개가 남았다",
      subtitle: "같은 잔액이라도 거래 과정은 다를 수 있다",
      diagram: drawTradeReview(1, ["알 수 있는 값", "보관 수량", "일곱 개", "매수 시각", "미확인"]),
      takeaway: "**매수 시각**은 지갑 잔액에 나오지 않는다.",
      narration: "앞에서 맞춰 본 두 장부에는 일곱 개가 남았다. 이번에는 상장 공지 전 매수가 있었는지 알아보려고 별도의 거래 사례에서 주문 이력을 꺼낸다.",
      mentions: ["매수 시각"],
    },
    {
      label: "시각", title: "공지 20분 전에 매수가 있었다",
      subtitle: "정보를 읽은 계정과 거래한 계정을 구분한다",
      diagram: drawTradeReview(2, ["시간 비교", "공개 공지", "오후 세 시", "매수 체결", "두 시 사십 분"]),
      takeaway: "**매수 체결**이 공지보다 앞섰다.",
      narration: "공지 시각을 오후 세 시로 두었다. 두 시 사십 분의 매수와 직원의 열람 기록을 나란히 놓는다. 거래한 사람과 정보를 사용했는지를 더 살펴야 한다.",
      mentions: ["매수 체결"],
    },
    {
      label: "검토", title: "늦게 들어온 취소를 반영한다",
      subtitle: "거래소에서 일어난 시각과 받은 시각을 구분한다",
      diagram: drawTradeReview(3, ["취소 기록", "발생", "삼 초 뒤", "도착", "사십 초 뒤"]),
      takeaway: "취소가 **발생**한 시각으로 주문 이력을 고친다.",
      narration: "다른 주문의 취소 자료가 늦게 도착했다. 검토자가 당시 본 내용과 나중에 바로잡은 내용을 따로 보관한다. 고친 기록으로 경보의 근거를 다시 살핀다.",
      mentions: ["발생"],
    },
    {
      label: "시험", title: "경보를 제때 확인할 수 있을까?",
      subtitle: "하루에 경보 480건이 들어오는 경우를 살핀다",
      diagram: drawTradeReview(4, ["하루 처리", "접수 건수", "480건", "검토 가능", "144건"]),
      takeaway: "**주문 이력**에 검토 근거와 처리 기록을 연결한다.",
      narration: "네 명이 하루에 각자 360분씩 일하고 한 건이 10분 걸리면 144건을 처리한다. 남는 336건에 어떻게 대응할지 시험해 보고 기록 누락과 지연을 점검한다.",
      mentions: ["주문 이력"],
    },
  ],
};
