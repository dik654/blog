import {
  SHORT_COL as C,
  SHORT_ROW as R,
  type ShortDiagram,
  type ShortExplainerSpec,
  type ShortNode,
} from "../../../../../components/viz/short-explainer-types.ts";

// 절 머리 그림. 왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 순서로 상자를 하나씩 밝힌다.
type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const POS = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;

// 아직 다루지 않은 상자는 흐리게 먼저 깔아 두어 무대 크기가 장면마다 같다.
function draw(boxes: readonly Box[], count: number): ShortDiagram {
  const nodes: ShortNode[] = boxes.map(([label, role, tone], i) => ({
    id: "n" + i, label, role, x: C[POS[i][0]], y: R[POS[i][1]], tone: i < count ? (tone ?? "base") : "muted",
  }));
  const edges = nodes.slice(1, 4).map((node, i) => ({ from: nodes[i].id, to: node.id, dashed: i + 1 >= count }));
  const reading = edges.filter((edge) => !edge.dashed).slice(-1);
  return {
    nodes,
    edges,
    pulses: reading.map(({ from, to }) => ({ from, to, kind: "payload" as const })),
    highlight: [nodes[Math.min(count, nodes.length) - 1].id],
  };
}

const CASE_BOXES: readonly Box[] = [
  ["요청", "0x105…", "accent"],
  ["중간 block", "slot 102"],
  ["시작 state", "slot 100", "store"],
  ["빈 slot", "101·103·104"],
];

export const PSC_CASE: ShortExplainerSpec = {
  id: "psc-case",
  tag: "입력",
  question: "무엇을 요청했을까?",
  scenes: [
    {
      label: "요청",
      title: "block root 하나를 들고 온다",
      subtitle: "slot 105 block을 적용한 뒤의 상태다.",
      diagram: draw(CASE_BOXES, 1),
      takeaway: "**요청** 값은 state root가 아니라 block root다.",
      narration: "요청에 적힌 root는 slot 105의 block을 가리킨다.",
      mentions: ["요청"],
    },
    {
      label: "재료",
      title: "사이의 block과 시작 상태",
      subtitle: "parent를 따라가면 slot 100에 닿는다.",
      diagram: draw(CASE_BOXES, 3),
      takeaway: "**중간 block** 뒤에 **시작 state**가 있다.",
      narration: "중간 block은 slot 102에 있고 시작 state는 slot 100의 상태다.",
      mentions: ["중간 block", "시작 state"],
    },
    {
      label: "빈 칸",
      title: "block이 없는 칸도 있다",
      subtitle: "slot 전환만 실행하는 칸이다.",
      diagram: draw(CASE_BOXES, 4),
      takeaway: "**빈 slot**에서도 slot 처리는 실행한다.",
      narration: "빈 slot은 101, 103, 104다.",
      mentions: ["빈 slot"],
    },
  ],
};

const LOOKUP_BOXES: readonly Box[] = [
  ["hot LRU", "최대 32개", "accent"],
  ["epoch FIFO", "최대 8개"],
  ["DB 상태", "full state", "store"],
  ["다시 계산", "replay"],
];

export const PSC_LOOKUP: ShortExplainerSpec = {
  id: "psc-lookup",
  tag: "조회 순서",
  question: "어디부터 찾아볼까?",
  scenes: [
    {
      label: "첫 곳",
      title: "메모리 캐시 두 곳을 본다",
      subtitle: "최근 것을 담는 곳이 먼저다.",
      diagram: draw(LOOKUP_BOXES, 2),
      takeaway: "**hot LRU** 다음에 **epoch FIFO**를 본다.",
      narration: "hot LRU에 없으면 epoch 시작 상태를 담은 epoch FIFO를 확인한다.",
      mentions: ["hot LRU", "epoch FIFO"],
    },
    {
      label: "DB",
      title: "DB에 저장본이 있는지 본다",
      subtitle: "있으면 그대로 돌려준다.",
      diagram: draw(LOOKUP_BOXES, 3),
      takeaway: "**DB 상태**가 있으면 다시 계산하지 않는다.",
      narration: "두 캐시에 없을 때 DB 상태를 읽는다.",
      mentions: ["DB 상태"],
    },
    {
      label: "계산",
      title: "세 곳에 없으면 계산한다",
      subtitle: "없다는 것이 틀렸다는 뜻은 아니다.",
      diagram: draw(LOOKUP_BOXES, 4),
      takeaway: "**다시 계산**은 더 비싼 경로일 뿐이다.",
      narration: "다시 계산하는 경로로 넘어가도 요청한 상태가 무효라는 판정은 아니다.",
      mentions: ["다시 계산"],
    },
  ],
};

