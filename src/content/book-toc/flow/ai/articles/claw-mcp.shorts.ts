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
  question: "docs 서버는 언제?",
  scenes: [
    {
      label: "갈라짐",
      title: "MCP 연결에서 갈라져 Claw의 구현을 본다",
      subtitle: "1절 · discovery와 호출",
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
      narration: "요청 하나가 MCP 연결까지 왔다. 여기서 갈라져 Claw가 docs 서버의 search 도구를 찾아 부르는 과정을 본다.",
      mentions: ["요청 하나", "MCP 연결", "docs 서버"],
    },
    scene("준비", "설정을 읽었다고 Ready는 아니다", "2절 · 01 lifecycle", "stdio 자식", ["initialize", "legacy 합의"], ["발견", "tools/list"], "**initialize** 뒤에야 **발견**할 수 있다", "docs 서버를 stdio 자식 process로 띄우고 initialize에 성공해야 발견으로 넘어간다. 최신 modern 경로는 다르다.", ["docs 서버", "initialize", "발견"]),
    scene("응답", "ID가 다르면 답이 아니다", "3절 · 02 frame과 ID", "request id 3", ["84 byte", "frame 읽기"], ["응답 id 3", "같아야 수용"], "**84 byte**를 읽어도 **응답 id 3**이어야 한다", "docs 서버의 frame 84 byte를 읽고 version을 본 뒤, 기다리던 request id 3과 같은 응답 id 3만 받는다.", ["docs 서버", "84 byte", "응답 id 3"]),
    scene("이름", "model에는 qualified name으로", "4절 · 03 bridge", "새 도구 이름", ["generation 7", "process 구분"], ["schema a91…", "계약 digest"], "**generation 7**을 남겨야 실행 주체를 안다", "docs 서버의 search는 mcp__docs__search가 된다. 호출 receipt에는 generation 7과 schema a91…를 남긴다.", ["docs 서버", "generation 7", "schema a91…"]),
    scene("재시도", "timeout 뒤에도 효과는 남을 수 있다", "5절 · 04 degraded", "timeout", ["id 4 retry", "새 식별자"], ["늦은 id 3", "구분해 처리"], "**늦은 id 3**은 **id 4 retry**와 구분한다", "docs 서버가 늦으면 id 4 retry를 보낸다. 뒤늦게 온 늦은 id 3은 다른 ID라 구분된다. write라면 effect receipt가 필요하다.", ["docs 서버", "id 4 retry", "늦은 id 3"]),
  ],
};
