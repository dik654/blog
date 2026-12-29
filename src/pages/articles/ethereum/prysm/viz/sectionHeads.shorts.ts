import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [0, 1], [1, 1], [1, 2], [0, 2], [0, 3]] as const;

// 왼쪽 위에서 시작해 이웃 칸으로만 내려간다. 장면마다 상자를 하나나 둘 더한다.
function trace(cells: readonly Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === cells.length - 1 ? "accent" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes,
    edges,
    highlight: [nodes[nodes.length - 1].id],
    pulses: edges.slice(-1).map((edge) => ({ ...edge, kind: "request" as const })),
  };
}

// 본문 대응: #case
export const PRYSM_CASE: ShortExplainerSpec = {
  id: "bc123-case",
  tag: "설명용 한 건",
  question: "B352는 어디에 있을까?",
  scenes: [
    {
      label: "블록",
      title: "slot 352의 블록을 받는다",
      subtitle: "parent는 slot 351",
      diagram: trace([["블록 B352", "slot 352"], ["parent", "slot 351"]]),
      takeaway: "**블록 B352**를 끝까지 따라간다",
      narration: "블록 B352는 slot 352의 블록이고, parent는 slot 351의 블록이다.",
      mentions: ["블록 B352", "parent", "slot 351"],
    },
    {
      label: "합의",
      title: "합의 쪽은 상태를 계산했다",
      subtitle: "post-state S352",
      diagram: trace([["블록 B352", "slot 352"], ["parent", "slot 351"], ["상태 S352", "합의 통과"]]),
      takeaway: "**합의 통과**로 상태 S352가 나온다",
      narration: "합의 통과 뒤에 post-state인 상태 S352를 얻는다.",
      mentions: ["합의 통과", "상태 S352"],
    },
    {
      label: "실행",
      title: "실행 판정은 아직 남았다",
      subtitle: "validator 17의 임무는 따로",
      diagram: trace([["블록 B352", "slot 352"], ["parent", "slot 351"], ["상태 S352", "합의 통과"], ["SYNCING", "실행 판정"]]),
      takeaway: "**SYNCING**은 EVM 판정이 끝나지 않았다는 뜻이다",
      narration: "실행 판정은 SYNCING이다. 같은 slot 352에 validator 17은 attestation 임무를 맡는다.",
      mentions: ["SYNCING", "실행 판정", "slot 352"],
    },
  ],
};

// 본문 대응: #owners
export const PRYSM_OWNERS: ShortExplainerSpec = {
  id: "bc123-owners",
  tag: "책임 나누기",
  question: "누가 무엇을 맡을까?",
  scenes: [
    {
      label: "합의",
      title: "beacon node가 합의 상태를 관리한다",
      subtitle: "블록과 attestation 검증",
      diagram: trace([["받은 블록", "B352"], ["beacon node", "합의 상태"]]),
      takeaway: "**beacon node**는 비밀키를 맡지 않는다",
      narration: "beacon node는 받은 블록을 검증하고 합의 상태를 관리한다.",
      mentions: ["beacon node", "받은 블록", "합의 상태"],
    },
    {
      label: "실행",
      title: "거래는 다른 프로그램이 실행한다",
      subtitle: "execution client",
      diagram: trace([["받은 블록", "B352"], ["beacon node", "합의 상태"], ["실행 담당", "EVM 검증"]]),
      takeaway: "**실행 담당**이 EVM 상태 전이를 검증한다",
      narration: "실행 담당인 execution client는 payload의 거래와 EVM 검증을 맡는다.",
      mentions: ["실행 담당", "EVM 검증"],
    },
    {
      label: "서명",
      title: "서명은 validator client가 맡는다",
      subtitle: "충돌 방지 기록을 거친다",
      diagram: trace([["받은 블록", "B352"], ["beacon node", "합의 상태"], ["실행 담당", "EVM 검증"], ["서명 담당", "임무 서명"]]),
      takeaway: "**서명 담당**은 head를 고르지 않는다",
      narration: "서명 담당인 validator client는 배정된 임무 서명을 맡는다.",
      mentions: ["서명 담당", "임무 서명"],
    },
  ],
};

