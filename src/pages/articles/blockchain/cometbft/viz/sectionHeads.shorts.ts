// 본문 절 머리 그림: owners, lifecycle, failure, source
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

// 왼쪽 위에서 시작해 줄마다 방향을 바꾼다. 장면이 바뀌면 칸을 한두 개 더한다.
function trace(cells: readonly Cell[], added: number): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i >= cells.length - added ? "accent" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: nodes.slice(-added).map((node) => node.id),
    pulses: edges.slice(-added).map((edge) => ({ ...edge, kind: "request" as const })),
  };
}

export const COMET_OWNERS: ShortExplainerSpec = {
  id: "bc-comet-own",
  tag: "맡는 곳",
  question: "거래 상태는 누가 쓸까?",
  scenes: [
    {
      label: "받기",
      title: "한 노드가 받아 후보로 둔다",
      subtitle: "아직 블록에 들어가기 전",
      diagram: trace([["RPC", "바이트 수신"], ["Mempool", "노드별 후보"], ["Consensus", "순서 결정"]], 2),
      takeaway: "**Mempool** 후보는 노드마다 따로다",
      narration: "RPC가 바이트 수신을 맡고 Mempool이 노드별 후보를 관리한다. Consensus의 결정 전이라 다른 노드에는 아직 없을 수 있다.",
      mentions: ["RPC", "Mempool", "바이트 수신", "노드별 후보"],
    },
    {
      label: "순서",
      title: "검증자 투표로 순서를 정한다",
      subtitle: "블록 단위의 결정",
      diagram: trace([["RPC", "바이트 수신"], ["Mempool", "노드별 후보"], ["Consensus", "순서 결정"]], 1),
      takeaway: "**Consensus**가 순서 결정을 맡는다",
      narration: "Consensus는 제안과 투표로 순서 결정을 한다. 잔액 규칙은 해석하지 않는다.",
      mentions: ["Consensus", "순서 결정"],
    },
    {
      label: "실행과 저장",
      title: "앱이 바꾸고 저장 담당이 남긴다",
      subtitle: "네 상태를 한 곳이 다 갖지 않는다",
      diagram: trace([["RPC", "바이트 수신"], ["Mempool", "노드별 후보"], ["Consensus", "순서 결정"], ["ABCI 앱", "상태 바꾸기"], ["저장 담당", "차례로 남김"]], 2),
      takeaway: "**ABCI 앱**과 저장 담당의 일이 다르다",
      narration: "ABCI 앱이 상태 바꾸기를 하고, BlockExecutor와 저장소인 저장 담당이 결과를 차례로 남긴다.",
      mentions: ["ABCI 앱", "저장 담당", "상태 바꾸기"],
    },
  ],
};

export const COMET_LIFECYCLE: ShortExplainerSpec = {
  id: "bc-comet-life",
  tag: "세 지점",
  question: "성공은 어디서 갈릴까?",
  scenes: [
    {
      label: "후보",
      title: "CheckTx 통과가 말해 주는 것",
      subtitle: "높이 40은 그대로",
      diagram: trace([["CheckTx", "OK"], ["후보 등록", "이 노드만"], ["블록 포함", "아직 모름"]], 2),
      takeaway: "**CheckTx** OK는 후보 등록일 뿐이다",
      narration: "CheckTx가 OK면 이 노드만 후보 등록을 한 것이다. 포함과 합의와 실행은 남아 있다.",
      mentions: ["CheckTx", "후보 등록", "OK", "이 노드만"],
    },
    {
      label: "결정",
      title: "투표와 블록 내용이 함께 필요하다",
      subtitle: "같은 라운드의 투표",
      diagram: trace([["CheckTx", "OK"], ["후보 등록", "이 노드만"], ["블록 포함", "아직 모름"], ["precommit", "+2/3"], ["블록 바이트", "같은 해시"]], 2),
      takeaway: "**precommit**과 블록 바이트가 함께 있어야 한다",
      narration: "전체 투표력의 +2/3 precommit과 같은 해시의 블록 바이트가 있어야 finalizeCommit으로 넘어간다.",
      mentions: ["precommit", "블록 바이트", "+2/3", "같은 해시"],
    },
    {
      label: "저장",
      title: "실행 뒤에도 저장이 두 번 남는다",
      subtitle: "FinalizeBlock 뒤",
      diagram: trace([["CheckTx", "OK"], ["후보 등록", "이 노드만"], ["블록 포함", "아직 모름"], ["precommit", "+2/3"], ["블록 바이트", "같은 해시"], ["앱 Commit", "디스크에"], ["State 저장", "같은 높이"]], 2),
      takeaway: "**앱 Commit** 다음에 State 저장이 온다",
      narration: "FinalizeBlock 응답을 저장한 뒤 앱 Commit이 디스크에 남고, State 저장이 같은 높이를 맞춘다.",
      mentions: ["앱 Commit", "State 저장", "같은 높이"],
    },
  ],
};

