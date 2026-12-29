// 본문 절 머리 그림: tx-envelope, state-bridge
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
const call = box("call", 1, 1, "MsgCall", "SDK 거래 안", "accent");
const hash = box("hash", 1, 0, "거래 해시", "접수한 이름표");
const ante = box("ante", 1, 2, "Ante 검사", "sequence 8");
const msg = box("msg", 0, 2, "메시지 실행", "실패 가능", "warn");
const E = [["signed", "sender"], ["sender", "call"]] as const;

export const INITIA_ENVELOPE: ShortExplainerSpec = {
  id: "bc-init-env",
  tag: "거래 포장",
  question: "포장을 바꾸면 뭐가 남나?",
  scenes: [
    {
      label: "옮기기",
      title: "보낸 사람을 되찾아 SDK 거래에 담는다",
      subtitle: "목적지가 있으면 MsgCall",
      diagram: show([signed, sender, call], E, ["signed", "sender", "call"]),
      takeaway: "**지갑의 거래**가 SDK 거래 안의 MsgCall이 된다",
      narration: "지갑의 거래 T7 · nonce 7에 담긴 서명으로 보낸 사람을 되찾는다. 앱은 MsgCall이 든 SDK 거래를 받는다.",
      mentions: ["지갑의 거래", "보낸 사람", "T7 · nonce 7", "MsgCall"],
    },
    {
      label: "해시",
      title: "지갑은 거래 해시를 먼저 받는다",
      subtitle: "접수 응답이다",
      diagram: show([signed, sender, call, hash], [...E, ["signed", "hash"]], ["hash"]),
      takeaway: "**거래 해시**는 commit 확인이 아니다",
      narration: "지갑이 돌려받는 거래 해시는 접수한 이름표일 뿐이다.",
      mentions: ["거래 해시", "접수한 이름표"],
    },
    {
      label: "순번",
      title: "메시지보다 먼저 순번이 오른다",
      subtitle: "Ante 사본이 먼저 쓰인다",
      diagram: show([signed, sender, call, hash, ante], [...E, ["signed", "hash"], ["call", "ante"]], ["ante"]),
      takeaway: "**Ante 검사**가 끝나면 sequence 8이다",
      narration: "Ante 검사가 성공하면 sequence 8을 블록 작업 상태에 먼저 쓴다. 영구 저장은 블록 commit 뒤다.",
      mentions: ["Ante 검사", "sequence 8"],
    },
    {
      label: "실패",
      title: "뒤에서 실패하면 무엇이 남나",
      subtitle: "메시지 쪽 후보만 버린다",
      diagram: show([signed, sender, call, hash, ante, msg], [...E, ["signed", "hash"], ["call", "ante"], ["ante", "msg"]], ["msg"]),
      takeaway: "**메시지 실행**이 실패해도 순번은 남을 수 있다",
      narration: "메시지 실행에서 EVM 호출이나 송금이 실패하면 잔액 후보는 버린다. 블록이 commit되면 오른 순번은 남을 수 있다.",
      mentions: ["메시지 실행"],
    },
  ],
};

const evm = box("evm", 0, 0, "EVM 호출", "precompile");
const check = box("check", 1, 0, "입력 검사", "signer·gas");
const queue = box("queue", 1, 1, "대기 목록", "MsgSend 10", "accent");
const merge = box("merge", 0, 1, "StateDB 합치기", "frame 성공");
const run = box("run", 0, 2, "임시 사본", "처리기 실행");
const parent = box("parent", 1, 2, "바깥 거래", "A 90 · B 10", "store");
const Q = [["evm", "check"], ["check", "queue"], ["queue", "merge"], ["merge", "run"], ["run", "parent"]] as const;

export const INITIA_QUEUE: ShortExplainerSpec = {
  id: "bc-init-queue",
  tag: "메시지 예약",
  question: "송금은 언제 실행될까?",
  scenes: [
    {
      label: "예약",
      title: "검사한 송금을 대기 목록에 넣는다",
      subtitle: "bank keeper는 아직 안 부른다",
      diagram: show([evm, check, queue], Q.slice(0, 2), ["evm", "check", "queue"]),
      takeaway: "**대기 목록**에 넣은 것은 송금 완료가 아니다",
      narration: "EVM 호출이 precompile에 닿으면 입력 검사에서 signer·gas를 본다. 통과한 MsgSend 10을 대기 목록에 넣는다.",
      mentions: ["EVM 호출", "precompile", "입력 검사", "signer·gas", "대기 목록", "MsgSend 10"],
    },
    {
      label: "합치기",
      title: "호출이 성공하면 바깥에 합친다",
      subtitle: "StateDB.Commit",
      diagram: show([evm, check, queue, merge], Q.slice(0, 3), ["merge"]),
      takeaway: "**StateDB 합치기**는 블록 commit이 아니다",
      narration: "frame 성공 뒤 StateDB 합치기로 상태와 요청을 옮긴다. 안쪽 호출이 REVERT하면 대기 목록도 함께 버린다.",
      mentions: ["StateDB 합치기", "frame 성공", "대기 목록"],
    },
    {
      label: "실행",
      title: "임시 사본에서 송금한다",
      subtitle: "성공한 사본만 반영",
      diagram: show([evm, check, queue, merge, run, parent], Q, ["run", "parent"]),
      takeaway: "**임시 사본**이 성공해야 바깥 거래에 쓴다",
      narration: "처리기 실행은 임시 사본에서 한다. 성공하면 바깥 거래의 후보 잔액이 A 90 · B 10이 된다.",
      mentions: ["임시 사본", "처리기 실행", "바깥 거래", "A 90 · B 10"],
    },
  ],
};
