// 장면 1 overview, 장면 2 baseapp, 장면 3 runtx-pipeline, 장면 4 module-architecture, 장면 5 state-management
import { SHORT_COL as C, SHORT_ROW as R, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

const box = (id: string, column: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, x: C[column], y: R[row], label, role, tone });

const zoom = { path: ["5권 앱과 합의", "1부 블록 전달", "1장 역할 구분"], origin: { x: 222, y: 25 } };
const tx = box("tx", 0, 0, "보낸 거래", "송금 10·fee 1");
const app = box("app", 1, 0, "앱의 규칙", "거래를 실행", "accent");
const check = box("check", 1, 1, "check state", "A 99 · seq 8");
const ante = box("ante", 0, 1, "ante child", "A 99 · seq 8");
const msg = box("msg", 0, 2, "message child", "A 89 · B 30");
const keeper = box("keeper", 1, 2, "bank keeper", "잔액 수정");
const commit = box("commit", 0, 3, "root Commit", "v41 저장");
const before = box("state", 1, 3, "갱신할 상태", "A 100 · B 20", "store");
const after = box("state", 1, 3, "갱신할 상태", "A 89 · B 30", "store");

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc070",
  tag: "앱의 규칙",
  question: "송금은 언제 장부에 남을까?",
  scenes: [
    {
      label: "거래",
      title: "Alice의 거래 한 건을 따라간다",
      subtitle: "Alice는 100, Bob은 20을 갖고 시작한다.",
      diagram: { zoom, nodes: [tx, app, before], edges: [{ from: "tx", to: "app" }, { from: "app", to: "state" }], pulses: [{ from: "tx", to: "app", kind: "request" }], highlight: ["app"] },
      takeaway: "**보낸 거래**가 곧바로 잔액을 바꾸지는 않는다.",
      narration: "보낸 거래를 앱의 규칙이 실행해야 갱신할 상태가 정해진다. 처음 잔액은 A 100 · B 20이다.",
      mentions: ["보낸 거래", "앱의 규칙", "갱신할 상태"],
    },
    {
      label: "접수",
      title: "접수 검사는 따로 적어 둔다",
      subtitle: "CheckTx는 송금을 실행하지 않는다.",
      diagram: { zoom, nodes: [tx, app, check, before], edges: [{ from: "tx", to: "app" }, { from: "app", to: "check" }], pulses: [{ from: "app", to: "check", kind: "payload" }], highlight: ["check"] },
      takeaway: "**check state**에는 fee와 순번 변화만 남는다.",
      narration: "CheckTx를 통과하면 check state가 A 99 · seq 8이 된다. 갱신할 상태의 저장 값은 그대로다.",
      mentions: ["check state", "A 99 · seq 8", "갱신할 상태"],
    },
    {
      label: "두 사본",
      title: "ante와 송금을 나눠 계산한다",
      subtitle: "블록에서 같은 거래를 다시 실행한다.",
      diagram: { zoom, nodes: [tx, app, check, ante, msg, before], edges: [{ from: "tx", to: "app" }, { from: "app", to: "check" }, { from: "tx", to: "ante" }, { from: "ante", to: "msg" }], pulses: [{ from: "tx", to: "ante", kind: "request" }, { from: "ante", to: "msg", kind: "payload", delay: 0.3 }], highlight: ["ante", "msg"] },
      takeaway: "송금이 실패해도 합쳐 둔 **ante child**의 변경은 남는다.",
      narration: "먼저 ante child가 fee와 순번을 처리하고, 이어서 message child가 A 89 · B 30을 계산한다.",
      mentions: ["ante child", "message child"],
    },
    {
      label: "권한",
      title: "잔액은 keeper가 고친다",
      subtitle: "요청을 검사한 뒤 keeper를 부른다.",
      diagram: { zoom, nodes: [tx, app, check, ante, msg, keeper, before], edges: [{ from: "tx", to: "app" }, { from: "app", to: "check" }, { from: "tx", to: "ante" }, { from: "ante", to: "msg" }, { from: "msg", to: "keeper" }], pulses: [{ from: "msg", to: "keeper", kind: "request" }], highlight: ["keeper"] },
      takeaway: "**bank keeper**가 송금의 잔액 수정을 맡는다.",
      narration: "message child 안에서 검사를 마친 송금은 bank keeper를 거쳐 두 잔액에 적힌다.",
      mentions: ["message child", "bank keeper"],
    },
    {
      label: "저장",
      title: "Commit 뒤에 새 값이 확정된다",
      subtitle: "합친 값으로 AppHash를 계산한 다음이다.",
      diagram: { zoom, nodes: [tx, app, check, ante, msg, keeper, commit, after], edges: [{ from: "tx", to: "app" }, { from: "app", to: "check" }, { from: "tx", to: "ante" }, { from: "ante", to: "msg" }, { from: "msg", to: "keeper" }, { from: "msg", to: "commit" }, { from: "commit", to: "state" }], pulses: [{ from: "msg", to: "commit", kind: "payload" }, { from: "commit", to: "state", kind: "payload", delay: 0.3 }], highlight: ["commit", "state"] },
      takeaway: "**root Commit**이 끝나야 조회가 새 잔액을 읽는다.",
      narration: "root Commit이 v41 저장을 마치면 갱신할 상태는 A 89 · B 30이 된다.",
      mentions: ["root Commit", "v41 저장", "갱신할 상태"],
    },
  ],
};
