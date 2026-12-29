import { SHORT_COL as C, SHORT_ROW as R, type ShortExplainerSpec, type ShortScene, type ShortTone } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * blockchain/prysm-validator-client의 절 머리 흐름 그림. 기존 그림이 절 전체를 보이지 않는 절에만 둔다.
 * 구체물은 글 머리 그림과 같은 V37의 slot 100 표다. 값은 본문의 설명용 값이다.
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

export const VC_DUTY: ShortExplainerSpec = {
  id: "vc-duty",
  tag: "2절 일정",
  question: "맡은 일은 언제 시작될까?",
  scenes: grow(
    [
      [0, "store", "duty store", "V37 attester", 0, 0, "accent"],
      [0, "rest", "slot 99", "만들 표 없음", 1, 1, "muted"],
      [1, "roles", "RolesAt", "slot 100", 0, 1],
      [1, "run", "표 작업", "goroutine", 0, 2],
      [2, "limit", "마감", "다음 slot", 1, 2, "warn"],
      [3, "receipt", "duty 기록", "놓친 이유", 0, 3, "store"],
    ],
    [["store", "roles"], ["roles", "run"], ["limit", "run"], ["run", "receipt"]],
    [
      {
        label: "보관",
        title: "duty는 미리 받아 둔다",
        subtitle: "slot 99에는 만들 표가 없다",
        takeaway: "**duty store**에는 V37의 attester 차례가 들어 있다.",
        narration: "beacon node에서 받은 epoch duty를 duty store에 둔다. V37의 차례는 slot 100이라 slot 99에는 표를 만들지 않는다.",
        mentions: ["duty store", "slot 99", "attester"],
      },
      {
        label: "선택",
        title: "지금 slot의 역할만 꺼낸다",
        subtitle: "RolesAt이 고른다",
        takeaway: "**RolesAt**이 돌려준 역할만 **표 작업**을 연다.",
        narration: "slot 100이 오면 RolesAt이 attester 역할을 꺼내고, runner가 표 작업을 goroutine으로 띄운다.",
        mentions: ["RolesAt", "표 작업", "slot 100", "goroutine"],
      },
      {
        label: "마감",
        title: "다음 slot이 시작되면 끝낸다",
        subtitle: "context의 deadline이다",
        takeaway: "**마감**은 다음 slot의 시작이다.",
        narration: "표 작업은 마감이 있는 context 안에서 돈다. 그 안에서 유효한 block이나 due time을 기다린 뒤 진행한다.",
        mentions: ["표 작업", "마감"],
      },
      {
        label: "기록",
        title: "못 했다면 왜인지 남긴다",
        subtitle: "원인을 서로 다르게 센다",
        takeaway: "**duty 기록**이 있어야 놓친 이유를 가를 수 있다.",
        narration: "slot, 응답, 저장, 제출 결과를 duty 기록에 이어 붙이면 지연과 signer timeout과 DB 오류를 따로 셀 수 있다.",
        mentions: ["duty 기록"],
      },
    ],
  ),
};

