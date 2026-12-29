import { SHORT_COL as C, SHORT_ROW as R, type ShortExplainerSpec, type ShortScene, type ShortTone } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * blockchain/prysm-block-processing의 절 머리 흐름 그림. 기존 그림이 절 전체를 보이지 않는 절에만 둔다.
 * 구체물은 글 머리 그림과 같은 처리 전 상태와 block 352다. 숫자는 해당 절 본문의 설명용 가정 값이다.
 */
type Cell = readonly [since: number, id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortTone];
type Text = Omit<ShortScene, "diagram">;

/** 장면이 넘어갈수록 since가 지난 상자를 더한다. 선은 양 끝 상자가 모두 있을 때만 그린다. */
function grow(cells: readonly Cell[], links: readonly (readonly [string, string])[], texts: readonly Text[]): ShortScene[] {
  return texts.map((text, index) => {
    const shown = cells.filter(([since]) => since <= index);
    const ids = new Set(shown.map(([, id]) => id));
    const edges = links.filter(([from, to]) => ids.has(from) && ids.has(to)).map(([from, to]) => ({ from, to }));
    return {
      ...text,
      diagram: {
        nodes: shown.map(([, id, label, role, col, row, tone]) => ({ id, label, role, x: C[col], y: R[row], tone: tone ?? "base" })),
        edges,
        highlight: cells.filter(([since]) => since === index).map(([, id]) => id),
      },
    };
  });
}

export const BP_CASE: ShortExplainerSpec = {
  id: "bp-case",
  tag: "2절 넣는 값",
  question: "무엇을 넣고 시작할까?",
  scenes: grow(
    [
      [0, "pre", "처리 전 상태", "slot 352", 0, 0, "accent"],
      [0, "header", "마지막 header", "slot 351", 0, 1],
      [1, "block", "블록 352", "parent 351", 1, 0],
      [2, "who", "제안자", "17번 (가정)", 1, 1],
      [2, "engine", "실행 응답", "SYNCING", 1, 2, "warn"],
    ],
    [["pre", "header"], ["block", "who"]],
    [
      {
        label: "상태",
        title: "시간은 이미 352까지 옮겨 두었다",
        subtitle: "slot processing을 마친 뒤다",
        takeaway: "**처리 전 상태**의 slot은 352다.",
        narration: "slot processing을 마친 처리 전 상태에서 출발한다. 마지막 header는 slot 351의 것이며, 블록 처리 안에서 시간을 다시 전진시키지 않는다.",
        mentions: ["처리 전 상태", "마지막 header"],
      },
      {
        label: "블록",
        title: "같은 slot의 블록이 도착한다",
        subtitle: "parent root가 header 351을 가리킨다",
        takeaway: "**블록 352**는 slot 351의 header를 parent로 삼는다.",
        narration: "블록 352의 slot은 상태의 slot과 같고, 블록이 가리키는 parent는 slot 351의 header다.",
        mentions: ["블록 352"],
      },
      {
        label: "가정",
        title: "제안자와 실행 응답을 정해 둔다",
        subtitle: "설명용 값이며 측정값이 아니다",
        takeaway: "**제안자**는 17번, **실행 응답**은 SYNCING으로 둔다.",
        narration: "제안자는 상태에서 다시 계산한 번호와 같다고 가정한다. 실행 응답 SYNCING은 payload를 아직 확정하지 못했다는 뜻이다.",
        mentions: ["제안자", "실행 응답", "SYNCING"],
      },
    ],
  ),
};

