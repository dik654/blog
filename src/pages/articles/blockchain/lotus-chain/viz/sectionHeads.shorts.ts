import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * blockchain/lotus-chain의 절 머리 흐름 그림. 절 안의 기존 그림이 절 전체를 보이지 않는 절에만 둔다.
 * 구체물은 글 머리 그림과 같은 이웃의 블록(candidate 101) 하나다. 값은 모두 본문의 설명용 값이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const B = (role: string): ShortNode => N("blk", "이웃의 블록", role, C[0], R[0], "accent");

/** 상자를 순서대로 이은 그림. 마지막 상자를 이번 장면의 새 요소로 강조한다. */
function chain(...nodes: ShortNode[]): ShortDiagram {
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, highlight: [nodes[nodes.length - 1].id], pulses: last ? [{ ...last, kind: "payload" }] : [] };
}

/* 2절 sync-stages */
const head = N("head", "header", "98까지 거슬러", C[1], R[0]);
const body = N("body", "message", "bytes 따로", C[1], R[1]);
const root = N("root", "root 재계산", "header와 비교", C[0], R[1]);
const rule = N("rule", "합의 검사", "서명·election", C[0], R[2]);
const local = N("local", "local head", "아직 100", C[1], R[2], "muted");

/** 순서대로 이은 상자에, 바뀌지 않는 local head를 배경으로 둔다. */
function withLocal(...nodes: ShortNode[]): ShortDiagram {
  const shown = chain(...nodes);
  return { ...shown, nodes: [...shown.nodes, local] };
}

export const LC_SYNC: ShortExplainerSpec = {
  id: "lc-sync",
  tag: "2절 수집",
  question: "header만으로 될까?",
  scenes: [
    {
      label: "header",
      title: "공통 조상까지 거슬러 내려간다",
      subtitle: "local head는 100, 후보는 101",
      diagram: withLocal(B("candidate 101"), head),
      takeaway: "**header**에는 약속만 적혀 있다",
      narration: "이웃의 블록을 받으면 먼저 header를 따라 공통 조상까지 내려간다. 여기에는 본문 root 같은 약속만 적혀 있다.",
      mentions: ["이웃의 블록", "header"],
    },
    {
      label: "본문",
      title: "message bytes를 따로 받는다",
      subtitle: "BLS와 secp 두 종류",
      diagram: withLocal(B("candidate 101"), head, body),
      takeaway: "**message**는 header와 따로 도착한다",
      narration: "약속에 해당하는 message bytes는 따로 요청해서 받는다.",
      mentions: ["message"],
    },
    {
      label: "root",
      title: "받은 bytes로 root를 다시 낸다",
      subtitle: "block마다 확인한다",
      diagram: withLocal(B("candidate 101"), head, body, root),
      takeaway: "**root 재계산** 값이 약속과 같아야 한다",
      narration: "받은 bytes로 root 재계산을 해서 header에 적힌 값과 다르면 넘어가지 못한다.",
      mentions: ["root 재계산"],
    },
    {
      label: "합의",
      title: "합의 규칙까지 통과해야 한다",
      subtitle: "miner·WinningPoSt·tipset 조건",
      diagram: withLocal(B("candidate 101"), head, body, root, rule),
      takeaway: "**합의 검사**와 state 확인이 남는다",
      narration: "합의 검사에서는 miner와 election, WinningPoSt, 서명, tipset 조건을 본다. state와 receipt가 맞는지도 통과해야 후보가 된다.",
      mentions: ["합의 검사"],
    },
  ],
};

/* 3절 state-replay */
const state = N("s100", "parent state", "S100", C[1], R[0], "store");
const msgs = N("msgs", "message 순서", "m1 다음 m2", C[1], R[1]);
const exec = N("exec", "실행", "epoch 101", C[0], R[1]);
const out = N("out", "두 root", "S101·R101", C[0], R[2], "store");
const cold = N("cold", "cache 없이", "다시 계산", C[1], R[2]);
const replay: ShortNode[] = [B("실행할 후보"), state, msgs, exec, out, cold];
const replayEdges = [
  { from: "blk", to: "s100" },
  { from: "s100", to: "msgs" },
  { from: "msgs", to: "exec" },
  { from: "exec", to: "out" },
  { from: "cold", to: "out", label: "비교" },
];
const replayAt = (count: number, fresh: string[]): ShortDiagram => {
  const nodes = replay.slice(0, count);
  const ids = new Set(nodes.map((node) => node.id));
  return { nodes, edges: replayEdges.filter((edge) => ids.has(edge.from) && ids.has(edge.to)), highlight: fresh };
};

