// 절 머리 그림. 본문 대응: #validate-block, #execute-block, #save-state (#overview는 BlockExecutorTraceViz)
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

const box = (id: string, column: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, x: C[column], y: R[row], label, role, tone });

const flow = (nodes: ShortNode[], links: [string, string][], highlight: string[]): ShortDiagram => ({
  nodes,
  edges: links.map(([from, to]) => ({ from, to })),
  pulses: links.map(([from, to], i) => ({ from, to, kind: "request" as const, delay: i * 0.18 })),
  highlight,
});

const block = box("block", 0, 0, "선택한 블록", "B41", "accent");
const self = box("self", 1, 0, "구조 검사", "블록 내부");
const link = box("link", 1, 1, "이어짐 검사", "40 + 1 = 41");
const state = box("state", 0, 1, "State C40", "AppHash A40", "store");
const commit = box("commit", 1, 2, "서명과 시간", "B40 commit");
const call = box("call", 0, 2, "앱 호출", "통과해야 실행");

export const VALIDATE_BLOCK_HEAD: ShortExplainerSpec = {
  id: "bc-cx-validate",
  tag: "블록 검증",
  question: "C40 다음 블록이 맞을까?",
  scenes: [
    {
      label: "내부",
      title: "블록 안의 형식부터 본다",
      subtitle: "현재 상태와 비교하기 전",
      diagram: flow([block, self, state], [["block", "self"]], ["self"]),
      takeaway: "**구조 검사**는 블록 내부의 형식과 hash 관계를 본다.",
      narration: "선택한 블록 B41을 받으면 구조 검사가 블록 안의 형식을 먼저 살핀다. State C40과의 비교는 그다음이다.",
      mentions: ["선택한 블록", "구조 검사", "State C40"],
    },
    {
      label: "연결",
      title: "C40이 기억하는 값과 맞춘다",
      subtitle: "높이, 직전 블록, AppHash",
      diagram: flow([block, self, link, state], [["block", "self"], ["self", "link"], ["state", "link"]], ["link", "state"]),
      takeaway: "**이어짐 검사**에서 B41의 AppHash는 A40이어야 한다.",
      narration: "이어짐 검사는 State C40을 읽어 높이가 41인지, 직전 블록과 AppHash가 같은지 맞춰 본다.",
      mentions: ["이어짐 검사", "State C40"],
    },
    {
      label: "실행 전",
      title: "남은 검사를 통과해야 실행한다",
      subtitle: "서명, 시간, evidence 크기",
      diagram: flow([block, self, link, state, commit, call], [["block", "self"], ["self", "link"], ["state", "link"], ["link", "commit"], ["commit", "call"]], ["commit", "call"]),
      takeaway: "검증에 실패하면 **앱 호출**을 하지 않는다.",
      narration: "서명과 시간 검사까지 끝나야 앱 호출로 넘어간다.",
      mentions: ["서명과 시간", "앱 호출"],
    },
  ],
};

const before = box("before", 0, 1, "앱 상태", "X40", "store");
const run = box("run", 1, 0, "앱 실행", "FinalizeBlock");
const saved = box("saved", 1, 1, "R41 저장", "Commit보다 먼저", "store");
const next = box("next", 0, 2, "State C41*", "AppHash 비었음", "muted");

