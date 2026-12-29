// 장면 1 overview, 장면 2 key-signing-boundary, 장면 3 withdrawal-operations, 장면 4 wallet-release
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../record-path.ts";

const drawOneWithdrawal = recordPath([
  ["요청", "출금 세 건", "첫째 건"],
  ["승인", "요청 내역", "승인 기록"],
  ["확인", "서명 결과", "실행 내역"],
  ["시험", "모의 출금", "승인한 수량"],
], {
  path: ["2권 거래 검토", "8장 자산 기록", "출금 승인"], origin: { x: 222, y: 25 },
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "one-withdrawal", tag: "출금 승인", question: "출금 화면의 수량과 실제로 보낸 수량이 같을까?",
  scenes: [
    {
      label: "요청", title: "한 개씩 세 번 출금했다",
      subtitle: "첫 번째 요청에서 수량과 받을 곳을 읽는다",
      diagram: drawOneWithdrawal(1, ["첫 번째 출금", "보낼 수량", "한 개", "받을 곳", "주소 가"]),
      takeaway: "**첫째 건**은 주소 가로 한 개를 보내 달라는 요청이다.",
      narration: "세 건을 합하면 세 개다. 합계만 보면 첫 번째 출금이 어디로 갔는지 알 수 없다. 요청 한 건을 골라 수량과 주소를 짝지어 본다.",
      mentions: ["첫째 건"],
    },
    {
      label: "승인", title: "서명 직전에도 주소 가가 맞을까?",
      subtitle: "같은 수량을 엉뚱한 곳에 보내면 안 된다",
      diagram: drawOneWithdrawal(2, ["받을 주소", "승인 화면", "주소 가", "서명 대상", "주소 가"]),
      takeaway: "**서명 대상**과 승인한 내용을 대조한다.",
      narration: "두 기록에서 같은 출금 번호를 찾았다. 주소와 수량을 맞춰 본 뒤 한도와 담당자 권한, 사용할 키도 확인한다.",
      mentions: ["서명 대상"],
    },
    {
      label: "확인", title: "서명 후 실제로 보낸 내역을 찾는다",
      subtitle: "거래가 확정되면 장부에 한 번만 반영한다",
      diagram: drawOneWithdrawal(3, ["수량 대조", "전송 확인", "한 개", "장부 차감", "한 개"]),
      takeaway: "**장부 차감**은 같은 건을 두 번 세면 안 된다.",
      narration: "요청 번호에 연결된 거래가 지정한 주소로 가서 정한 확정 기준을 충족했다. 장부에서 빠진 수량도 한 개인지 확인한다.",
      mentions: ["장부 차감"],
    },
    {
      label: "시험", title: "주소가 달라졌을 때도 시험한다",
      subtitle: "나머지 두 건은 각자의 승인 기록과 맞춘다",
      diagram: drawOneWithdrawal(4, ["세 건 대조", "승인 합계", "세 개", "실제 출금", "세 개"]),
      takeaway: "세 건을 각각 대조하고 **승인한 수량**을 합한다.",
      narration: "시험에서는 주소가 다른 요청을 막는지 확인한다. 실제 기록에서는 둘째와 셋째도 한 개씩 승인한 주소로 나갔다. 다음 글에서 처음 열 개 중 몇 개가 남았는지 살핀다.",
      mentions: ["승인한 수량"],
    },
  ],
};
