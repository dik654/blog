import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../../../../../content/book-toc/flow/isms-aml/record-path.ts";

const drawTradeReviewStart = recordPath([
  ["잔액", "같은 시각", "일곱 개"],
  ["주문", "별도 사례", "주문 번호"],
  ["취소", "남은 주문", "한 개 취소"],
]);

export const BEYOND_BALANCE: ShortExplainerSpec = {
  id: "trade-review-start", tag: "잔액과 거래", question: "일곱 개라는 잔액에서 무엇이 빠질까?",
  scenes: [
    {
      label: "잔액", title: "두 장부의 수량은 맞았다",
      subtitle: "보관 수량과 돌려줄 수량을 비교했다",
      diagram: drawTradeReviewStart(1, ["수량 대조", "보관 수량", "일곱 개", "장부 잔액", "일곱 개"]),
      takeaway: "**장부 잔액**은 기준 시각에 남은 수량이다.",
      narration: "앞의 예에서는 세 개가 빠져나간 뒤 수량을 확인했다. 주문을 언제 냈고 언제 취소했는지는 잔액만으로 볼 수 없다.",
      mentions: ["장부 잔액"],
    },
    {
      label: "주문", title: "주문 한 건을 골라 보자",
      subtitle: "일부만 체결된 주문이라고 가정한다",
      diagram: drawTradeReviewStart(2, ["매수 주문", "주문 수량", "세 개", "체결 수량", "두 개"]),
      takeaway: "같은 **주문 번호**로 두 기록을 찾는다.",
      narration: "매수 주문 세 개 중 두 개가 체결됐다. 나머지 한 개가 아직 주문 목록에 있는지, 이미 취소됐는지 살핀다.",
      mentions: ["주문 번호"],
    },
    {
      label: "취소", title: "체결되지 않은 한 개는 취소됐다",
      subtitle: "주문과 체결, 취소를 한 줄에 놓는다",
      diagram: drawTradeReviewStart(3, ["세 개의 결과", "체결", "두 개", "취소", "한 개"]),
      takeaway: "**체결**된 두 개와 취소된 한 개가 구분된다.",
      narration: "세 종류의 기록에서 같은 주문 번호를 찾았다. 이제 상장 공지 전에 매수가 일어난 사례에서 어떤 기록을 더 모아야 하는지 보자.",
      mentions: ["체결"],
    },
  ],
};

const drawTradeReviewClock = recordPath([
  ["공지", "공개 기록", "오후 세 시"],
  ["체결", "매수 기록", "공지 전"],
  ["대조", "열람 기록", "추가 확인"],
]);

export const ORDER_CLOCK: ShortExplainerSpec = {
  id: "trade-review-clock", tag: "기록 시각", question: "공지 20분 전이라는 사실은 무엇을 말할까?",
  scenes: [
    {
      label: "공지", title: "거래소가 공지를 올렸다",
      subtitle: "설명에서는 오후 세 시를 공개 시각으로 잡는다",
      diagram: drawTradeReviewClock(1, ["정보 기록", "문서 종류", "상장 공지", "공개 시각", "세 시"]),
      takeaway: "기록에서 **공개 시각**을 정한다.",
      narration: "거래소가 상장 계획을 언제 작성하고 어디에 알렸는지 확인한다. 이 예에서 모든 시각은 같은 시간대를 따른다.",
      mentions: ["공개 시각"],
    },
    {
      label: "체결", title: "오후 두 시 사십 분에 매수가 체결됐다",
      subtitle: "공지 시각에서 20분을 빼면 체결 시각이다",
      diagram: drawTradeReviewClock(2, ["체결 이력", "체결 시각", "두 시 사십 분", "시간 차이", "20분"]),
      takeaway: "**시간 차이**를 구했다.",
      narration: "주문을 접수한 시각과 실제로 체결한 시각은 다를 수 있다. 여기서는 매수가 체결된 시각을 공지와 비교했다.",
      mentions: ["시간 차이"],
    },
    {
      label: "대조", title: "누가 정보를 읽고 거래했을까?",
      subtitle: "직원 계정과 매수 계정의 관계는 아직 모른다",
      diagram: drawTradeReviewClock(3, ["확인 범위", "직원 열람", "기록 있음", "같은 사람", "미확인"]),
      takeaway: "**같은 사람**이라고 단정할 근거가 더 필요하다.",
      narration: "열람 권한과 실제 열람 기록, 거래한 사람을 구분한다. 시간 순서만으로 그 정보를 이용해 매수했다고 결론 내릴 수 없다.",
      mentions: ["같은 사람"],
    },
  ],
};