export const BP_PARALLEL: ShortExplainerSpec = {
  id: "bp-parallel",
  tag: "3절 병렬 검증",
  question: "두 판정을 함께 돌릴까?",
  scenes: grow(
    [
      [0, "block", "블록 352", "같은 입력", 0, 0, "accent"],
      [0, "cl", "합의 경로", "상태 전이", 0, 1],
      [0, "el", "실행 경로", "newPayload V4", 1, 1],
      [1, "wait", "합류", "errgroup.Wait", 0, 2],
      [2, "out", "두 결과", "상태·판정", 1, 2, "store"],
    ],
    [["block", "cl"], ["block", "el"], ["cl", "wait"], ["el", "wait"], ["wait", "out"]],
    [
      {
        label: "갈림",
        title: "goroutine 두 개가 따로 달린다",
        subtitle: "Gloas보다 앞선 블록이 대상이다",
        takeaway: "**합의 경로**와 **실행 경로**가 동시에 진행한다.",
        narration: "블록 352를 받으면 합의 경로는 상태 전이를 실행하고, 실행 경로는 같은 블록의 payload를 EL에 보낸다.",
        mentions: ["블록 352", "합의 경로", "실행 경로"],
      },
      {
        label: "합류",
        title: "둘 다 끝날 때까지 기다린다",
        subtitle: "한쪽이라도 오류면 멈춘다",
        takeaway: "**합류** 지점을 지나야 다음 단계로 간다.",
        narration: "errgroup.Wait가 두 경로를 기다린다. 합류 전에는 결과를 돌려주지 않는다.",
        mentions: ["합류", "errgroup.Wait"],
      },
      {
        label: "결과",
        title: "상태와 판정을 함께 넘긴다",
        subtitle: "state를 바꾸는 순서는 병렬이 아니다",
        takeaway: "**두 결과**는 처리 후 상태와 payload 판정이다.",
        narration: "두 결과가 모이면 처리 후 상태와 payload 판정을 함께 돌려준다. 합의 경로 안의 순서는 그대로다.",
        mentions: ["두 결과", "합의 경로"],
      },
    ],
  ),
};

export const BP_CONSENSUS: ShortExplainerSpec = {
  id: "bp-consensus",
  tag: "4절 합의 순서",
  question: "어떤 순서로 바꿀까?",
  scenes: grow(
    [
      [0, "head", "header", "slot·parent", 0, 0, "accent"],
      [0, "pay", "payload 문맥", "출금·시간", 1, 0],
      [0, "randao", "RANDAO", "mix 갱신", 1, 1],
      [1, "eth1", "Eth1 data", "투표 반영", 0, 1],
      [1, "ops", "operations", "요청 적용", 0, 2],
      [2, "sync", "sync 서명", "aggregate", 1, 2],
    ],
    [["head", "pay"], ["pay", "randao"], ["randao", "eth1"], ["eth1", "ops"], ["ops", "sync"]],
    [
      {
        label: "머리",
        title: "어느 블록인지부터 묶는다",
        subtitle: "출금·payload 문맥, 난수 순이다",
        takeaway: "**header**, **payload 문맥**, **RANDAO** 순서로 간다.",
        narration: "header 처리로 slot과 parent를 상태에 묶은 뒤 payload 문맥을 확인하고 RANDAO mix를 갱신한다.",
        mentions: ["header", "payload 문맥", "RANDAO"],
      },
      {
        label: "반영",
        title: "Eth1 data와 operations를 얹는다",
        subtitle: "같은 작업 중인 상태에 쌓는다",
        takeaway: "**Eth1 data** 다음에 **operations**가 온다.",
        narration: "Eth1 data를 반영하고 이어서 operations를 규격 순서로 적용한다.",
        mentions: ["Eth1 data", "operations"],
      },
      {
        label: "마무리",
        title: "sync 서명 묶음으로 끝난다",
        subtitle: "뒤 단계는 앞 단계가 바꾼 값을 읽는다",
        takeaway: "**sync 서명** 묶음이 맨 뒤에 처리된다.",
        narration: "마지막으로 sync 서명 묶음인 sync aggregate를 처리한다.",
        mentions: ["sync 서명"],
      },
    ],
  ),
};