const SUMMARY_BOXES: readonly Box[] = [
  ["summary", "두 값", "accent"],
  ["목표 slot", "105"],
  ["목표 root", "0x105…"],
  ["시작 상태", "따로 탐색", "store"],
];

export const PSC_SUMMARY: ShortExplainerSpec = {
  id: "psc-summary",
  tag: "요약",
  question: "요약은 무엇을 알까?",
  scenes: [
    {
      label: "두 값",
      title: "요약에서 slot을 읽는다",
      subtitle: "목표 block의 기록이다.",
      diagram: draw(SUMMARY_BOXES, 2),
      takeaway: "**summary**가 주는 것은 **목표 slot** 같은 기본값이다.",
      narration: "summary를 읽으면 목표 slot이 105임을 안다.",
      mentions: ["summary", "목표 slot"],
    },
    {
      label: "root",
      title: "나머지 값은 root다",
      subtitle: "없으면 저장된 block에서 만든다.",
      diagram: draw(SUMMARY_BOXES, 3),
      takeaway: "**목표 root**까지가 요약의 전부다.",
      narration: "요약이 없으면 block을 읽어 slot과 목표 root를 다시 적는다.",
      mentions: ["목표 root"],
    },
    {
      label: "별도",
      title: "시작점은 요약에 없다",
      subtitle: "부모 root를 따라가며 찾는다.",
      diagram: draw(SUMMARY_BOXES, 4),
      takeaway: "**시작 상태**는 요약이 아니라 탐색이 정한다.",
      narration: "시작 상태를 찾는 일은 요약을 읽는 일과 다른 절차다.",
      mentions: ["시작 상태"],
    },
  ],
};

const ANCESTOR_BOXES: readonly Box[] = [
  ["block 105", "목표", "accent"],
  ["부모 102", "상태 없음"],
  ["부모 100", "상태 있음", "store"],
  ["탐색 끝", "여기서 출발"],
];

export const PSC_ANCESTOR: ShortExplainerSpec = {
  id: "psc-ancestor",
  tag: "시작 상태",
  question: "어디서 시작할까?",
  scenes: [
    {
      label: "한 칸",
      title: "목표의 부모부터 확인한다",
      subtitle: "캐시와 DB를 차례로 본다.",
      diagram: draw(ANCESTOR_BOXES, 2),
      takeaway: "**block 105**의 **부모 102**에는 상태가 없다.",
      narration: "block 105를 읽고 부모 102의 상태를 찾아본다.",
      mentions: ["block 105", "부모 102"],
    },
    {
      label: "두 칸",
      title: "한 번 더 거슬러 간다",
      subtitle: "block 102의 부모를 본다.",
      diagram: draw(ANCESTOR_BOXES, 3),
      takeaway: "**부모 100**에서 저장 상태를 찾는다.",
      narration: "block 102를 읽으면 부모 100을 알 수 있다.",
      mentions: ["부모 100"],
    },
    {
      label: "멈춤",
      title: "상태를 찾으면 멈춘다",
      subtitle: "같은 갈래만 따라간 결과다.",
      diagram: draw(ANCESTOR_BOXES, 4),
      takeaway: "**탐색 끝**은 처음 발견한 저장 상태다.",
      narration: "탐색 끝에서 얻은 상태가 다시 실행의 출발점이다.",
      mentions: ["탐색 끝"],
    },
  ],
};

const ORDER_BOXES: readonly Box[] = [
  ["목표 105", "여기서 수집", "accent"],
  ["부모 102", "다음 수집"],
  ["뒤집기", "Reverse"],
  ["적용 순서", "102 → 105", "store"],
];

export const PSC_ORDER: ShortExplainerSpec = {
  id: "psc-order",
  tag: "block 순서",
  question: "어느 block이 먼저일까?",
  scenes: [
    {
      label: "수집",
      title: "목표에서 부모로 모은다",
      subtitle: "모인 배열은 105, 102 순이다.",
      diagram: draw(ORDER_BOXES, 2),
      takeaway: "**목표 105**부터 **부모 102**로 거슬러 모은다.",
      narration: "목표 105를 먼저 담고 부모 102를 이어 담는다.",
      mentions: ["목표 105", "부모 102"],
    },
    {
      label: "반전",
      title: "반환하기 전에 뒤집는다",
      subtitle: "block과 root 배열을 함께 뒤집는다.",
      diagram: draw(ORDER_BOXES, 3),
      takeaway: "**뒤집기**를 거쳐야 시간 순서가 된다.",
      narration: "반환 직전의 뒤집기가 배열 방향을 바꾼다.",
      mentions: ["뒤집기"],
    },
    {
      label: "적용",
      title: "재실행은 옛것부터 받는다",
      subtitle: "주석의 표현과는 방향이 다르다.",
      diagram: draw(ORDER_BOXES, 4),
      takeaway: "**적용 순서**는 102 다음에 105다.",
      narration: "적용 순서를 판단할 때는 호출되는 구현을 본다.",
      mentions: ["적용 순서"],
    },
  ],
};

