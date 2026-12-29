import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../../../../../content/book-toc/flow/isms-aml/record-path.ts";

const drawCustodyCheckLeft = recordPath([
  ["시작", "출금 전", "열 개"],
  ["확정", "가의 출금", "세 개"],
  ["합산", "두 잔액", "일곱 개"],
]);

export const COUNT_LEFT: ShortExplainerSpec = {
  id: "custody-check-left", tag: "출금 뒤", question: "열 개를 맡아 세 개를 내주면 몇 개가 남을까?",
  scenes: [
    {
      label: "시작", title: "열 개를 맡아 보관했다",
      subtitle: "두 고객이 같은 종류의 자산을 맡겼다",
      diagram: drawCustodyCheckLeft(1, ["출금 전", "고객 가", "여덟 개", "고객 나", "두 개"]),
      takeaway: "고객 가가 **여덟 개**를 맡겼다.",
      narration: "고객 나의 두 개까지 합하면 열 개다. 고객별 장부에는 각자의 수량을 나눠 기록했다.",
      mentions: ["여덟 개"],
    },
    {
      label: "확정", title: "고객 가가 세 번 출금했다",
      subtitle: "한 번에 한 개씩 보낸 세 건이 모두 확정됐다",
      diagram: drawCustodyCheckLeft(2, ["가의 잔액", "출금 전", "여덟 개", "출금 후", "다섯 개"]),
      takeaway: "가에게 돌려줄 수량은 **다섯 개**로 줄었다.",
      narration: "승인 내역을 실제 거래와 맞춰 보았다. 수수료와 다른 입출금을 제외한 이 예에서는 가의 잔액에서 세 개를 뺀다.",
      mentions: ["다섯 개"],
    },
    {
      label: "합산", title: "출금하지 않은 나의 두 개도 더한다",
      subtitle: "출금 후 고객별 수량을 합쳤다",
      diagram: drawCustodyCheckLeft(3, ["두 잔액", "고객 가", "다섯 개", "고객 나", "두 개"]),
      takeaway: "**일곱 개**가 장부에 남았다.",
      narration: "장부에 따르면 두 고객에게 일곱 개를 돌려줘야 한다. 다음에는 지갑과 외부 수탁자가 실제로 보관한 수량을 확인한다.",
      mentions: ["일곱 개"],
    },
  ],
};

const drawCustodyCheckTime = recordPath([
  ["시간", "기준 시각", "오후 세 시"],
  ["장소", "최신 명세", "일곱 개"],
  ["대조", "같은 자산", "수량 일치"],
]);

export const SAME_TIME: ShortExplainerSpec = {
  id: "custody-check-time", tag: "보관 내역", question: "지갑과 수탁자의 명세를 그냥 더해도 될까?",
  scenes: [
    {
      label: "시간", title: "먼저 시각과 자산을 맞춘다",
      subtitle: "전송 중인 자산을 양쪽에서 셀 수 있다",
      diagram: drawCustodyCheckTime(1, ["조회 시각", "지갑", "세 시", "수탁 명세", "두 시"]),
      takeaway: "**두 시**에 만든 수탁 명세는 한 시간 전 기록이다.",
      narration: "기준 시각을 오후 세 시로 정했다. 두 시와 세 시 사이에 자산을 옮겼을 수 있어 최신 자료를 요청한다.",
      mentions: ["두 시"],
    },
    {
      label: "장소", title: "보관한 곳에 따라 수량을 나눴다",
      subtitle: "수탁자의 세 개가 지갑의 네 개와 겹치지 않는다",
      diagram: drawCustodyCheckTime(2, ["세 시 잔액", "직접 보관", "네 개", "외부 수탁", "세 개"]),
      takeaway: "**외부 수탁**분도 보관 장소와 권한을 확인한다.",
      narration: "외부 명세와 거래 기록을 대조했다. 직접 관리하는 위치와 겹치는 수량이 없어 두 값을 더한다.",
      mentions: ["외부 수탁"],
    },
    {
      label: "대조", title: "같은 시점에 센 일곱 개가 맞다",
      subtitle: "누구에게 얼마를 돌려줄지도 확인한다",
      diagram: drawCustodyCheckTime(3, ["오후 세 시", "고객 잔액", "일곱 개", "보관 수량", "일곱 개"]),
      takeaway: "**수량 일치**를 확인한 뒤 보관 조건을 살핀다.",
      narration: "같은 종류의 자산을 같은 시각에 비교했다. 얼마를 인터넷과 분리해 보관했는지는 여러 자산의 경제적 가치를 기준으로 따로 계산한다.",
      mentions: ["수량 일치"],
    },
  ],
};