export const BP_PROOF: ShortExplainerSpec = {
  id: "bp-proof",
  tag: "6절 대조",
  question: "무엇이 같아야 할까?",
  scenes: grow(
    [
      [0, "post", "처리 후 상태", "root 계산", 0, 0, "accent"],
      [0, "claim", "블록의 약속", "state_root", 1, 0],
      [0, "same", "root 대조", "32 byte", 0, 1],
      [1, "sig", "서명 검증", "BLS batch", 0, 2],
      [2, "da", "데이터 확보", "blob 자료", 1, 2],
    ],
    [["post", "same"], ["claim", "same"], ["same", "sig"], ["sig", "da"]],
    [
      {
        label: "대조",
        title: "계산한 값과 적어 온 값을 맞춘다",
        subtitle: "SSZ hash-tree-root를 비교한다",
        takeaway: "**처리 후 상태**의 root를 **블록의 약속**과 비교한다.",
        narration: "handler를 마친 처리 후 상태에서 root를 계산한다. root 대조는 이 32 byte 값과 블록의 약속인 state_root가 완전히 같은지 본다.",
        mentions: ["처리 후 상태", "블록의 약속", "root 대조", "32 byte"],
      },
      {
        label: "서명",
        title: "모아 둔 서명을 한 번에 본다",
        subtitle: "root가 같아도 따로 확인한다",
        takeaway: "**서명 검증**은 root 비교와 별개의 검사다.",
        narration: "서명 검증은 proposer와 RANDAO, attestation 등의 BLS batch를 확인한다.",
        mentions: ["서명 검증", "BLS batch"],
      },
      {
        label: "자료",
        title: "필요한 blob 자료가 있는지 본다",
        subtitle: "Deneb 이후 블록의 별도 검사",
        takeaway: "**데이터 확보**까지 확인해야 후보가 된다.",
        narration: "root가 같다는 사실은 blob 자료를 실제로 받았다는 뜻이 아니어서 데이터 확보를 따로 확인한다.",
        mentions: ["데이터 확보", "blob 자료"],
      },
    ],
  ),
};

export const BP_ENGINE: ShortExplainerSpec = {
  id: "bp-engine",
  tag: "7절 실행 판정",
  question: "EL은 뭐라고 답할까?",
  scenes: grow(
    [
      [0, "send", "payload 전달", "newPayload V4", 0, 0, "accent"],
      [0, "valid", "VALID", "표시 해제", 0, 1, "store"],
      [1, "sync", "SYNCING", "후보 유지", 1, 1],
      [2, "bad", "INVALID", "후손 제거", 1, 2, "warn"],
    ],
    [["send", "valid"], ["send", "sync"], ["sync", "bad"]],
    [
      {
        label: "유효",
        title: "보내고 나서 status를 받는다",
        subtitle: "Fulu에서는 V4를 고른다",
        takeaway: "**VALID**면 optimistic 표시를 해제한다.",
        narration: "payload 전달에는 versioned hashes와 parent root, execution requests가 함께 간다. VALID는 실행 판정이 끝났다는 답이다.",
        mentions: ["payload 전달", "VALID"],
      },
      {
        label: "보류",
        title: "아직 모르면 후보로 남긴다",
        subtitle: "ACCEPTED도 같은 길로 간다",
        takeaway: "**SYNCING**은 틀렸다는 답이 아니다.",
        narration: "SYNCING은 아직 판정하지 못했다는 뜻이어서 블록을 optimistic 후보로 유지한다.",
        mentions: ["SYNCING"],
      },
      {
        label: "위반",
        title: "틀렸다면 그 뒤를 잘라 낸다",
        subtitle: "latestValidHash가 기준이 된다",
        takeaway: "**INVALID**면 해당 블록과 후손을 제거한다.",
        narration: "보류했던 블록이 나중에 INVALID로 드러나면 영향을 받은 후손까지 지운다.",
        mentions: ["INVALID"],
      },
    ],
  ),
};

export const BP_ADMISSION: ShortExplainerSpec = {
  id: "bp-admission",
  tag: "8절 후보 등록",
  question: "통과하면 head일까?",
  scenes: grow(
    [
      [0, "checks", "세 검사", "합의·실행·자료", 0, 0, "accent"],
      [0, "node", "후보 등록", "InsertNode", 0, 1, "store"],
      [1, "head", "head 계산", "따로 고른다", 1, 1],
      [2, "later", "나중 판정", "해제 또는 제거", 0, 2],
    ],
    [["checks", "node"], ["node", "head"], ["node", "later"]],
    [
      {
        label: "등록",
        title: "fork-choice store에 node를 넣는다",
        subtitle: "실행은 SYNCING, 나머지는 통과",
        takeaway: "**세 검사**를 모아 **후보 등록**을 한다.",
        narration: "합의와 자료는 통과하고 실행은 SYNCING이면, post-state를 저장하고 InsertNode로 후보 등록을 한다.",
        mentions: ["세 검사", "후보 등록", "InsertNode"],
      },
      {
        label: "선택",
        title: "head는 다시 계산해 고른다",
        subtitle: "finality와도 다르다",
        takeaway: "등록한 블록이 **head 계산**에서 뽑힌다는 보장은 없다.",
        narration: "head 계산은 vote weight와 조상 관계를 따진다. 등록만으로 finalized가 되지는 않는다.",
        mentions: ["head 계산"],
      },
      {
        label: "후속",
        title: "뒤늦게 온 답을 반영한다",
        subtitle: "VALID면 해제, INVALID면 제거",
        takeaway: "**나중 판정**이 후보의 운명을 바꿀 수 있다.",
        narration: "나중 판정이 VALID면 표시를 풀고 INVALID면 블록과 후손을 제거한다.",
        mentions: ["나중 판정"],
        textOnly: ["VALID", "INVALID"],
      },
    ],
  ),
};