const SAVE_BOXES: readonly Box[] = [
  ["epoch 캐시", "시작 slot만", "accent"],
  ["summary", "DB에 저장", "store"],
  ["hot cache", "복사 없이"],
  ["실패 때", "앞 값 남음", "warn"],
];

export const PSC_SAVE: ShortExplainerSpec = {
  id: "psc-save",
  tag: "저장",
  question: "무엇부터 남길까?",
  scenes: [
    {
      label: "조건",
      title: "epoch 시작이면 사본을 넣는다",
      subtitle: "그 밖의 slot은 건너뛴다.",
      diagram: draw(SAVE_BOXES, 1),
      takeaway: "**epoch 캐시**에는 복사한 상태가 들어간다.",
      narration: "새 상태가 epoch 시작 slot이면 epoch 캐시에 먼저 넣는다.",
      mentions: ["epoch 캐시"],
    },
    {
      label: "순서",
      title: "요약 다음이 hot cache다",
      subtitle: "DB 저장이 성공해야 넘어간다.",
      diagram: draw(SAVE_BOXES, 3),
      takeaway: "**summary** 뒤에 **hot cache**가 온다.",
      narration: "summary를 DB에 쓰고 hot cache에는 받은 객체를 그대로 넣는다.",
      mentions: ["summary", "hot cache"],
    },
    {
      label: "실패",
      title: "요약 저장이 실패하면?",
      subtitle: "hot cache에는 넣지 않고 돌아간다.",
      diagram: draw(SAVE_BOXES, 4),
      takeaway: "**실패 때** 앞서 넣은 epoch 캐시는 남을 수 있다.",
      narration: "실패 때의 동작은 호출 순서에서 읽은 것이며 장애 빈도를 잰 것은 아니다.",
      mentions: ["실패 때"],
    },
  ],
};

const TRUST_BOXES: readonly Box[] = [
  ["새 block", "받아서 검증", "accent"],
  ["DB 저장", "검증 뒤", "store"],
  ["다시 실행", "state 계산"],
  ["생략 항목", "서명·root", "muted"],
];

export const PSC_TRUST: ShortExplainerSpec = {
  id: "psc-trust",
  tag: "검사 범위",
  question: "왜 검사를 되풀이 않을까?",
  scenes: [
    {
      label: "먼저",
      title: "새 block은 검증을 거친다",
      subtitle: "그 뒤에야 저장된다.",
      diagram: draw(TRUST_BOXES, 2),
      takeaway: "**새 block**은 **DB 저장** 전에 검사를 통과한다.",
      narration: "새 block의 검사와 DB 저장은 다시 실행보다 앞선 일이다.",
      mentions: ["새 block", "DB 저장"],
    },
    {
      label: "재실행",
      title: "저장된 것으로 다시 계산한다",
      subtitle: "slot과 block 처리를 실행한다.",
      diagram: draw(TRUST_BOXES, 3),
      takeaway: "**다시 실행**은 저장된 block만 다룬다.",
      narration: "다시 실행의 목적은 상태를 계산하는 것이다.",
      mentions: ["다시 실행"],
    },
    {
      label: "생략",
      title: "두 가지는 반복하지 않는다",
      subtitle: "서명 검증과 최종 root 비교다.",
      diagram: draw(TRUST_BOXES, 4),
      takeaway: "**생략 항목** 때문에 새 block 검사에는 못 쓴다.",
      narration: "생략 항목이 있으므로 검증되지 않은 입력을 이 경로에 넣으면 안 된다.",
      mentions: ["생략 항목"],
    },
  ],
};

const FAIL_BOXES: readonly Box[] = [
  ["요약 없음", "block서 복구", "accent"],
  ["부모 없음", "탐색 중단", "warn"],
  ["처리 실패", "nil·오류", "warn"],
  ["취소", "경로 종료", "warn"],
];

