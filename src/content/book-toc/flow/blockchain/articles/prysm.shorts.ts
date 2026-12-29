// 장면 1 overview, 장면 2 case, 장면 3 owners, 장면 4 receive, 장면 5 state-head-finality, 장면 6 engine,
// 장면 7 validator, 장면 8 runtime, 장면 9 release-gate, 장면 10 evidence, 장면 11 self-check
// B352·validator 17·Engine=SYNCING은 본문이 설명용으로 둔 값이다.
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode, type ShortTone } from "../../../../../components/viz/short-explainer-types.ts";

type Box = readonly [id: string, column: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string, tone?: ShortTone];

// 받은 블록(왼쪽 위)과 합의 프로그램(오른쪽 위)은 모든 장면에서 같은 자리를 지킨다.
function map(boxes: readonly Box[], links: readonly (readonly [string, string])[]): ShortDiagram {
  const nodes: ShortNode[] = boxes.map(([id, column, row, label, role, tone]) => ({
    id, x: C[column], y: R[row], label, role, tone: tone ?? "base",
  }));
  const edges = links.map(([from, to]) => ({ from, to }));
  return {
    nodes,
    edges,
    highlight: boxes.filter(([, , , , , tone]) => tone === "accent").map(([id]) => id),
    pulses: edges.slice(-1).map((edge) => ({ ...edge, kind: "request" as const })),
  };
}