export const BP_EVIDENCE: ShortExplainerSpec = {
  id: "bp-evidence",
  tag: "9절 근거",
  question: "어디서 확인했을까?",
  scenes: grow(
    [
      [0, "spec", "합의 규격", "v1.7.0-beta.4", 0, 0, "accent"],
      [0, "specw", "확인한 전이", "순서와 root", 0, 1],
      [1, "code", "Prysm 코드", "v7.3.1", 1, 0],
      [1, "codew", "확인한 구현", "병렬·등록", 1, 1],
      [2, "api", "실행 API", "v1.0.0-beta.7", 0, 2],
      [2, "apiw", "확인한 통신", "네 status", 1, 2],
    ],
    [["spec", "specw"], ["code", "codew"], ["api", "apiw"]],
    [
      {
        label: "규격",
        title: "무엇이 옳은 전이인지 정한 문서",
        subtitle: "commit aa16bb4c",
        takeaway: "**합의 규격**은 Prysm의 구현 방식까지 정하지 않는다.",
        narration: "합의 규격에서 확인한 전이는 fork별 operation 순서와 state root 약속이다.",
        mentions: ["합의 규격", "확인한 전이"],
      },
      {
        label: "구현",
        title: "실제로 어떻게 짰는지 본 코드",
        subtitle: "commit 96d418cd",
        takeaway: "**Prysm 코드**의 설명은 이 release에만 해당한다.",
        narration: "Prysm 코드에서 확인한 구현은 병렬 검증과 handler 순서, 후보 등록이다.",
        mentions: ["Prysm 코드", "확인한 구현"],
      },
      {
        label: "통신",
        title: "CL과 EL이 주고받는 약속",
        subtitle: "commit 5aebdfdd",
        takeaway: "**실행 API**는 head 선택을 규정하지 않는다.",
        narration: "실행 API에서 확인한 통신은 newPayload의 입력과 네 status다.",
        mentions: ["실행 API", "확인한 통신", "네 status"],
      },
    ],
  ),
};

export const BP_REVIEW: ShortExplainerSpec = {
  id: "bp-review",
  tag: "10절 확인",
  question: "네 가지를 말해 볼까?",
  scenes: grow(
    [
      [0, "order", "적용 순서", "왜 그대로?", 0, 0, "accent"],
      [0, "el", "EL의 답", "왜 필요?", 0, 1],
      [1, "more", "남은 검사", "root 말고?", 1, 0],
      [2, "head", "후보와 head", "같은 말?", 1, 1],
    ],
    [],
    [
      {
        label: "순서",
        title: "병렬인데 순서는 왜 그대로일까?",
        subtitle: "3절부터 5절, 7절을 떠올려 본다",
        takeaway: "**적용 순서**와 **EL의 답**이 필요한 까닭을 말해 본다.",
        narration: "적용 순서를 지켜야 하는 이유를 먼저 답하고, CL의 검사 말고 EL의 답이 왜 필요한지 나눠 말해 본다.",
        mentions: ["적용 순서", "EL의 답"],
      },
      {
        label: "검사",
        title: "root가 같으면 끝일까?",
        subtitle: "6절을 떠올려 본다",
        takeaway: "**남은 검사**는 서명과 자료, 실행 status다.",
        narration: "root 대조 뒤의 남은 검사를 셋 꼽아 본다.",
        mentions: ["남은 검사"],
      },
      {
        label: "head",
        title: "후보가 되면 head일까?",
        subtitle: "8절을 떠올려 본다",
        takeaway: "**후보와 head**는 같은 말이 아니다.",
        narration: "후보와 head 사이에 무엇이 더 남는지 말해 본다.",
        mentions: ["후보와 head"],
      },
    ],
  ),
};
