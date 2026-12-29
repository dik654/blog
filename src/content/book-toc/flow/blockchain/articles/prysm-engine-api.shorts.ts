// 장면 1 overview, 장면 2 case, 장면 3 owners, 장면 4 forkchoice-updated, 장면 5 payload-retrieval, 장면 6 new-payload, 장면 7 status, 장면 8 canonical, 장면 9 versioning, 장면 10 transport, 장면 11 failure, 장면 12 evidence, 장면 13 self-check
import {
  SHORT_COL as C,
  SHORT_ROW as R,
  type ShortDiagram,
  type ShortExplainerSpec,
  type ShortNode,
} from "../../../../../components/viz/short-explainer-types.ts";

type Box = readonly [label: string, role: string, tone: NonNullable<ShortNode["tone"]>];

// 위의 세 칸(합의 쪽 요청 → 실행 요청 → 실행 쪽 응답)은 장 흐름 그림의 이름을 그대로 쓰고 끝까지 남긴다.
// 아래 두 칸만 절마다 바뀐다.
function scene(roles: readonly [string, string, string], extra: readonly Box[] = []): ShortDiagram {
  const top: ShortNode[] = [
    { id: "ask", label: "합의 쪽 요청", role: roles[0], x: C[0], y: R[0], tone: "base" },
    { id: "call", label: "실행 요청", role: roles[1], x: C[1], y: R[0], tone: "accent" },
    { id: "reply", label: "실행 쪽 응답", role: roles[2], x: C[1], y: R[1], tone: "store" },
  ];
  const more: ShortNode[] = extra.map(([label, role, tone], i) => ({
    id: "extra" + i, label, role, x: C[i], y: R[2], tone,
  }));
  const edges = [{ from: "ask", to: "call" }, { from: "call", to: "reply" }];
  return {
    zoom: { path: ["4권 합의 노드", "3부 저장과 조회", "6장 상태 조회"], origin: { x: 66, y: 173 } },
    nodes: [...top, ...more],
    edges,
    pulses: edges.map((edge, i) => ({ ...edge, kind: "payload" as const, delay: i * 0.18 })),
    highlight: more.length ? more.map((node) => node.id) : ["call"],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc142",
  tag: "실행 요청",
  question: "실행 쪽에 무엇을 물을까?",
  scenes: [
    {
      label: "전체",
      title: "합의 쪽 요청이 실행 쪽에 닿는다",
      subtitle: "같은 payload E₁을 끝까지 따라간다.",
      diagram: scene(["build·검증", "Engine API", "ID·판정"]),
      takeaway: "**합의 쪽 요청**은 **실행 요청**이 되어 답을 받는다.",
      narration: "합의 쪽 요청이 실행 요청으로 건너가면 실행 쪽 응답이 돌아온다.",
      mentions: ["합의 쪽 요청", "실행 요청", "실행 쪽 응답"],
    },
    {
      label: "대상",
      title: "E₀ 위에서 E₁을 만든다",
      subtitle: "E₀·P₁·E₁·B₁은 설명용 이름이다.",
      diagram: scene(["E₀ 위 build", "P₁ → E₁", "B₁에 담음"], [["P₁", "8-byte ID", "accent"], ["E₁", "hash 32 bytes", "store"]]),
      takeaway: "**P₁**은 임시 ID, **E₁**은 실행 내용이다.",
      narration: "P₁은 build를 찾는 값이고 E₁은 block hash를 가진 payload다.",
      mentions: ["P₁", "E₁"],
    },
    {
      label: "역할",
      title: "두 프로그램의 판단은 다르다",
      subtitle: "호출해도 권한은 합쳐지지 않는다.",
      diagram: scene(["Prysm", "JSON-RPC", "실행 client"], [["head 선택", "Prysm의 몫", "base"], ["payload 실행", "실행 client", "base"]]),
      takeaway: "**head 선택**과 **payload 실행**은 나뉜다.",
      narration: "head 선택은 Prysm이 하고 payload 실행은 실행 client가 한다.",
      mentions: ["head 선택", "payload 실행"],
    },
    {
      label: "build",
      title: "pointer를 보내고 ID를 받는다",
      subtitle: "head가 VALID일 때 attributes를 처리한다.",
      diagram: scene(["pointer 3개", "FCU 호출", "VALID + P₁"], [["① pointer", "먼저 적용", "base"], ["② attributes", "그다음 처리", "accent"]]),
      takeaway: "**① pointer** 뒤에 **② attributes**가 온다.",
      narration: "FCU 호출은 ① pointer를 적용한 뒤 ② attributes를 본다.",
      mentions: ["① pointer", "② attributes", "FCU 호출"],
    },
    {
      label: "회수",
      title: "P₁을 보내 E₁을 가져온다",
      subtitle: "unknown 또는 expired ID는 -38001이다.",
      diagram: scene(["P₁", "getPayload", "E₁"], [["epoch", "V1~V6 선택", "base"], ["-38001", "ID를 모름", "warn"]]),
      takeaway: "**epoch**이 getPayload의 version을 정한다.",
      narration: "slot의 epoch으로 version을 고르고 모르는 ID면 -38001이 온다.",
      mentions: ["epoch", "getPayload", "-38001"],
    },
    {
      label: "검증",
      title: "E₁을 실행해 확인시킨다",
      subtitle: "type과 requests가 version을 가른다.",
      diagram: scene(["B₁의 E₁", "newPayload", "상태 값"], [["payload type", "V1~V5", "accent"], ["부가 입력", "fork마다 추가", "base"]]),
      takeaway: "**payload type**과 **부가 입력**이 method를 고른다.",
      narration: "newPayload의 version은 payload type과 부가 입력의 유무로 갈린다.",
      mentions: ["payload type", "부가 입력", "newPayload"],
    },
    {
      label: "판정",
      title: "답에 따라 다음 일이 갈린다",
      subtitle: "ACCEPTED는 SYNCING과 같이 다룬다.",
      diagram: scene(["newPayload", "판정 반영", "PayloadStatus"], [["SYNCING", "optimistic", "base"], ["INVALID", "branch 제거", "warn"]]),
      takeaway: "**INVALID**만 branch를 지운다.",
      narration: "VALID는 표시를 풀고 SYNCING은 기다리며 INVALID는 지운다.",
      mentions: ["SYNCING", "INVALID"],
    },
    {
      label: "head",
      title: "VALID 다음에 head를 알린다",
      subtitle: "선택은 fork choice가 한다.",
      diagram: scene(["B₁ 선택", "FCU 호출", "head=E₁"], [["VALID", "실행 규칙", "base"], ["canonical", "따라갈 branch", "accent"]]),
      takeaway: "**VALID**와 **canonical**은 다른 상태다.",
      narration: "VALID는 실행 규칙의 판정이고 canonical은 fork choice의 선택이다.",
      mentions: ["VALID", "canonical"],
    },
    {
      label: "버전",
      title: "호출마다 번호가 따로 오른다",
      subtitle: "지원 목록 교환과 선택은 별개다.",
      diagram: scene(["fork 확인", "버전 선택", "method Vn"], [["지원 목록", "서로 교환", "base"], ["빠진 것", "warning", "warn"]]),
      takeaway: "**지원 목록**이 호출을 대신 고르지는 않는다.",
      narration: "지원 목록을 교환해 빠진 것을 남기고 호출은 각 함수가 고른다.",
      mentions: ["지원 목록", "빠진 것"],
    },
    {
      label: "인증",
      title: "누가 부르는지 확인한다",
      subtitle: "인증은 payload 판정이 아니다.",
      diagram: scene(["JWT 첨부", "전용 8551", "응답"], [["HS256", "256-bit", "store"], ["iat", "±60초", "base"]]),
      takeaway: "**HS256** JWT와 **iat**로 caller를 본다.",
      narration: "요청마다 HS256 JWT를 붙이고 iat가 가까운 시각인지 확인한다.",
      mentions: ["HS256", "iat"],
    },
    {
      label: "실패",
      title: "어느 경계에서 멈췄는지 본다",
      subtitle: "한 관찰로 다른 상태를 말하지 않는다.",
      diagram: scene(["다시 확인", "멈춘 곳", "관찰값"], [["timeout", "판정 없음", "warn"], ["401", "인증 거절", "warn"]]),
      takeaway: "**timeout**과 **401**은 payload 판정이 아니다.",
      narration: "timeout은 답이 없는 것이고 401은 인증에서 멈춘 것이다.",
      mentions: ["timeout", "401"],
    },
    {
      label: "근거",
      title: "코드와 명세를 나눠 읽는다",
      subtitle: "판본과 commit을 고정했다.",
      diagram: scene(["v7.3.1", "호출 기록", "beta.7"], [["Prysm 코드", "96d418cd", "base"], ["API 명세", "5aebdfdd", "base"]]),
      takeaway: "**Prysm 코드**는 구현, **API 명세**는 규칙이다.",
      narration: "Prysm 코드는 한 release의 동작이고 API 명세는 주고받는 규칙이다.",
      mentions: ["Prysm 코드", "API 명세"],
    },
    {
      label: "되짚기",
      title: "요청부터 head까지 다시 말한다",
      subtitle: "ID와 판정과 선택을 나눠 본다.",
      diagram: scene(["block 제안", "세 호출", "답과 상태"], [["ID 구분", "P₁과 E₁", "accent"], ["상태 구분", "VALID와 head", "accent"]]),
      takeaway: "**ID 구분**과 **상태 구분**을 스스로 답해 본다.",
      narration: "마지막으로 ID 구분과 상태 구분을 설명해 본다.",
      mentions: ["ID 구분", "상태 구분"],
    },
  ],
};
