// 장면 1 overview, 장면 2 block-finality, 장면 3 system-transaction, 장면 4 vault-accounting, 장면 5 failure-boundaries
import { SHORT_COL as C, SHORT_ROW as R, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

const box = (id: string, column: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, x: C[column], y: R[row], label, role, tone });

const zoom = { path: ["5권 앱과 합의", "2부 체인 비교", "5장 후속 처리"], origin: { x: 222, y: 99 } };
const block = box("block", 0, 0, "확정된 블록", "H42 · V");
const vote = box("vote", 1, 0, "precommit", "2/3 초과");
const pay = box("pay", 0, 1, "H43 거래 0", "V를 처리", "accent");
const record = box("record", 1, 1, "보상 기록", "A에 0.6525", "store");
const alice = box("alice", 1, 2, "Alice 적립", "0.06525");
const idle = box("chef", 0, 2, "BeraChef", "미준비면 0", "warn");

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc-berachain",
  tag: "보상 반영",
  question: "Alice 몫은 언제 늘까?",
  scenes: [
    {
      label: "질문",
      title: "확정된 블록과 Alice의 몫",
      subtitle: "검증자 V가 만든 H42 (설명용)",
      diagram: { zoom, nodes: [block, box("alice", 1, 2, "Alice 적립", "H42에선 0")], highlight: ["block"] },
      takeaway: "**확정된 블록** H42만으로 Alice의 WBERA는 늘지 않는다.",
      narration: "V가 H42를 만들었다. 이 확정된 블록에서 Alice 적립이 바로 생기지는 않는다.",
      mentions: ["확정된 블록", "Alice 적립", "H42"],
    },
    {
      label: "확정",
      title: "합의가 정하는 범위",
      subtitle: "순서·실행 상태·제안자",
      diagram: { zoom, nodes: [block, vote, box("alice", 1, 2, "Alice 적립", "아직 0")], edges: [{ from: "vote", to: "block" }], pulses: [{ from: "vote", to: "block", kind: "request" }], highlight: ["vote"] },
      takeaway: "**2/3 초과** precommit이 H42와 V를 확정한다.",
      narration: "voting power 2/3 초과의 precommit으로 H42가 확정된다. 보상 배분은 아직 실행 전이다.",
      mentions: ["2/3 초과", "precommit", "H42"],
    },
    {
      label: "호출",
      title: "다음 블록의 첫 transaction",
      subtitle: "H43의 index 0",
      diagram: { zoom, nodes: [block, vote, pay, box("alice", 1, 2, "Alice 적립", "아직 0")], edges: [{ from: "vote", to: "block" }, { from: "block", to: "pay" }], pulses: [{ from: "block", to: "pay", kind: "payload" }], highlight: ["pay"] },
      takeaway: "**H43 거래 0**이 이전 제안자 V의 보상을 처리한다.",
      narration: "H43 거래 0은 H42의 제안자 V를 인자로 받아 보상 분배를 호출한다.",
      mentions: ["H43 거래 0", "V"],
    },
    {
      label: "적립",
      title: "vault에 적고 시간에 나눈다",
      subtitle: "Vault A 50%, Alice 지분 10%",
      diagram: { zoom, nodes: [block, vote, pay, record, alice], edges: [{ from: "vote", to: "block" }, { from: "block", to: "pay" }, { from: "pay", to: "record" }, { from: "record", to: "alice", label: "기간" }], pulses: [{ from: "record", to: "alice", kind: "payload" }], highlight: ["record", "alice"] },
      takeaway: "**보상 기록** 0.6525 중 Alice 몫은 기간 뒤 0.06525다.",
      narration: "Vault A의 보상 기록은 0.6525 WBERA다. 지분 10%를 유지하면 Alice 적립은 분배 기간 뒤 0.06525가 된다.",
      mentions: ["보상 기록", "Alice 적립", "0.06525"],
    },
    {
      label: "예외",
      title: "몫이 0인 경우를 구분한다",
      subtitle: "BeraChef가 준비되지 않았을 때",
      diagram: { zoom, nodes: [block, vote, pay, record, alice, idle], edges: [{ from: "vote", to: "block" }, { from: "block", to: "pay" }, { from: "pay", to: "record" }, { from: "record", to: "alice", label: "기간" }, { from: "pay", to: "chef", dashed: true }], pulses: [{ from: "pay", to: "chef", kind: "request" }], highlight: ["chef"] },
      takeaway: "**BeraChef**가 미준비면 vault 몫은 0이 된다.",
      narration: "BeraChef가 준비되지 않아도 H43 거래 0은 있다. vault 몫은 0이고 operator 몫은 따로 처리한다.",
      mentions: ["BeraChef", "H43 거래 0"],
    },
  ],
};