export const LC_REPLAY: ShortExplainerSpec = {
  id: "lc-replay",
  tag: "3절 재실행",
  question: "root는 어떻게 나올까?",
  scenes: [
    {
      label: "출발",
      title: "부모 상태에서 출발한다",
      subtitle: "state root는 header의 hash가 아니다",
      diagram: replayAt(3, ["s100", "msgs"]),
      takeaway: "**parent state**가 실행의 첫 입력이다",
      narration: "이웃의 블록을 실행하려면 parent state S100과 정해진 message 순서가 있어야 한다.",
      mentions: ["이웃의 블록", "parent state", "S100"],
    },
    {
      label: "입력",
      title: "고정한 순서대로 실행한다",
      subtitle: "null round의 cron도 문맥이다",
      diagram: replayAt(4, ["exec"]),
      takeaway: "**message 순서**가 바뀌면 결과도 달라질 수 있다",
      narration: "정해진 message 순서와 epoch 101, network와 actor 문맥을 넣어 실행한다.",
      mentions: ["message 순서", "실행", "epoch 101"],
    },
    {
      label: "결과",
      title: "root 두 개가 함께 나온다",
      subtitle: "post-state와 receipt",
      diagram: replayAt(5, ["out"]),
      takeaway: "**두 root**를 함께 대조한다",
      narration: "실행 결과로 두 root, 곧 S101과 R101이 나온다.",
      mentions: ["두 root", "S101"],
    },
    {
      label: "재계산",
      title: "cache 없이도 같은지 본다",
      subtitle: "cache 재사용과는 별개의 확인",
      diagram: replayAt(6, ["cold"]),
      takeaway: "**cache 없이** 다시 계산해 대조한다",
      narration: "cache의 결과를 다시 쓸 수 있어도 cache 없이 계산한 root가 같은지는 따로 확인한다.",
      mentions: ["cache 없이"],
    },
  ],
};

/* 5절 release-gate */
const fixture = N("fix", "고정 자료", "chain fixture", C[0], R[3], "muted");
const fault = N("fault", "결함 주입", "하나씩 넣는다", C[1], R[0], "warn");
const hold = N("hold", "head 유지", "검증 전 비공개", C[1], R[1], "store");
const restart = N("restart", "재시작", "옛것 또는 새것", C[0], R[1]);
const bench = N("bench", "단계별 측정", "같은 조건", C[0], R[2]);
const canary = N("canary", "canary", "실패면 rollback", C[1], R[2], "warn");

function withFixture(...nodes: ShortNode[]): ShortDiagram {
  const shown = chain(...nodes);
  return { ...shown, nodes: [...shown.nodes, fixture] };
}

export const LC_RELEASE: ShortExplainerSpec = {
  id: "lc-release",
  tag: "5절 배포 검사",
  question: "무엇을 보고 배포할까?",
  scenes: [
    {
      label: "결함",
      title: "일부러 틀린 자료를 넣어 본다",
      subtitle: "고정한 chain fixture에서",
      diagram: withFixture(B("검사용 후보"), fault),
      takeaway: "**결함 주입**은 한 번에 하나씩 한다",
      narration: "이웃의 블록에 빠진 message나 틀린 root 같은 결함 주입을 하고 거절되는지 본다.",
      mentions: ["이웃의 블록", "결함 주입"],
    },
    {
      label: "유지",
      title: "검증 전에는 head를 바꾸지 않는다",
      subtitle: "낡은 generation은 취소한다",
      diagram: withFixture(B("검사용 후보"), fault, hold),
      takeaway: "**head 유지**가 기본 상태다",
      narration: "다른 peer로 다시 받더라도 full validation을 마치기 전까지는 head 유지다.",
      mentions: ["head 유지"],
    },
    {
      label: "재시작",
      title: "중간 상태가 보이면 안 된다",
      subtitle: "complete generation 하나만",
      diagram: withFixture(B("검사용 후보"), fault, hold, restart),
      takeaway: "**재시작** 뒤에는 온전한 한쪽만 남는다",
      narration: "재시작 뒤에는 옛 generation이나 새 generation 가운데 온전한 하나만 보여야 한다.",
      mentions: ["재시작"],
    },
    {
      label: "측정",
      title: "시간을 단계로 나눠 잰다",
      subtitle: "수신·검증·실행·저장",
      diagram: withFixture(B("검사용 후보"), fault, hold, restart, bench),
      takeaway: "**단계별 측정**은 같은 조건에서 비교한다",
      narration: "gap과 peer, hardware, 설정을 맞춘 뒤 단계별 측정을 한다.",
      mentions: ["단계별 측정"],
    },
    {
      label: "판정",
      title: "통과하지 못하면 되돌린다",
      subtitle: "이전 binary와 호환 snapshot",
      diagram: withFixture(B("검사용 후보"), fault, hold, restart, bench, canary),
      takeaway: "**canary**가 실패하면 rollback한다",
      narration: "canary가 parity와 거절, 재시작, 자원 SLO를 통과해야 배포를 넓힌다.",
      mentions: ["canary"],
    },
  ],
};
