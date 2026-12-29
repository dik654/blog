// 절 머리 그림. 왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 순서로 상자를 하나씩 밝힌다.
import {
  SHORT_COL as C,
  SHORT_ROW as R,
  type ShortDiagram,
  type ShortExplainerSpec,
  type ShortNode,
} from "../../../../../components/viz/short-explainer-types.ts";

type Box = readonly [label: string, role: string, tone: NonNullable<ShortNode["tone"]>];
const POS = [[0, 0], [1, 0], [1, 1], [0, 1]] as const;

// 아직 다루지 않은 상자는 흐리게 먼저 깔아 두어 무대 크기가 장면마다 같다.
function draw(boxes: readonly Box[], count: number): ShortDiagram {
  const nodes: ShortNode[] = boxes.map(([label, role, tone], i) => ({
    id: "n" + i, label, role, x: C[POS[i][0]], y: R[POS[i][1]], tone: i < count ? tone : "muted",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id, dashed: i + 1 >= count }));
  const reading = edges.filter((edge) => !edge.dashed).slice(-1);
  return {
    nodes,
    edges,
    pulses: reading.map(({ from, to }) => ({ from, to, kind: "payload" as const })),
    highlight: [nodes[count - 1].id],
  };
}

const EA_CASE_BOXES: readonly Box[] = [
  ["E₀", "부모 payload", "store"],
  ["P₁", "8-byte ID", "accent"],
  ["E₁", "새 payload", "base"],
  ["B₁", "합의 block", "base"],
];

export const EA_CASE: ShortExplainerSpec = {
  id: "bc142-case",
  tag: "추적 대상",
  question: "무엇을 따라갈까?",
  scenes: [
    {
      label: "시작",
      title: "이미 아는 E₀에서 출발한다",
      subtitle: "설명용 이름이다.",
      diagram: draw(EA_CASE_BOXES, 1),
      takeaway: "**E₀**는 execution client가 아는 부모다.",
      narration: "E₀는 execution client가 이미 알고 있는 부모 payload다.",
      mentions: ["E₀"],
    },
    {
      label: "임시 ID",
      title: "build를 찾는 표가 생긴다",
      subtitle: "payload의 hash가 아니다.",
      diagram: draw(EA_CASE_BOXES, 2),
      takeaway: "**P₁**은 build를 다시 찾는 ID다.",
      narration: "E₀ 위에서 build를 시작하면 P₁이 생긴다.",
      mentions: ["P₁", "E₀"],
    },
    {
      label: "결과",
      title: "실행 결과를 담아 옮긴다",
      subtitle: "E₁은 32-byte block hash를 가진다.",
      diagram: draw(EA_CASE_BOXES, 4),
      takeaway: "**E₁**이 **B₁** 안으로 들어간다.",
      narration: "P₁로 E₁을 받아 합의 block B₁의 body에 넣는다.",
      mentions: ["E₁", "B₁", "P₁"],
    },
  ],
};

const EA_OWNERS_BOXES: readonly Box[] = [
  ["Prysm", "head를 고름", "accent"],
  ["JSON-RPC", "호출과 응답", "base"],
  ["실행 client", "payload 실행", "store"],
  ["권한 분리", "합치지 않음", "warn"],
];

export const EA_OWNERS: ShortExplainerSpec = {
  id: "bc142-owners",
  tag: "역할 구분",
  question: "누가 무엇을 정할까?",
  scenes: [
    {
      label: "합의",
      title: "vote를 보고 head를 고른다",
      subtitle: "합의 쪽의 판단이다.",
      diagram: draw(EA_OWNERS_BOXES, 1),
      takeaway: "**Prysm**은 transaction을 실행하지 않는다.",
      narration: "Prysm은 validator vote와 합의 규칙으로 head를 고른다.",
      mentions: ["Prysm"],
    },
    {
      label: "실행",
      title: "EVM 규칙으로 계산한다",
      subtitle: "실행 쪽의 판단이다.",
      diagram: draw(EA_OWNERS_BOXES, 3),
      takeaway: "**실행 client**는 vote로 head를 정하지 않는다.",
      narration: "Prysm이 JSON-RPC로 부르면 실행 client가 payload를 계산하고 검증한다.",
      mentions: ["Prysm", "JSON-RPC", "실행 client"],
    },
    {
      label: "경계",
      title: "호출은 값만 실어 나른다",
      subtitle: "세 번째 controller는 없다.",
      diagram: draw(EA_OWNERS_BOXES, 4),
      takeaway: "두 판단은 **권한 분리** 그대로다.",
      narration: "호출이 오가도 권한 분리는 그대로다.",
      mentions: ["권한 분리"],
    },
  ],
};