const drawCustodyCheckDebt = recordPath([
  ["계산", "별도 예시", "비율 1.05"],
  ["누락", "고객 명단", "채무 20"],
  ["재계산", "수정 목록", "비율 0.875"],
]);

export const MISSING_DEBT: ShortExplainerSpec = {
  id: "custody-check-debt", tag: "빠진 채무", question: "비율이 1.05여도 무엇이 빠질 수 있을까?",
  scenes: [
    {
      label: "계산", title: "이번에는 비트코인만 비교한다",
      subtitle: "두 수량의 단위는 모두 BTC다",
      diagram: drawCustodyCheckDebt(1, ["자료 범위", "확인 자산", "105", "포함 채무", "100"]),
      takeaway: "**포함 채무**가 비교할 수량의 기준이다.",
      narration: "같은 시각에 확인한 자산 105를 고객에게 돌려줄 수량 100으로 나누면 1.05다. 대조 목록에서 누락된 고객이 없는지 확인한다.",
      mentions: ["포함 채무"],
    },
    {
      label: "누락", title: "빠진 고객의 채무 20을 찾았다",
      subtitle: "자산 수량은 그대로 두고 분모를 바꾼다",
      diagram: drawCustodyCheckDebt(2, ["채무 합계", "원래 목록", "100", "수정 목록", "120"]),
      takeaway: "**수정 목록**에 들어간 채무는 120 BTC다.",
      narration: "자기 기록을 찾은 고객도 다른 고객의 누락을 알아채지는 못한다. 원래 고객별 장부와 대조 목록을 독립적으로 비교해야 한다.",
      mentions: ["수정 목록"],
    },
    {
      label: "재계산", title: "105를 120으로 나눈다",
      subtitle: "채무를 모두 합하자 비율이 1보다 작아졌다",
      diagram: drawCustodyCheckDebt(3, ["BTC 단위", "확인 자산", "105", "수정 채무", "120"]),
      takeaway: "**비율 0.875**는 고친 목록으로 계산한 결과다.",
      narration: "이번 자료에서 확인한 자산은 수정 채무보다 15 BTC 적다. 이 비율을 검토한 뒤에는 실제 출금이 장부에 어떻게 반영됐는지도 확인한다.",
      mentions: ["비율 0.875"],
    },
  ],
};

const drawCustodyCheckAgain = recordPath([
  ["중단", "옛 명세", "확인 보류"],
  ["복구", "거래 기록", "다시 대조"],
  ["판정", "수정 결과", "일곱 개"],
]);

export const CHECK_AGAIN: ShortExplainerSpec = {
  id: "custody-check-again", tag: "복구 시험", question: "기록에 빈칸이 남으면 언제 다시 대조할까?",
  scenes: [
    {
      label: "중단", title: "보관 내역 일부를 확인하지 못했다",
      subtitle: "시험에 한 시간 전 명세를 넣는다",
      diagram: drawCustodyCheckAgain(1, ["시각 비교", "장부", "세 시", "받은 명세", "두 시"]),
      takeaway: "**확인 보류**라고 기록하고 담당자를 지정한다.",
      narration: "두 시에 받은 명세로는 세 시에도 같은 양을 보관했는지 알 수 없다. 대조를 멈추고 새 명세를 요청한다.",
      mentions: ["확인 보류"],
    },
    {
      label: "복구", title: "최신 명세를 받아 다시 계산한다",
      subtitle: "빠진 고객과 중복된 주소도 살펴본다",
      diagram: drawCustodyCheckAgain(2, ["자료 범위", "고객 수", "두 명", "출금 건수", "세 건"]),
      takeaway: "**두 명**의 고객과 세 건의 출금을 다시 확인한다.",
      narration: "제때 온 명세라도 같은 자산이 두 곳에 중복됐다면 고쳐야 한다. 지갑과 수탁자의 거래 기록을 맞추고 출금을 중복으로 처리하지 않았는지 확인한다.",
      mentions: ["두 명"],
    },
    {
      label: "판정", title: "보관 수량과 출금 후 장부가 맞다",
      subtitle: "누락을 다시 넣어도 멈추는지 확인한다",
      diagram: drawCustodyCheckAgain(3, ["검사 기록", "보관 수량", "일곱 개", "남은 차이", "영 개"]),
      takeaway: "**남은 차이**가 없는지 보고 실패 시험도 반복한다.",
      narration: "이번 예에서 직접 보관한 네 개와 수탁자의 세 개를 합하면 일곱 개다. 담당자는 자동 검사가 잘못된 자료를 제대로 걸러 내는지도 본다.",
      mentions: ["남은 차이"],
    },
  ],
};