const first = map(
  [
    ["blk", 0, 0, "받은 블록", "B352"],
    ["prog", 1, 0, "합의 프로그램", "Prysm", "accent"],
    ["todo", 1, 1, "할 일의 목록", "다음 판단", "store"],
  ],
  [["blk", "prog"], ["prog", "todo"]],
);

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc123",
  tag: "Prysm 지도",
  question: "받은 블록은 어디까지 갈까?",
  scenes: [
    {
      label: "지도",
      title: "받은 블록이 다음 판단의 입력이 된다",
      subtitle: "받은 블록 → 할 일의 목록",
      diagram: { ...first, zoom: { path: ["4권 합의 노드", "1부 시간과 상태", "1장 자료 읽기"], origin: { x: 222, y: 25 } } },
      takeaway: "**합의 프로그램**은 받은 블록을 검증 증거로 바꾼다",
      narration: "Prysm은 합의 프로그램이다. 받은 블록 B352를 검증하고, 그 결과를 다음 판단의 입력으로 넘긴다.",
      mentions: ["합의 프로그램", "받은 블록", "B352", "다음 판단"],
    },
    {
      label: "한 건",
      title: "합의는 통과했는데 실행 판정은 남았다",
      subtitle: "설명용 블록 B352",
      diagram: map(
        [
          ["blk", 0, 0, "받은 블록", "B352"],
          ["prog", 1, 0, "합의 프로그램", "Prysm"],
          ["state", 1, 1, "상태 S352", "계산 통과", "store"],
          ["exec", 0, 1, "실행 담당", "SYNCING", "accent"],
        ],
        [["blk", "prog"], ["prog", "state"], ["state", "exec"]],
      ),
      takeaway: "합의 통과와 실행 확정은 **동시에 끝나지 않을 수** 있다",
      narration: "블록 B352를 적용한 상태 S352는 계산했다. 하지만 실행 담당의 답은 아직 SYNCING이다.",
      mentions: ["B352", "상태 S352", "실행 담당", "SYNCING"],
    },
    {
      label: "책임",
      title: "세 프로그램이 일을 나눈다",
      subtitle: "합의 · 실행 · 서명",
      diagram: map(
        [
          ["blk", 0, 0, "받은 블록", "B352"],
          ["prog", 1, 0, "합의 프로그램", "beacon node"],
          ["state", 1, 1, "상태 S352", "합의 상태", "store"],
          ["exec", 0, 1, "실행 담당", "거래 실행"],
          ["sign", 1, 2, "서명 담당", "validator", "accent"],
        ],
        [["blk", "prog"], ["prog", "state"], ["state", "exec"], ["state", "sign"]],
      ),
      takeaway: "**서명 담당**은 비밀키를 따로 맡는다",
      narration: "beacon node는 합의 상태를, 실행 담당은 거래 실행을, 서명 담당인 validator client는 서명을 맡는다.",
      mentions: ["beacon node", "실행 담당", "거래 실행", "서명 담당"],
    },
    {
      label: "수신",
      title: "받자마자 상태를 바꾸지 않는다",
      subtitle: "중복 검사 → 이전 상태 → 판정",
      diagram: map(
        [
          ["blk", 0, 0, "받은 블록", "B352"],
          ["prog", 1, 0, "합의 프로그램", "중복 검사", "accent"],
          ["state", 1, 1, "상태 S352", "parent 기준", "store"],
          ["exec", 0, 1, "실행 담당", "payload 판정"],
          ["data", 1, 2, "추가 자료", "사용 가능?"],
        ],
        [["blk", "prog"], ["prog", "state"], ["state", "exec"], ["state", "data"]],
      ),
      takeaway: "**중복 검사**부터 하고 판정을 차례로 받는다",
      narration: "합의 프로그램은 중복 검사를 먼저 한다. parent 기준의 이전 상태를 찾아 합의와 payload 판정을 거치고, 추가 자료도 확인한다.",
      mentions: ["중복 검사", "parent", "payload 판정", "추가 자료"],
    },
    {
      label: "끝점",
      title: "계산한 상태가 곧 지금의 끝은 아니다",
      subtitle: "상태 · head · finalized",
      diagram: map(
        [
          ["blk", 0, 0, "받은 블록", "B352"],
          ["prog", 1, 0, "합의 프로그램", "Prysm"],
          ["state", 1, 1, "상태 S352", "계산 결과", "store"],
          ["exec", 0, 1, "실행 담당", "판정"],
          ["head", 0, 2, "head", "지금의 끝", "accent"],
          ["fin", 0, 3, "finalized", "더 늦게 전진"],
        ],
        [["blk", "prog"], ["prog", "state"], ["state", "exec"], ["exec", "head"], ["head", "fin"]],
      ),
      takeaway: "**head**와 finalized는 서로 다른 자리다",
      narration: "상태 S352가 나와도 head는 다른 branch일 수 있다. finalized는 epoch 단위의 증거가 쌓여야 움직인다.",
      mentions: ["상태 S352", "head", "finalized"],
    },
    {
      label: "Engine",
      title: "SYNCING 다음에 무엇이 올까?",
      subtitle: "보류 표시를 단 후보",
      diagram: map(
        [
          ["blk", 0, 0, "받은 블록", "optimistic"],
          ["prog", 1, 0, "합의 프로그램", "Prysm"],
          ["state", 1, 1, "상태 S352", "후보 보존", "store"],
          ["exec", 0, 1, "실행 담당", "SYNCING", "accent"],
          ["valid", 0, 2, "VALID", "표시를 푼다"],
          ["invalid", 1, 2, "INVALID", "가지 제거", "warn"],
        ],
        [["blk", "prog"], ["prog", "state"], ["state", "exec"], ["exec", "valid"], ["state", "invalid"]],
      ),
      takeaway: "**SYNCING**은 유효하다는 답이 아니다",
      narration: "합의와 자료 확인을 통과한 블록은 SYNCING이면 optimistic 후보로 남을 수 있다. 뒤에 VALID면 표시를 풀고 INVALID면 관련 branch를 없앤다.",
      mentions: ["SYNCING", "optimistic", "VALID", "INVALID"],
      textOnly: ["branch"],
    },
    {
      label: "서명",
      title: "head만 보고 바로 서명하지 않는다",
      subtitle: "임무와 과거 기록",
      diagram: map(
        [
          ["blk", 0, 0, "받은 블록", "B352"],
          ["prog", 1, 0, "합의 프로그램", "Prysm"],
          ["exec", 0, 1, "실행 담당", "판정"],
          ["sign", 1, 1, "서명 담당", "validator 17", "accent"],
          ["log", 1, 2, "서명 기록", "충돌 거절", "store"],
        ],
        [["blk", "prog"], ["blk", "exec"], ["prog", "sign"], ["sign", "log"]],
      ),
      takeaway: "**서명 기록**이 충돌하는 서명을 막는다",
      narration: "서명 담당 validator 17은 배정된 임무를 찾는다. 서명 기록과 충돌하는 attestation은 거절한다.",
      mentions: ["서명 담당", "validator 17", "서명 기록"],
    },
    {
      label: "실행 파일",
      title: "한 실행 파일 안에도 책임이 여럿이다",
      subtitle: "시작과 종료의 경계",
      diagram: map(
        [
          ["blk", 0, 0, "받은 블록", "B352"],
          ["prog", 1, 0, "합의 프로그램", "BeaconNode", "accent"],
          ["svc", 0, 1, "서비스 묶음", "함께 시작"],
          ["db", 1, 1, "DB", "종료 때 닫음", "store"],
        ],
        [["blk", "prog"], ["prog", "svc"], ["prog", "db"]],
      ),
      takeaway: "**BeaconNode**는 등록된 서비스를 시작하고 닫는다",
      narration: "BeaconNode는 등록된 서비스 묶음을 함께 시작한다. 종료 신호가 오면 서비스와 DB를 닫는다.",
      mentions: ["BeaconNode", "서비스 묶음", "DB"],
    },
    {
      label: "새 판",
      title: "새 판에는 같은 입력과 장애를 준다",
      subtitle: "결론 비교 → 성능 비교",
      diagram: map(
        [
          ["blk", 0, 0, "받은 블록", "같은 입력"],
          ["prog", 1, 0, "합의 프로그램", "같은 장애"],
          ["base", 0, 1, "기존 판", "base"],
          ["cand", 1, 1, "새 판", "candidate", "accent"],
        ],
        [["blk", "base"], ["prog", "cand"], ["base", "cand"]],
      ),
      takeaway: "**같은 결론**을 확인한 뒤에 성능을 잰다",
      narration: "기존 판과 새 판에 같은 입력과 같은 장애를 준다. 수락·거절과 state root가 같은 결론인지 먼저 본다.",
      mentions: ["기존 판", "새 판", "같은 입력", "같은 장애"],
    },
    {
      label: "근거",
      title: "코드와 명세는 말하는 범위가 다르다",
      subtitle: "구현 한 판과 공통 규칙",
      diagram: map(
        [
          ["blk", 0, 0, "받은 블록", "B352"],
          ["prog", 1, 0, "합의 프로그램", "Prysm"],
          ["base", 0, 1, "기존 판", "base"],
          ["cand", 1, 1, "새 판", "candidate"],
          ["code", 0, 2, "소스 코드", "v7.3.1", "accent"],
          ["spec", 1, 2, "합의 명세", "공통 규칙", "accent"],
        ],
        [["blk", "base"], ["prog", "cand"], ["base", "code"], ["cand", "spec"]],
      ),
      takeaway: "**합의 명세**는 Prysm의 database나 성능을 정하지 않는다",
      narration: "소스 코드는 v7.3.1 한 판의 구현을 보여 준다. 합의 명세는 공통 규칙의 정본이다.",
      mentions: ["소스 코드", "v7.3.1", "합의 명세", "공통 규칙"],
    },
    {
      label: "확인",
      title: "세 가지를 말로 설명해 본다",
      subtitle: "head · SYNCING · 서명",
      diagram: map(
        [
          ["blk", 0, 0, "받은 블록", "SYNCING?"],
          ["prog", 1, 0, "합의 프로그램", "INVALID?"],
          ["head", 0, 1, "head", "따로 고른다", "accent"],
          ["log", 1, 1, "서명 기록", "비교한다", "accent"],
        ],
        [["blk", "head"], ["prog", "log"]],
      ),
      takeaway: "**head** 선택과 서명 검사는 별도의 판단이다",
      narration: "head를 따로 고르는 까닭, SYNCING과 INVALID의 차이, 서명 기록이 필요한 까닭을 답해 본다.",
      mentions: ["head", "SYNCING", "INVALID", "서명 기록"],
    },
  ],
};
