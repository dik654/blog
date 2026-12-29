// 본문 절 머리 그림: ante-state, failure-boundaries
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

const box = (id: string, column: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, x: C[column], y: R[row], label, role, tone });

const show = (nodes: readonly ShortNode[], links: readonly (readonly [string, string])[], added: readonly string[]): ShortDiagram => {
  const edges = links.map(([from, to]) => ({ from, to }));
  return {
    nodes, edges, highlight: added,
    pulses: edges.filter((edge) => added.includes(edge.to)).map((edge) => ({ ...edge, kind: "request" as const })),
  };
};

const signed = box("signed", 0, 0, "지갑의 거래", "T7 · nonce 7");
const sender = box("sender", 0, 1, "보낸 사람", "서명에서 복원");
const fee = box("fee", 1, 1, "선차감", "690,000", "accent");
const seq = box("seq", 1, 2, "계정 순번", "7 → 8", "accent");
const root = box("root", 0, 2, "확정 장부", "아직 순번 7", "store");
const ante = [["signed", "sender"], ["sender", "fee"], ["fee", "seq"]] as const;

export const EVMOS_ANTE: ShortExplainerSpec = {
  id: "bc-evmos-ante",
  tag: "사전 검사",
  question: "실행 전에 뭐가 바뀔까?",
  scenes: [
    {
      label: "보낸 사람",
      title: "서명에서 보낸 사람을 되찾는다",
      subtitle: "EVM 실행 전이다",
      diagram: show([signed, sender], [["signed", "sender"]], ["sender"]),
      takeaway: "**보낸 사람**을 알아야 잔액을 볼 수 있다",
      narration: "지갑의 거래 T7 · nonce 7의 서명에서 보낸 사람을 되찾는다.",
      mentions: ["지갑의 거래", "보낸 사람", "T7 · nonce 7"],
    },
    {
      label: "비용",
      title: "gas limit 전체의 비용을 먼저 걷는다",
      subtitle: "30,000 × 23",
      diagram: show([signed, sender, fee], ante.slice(0, 2), ["fee"]),
      takeaway: "**선차감** 690,000은 실행보다 먼저다",
      narration: "gas limit 30,000에 유효 가격 23을 곱한 690,000을 먼저 걷는다. 이것이 선차감이다.",
      mentions: ["선차감", "690,000"],
    },
    {
      label: "순번",
      title: "순번이 오르지만 확정은 아니다",
      subtitle: "블록 Commit 전",
      diagram: show([signed, sender, fee, seq, root], ante, ["seq", "root"]),
      takeaway: "**계정 순번** 8은 아직 작업 갈래에만 있다",
      narration: "nonce가 맞으면 계정 순번이 7 → 8이 된다. 확정 장부는 아직 순번 7이다.",
      mentions: ["계정 순번", "7 → 8", "확정 장부", "아직 순번 7"],
    },
  ],
};

const bad = box("bad", 0, 0, "ante 거절", "서명·nonce 오류", "warn");
const badLeft = box("badLeft", 1, 0, "남는 변화", "없음");
const revert = box("revert", 0, 1, "REVERT", "실행은 시도함", "warn");
const revertLeft = box("revertLeft", 1, 1, "순번 8", "gas 비용 남음", "accent");
const out = box("out", 0, 2, "블록 미포함", "해시만 있음", "muted");
const outLeft = box("outLeft", 1, 2, "확정 변화", "없음");
const done = box("done", 0, 3, "Commit 성공", "Bob +10", "accent");
const doneLeft = box("doneLeft", 1, 3, "Alice 잔액", "516,990", "store");
const pairs = [["bad", "badLeft"], ["revert", "revertLeft"], ["out", "outLeft"], ["done", "doneLeft"]] as const;

export const EVMOS_FAILURE: ShortExplainerSpec = {
  id: "bc-evmos-fail",
  tag: "실패 구분",
  question: "실패하면 뭐가 남을까?",
  scenes: [
    {
      label: "두 실패",
      title: "거절과 REVERT는 남기는 것이 다르다",
      subtitle: "둘 다 송금은 안 된다",
      diagram: show([bad, badLeft, revert, revertLeft], pairs.slice(0, 2), ["revert", "revertLeft"]),
      takeaway: "**REVERT** 뒤에는 순번 8과 gas 비용이 남는다",
      narration: "ante 거절이면 남는 변화가 없다. REVERT는 송금액과 저장 값을 버려도 순번 8과 사용한 gas 비용이 남는다.",
      mentions: ["ante 거절", "남는 변화", "REVERT", "순번 8"],
    },
    {
      label: "미포함",
      title: "블록에 못 들어가면 해시만 남는다",
      subtitle: "영수증이 없다",
      diagram: show([bad, badLeft, revert, revertLeft, out, outLeft], pairs.slice(0, 3), ["out", "outLeft"]),
      takeaway: "**블록 미포함**이면 확정 상태는 그대로다",
      narration: "블록 미포함 거래는 해시만 있고 확정 변화가 없다.",
      mentions: ["블록 미포함", "확정 변화"],
    },
    {
      label: "성공",
      title: "Commit까지 가야 잔액이 확정된다",
      subtitle: "단순 송금이 성공한 경우",
      diagram: show([bad, badLeft, revert, revertLeft, out, outLeft, done, doneLeft], pairs, ["done", "doneLeft"]),
      takeaway: "**Commit 성공** 뒤 Alice 잔액은 516,990이다",
      narration: "Commit 성공이면 Bob +10이 남고 Alice 잔액은 516,990이 된다.",
      mentions: ["Commit 성공", "Bob +10", "Alice 잔액", "516,990"],
    },
  ],
};