export const EXECUTE_BLOCK_HEAD: ShortExplainerSpec = {
  id: "bc-cx-execute",
  tag: "블록 실행",
  question: "결과는 언제 저장할까?",
  scenes: [
    {
      label: "실행",
      title: "앱이 블록을 실행한다",
      subtitle: "아직 디스크 commit 전",
      diagram: flow([block, run, before], [["block", "run"], ["before", "run"]], ["run"]),
      takeaway: "**앱 실행**은 거래별 결과와 A41을 계산한다.",
      narration: "선택한 블록을 앱 실행에 넘기면 앱 상태 X40 위에서 거래별 결과와 update, A41이 나온다.",
      mentions: ["선택한 블록", "앱 실행", "앱 상태"],
    },
    {
      label: "기록",
      title: "결과를 먼저 적어 둔다",
      subtitle: "결과 수 = 거래 수",
      diagram: flow([block, run, before, saved], [["block", "run"], ["before", "run"], ["run", "saved"]], ["saved"]),
      takeaway: "**R41 저장**이 성공해야 다음으로 넘어간다.",
      narration: "결과 수가 거래 수와 같으면 R41 저장을 마친다.",
      mentions: ["R41 저장"],
    },
    {
      label: "후보",
      title: "다음 상태 후보를 만든다",
      subtitle: "AppHash는 Commit 뒤에 채움",
      diagram: flow([block, run, before, saved, next], [["block", "run"], ["before", "run"], ["run", "saved"], ["saved", "next"]], ["next"]),
      takeaway: "**State C41***의 AppHash는 아직 비어 있다.",
      narration: "저장한 결과로 State C41*를 만들지만 AppHash는 아직 채우지 않는다.",
      mentions: ["State C41*"],
    },
  ],
};

type Height = "h40" | "h41";
const heights = (app: string, node: Height, label: string, role: string, tone: ShortNode["tone"] = "accent"): ShortDiagram =>
  flow(
    [
      box("store", 0, 0, "BlockStore", node === "h40" && label === "중단" ? "h40" : "h41", "store"),
      box("node", 1, 0, "StateStore", node, "store"),
      box("app", 0, 1, "앱 상태", app, "store"),
      box("todo", 1, 1, label, role, tone),
    ],
    [["store", "node"], ["node", "todo"], ["app", "todo"]],
    ["todo"],
  );

export const SAVE_STATE_HEAD: ShortExplainerSpec = {
  id: "bc-cx-save",
  tag: "저장과 재시작",
  question: "멈췄다면 무엇을 다시 할까?",
  scenes: [
    {
      label: "정상",
      title: "앱 Commit 뒤에 State를 저장한다",
      subtitle: "순서: R41, Commit, State",
      diagram: heights("Commit: h41", "h40", "State 저장", "C41 · A41"),
      takeaway: "**State 저장**은 앱 Commit이 성공한 뒤에 한다.",
      narration: "앱 상태를 h41로 Commit한 다음 State 저장을 한다.",
      mentions: ["State 저장", "앱 상태"],
    },
    {
      label: "앱 h40",
      title: "앱도 아직 h40이라면",
      subtitle: "BlockStore만 h41",
      diagram: heights("h40", "h40", "B41 재실행", "실제 앱에"),
      takeaway: "**B41 재실행**으로 결과, Commit, State를 다시 만든다.",
      narration: "앱 상태와 StateStore가 h40이면 실제 앱에서 B41 재실행을 한다.",
      mentions: ["B41 재실행", "StateStore"],
    },
    {
      label: "앱 h41",
      title: "앱만 이미 h41이라면",
      subtitle: "StateStore는 h40",
      diagram: heights("h41", "h40", "State만 복원", "저장한 R41 사용"),
      takeaway: "**State만 복원**하고 실제 앱에는 두 번 적용하지 않는다.",
      narration: "앱 상태가 h41이면 저장한 R41을 돌려주는 가짜 앱으로 State만 복원을 한다.",
      mentions: ["State만 복원"],
    },
    {
      label: "모두 h41",
      title: "셋 다 h41이라면",
      subtitle: "다시 실행할 것이 없음",
      diagram: heights("h41", "h41", "AppHash 대조", "다음 높이로"),
      takeaway: "**AppHash 대조**를 마치고 다음 높이로 간다.",
      narration: "세 높이가 같으면 AppHash 대조를 한다.",
      mentions: ["AppHash 대조"],
    },
    {
      label: "앞섬",
      title: "앱이 BlockStore보다 앞서면",
      subtitle: "BlockStore h40, 앱 h41",
      diagram: heights("h41", "h40", "중단", "있을 수 없음", "warn"),
      takeaway: "앱이 **BlockStore**보다 앞서면 중단한다.",
      narration: "블록은 h40까지인데 앱 상태가 h41이면 BlockStore와 맞지 않아 중단한다.",
      mentions: ["BlockStore", "중단"],
    },
  ],
};