const drawTradeReviewLate = recordPath([
  ["발생", "주문 접수", "취소 발생"],
  ["검토", "10초 시점", "취소 미수신"],
  ["정정", "40초 시점", "두 번째 기록"],
]);

export const LATE_CANCEL: ShortExplainerSpec = {
  id: "trade-review-late", tag: "취소 도착", question: "10초에 만든 기록에는 왜 취소가 없을까?",
  scenes: [
    {
      label: "발생", title: "접수한 지 3초 뒤 취소됐다",
      subtitle: "감시 시스템에는 아직 도착하지 않았다",
      diagram: drawTradeReviewLate(1, ["거래 기록", "주문", "0초", "취소", "3초"]),
      takeaway: "**취소**는 주문이 들어온 지 3초 만에 일어났다.",
      narration: "시간의 기준은 새 주문이 들어온 순간이다. 거래소에서 취소한 시각과 감시 시스템이 그 사실을 안 시각에는 차이가 있다.",
      mentions: ["취소"],
    },
    {
      label: "검토", title: "처음 본 기록에는 주문이 남아 있다",
      subtitle: "담당자가 당시에 본 내용을 보관한다",
      diagram: drawTradeReviewLate(2, ["감시 자료", "주문", "도착", "취소", "미도착"]),
      takeaway: "**취소 미수신** 상태로 검토한 사실을 남긴다.",
      narration: "아직 받지 못한 취소를 당시 기록에서 알 수는 없었다. 주문이 계속 살아 있었다는 추정에는 자료가 빠졌을 가능성이 있다.",
      mentions: ["취소 미수신"],
    },
    {
      label: "정정", title: "뒤늦게 취소 기록이 도착했다",
      subtitle: "접수부터 취소까지 3초였음을 확인한다",
      diagram: drawTradeReviewLate(3, ["보완 자료", "취소 발생", "3초", "자료 도착", "40초"]),
      takeaway: "**두 번째 기록**을 만들고 경보를 다시 검토한다.",
      narration: "최초 기록을 보존하고 취소가 일어난 시각을 반영한 자료를 새로 만든다. 두 자료를 대조하면 언제 무엇을 알았는지 설명할 수 있다.",
      mentions: ["두 번째 기록"],
    },
  ],
};

const drawTradeReviewLoad = recordPath([
  ["필요", "경보 480건", "4,800분"],
  ["인력", "담당자 네 명", "1,440분"],
  ["대기", "접수와 처리", "336건"],
]);

export const REVIEW_LOAD: ShortExplainerSpec = {
  id: "trade-review-load", tag: "업무량", question: "하루에 검토를 마치지 못한 경보는 몇 건일까?",
  scenes: [
    {
      label: "필요", title: "한 건에 평균 10분이 걸린다",
      subtitle: "하루 들어온 경보 수와 평균 시간을 곱한다",
      diagram: drawTradeReviewLoad(1, ["필요한 시간", "하루 경보", "480건", "한 건", "10분"]),
      takeaway: "다 검토하려면 **4,800분**이 필요하다.",
      narration: "다른 업무와 어제 처리하지 못한 경보는 일단 제외한다. 지금 필요한 검토 시간에 맞춰 실제 인력이 쓸 수 있는 시간을 센다.",
      mentions: ["4,800분"],
    },
    {
      label: "인력", title: "한 사람은 360분을 쓸 수 있다",
      subtitle: "네 명이 합해서 144건을 검토한다",
      diagram: drawTradeReviewLoad(2, ["검토 인력", "한 사람", "360분", "네 사람", "1,440분"]),
      takeaway: "하루 **1,440분**을 10분씩 나누면 144건을 본다.",
      narration: "이 예에서 네 사람은 하루에 360분씩 경보를 검토한다. 각자 36건을 맡으면 네 사람이 모두 144건을 검토할 수 있다.",
      mentions: ["1,440분"],
    },
    {
      label: "대기", title: "하루가 지나도 336건이 남는다",
      subtitle: "업무 배분과 검토 인력을 점검한다",
      diagram: drawTradeReviewLoad(3, ["접수와 처리", "접수", "480건", "처리", "144건"]),
      takeaway: "**336건**이 다음 날로 넘어간다.",
      narration: "새 경보와 처리량이 매일 같다면 미처 보지 못한 경보가 날마다 늘어난다. 담당자가 검토를 마칠 수 있는지와 위반 의심 여부는 따로 판단한다.",
      mentions: ["336건"],
    },
  ],
};