export const VC_SIGN: ShortExplainerSpec = {
  id: "vc-sign",
  tag: "3절 서명",
  question: "누가 어디에 서명할까?",
  scenes: grow(
    [
      [0, "data", "투표 data", "slot 100", 0, 0, "accent"],
      [0, "domain", "domain", "attester 용도", 1, 1],
      [1, "request", "요청", "root RA", 0, 1],
      [2, "key", "keymanager", "V37의 key", 0, 2],
      [2, "where", "key 위치", "local·원격", 1, 2],
      [3, "sig", "서명 σA", "검사 전", 0, 3, "warn"],
    ],
    [["data", "request"], ["domain", "request"], ["request", "key"], ["where", "key"], ["key", "sig"]],
    [
      {
        label: "재료",
        title: "data와 용도를 함께 정한다",
        subtitle: "target epoch의 attester domain",
        takeaway: "**투표 data**와 **domain**이 서명 대상을 만든다.",
        narration: "V37의 투표 data가 정해지면 attester domain을 얻는다. 둘을 hash해 RA를 만든다.",
        mentions: ["투표 data", "domain"],
      },
      {
        label: "요청",
        title: "문맥을 담아 넘긴다",
        subtitle: "public key와 slot도 함께",
        takeaway: "**요청**에는 root RA와 원래 data가 함께 담긴다.",
        narration: "요청에는 public key, root RA, domain, 원래 data, slot 100이 들어간다. remote signer가 종류를 가릴 때도 쓴다.",
        mentions: ["요청", "root RA", "slot 100"],
      },
      {
        label: "서명",
        title: "key를 둔 곳에서 서명한다",
        subtitle: "interface는 같다",
        takeaway: "**keymanager**는 받은 root에 서명할 뿐이다.",
        narration: "key 위치가 local이든 원격이든 keymanager의 Sign 호출은 같다. 지켜야 할 경계는 위치에 따라 다르다.",
        mentions: ["keymanager", "key 위치"],
      },
      {
        label: "다음",
        title: "겹친 서명인지는 아직 모른다",
        subtitle: "local Sign은 다시 따지지 않는다",
        takeaway: "**서명 σA**는 아직 local history를 거치지 않았다.",
        narration: "서명 σA가 생겨도 충돌 검사는 끝나지 않았다. 다음 절의 slashing protection이 이 책임을 진다.",
        mentions: ["서명 σA"],
      },
    ],
  ),
};

export const VC_GATE: ShortExplainerSpec = {
  id: "vc-gate",
  tag: "4절 보호",
  question: "서명한 표를 바로 보낼까?",
  scenes: grow(
    [
      [0, "sig", "서명 σA", "제출 전", 0, 0, "accent"],
      [0, "idx", "indexed 형식", "RA와 함께", 0, 1],
      [1, "check", "DB 검사", "double·감싸기", 0, 2],
      [2, "save", "history", "RA 저장", 0, 3, "store"],
      [2, "stop", "오류", "제출 안 함", 1, 2, "warn"],
      [3, "send", "노드 제출", "저장 성공 뒤", 1, 3],
      [4, "other", "다른 process", "다른 DB", 1, 0, "warn"],
    ],
    [["sig", "idx"], ["idx", "check"], ["check", "stop"], ["check", "save"], ["save", "send"]],
    [
      {
        label: "대기",
        title: "서명은 있지만 보내지 않았다",
        subtitle: "indexed attestation으로 만든다",
        takeaway: "**서명 σA**는 검사를 기다린다.",
        narration: "서명 σA를 넣은 indexed 형식의 attestation을 만들고 RA와 함께 검사 함수에 넘긴다.",
        mentions: ["서명 σA", "indexed 형식"],
      },
      {
        label: "검사",
        title: "과거 투표와 견준다",
        subtitle: "complete BoltDB 기준",
        takeaway: "**DB 검사**는 double vote와 감싸는 투표를 찾는다.",
        narration: "DB 검사는 낮은 source·target 경계, 같은 target의 다른 root, 양방향 surround를 본다.",
        mentions: ["DB 검사"],
      },
      {
        label: "판정",
        title: "안전하면 저장, 아니면 멈춘다",
        subtitle: "오류면 submit까지 가지 않는다",
        takeaway: "충돌은 **오류**, 안전하면 **history**에 저장한다.",
        narration: "안전하면 source·target·RA를 history에 저장한다. 충돌하면 오류를 돌려 제출을 멈춘다.",
        mentions: ["history", "오류"],
      },
      {
        label: "제출",
        title: "저장한 뒤에 보낸다",
        subtitle: "sign, check·save, submit 순서",
        takeaway: "**노드 제출**은 저장이 성공한 뒤에만 한다.",
        narration: "history 저장이 성공해야 노드 제출로 간다. 같은 process의 같은 role·key 작업은 lock으로 한 줄로 선다.",
        mentions: ["history", "노드 제출"],
      },
      {
        label: "범위",
        title: "다른 process까지는 못 본다",
        subtitle: "key 하나에 서명 창구 하나",
        takeaway: "**다른 process**의 DB는 이 검사 밖에 있다.",
        narration: "다른 process가 같은 key를 쓰면 다른 DB를 본다. single writer나 signer 쪽 공용 history가 따로 필요하다.",
        mentions: ["다른 process", "다른 DB"],
      },
    ],
  ),
};