// 본문 대응: #receive
export const PRYSM_RECEIVE: ShortExplainerSpec = {
  id: "bc123-receive",
  tag: "블록 수신",
  question: "받은 다음 무엇부터 할까?",
  scenes: [
    {
      label: "중복",
      title: "이미 다룬 블록인지 먼저 본다",
      subtitle: "block root로 확인",
      diagram: trace([["받은 블록", "block root"], ["중복 검사", "세 가지 확인"]]),
      takeaway: "**중복 검사**에 걸리면 상태를 만들지 않는다",
      narration: "받은 블록은 중복 검사부터 한다. 금지된 root, 처리한 root, 처리 중인 root를 거른다.",
      mentions: ["받은 블록", "중복 검사"],
    },
    {
      label: "판정",
      title: "이전 상태를 찾아 두 판정을 받는다",
      subtitle: "consensus와 execution",
      diagram: trace([["받은 블록", "block root"], ["중복 검사", "세 가지 확인"], ["이전 상태", "parent 기준"], ["판정", "합의와 실행"]]),
      takeaway: "**이전 상태** 위에서 합의와 실행을 판정한다",
      narration: "parent의 이전 상태를 찾고 합의와 실행의 판정을 수행한다.",
      mentions: ["이전 상태", "parent", "합의와 실행"],
    },
    {
      label: "저장",
      title: "자료를 확인한 뒤 결과를 남긴다",
      subtitle: "data availability → 저장",
      diagram: trace([["받은 블록", "block root"], ["중복 검사", "세 가지 확인"], ["이전 상태", "parent 기준"], ["판정", "합의와 실행"], ["자료 확인", "blob 등"], ["저장·후보", "root 기록"]]),
      takeaway: "**자료 확인** 뒤에 post-state를 저장한다",
      narration: "blob처럼 따로 받는 자료 확인이 끝나면 저장·후보 처리를 하고 checkpoint를 갱신한다.",
      mentions: ["자료 확인", "blob", "저장·후보"],
    },
  ],
};

// 본문 대응: #validator
export const PRYSM_VALIDATOR: ShortExplainerSpec = {
  id: "bc123-sign",
  tag: "임무 서명",
  question: "맞는 서명이면 충분할까?",
  scenes: [
    {
      label: "충돌",
      title: "비밀키는 충돌하는 두 건도 서명한다",
      subtitle: "validator 17, 같은 slot",
      diagram: trace([["validator 17", "같은 slot"], ["두 요청", "서로 충돌"]]),
      takeaway: "**두 요청** 모두 암호상으로는 서명된다",
      narration: "validator 17에게 같은 slot의 두 요청이 온다. 비밀키는 둘 다 서명할 수 있다.",
      mentions: ["validator 17", "같은 slot", "두 요청"],
    },
    {
      label: "대상",
      title: "임무와 서명 대상을 정한다",
      subtitle: "committee duty → signing root",
      diagram: trace([["validator 17", "같은 slot"], ["두 요청", "서로 충돌"], ["임무 확인", "committee"], ["서명 대상", "signing root"]]),
      takeaway: "**서명 대상**은 domain과 함께 계산한다",
      narration: "committee를 보는 임무 확인을 하고, domain과 signing root로 서명 대상을 정한다.",
      mentions: ["임무 확인", "committee", "signing root", "서명 대상"],
    },
    {
      label: "기록",
      title: "과거 기록이 충돌을 거절한다",
      subtitle: "local slashing protection",
      diagram: trace([["validator 17", "같은 slot"], ["두 요청", "서로 충돌"], ["임무 확인", "committee"], ["서명 대상", "signing root"], ["서명 기록", "충돌 거절"]]),
      takeaway: "**서명 기록**과 비교해야 충돌을 안다",
      narration: "local slashing protection DB의 서명 기록이 충돌 거절을 맡는다.",
      mentions: ["서명 기록", "충돌 거절"],
    },
  ],
};