export const COMET_RESTART: ShortExplainerSpec = {
  id: "bc-comet-stop",
  tag: "중간에 멈춤",
  question: "멈추면 어디서 다시 할까?",
  scenes: [
    {
      label: "후보 뒤",
      title: "후보 단계에서 멈춘 경우",
      subtitle: "커밋 전",
      diagram: trace([["CheckTx 뒤", "상태 그대로"], ["다시 제출", "가능하다"], ["커밋 상태", "h40"]], 2),
      takeaway: "**CheckTx 뒤**에는 상태 그대로다",
      narration: "CheckTx 뒤에 멈추면 상태 그대로이고 클라이언트의 다시 제출이 가능하다.",
      mentions: ["CheckTx 뒤", "상태 그대로", "다시 제출"],
    },
    {
      label: "블록 대기",
      title: "투표는 있는데 블록이 없다",
      subtitle: "순서만 정해진 상태",
      diagram: trace([["CheckTx 뒤", "상태 그대로"], ["다시 제출", "가능하다"], ["커밋 상태", "h40"], ["블록 없음", "조각 받기"]], 1),
      takeaway: "**블록 없음**이면 조각 받기가 먼저다",
      narration: "3분의 2를 넘는 precommit이 있어도 블록 없음이면 조각 받기를 마쳐야 앱 실행으로 간다.",
      mentions: ["블록 없음", "조각 받기"],
    },
    {
      label: "앱이 앞섬",
      title: "앱 Commit 뒤에 멈춘 경우",
      subtitle: "State만 한 단계 뒤",
      diagram: trace([["CheckTx 뒤", "상태 그대로"], ["다시 제출", "가능하다"], ["커밋 상태", "h40"], ["블록 없음", "조각 받기"], ["앱 h41", "State h40"], ["응답 재생", "State 저장"]], 2),
      takeaway: "**앱 h41**, State h40이면 응답을 재생한다",
      narration: "앱 h41에 State h40이면 저장한 응답 재생으로 State 저장만 한다. 실제 앱의 FinalizeBlock은 다시 부르지 않는다.",
      mentions: ["앱 h41", "State h40", "응답 재생", "State 저장"],
    },
  ],
};

export const COMET_SOURCE: ShortExplainerSpec = {
  id: "bc-comet-src",
  tag: "읽은 판",
  question: "어느 판의 코드를 읽었을까?",
  scenes: [
    {
      label: "고정",
      title: "tag가 가리키는 코드에 고정한다",
      subtitle: "읽은 시점 하나",
      diagram: trace([["tag", "v0.40.0"], ["commit", "0880b4d3"], ["코드 파일", "세 경로"]], 2),
      takeaway: "**commit** 하나를 기준으로 읽는다",
      narration: "tag v0.40.0이 가리키는 commit 0880b4d3을 읽었다. main이나 최신 문서와 섞지 않는다.",
      mentions: ["tag", "commit", "v0.40.0", "0880b4d3"],
    },
    {
      label: "파일",
      title: "후보·결정·저장이 파일로 나뉜다",
      subtitle: "mempool, consensus, state",
      diagram: trace([["tag", "v0.40.0"], ["commit", "0880b4d3"], ["코드 파일", "세 경로"]], 1),
      takeaway: "**코드 파일**의 세 경로를 확인했다",
      narration: "clist_mempool.go와 state.go, execution.go의 세 경로에서 코드 파일을 확인했다.",
      mentions: ["코드 파일", "세 경로"],
    },
    {
      label: "실제 노드",
      title: "분석할 때 함께 적을 것",
      subtitle: "이 글의 판과 견준다",
      diagram: trace([["tag", "v0.40.0"], ["commit", "0880b4d3"], ["코드 파일", "세 경로"], ["실제 노드", "판과 SHA"], ["실행 환경", "설정·DB"]], 2),
      takeaway: "**실제 노드**의 판과 설정을 남긴다",
      narration: "실제 노드는 판과 SHA를 적고, 실행 환경의 설정·DB와 chain ID, 높이도 함께 남긴다.",
      mentions: ["실제 노드", "실행 환경", "판과 SHA", "설정·DB"],
    },
  ],
};
