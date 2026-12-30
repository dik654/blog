// 장면 1 overview, 장면 2 lifecycle, 장면 3 stdio-jsonrpc, 장면 4 tool-bridge, 장면 5 degraded-release
/**
 * 글 머리 큰 그림: ai/claw-mcp(3권 9장의 곁가지 글). docs 서버의 search 도구 하나가 발견·호출·재시도를 지난다.
 * 장 흐름의 "MCP 연결" 칸(C1·R0)에서 갈라지는 글이라 zoom.origin이 그 칸 가운데(222, 25)다. 주인공 "요청 하나"는 장 그림과 같은 이름·모양·색으로 남는다.
 * 첫 장면 뒤로는 요청 하나와 구체물 "docs 서버"이 그대로 있고, 절마다 상자 둘이 그 구체물에 무슨 일이 생기는지 보인다. 숫자는 글에 있는 값(설명용 가정 포함)만 쓴다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "MCP 연결", "갈라짐"], origin: { x: 222, y: 25 } } as const;

type Pair = readonly [label: string, role: string];

/** 요청 하나 → 구체물 → 이번 절의 두 상자. */
function scene(label: string, title: string, subtitle: string, thingRole: string, a: Pair, b: Pair, takeaway: string, narration: string, mentions: readonly string[]) {
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes: [
        { id: "req", label: "요청 하나", role: "hook 종료 코드", x: C[0], y: R[0] },
        { id: "thing", label: "docs 서버", role: thingRole, x: C[0], y: R[1], tone: "base" as const },
        { id: "a", label: a[0], role: a[1], x: C[1], y: R[1], tone: "base" as const },
        { id: "b", label: b[0], role: b[1], x: C[1], y: R[2], tone: "accent" as const },
      ],
      edges: [{ from: "req", to: "thing" }, { from: "thing", to: "a" }, { from: "a", to: "b" }],
      pulses: [{ from: "a", to: "b", kind: "request" as const }],
      zoom: ZOOM,
      highlight: ["b"],
    },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-claw-mcp",
  tag: "9장 갈라짐 · Claw",
  question: "어느 요청의 응답일까?",
  scenes: [
    {
      label: "갈라짐",
      title: "Claw는 문서에서 종료 코드를 어떻게 찾을까?",
      subtitle: "도구 찾기와 호출",
      diagram: {
        nodes: [
          { id: "req", label: "요청 하나", role: "티켓 등록해 줘", x: C[0], y: R[0] },
          { id: "main", label: "MCP 연결", role: "공통 메시지", x: C[1], y: R[0], tone: "base" },
          { id: "thing", label: "docs 서버", role: "search 도구", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "req", to: "main" }, { from: "main", to: "thing", label: "갈라짐", dashed: true }],
        pulses: [{ from: "main", to: "thing", kind: "request" }],
        zoom: ZOOM,
        highlight: ["thing"],
      },
      takeaway: "**docs 서버**의 search 도구 하나를 끝까지 따라간다",
      narration: "앞에서는 티켓 등록 요청을 따라갔다. 이제 요청 하나를 “hook의 종료 코드를 찾아 줘”로 바꾼다. Claw는 MCP 연결을 거쳐 docs 서버에서 search 도구를 찾는다.",
      mentions: ["요청 하나", "MCP 연결", "docs 서버"],
    },
    scene("준비", "도구 목록은 언제 읽을 수 있을까?", "01절 · 연결 준비", "자식 프로세스", ["initialize", "초기화"], ["tools/list", "목록 조회"], "**initialize**에 성공하면 **tools/list**로 목록을 읽는다", "이 글에서 살펴보는 Claw 버전은 docs 서버를 자식 프로세스로 띄운다. initialize에 성공한 뒤 tools/list로 도구를 찾는다.", ["docs 서버", "initialize", "tools/list"]),
    scene("응답", "다 읽은 응답이 내 요청의 결과일까?", "02절 · 길이와 ID", "요청 ID 3", ["84바이트", "본문 읽기"], ["응답 ID 3", "요청과 대조"], "**84바이트**를 읽은 다음 **응답 ID 3**을 확인한다", "docs 서버의 응답 본문 84바이트를 읽고 버전을 확인한다. 응답 ID 3이 기다리던 요청 ID 3과 일치하면 결과를 받는다.", ["docs 서버", "84바이트", "응답 ID 3"]),
    scene("이름", "누가 실제로 검색을 실행했을까?", "03절 · 도구 이름", "search 도구", ["서버 세대 7", "실행 주체"], ["스키마 a91…", "입력 규칙"], "호출 기록에 **서버 세대 7**과 **스키마 a91…**를 남긴다", "docs 서버의 search를 모델에 mcp__docs__search로 보여 준다. 서버 세대 7과 스키마 a91…를 함께 기록해야 어떤 설정으로 실행했는지 확인할 수 있다.", ["docs 서버", "서버 세대 7", "스키마 a91…"]),
    scene("재시도", "늦게 온 응답은 어느 요청의 결과일까?", "04절 · 응답 지연", "시간 초과", ["ID 4 재시도", "새 요청 번호"], ["ID 3 응답", "첫 요청 결과"], "**ID 3 응답**은 **ID 4 재시도**와 구별한다", "docs 서버의 응답이 늦어 ID 4 재시도를 보냈다. 이후에 도착한 ID 3 응답은 첫 요청의 결과다. 쓰기 작업이라면 실제로 몇 번 처리됐는지도 확인한다.", ["docs 서버", "ID 4 재시도", "ID 3 응답"]),
  ],
};