const EA_GET_BOXES: readonly Box[] = [
  ["P₁", "build handle", "accent"],
  ["getPayload", "epoch별 V1~V6", "base"],
  ["E₁", "최신 payload", "store"],
  ["-38001", "ID를 모를 때", "warn"],
];

export const EA_GET: ShortExplainerSpec = {
  id: "bc142-get",
  tag: "회수",
  question: "P₁로 무엇을 받을까?",
  scenes: [
    {
      label: "ID",
      title: "앞에서 받은 ID를 꺼낸다",
      subtitle: "내부 build를 가리킨다.",
      diagram: draw(EA_GET_BOXES, 1),
      takeaway: "**P₁**은 block hash가 아니다.",
      narration: "P₁은 execution client 안의 build를 다시 찾는 handle이다.",
      mentions: ["P₁"],
    },
    {
      label: "호출",
      title: "같은 ID를 보내 결과를 받는다",
      subtitle: "그 시점까지의 최신 결과다.",
      diagram: draw(EA_GET_BOXES, 3),
      takeaway: "**getPayload**의 답이 **E₁**이다.",
      narration: "Prysm은 slot의 epoch으로 getPayload의 version을 고르고 E₁을 받는다.",
      mentions: ["getPayload", "E₁"],
    },
    {
      label: "실패",
      title: "ID가 통하지 않을 수 있다",
      subtitle: "만료나 재시작 뒤에 생긴다.",
      diagram: draw(EA_GET_BOXES, 4),
      takeaway: "**-38001**은 ID를 모른다는 답이다.",
      narration: "모르는 ID이거나 만료, 재시작 뒤라면 -38001이 올 수 있다.",
      mentions: ["-38001"],
    },
  ],
};

const EA_STATUS_BOXES: readonly Box[] = [
  ["PayloadStatus", "검증의 답", "accent"],
  ["VALID", "표시 해제 가능", "store"],
  ["SYNCING", "판정 대기", "base"],
  ["INVALID", "branch 제거", "warn"],
];

export const EA_STATUS: ShortExplainerSpec = {
  id: "bc142-status",
  tag: "세 판정",
  question: "답이 오면 무엇을 할까?",
  scenes: [
    {
      label: "통과",
      title: "실행 검증을 마쳤다",
      subtitle: "latestValidHash가 함께 온다.",
      diagram: draw(EA_STATUS_BOXES, 2),
      takeaway: "**VALID**이면 optimistic 표시를 풀 수 있다.",
      narration: "PayloadStatus가 VALID이면 Prysm은 optimistic 표시를 해제할 수 있다.",
      mentions: ["PayloadStatus", "VALID"],
    },
    {
      label: "미완료",
      title: "아직 확정하지 못했다",
      subtitle: "ACCEPTED도 같은 묶음이다.",
      diagram: draw(EA_STATUS_BOXES, 3),
      takeaway: "**SYNCING**은 VALID가 아니다.",
      narration: "SYNCING이면 optimistic 후보로 남겨 다음 판정을 기다린다.",
      mentions: ["SYNCING", "VALID"],
    },
    {
      label: "위반",
      title: "잘못된 branch를 끊는다",
      subtitle: "latestValidHash가 경계다.",
      diagram: draw(EA_STATUS_BOXES, 4),
      takeaway: "**INVALID**는 뒤의 descendant까지 지운다.",
      narration: "INVALID이면 latestValidHash 이후의 branch를 제거한다.",
      mentions: ["INVALID"],
    },
  ],
};

const EA_CANON_BOXES: readonly Box[] = [
  ["실행 검증", "규칙 통과", "base"],
  ["fork choice", "branch 선택", "accent"],
  ["FCU 호출", "head = E₁", "store"],
  ["finality", "되돌림 불가", "muted"],
];

export const EA_CANON: ShortExplainerSpec = {
  id: "bc142-canon",
  tag: "세 가지 구분",
  question: "VALID이면 head일까?",
  scenes: [
    {
      label: "유효",
      title: "규칙을 지켰는지 본다",
      subtitle: "newPayload의 답이다.",
      diagram: draw(EA_CANON_BOXES, 1),
      takeaway: "**실행 검증**은 E₁이 맞는지만 본다.",
      narration: "실행 검증의 VALID는 E₁이 규칙을 통과했다는 뜻이다.",
      mentions: ["실행 검증"],
    },
    {
      label: "선택",
      title: "어느 branch를 따를지 고른다",
      subtitle: "고른 뒤 다시 알려야 한다.",
      diagram: draw(EA_CANON_BOXES, 3),
      takeaway: "**fork choice** 뒤에 **FCU 호출**이 온다.",
      narration: "fork choice가 B₁을 고르면 Prysm은 FCU 호출로 head를 알린다.",
      mentions: ["fork choice", "FCU 호출"],
    },
    {
      label: "확정",
      title: "되돌릴 수 없는 곳은 따로다",
      subtitle: "finalized 조상이 가리킨다.",
      diagram: draw(EA_CANON_BOXES, 4),
      takeaway: "**finality**는 앞의 둘과 다른 말이다.",
      narration: "finality는 어디까지 되돌릴 수 없는지를 말한다.",
      mentions: ["finality"],
    },
  ],
};

