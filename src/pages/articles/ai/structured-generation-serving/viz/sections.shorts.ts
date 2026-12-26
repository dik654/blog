import type { ShortDiagram, ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const args: ShortNode = { id: "args", x: C[0], y: R[0], label: "결제 인자", role: "요청 B", tone: "accent" };
const form: ShortNode = { id: "form", x: C[1], y: R[0], label: "형식 검사", role: "통과 (가정)", tone: "store" };
const user: ShortNode = { id: "user", x: C[0], y: R[1], label: "user_id", role: "123" };
const amount: ShortNode = { id: "amount", x: C[1], y: R[1], label: "amount", role: "999999" };
const account: ShortNode = { id: "account", x: C[0], y: R[2], label: "사용자 확인", role: "존재와 권한" };
const limit: ShortNode = { id: "limit", x: C[1], y: R[2], label: "금액 확인", role: "잔액과 한도" };
const policy: ShortNode = { id: "policy", x: C[0], y: R[3], label: "정책 확인", role: "부정 거래 여부" };
const decision: ShortNode = { id: "decision", x: C[1], y: R[3], label: "실행 판단", role: "승인 또는 거절", tone: "accent" };

const parse: ShortEdge[] = [{ from: "args", to: "form" }, { from: "form", to: "user" }, { from: "form", to: "amount" }];
const verify: ShortEdge[] = [{ from: "user", to: "account" }, { from: "amount", to: "limit" }];
const decide: ShortEdge[] = [{ from: "account", to: "policy" }, { from: "limit", to: "policy" }, { from: "policy", to: "decision" }];

function draw(nodes: ShortNode[], edges: ShortEdge[], active: ShortEdge[]): ShortDiagram {
  return {
    nodes, edges,
    pulses: active.map((edge) => ({ ...edge, kind: "request", delay: edge.to === "decision" ? 0.5 : 0 })),
    highlight: nodes.slice(-2).map(node => node.id),
  };
}

export const PAYMENT: ShortExplainerSpec = {
  id: "sg-payment-check",
  tag: "결제 요청 B",
  question: "JSON으로 읽을 수 있으면 바로 결제해도 될까?",
  scenes: [
    {
      label: "형식",
      title: "숫자 두 개가 올 자리에 숫자가 왔다",
      subtitle: "123과 999999가 스키마를 만족하는 경우 (가정)",
      diagram: draw([args, form, user, amount], parse, parse),
      takeaway: "**형식 검사**로 확인한 건 두 필드에 숫자가 들어 있다는 점까지다.",
      narration: "요청 B의 결제 인자를 JSON으로 읽고 user_id와 amount의 자료형을 확인한다. 123과 999999가 형식 검사를 통과했다고 가정하자. 이 두 수만 봐서는 결제가 가능한지 알 수 없다.",
      mentions: ["요청 B", "결제 인자", "형식 검사", "user_id", "amount", "123", "999999"],
    },
    {
      label: "실제 조건",
      title: "요청자가 이 계정으로 999999를 결제할 수 있을까?",
      subtitle: "실제 계정과 금액을 대조한다",
      diagram: draw([args, form, user, amount, account, limit], [...parse, ...verify], verify),
      takeaway: "요청자의 **권한**과 결제에 필요한 **잔액과 한도**를 살핀다.",
      narration: "사용자 확인에서는 123번 사용자가 실제로 존재하는지, 요청자에게 결제 권한이 있는지 살핀다. 금액 확인에서는 999999를 잔액과 한도에 비춰 본다. 결과는 실제 계정 정보가 있어야 알 수 있다.",
      mentions: ["사용자 확인", "금액 확인", "123", "999999", "잔액과 한도"],
    },
    {
      label: "승인 여부",
      title: "정책을 통과한 요청만 실행한다",
      subtitle: "형식이 맞아도 거절할 수 있다",
      diagram: draw([args, form, user, amount, account, limit, policy, decision], [...parse, ...verify, ...decide], decide),
      takeaway: "**정책 확인**까지 마친 뒤에야 결제 실행을 승인하거나 거절한다.",
      narration: "사용자와 금액을 확인한 뒤 부정 거래 여부를 검사한다. 형식 검사에 성공해도 권한이 없거나 정책에 어긋나면 실행을 거절한다. 승인 여부는 생성한 값만으로 정할 수 없다.",
      mentions: ["정책 확인", "부정 거래 여부", "형식 검사", "권한"],
    },
  ],
};