// 본문 대응: #runtime
export const PRYSM_RUNTIME: ShortExplainerSpec = {
  id: "bc123-runtime",
  tag: "실행 파일 안",
  question: "한 파일이면 한 책임일까?",
  scenes: [
    {
      label: "시작",
      title: "등록된 서비스를 함께 시작한다",
      subtitle: "BeaconNode.Start",
      diagram: trace([["BeaconNode", "Start"], ["서비스들", "함께 시작"]]),
      takeaway: "**BeaconNode**가 세부 로직을 한 함수에 쓰지 않는다",
      narration: "BeaconNode는 등록해 둔 서비스들을 함께 시작한다.",
      mentions: ["BeaconNode", "서비스들"],
    },
    {
      label: "종료",
      title: "신호가 오면 서비스와 DB를 닫는다",
      subtitle: "SIGINT·SIGTERM → Close",
      diagram: trace([["BeaconNode", "Start"], ["서비스들", "함께 시작"], ["종료 신호", "Close 호출"], ["서비스·DB", "닫기"]]),
      takeaway: "**종료 신호**가 닫는 순서를 시작한다",
      narration: "종료 신호를 받으면 Close 호출로 서비스·DB를 닫는다.",
      mentions: ["종료 신호", "Close 호출", "서비스·DB"],
    },
    {
      label: "분석",
      title: "어디가 밀리는지 나눠 본다",
      subtitle: "service별 지표와 trace",
      diagram: trace([["BeaconNode", "Start"], ["서비스들", "함께 시작"], ["종료 신호", "Close 호출"], ["서비스·DB", "닫기"], ["지표·trace", "서비스별"]]),
      takeaway: "**지표·trace**로 지연된 곳을 가른다",
      narration: "블록 처리, Engine 응답, DB 종료 가운데 어디가 문제인지 서비스별 지표·trace로 나눈다.",
      mentions: ["지표·trace", "서비스별"],
    },
  ],
};

// 본문 대응: #release-gate
export const PRYSM_RELEASE: ShortExplainerSpec = {
  id: "bc123-release",
  tag: "새 버전 비교",
  question: "무엇이 같아야 통과할까?",
  scenes: [
    {
      label: "조건",
      title: "같은 입력과 장애 순서를 준다",
      subtitle: "base와 candidate",
      diagram: trace([["같은 입력", "fork·block"], ["같은 장애", "지연·재시작"]]),
      takeaway: "**같은 입력**이라야 차이를 새 버전 탓으로 볼 수 있다",
      narration: "base와 candidate에 같은 입력과 같은 장애를 준다.",
      mentions: ["같은 입력", "같은 장애"],
    },
    {
      label: "결론",
      title: "결론이 같은지 먼저 본다",
      subtitle: "state root · head · slashing",
      diagram: trace([["같은 입력", "fork·block"], ["같은 장애", "지연·재시작"], ["같은 결론", "state root"]]),
      takeaway: "**같은 결론**이 통과의 첫 조건이다",
      narration: "수락·거절, state root, head·finality, slashing 판단이 같은 결론인지 본다.",
      mentions: ["같은 결론", "state root"],
    },
    {
      label: "성능",
      title: "그다음에야 지연과 비용을 잰다",
      subtitle: "p95·p99와 놓친 임무",
      diagram: trace([["같은 입력", "fork·block"], ["같은 장애", "지연·재시작"], ["같은 결론", "state root"], ["성능 비교", "p95·p99"]]),
      takeaway: "**성능 비교**는 정확성 검사 뒤에 한다",
      narration: "통과한 뒤에만 p95·p99 같은 성능 비교를 한다.",
      mentions: ["성능 비교", "p95·p99"],
    },
  ],
};