const EA_VERSION_BOXES: readonly Box[] = [
  ["바뀐 것만", "suffix를 올림", "accent"],
  ["지원 목록", "서로 알려 줌", "base"],
  ["빠진 method", "warning 기록", "warn"],
  ["실제 호출", "함수가 고름", "store"],
];

export const EA_VERSION: ShortExplainerSpec = {
  id: "bc142-version",
  tag: "버전",
  question: "숫자는 왜 서로 다를까?",
  scenes: [
    {
      label: "번호",
      title: "method마다 따로 오른다",
      subtitle: "V5, V4, V6이 함께 있을 수 있다.",
      diagram: draw(EA_VERSION_BOXES, 1),
      takeaway: "**바뀐 것만** 번호가 오른다.",
      narration: "parameter나 field가 바뀐 것만 suffix를 올린다.",
      mentions: ["바뀐 것만"],
    },
    {
      label: "교환",
      title: "무엇을 지원하는지 맞춰 본다",
      subtitle: "engine_exchangeCapabilities다.",
      diagram: draw(EA_VERSION_BOXES, 3),
      takeaway: "**빠진 method**는 warning으로 남는다.",
      narration: "두 client가 지원 목록을 교환하고 빠진 method는 기록한다.",
      mentions: ["빠진 method", "지원 목록"],
    },
    {
      label: "선택",
      title: "부를 method는 그때 고른다",
      subtitle: "payload와 slot의 version을 본다.",
      diagram: draw(EA_VERSION_BOXES, 4),
      takeaway: "**실제 호출**은 각 함수가 정한다.",
      narration: "지원 목록 교환이 실제 호출을 대신 골라 주지는 않는다.",
      mentions: ["실제 호출", "지원 목록"],
    },
  ],
};

const EA_JWT_BOXES: readonly Box[] = [
  ["전용 포트", "기본 8551", "base"],
  ["공유 secret", "256-bit", "store"],
  ["HS256 JWT", "요청마다", "accent"],
  ["시각 확인", "iat ±60초", "base"],
];

export const EA_JWT: ShortExplainerSpec = {
  id: "bc142-jwt",
  tag: "정상 설정",
  question: "무엇을 맞춰 둘까?",
  scenes: [
    {
      label: "포트",
      title: "일반 JSON-RPC와 나눈다",
      subtitle: "Engine endpoint의 기본값이다.",
      diagram: draw(EA_JWT_BOXES, 1),
      takeaway: "**전용 포트**의 기본값은 8551이다.",
      narration: "Engine 호출은 전용 포트로 받는다.",
      mentions: ["전용 포트"],
    },
    {
      label: "토큰",
      title: "같은 secret으로 서명한다",
      subtitle: "HTTP 요청마다 붙인다.",
      diagram: draw(EA_JWT_BOXES, 3),
      takeaway: "**HS256 JWT**로 caller를 확인한다.",
      narration: "공유 secret으로 만든 HS256 JWT를 요청마다 붙인다.",
      mentions: ["공유 secret", "HS256 JWT"],
    },
    {
      label: "시계",
      title: "발급 시각이 가까워야 한다",
      subtitle: "execution client에 권고하는 확인이다.",
      diagram: draw(EA_JWT_BOXES, 4),
      takeaway: "**시각 확인**을 위해 시계를 맞춘다.",
      narration: "시각 확인은 iat가 ±60초 안인지를 본다.",
      mentions: ["시각 확인"],
    },
  ],
};

const EA_FAIL_BOXES: readonly Box[] = [
  ["401 거절", "caller 인증", "warn"],
  ["timeout", "전송·마감", "warn"],
  ["-38001", "build handle", "warn"],
  ["상태 응답", "실행 판정", "accent"],
];