export const PSC_FAIL: ShortExplainerSpec = {
  id: "psc-fail",
  tag: "실패",
  question: "어디서 멈출까?",
  scenes: [
    {
      label: "복구",
      title: "요약이 없으면 복구를 시도한다",
      subtitle: "저장된 block이 있어야 한다.",
      diagram: draw(FAIL_BOXES, 1),
      takeaway: "**요약 없음**은 곧바로 실패가 아니다.",
      narration: "요약 없음일 때는 저장 block에서 slot과 root를 만든다.",
      mentions: ["요약 없음"],
    },
    {
      label: "중단",
      title: "부모 block이 없으면 멈춘다",
      subtitle: "다른 갈래로 바꾸지 않는다.",
      diagram: draw(FAIL_BOXES, 2),
      takeaway: "**부모 없음**은 탐색 오류다.",
      narration: "부모 없음이면 같은 slot의 다른 branch를 대신 쓰지 않는다.",
      mentions: ["부모 없음"],
    },
    {
      label: "계산 중",
      title: "실행 도중에도 끝날 수 있다",
      subtitle: "완성되지 않은 상태는 주지 않는다.",
      diagram: draw(FAIL_BOXES, 4),
      takeaway: "**처리 실패**와 **취소**는 오류로 끝난다.",
      narration: "처리 실패면 nil과 오류를 돌려주고 취소도 뒤 과정을 잇지 않는다.",
      mentions: ["처리 실패", "취소"],
    },
  ],
};

const PROOF_BOXES: readonly Box[] = [
  ["Prysm 코드", "v7.3.1", "accent"],
  ["합의 규격", "aa16bb4c"],
  ["확인 범위", "캐시·순서"],
  ["미측정", "지연·빈도", "muted"],
];

export const PSC_PROOF: ShortExplainerSpec = {
  id: "psc-proof",
  tag: "근거",
  question: "무엇으로 확인했나?",
  scenes: [
    {
      label: "자료",
      title: "두 가지 원문을 본다",
      subtitle: "구현과 규격을 나누어 읽는다.",
      diagram: draw(PROOF_BOXES, 2),
      takeaway: "**Prysm 코드**와 **합의 규격**의 역할이 다르다.",
      narration: "Prysm 코드는 구현을, 합의 규격은 처리 순서를 보여 준다.",
      mentions: ["Prysm 코드", "합의 규격"],
    },
    {
      label: "범위",
      title: "이 판의 동작만 말한다",
      subtitle: "다른 client로 넓히지 않는다.",
      diagram: draw(PROOF_BOXES, 3),
      takeaway: "**확인 범위**는 고정한 release의 동작이다.",
      narration: "확인 범위에는 캐시 크기와 조회·저장 순서가 들어간다.",
      mentions: ["확인 범위"],
    },
    {
      label: "한계",
      title: "재지 않은 것도 있다",
      subtitle: "실제 비용은 따로 측정해야 한다.",
      diagram: draw(PROOF_BOXES, 4),
      takeaway: "**미측정** 값은 결론에 넣지 않는다.",
      narration: "실제 지연 시간과 장애 빈도는 미측정 상태다.",
      mentions: ["미측정"],
    },
  ],
};

const CHECK_BOXES: readonly Box[] = [
  ["root 종류", "무엇을 가리키나", "accent"],
  ["시작 상태", "누가 찾나"],
  ["block 순서", "왜 뒤집나"],
  ["사본·공유", "바꿔도 되나"],
  ["쓰임새", "검증기인가"],
];

export const PSC_CHECK: ShortExplainerSpec = {
  id: "psc-check",
  tag: "확인 질문",
  question: "답할 수 있을까?",
  scenes: [
    {
      label: "요청",
      title: "입력과 출발점을 묻는다",
      subtitle: "답은 아래 질문에 있다.",
      diagram: draw(CHECK_BOXES, 2),
      takeaway: "**root 종류**와 **시작 상태**를 먼저 답해 본다.",
      narration: "root 종류를 말한 다음에 시작 상태를 찾는 방법을 설명해 본다.",
      mentions: ["root 종류", "시작 상태"],
    },
    {
      label: "순서",
      title: "적용 순서의 이유를 묻는다",
      subtitle: "수집 방향을 떠올려 본다.",
      diagram: draw(CHECK_BOXES, 3),
      takeaway: "**block 순서**가 시간 순서가 되는 이유를 말해 본다.",
      narration: "block 순서는 어느 코드가 바꾸는지 짚어 본다.",
      mentions: ["block 순서"],
    },
    {
      label: "경계",
      title: "소유권과 쓰임새를 묻는다",
      subtitle: "마지막 두 질문이다.",
      diagram: draw(CHECK_BOXES, 5),
      takeaway: "**사본·공유**와 **쓰임새**를 구분해 본다.",
      narration: "사본·공유의 차이를 말하고 이 경로의 쓰임새를 답해 본다.",
      mentions: ["사본·공유", "쓰임새"],
    },
  ],
};