// 본문 대응: #evidence
export const PRYSM_EVIDENCE: ShortExplainerSpec = {
  id: "bc123-source",
  tag: "근거와 범위",
  question: "어디까지 확인했을까?",
  scenes: [
    {
      label: "코드",
      title: "고정한 판의 구현을 읽었다",
      subtitle: "Prysm v7.3.1 @ 96d418cd",
      diagram: trace([["Prysm 코드", "v7.3.1"], ["세 함수", "실제 경계"]]),
      takeaway: "**v7.3.1** 한 판의 구현이다",
      narration: "v7.3.1의 Prysm 코드에서 세 함수의 실제 경계를 확인했다.",
      mentions: ["Prysm 코드", "v7.3.1", "세 함수"],
    },
    {
      label: "명세",
      title: "프로토콜 책임은 명세로 확인했다",
      subtitle: "Consensus Specifications",
      diagram: trace([["Prysm 코드", "v7.3.1"], ["세 함수", "실제 경계"], ["합의 명세", "규칙 정본"]]),
      takeaway: "**합의 명세**가 프로토콜의 정본이다",
      narration: "fork별 상태 전이와 임무의 책임은 합의 명세에서 확인했다.",
      mentions: ["합의 명세"],
    },
    {
      label: "한계",
      title: "서로의 범위를 넘겨 말하지 않는다",
      subtitle: "DB·성능은 명세 밖",
      diagram: trace([["Prysm 코드", "v7.3.1"], ["세 함수", "실제 경계"], ["합의 명세", "규칙 정본"], ["정하지 않음", "DB·성능"]]),
      takeaway: "명세는 **DB·성능** 수치를 정하지 않는다",
      narration: "합의 명세가 정하지 않음으로 남기는 것은 DB·성능 같은 Prysm의 선택이다. 코드 관찰도 다른 판이나 다른 client로 넓히지 않는다.",
      mentions: ["합의 명세", "정하지 않음", "DB·성능"],
    },
  ],
};

// 본문 대응: #self-check
export const PRYSM_CHECK: ShortExplainerSpec = {
  id: "bc123-check",
  tag: "스스로 확인",
  question: "B352를 설명할 수 있을까?",
  scenes: [
    {
      label: "head",
      title: "상태가 나와도 head는 따로 정한다",
      subtitle: "첫째 물음",
      diagram: trace([["post-state", "후보의 결과"], ["head", "후보 중 선택"]]),
      takeaway: "**head**는 왜 따로 고를까?",
      narration: "post-state를 계산한 B352가 head가 아닐 수 있는 까닭을 말해 본다.",
      mentions: ["post-state", "head"],
    },
    {
      label: "Engine",
      title: "남은 판정과 확인된 위반은 다르다",
      subtitle: "둘째 물음",
      diagram: trace([["post-state", "후보의 결과"], ["head", "후보 중 선택"], ["SYNCING", "판정 남음"], ["INVALID", "위반 확인"]]),
      takeaway: "**SYNCING**과 INVALID는 왜 나눌까?",
      narration: "SYNCING과 INVALID를 같은 장애로 다루지 않는 까닭을 말해 본다.",
      mentions: ["SYNCING", "INVALID"],
    },
    {
      label: "서명",
      title: "서명이 맞아도 기록을 본다",
      subtitle: "셋째 물음",
      diagram: trace([["post-state", "후보의 결과"], ["head", "후보 중 선택"], ["SYNCING", "판정 남음"], ["INVALID", "위반 확인"], ["BLS 서명", "key 소유"], ["서명 기록", "충돌 확인"]]),
      takeaway: "**BLS 서명**만으로 충돌 여부는 알 수 없다",
      narration: "BLS 서명이 맞아도 slashing check, 곧 서명 기록 비교가 필요한 까닭을 말해 본다.",
      mentions: ["BLS 서명", "서명 기록"],
    },
  ],
};