export const EA_FAIL: ShortExplainerSpec = {
  id: "bc142-fail",
  tag: "멈춘 곳",
  question: "어디에서 멈췄을까?",
  scenes: [
    {
      label: "인증",
      title: "요청이 받아들여지지 않았다",
      subtitle: "payload의 옳고 그름은 모른다.",
      diagram: draw(EA_FAIL_BOXES, 1),
      takeaway: "**401 거절**은 인증에서 멈춘 것이다.",
      narration: "401 거절만으로는 payload가 맞는지 말할 수 없다.",
      mentions: ["401 거절"],
    },
    {
      label: "전송",
      title: "답을 받지 못했다",
      subtitle: "세 판정 가운데 어느 것도 아니다.",
      diagram: draw(EA_FAIL_BOXES, 2),
      takeaway: "**timeout**은 판정이 아니다.",
      narration: "timeout은 VALID도 INVALID도 SYNCING도 아니다.",
      mentions: ["timeout"],
    },
    {
      label: "그다음",
      title: "ID와 판정도 나눠 본다",
      subtitle: "관찰마다 근거의 범위가 다르다.",
      diagram: draw(EA_FAIL_BOXES, 4),
      takeaway: "**-38001**과 **상태 응답**은 다른 층이다.",
      narration: "-38001은 build handle의 문제이고 상태 응답은 실행 판정이다.",
      mentions: ["-38001", "상태 응답"],
    },
  ],
};

const EA_SRC_BOXES: readonly Box[] = [
  ["Prysm 코드", "v7.3.1", "accent"],
  ["호출 동작", "96d418cd", "base"],
  ["API 명세", "beta.7", "store"],
  ["주고받기", "5aebdfdd", "base"],
];

export const EA_SRC: ShortExplainerSpec = {
  id: "bc142-src",
  tag: "근거",
  question: "어디에서 확인했을까?",
  scenes: [
    {
      label: "구현",
      title: "Prysm이 하는 일을 읽는다",
      subtitle: "이 release의 동작이다.",
      diagram: draw(EA_SRC_BOXES, 2),
      takeaway: "**Prysm 코드**는 다른 client를 말하지 않는다.",
      narration: "Prysm 코드에서 호출 동작을 확인했다.",
      mentions: ["Prysm 코드", "호출 동작"],
    },
    {
      label: "표준",
      title: "주고받는 규칙을 읽는다",
      subtitle: "Execution APIs v1.0.0-beta.7이다.",
      diagram: draw(EA_SRC_BOXES, 3),
      takeaway: "**API 명세**는 wire 동작의 기준이다.",
      narration: "API 명세는 두 client가 주고받는 규칙을 정한다.",
      mentions: ["API 명세"],
    },
    {
      label: "범위",
      title: "내부 구조는 규정하지 않는다",
      subtitle: "cache나 storage는 구현의 몫이다.",
      diagram: draw(EA_SRC_BOXES, 4),
      takeaway: "**주고받기** 밖은 명세가 정하지 않는다.",
      narration: "주고받기 규칙 밖의 package 구조는 명세가 정하지 않는다.",
      mentions: ["주고받기"],
    },
  ],
};

const EA_CHECK_BOXES: readonly Box[] = [
  ["P₁과 E₁", "왜 다를까", "accent"],
  ["VALID", "head일까", "base"],
  ["HTTP 성공", "SYNCING?", "warn"],
  ["따로 기록", "각각의 상태", "store"],
];

export const EA_CHECK: ShortExplainerSpec = {
  id: "bc142-check",
  tag: "확인",
  question: "설명할 수 있을까?",
  scenes: [
    {
      label: "ID",
      title: "두 식별자를 구분해 본다",
      subtitle: "하나는 표, 하나는 내용이다.",
      diagram: draw(EA_CHECK_BOXES, 1),
      takeaway: "**P₁과 E₁**의 생애를 말해 본다.",
      narration: "P₁과 E₁이 왜 다른지 먼저 답해 본다.",
      mentions: ["P₁과 E₁"],
    },
    {
      label: "head",
      title: "유효와 선택을 구분해 본다",
      subtitle: "누가 고르는지 떠올린다.",
      diagram: draw(EA_CHECK_BOXES, 2),
      takeaway: "**VALID**와 head는 같은 말이 아니다.",
      narration: "VALID인 payload가 head가 아닐 수 있는 까닭을 답해 본다.",
      mentions: ["VALID"],
    },
    {
      label: "응답",
      title: "전송과 판정을 구분해 본다",
      subtitle: "받은 것과 확정한 것은 다르다.",
      diagram: draw(EA_CHECK_BOXES, 4),
      takeaway: "**HTTP 성공**과 SYNCING은 **따로 기록**한다.",
      narration: "HTTP 성공이어도 SYNCING일 수 있어 따로 기록한다.",
      mentions: ["HTTP 성공", "SYNCING", "따로 기록"],
    },
  ],
};
