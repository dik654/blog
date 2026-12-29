import { SHORT_COL as C, SHORT_ROW as R, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

// 장면은 앞 그림에 상자를 더해 간다.
const winInput: ShortNode = { id: "wi", x: C[0], y: R[0], label: "Winning", role: "epoch 입력", tone: "accent" };
const winProof: ShortNode = { id: "wp", x: C[0], y: R[1], label: "proof", role: "Winning용" };
const winEnd: ShortNode = { id: "we", x: C[0], y: R[2], label: "block 후보", role: "입력 하나", tone: "store" };
const wdInput: ShortNode = { id: "di", x: C[1], y: R[0], label: "Window", role: "deadline 입력", tone: "accent" };
const wdProof: ShortNode = { id: "dp", x: C[1], y: R[1], label: "proof", role: "Window용" };
const wdEnd: ShortNode = { id: "de", x: C[1], y: R[2], label: "체인 포함", role: "message", tone: "store" };
const verifier: ShortNode = { id: "vf", x: C[0], y: R[3], label: "검증기", role: "바뀌면 거절", tone: "warn" };
const winEdges = [{ from: "wi", to: "wp" }, { from: "wp", to: "we" }];
const wdEdges = [{ from: "di", to: "dp" }, { from: "dp", to: "de" }];

// #proof-duties
export const PROOF_DUTIES: ShortExplainerSpec = {
  id: "bc105-proof", tag: "두 PoSt", question: "두 proof는 무엇이 다를까?",
  scenes: [
    {
      label: "입력", title: "고정하는 입력부터 다르다", subtitle: "각자 고정한 입력으로 proof를 만든다",
      diagram: { nodes: [winInput, wdInput, winProof, wdProof], edges: [winEdges[0], wdEdges[0]] },
      takeaway: "**Winning**은 epoch, **Window**는 deadline의 입력을 고정한다.",
      narration: "Winning은 base tipset과 election randomness, miner, challenged sectors를 고정한다. Window는 deadline과 partition snapshot, randomness, sector 순서를 고정한다. proof가 생겨도 일이 끝난 것은 아니다.",
      mentions: ["Winning", "Window", "proof"],
    },
    {
      label: "도착점", title: "도착하는 곳도 다르다", subtitle: "block 후보와 체인 포함",
      diagram: { nodes: [winInput, wdInput, winProof, wdProof, winEnd, wdEnd], edges: [...winEdges, ...wdEdges] },
      takeaway: "Window는 **체인 포함**까지 추적한다.",
      narration: "Winning의 proof는 block 후보의 입력 하나다. block이 선택된다는 뜻은 아니다. Window의 proof는 message가 체인 포함될 때까지 따라간다.",
      mentions: ["block 후보", "체인 포함"],
    },
    {
      label: "거절", title: "하나만 바꿔 넣어도 거절해야 한다", subtitle: "형식·시점·randomness·순서",
      diagram: { nodes: [winInput, wdInput, winProof, wdProof, winEnd, wdEnd, verifier], edges: [...winEdges, ...wdEdges] },
      takeaway: "바꿔 넣은 입력은 **검증기**가 전부 거절해야 한다.",
      narration: "type, epoch이나 deadline, randomness, sector 순서를 하나씩 바꿔 넣는다. 독립 검증기가 모두 거절해야 한다.",
      mentions: ["검증기"],
    },
  ],
};

const fixed: ShortNode = { id: "fx", x: C[0], y: R[0], label: "고정", role: "설정과 목록", tone: "accent" };
const shake: ShortNode = { id: "sh", x: C[0], y: R[1], label: "흔들기", role: "늦음·reorg" };
const record: ShortNode = { id: "rc", x: C[0], y: R[2], label: "기록", role: "일치와 시간", tone: "store" };
const judge: ShortNode = { id: "jd", x: C[0], y: R[3], label: "판정", role: "네 실패 확인" };
const back: ShortNode = { id: "bk", x: C[1], y: R[3], label: "되돌리기", role: "이전 조합", tone: "warn" };

// #release-gate
export const RELEASE_GATE: ShortExplainerSpec = {
  id: "bc105-gate", tag: "배포 점검", question: "새 scheduler를 써도 될까?",
  scenes: [
    {
      label: "시험", title: "조건을 고정하고 일부러 어긋나게 한다", subtitle: "canary에서 섞기, 늦은 결과, reorg",
      diagram: { nodes: [fixed, shake], edges: [{ from: "fx", to: "sh" }] },
      takeaway: "**흔들기**를 해도 거절하거나 안전하게 다시 해야 한다.",
      narration: "source와 config, database schema, proof parameters, sector 목록, chain head를 고정한다. PC1과 PC2를 섞고 오래된 lease의 결과를 늦게 보낸다. 입력을 바꾸고 제출 직후 reorg도 일으킨다.",
      mentions: ["흔들기"],
    },
    {
      label: "기록", title: "결과가 같은지와 시간을 남긴다", subtitle: "검증 결과, 상태, 단계별 시간",
      diagram: { nodes: [fixed, shake, record], edges: [{ from: "fx", to: "sh" }, { from: "sh", to: "rc" }] },
      takeaway: "**일치와 시간**을 함께 기록한다.",
      narration: "독립 검증 결과와 CommD, CommR, actor state의 일치를 적는다. 단계별 시간과 p50, p99, slack도 남긴다.",
      mentions: ["일치와 시간"],
    },
    {
      label: "판정", title: "네 가지 실패가 보이면 되돌린다", subtitle: "중복, 낡은 산출물, 여유, 재시작",
      diagram: { nodes: [fixed, shake, record, judge, back], edges: [{ from: "fx", to: "sh" }, { from: "sh", to: "rc" }, { from: "rc", to: "jd" }, { from: "jd", to: "bk" }] },
      takeaway: "실패하면 **이전 조합**으로 되돌리기를 한다.",
      narration: "중복 chain message, 낡은 산출물 수용, deadline reserve 부족, 재시작 뒤 불일치를 본다. 하나라도 보이면 이전 binary와 schema, 작업 배분으로 되돌리기를 한다.",
      mentions: ["이전 조합", "되돌리기"],
    },
  ],
};
