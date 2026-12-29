// 장면 1 overview, 장면 2 asset-liability-control, 장면 3 proof-withdrawal-boundary, 장면 4 custody-release
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../record-path.ts";

const drawCustodyCheck = recordPath([
  ["출금", "승인한 수량", "세 개"],
  ["대조", "고객 장부", "일곱 개"],
  ["누락", "대조 자료", "누락 확인"],
  ["재검사", "고친 목록", "남은 수량"],
], {
  path: ["2권 거래 검토", "8장 자산 기록", "보관 대조"], origin: { x: 222, y: 99 },
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "custody-check", tag: "보관 대조", question: "지갑에 남은 일곱 개는 장부와 맞을까?",
  scenes: [
    {
      label: "출금", title: "열 개 중 세 개가 나갔다",
      subtitle: "세 건 모두 승인한 대로 전송을 마쳤다",
      diagram: drawCustodyCheck(1, ["수량 변화", "처음", "열 개", "출금", "세 개"]),
      takeaway: "출금이 끝났으니 **열 개**에서 세 개를 뺀다.",
      narration: "같은 자산 한 개씩 세 건의 출금이 확정됐다. 수수료와 다른 거래가 없다면 지갑에 일곱 개가 남아야 한다.",
      mentions: ["열 개"],
    },
    {
      label: "대조", title: "고객에게 돌려줄 수량을 더한다",
      subtitle: "같은 시점에 보관한 수량과 맞춰 본다",
      diagram: drawCustodyCheck(2, ["고객 두 명", "가의 잔액", "다섯 개", "나의 잔액", "두 개"]),
      takeaway: "고객 두 명의 잔액을 더하면 **일곱 개**다.",
      narration: "지갑에 남은 수량도 일곱 개다. 같은 자산을 같은 시점에 세었다. 합계가 맞아도 고객을 빠뜨리거나 주소를 두 번 셌을 수 있다.",
      mentions: ["일곱 개"],
    },
    {
      label: "누락", title: "고객 한 명이 빠지면 어떻게 될까?",
      subtitle: "시험 삼아 나의 잔액을 빼 본다",
      diagram: drawCustodyCheck(3, ["목록 점검", "가만 포함", "다섯 개", "빠진 잔액", "두 개"]),
      takeaway: "**빠진 잔액**을 찾으려면 원래 명단이 필요하다.",
      narration: "보관한 일곱 개를 다섯 개와 비교하면 여유가 있는 듯 보인다. 고객별 장부에서 누락한 두 개를 찾아 대조 목록을 고친다.",
      mentions: ["빠진 잔액"],
    },
    {
      label: "재검사", title: "두 명을 모두 포함해 다시 센다",
      subtitle: "누락된 기록을 복구한 뒤 처음부터 대조한다",
      diagram: drawCustodyCheck(4, ["같은 시각", "고객 잔액", "일곱 개", "보관 수량", "일곱 개"]),
      takeaway: "**남은 수량**과 고객 잔액이 다시 맞는다.",
      narration: "고객 목록과 보관 장소를 점검했다. 일곱 개라는 결과만으로는 어떤 주문이 체결됐는지 알 수 없다. 다음 글에서 시장의 기록으로 넘어간다.",
      mentions: ["남은 수량"],
    },
  ],
};
