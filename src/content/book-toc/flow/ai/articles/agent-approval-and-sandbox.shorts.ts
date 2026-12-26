// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 why-two, 장면 5 names, 장면 6 trace, 장면 7 source, 장면 8 comparison, 장면 9 limits
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/agent-approval-and-sandbox(3권 4부 12장). 장 그림의 "승인·격리" 칸(C1·R0)을 확대한 그림이다.
 * 주인공 ‘요청 하나’(분홍 원 점)는 C0·R0에 있고 이 글에서는 ‘로그인 오류를 고쳐 줘’와 그때 낸 명령 5개다.
 * 장면 i ↔ 본문 절(9개, 순서 그대로): 위 주석의 목록과 같다. 숫자 3→1→1→0건은 글이 가정한 다섯 명령 안의 값이다.
 */
const ZOOM = { path: ["3권 에이전트", "손 묶기", "승인·격리"], origin: { x: 222, y: 25 } } as const;

type Cell = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2, tone?: ShortNode["tone"]];

function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  cells: readonly Cell[],
  edges: readonly string[],
  fresh: readonly string[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
): ShortScene {
  const list = edges.map((edge) => {
    const [from, to] = edge.split(">");
    return { from, to };
  });
  const last = list[list.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes: [["req", "요청 하나", reqRole, 0, 0, "accent"] as Cell, ...cells].map(([id, name, role, col, row, tone]) => ({
        id,
        label: name,
        role,
        x: C[col],
        y: R[row],
        tone: tone ?? "base",
      })),
      edges: list,
      pulses: last ? [{ ...last, kind: "request" }] : [],
      zoom: ZOOM,
      highlight: fresh,
    },
    takeaway,
    narration,
    mentions,
  };
}

const gate = (label: string, role: string): Cell => ["gate", label, role, 1, 0];
const wall = (label: string, role: string): Cell => ["wall", label, role, 1, 1];
const TWO = ["req>gate", "gate>wall"];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-art-approval",
  tag: "승인과 샌드박스",
  question: "심사와 벽은 뭘 막나?",
  scenes: [
    scene("허락", "허락한 npm test가 자료를 보낼 수 있다", "1절 · 화면에는 한 줄", "로그인 고쳐 줘",
      [["cmd", "npm test", "허락함", 1, 0], ["hidden", "숨은 전송", "가정", 1, 1, "warn"]], ["req>cmd", "cmd>hidden"], ["cmd", "hidden"],
      "**npm test** 한 줄로는 안쪽을 알 수 없다",
      "로그인 오류를 고쳐 달라는 요청 하나에서 에이전트가 npm test를 묻고 허락을 받는다. 그 안에서 숨은 전송이 일어나도 화면의 한 줄에는 보이지 않는다(가정).",
      ["요청 하나", "npm test", "숨은 전송"]),
    scene("두 관문", "명령은 두 번 걸러진 뒤 효과를 남긴다", "2절 · 실행 전과 실행 중", "명령을 제안",
      [gate("심사", "실행 전"), wall("벽", "실행 중")], TWO, ["gate", "wall"],
      "**심사**는 문자열, **벽**은 동작을 지킨다",
      "요청 하나에서 나온 명령은 실행 직전의 심사를 거치고, 돌아가는 동안에는 운영체제의 벽이 파일과 연결을 확인한다.",
      ["요청 하나", "심사", "벽"]),
    scene("세기", "관문마다 남는 피해가 다르다", "3절 · 3→1→1→0건(가정)", "명령 5개",
      [gate("심사", "남김: 전송"), wall("벽", "남김: 삭제"), ["both", "둘 다", "피해 0건", 0, 1, "store"]], [...TWO, "wall>both"], ["both"],
      "**둘 다** 켜야 다섯 명령의 피해가 0건이다",
      "명령 5개를 그냥 돌리면 피해가 3건이다. 심사만 쓰면 전송이, 벽만 쓰면 삭제가 1건 남고, 둘 다 쓰고 삭제를 묻게 하면 0건이다.",
      ["명령 5개", "심사", "벽", "둘 다"]),
    scene("입력", "심사는 문자열을 보고 벽은 동작을 본다", "4절 · 왜 둘이 필요한가", "npm test",
      [gate("심사", "문자열만 봄"), wall("벽", "동작을 봄"), ["child", "자식 프로세스", "전송 시도", 0, 1, "warn"]], [...TWO, "wall>child"], ["child"],
      "벽은 **자식 프로세스**까지 따라간다",
      "심사가 받는 것은 실행 전 문자열이라 뒤에 생길 전송을 읽을 수 없다. 벽의 제한은 자식 프로세스가 물려받으므로 연결 시도에서 실패한다.",
      ["심사", "벽", "자식 프로세스"]),
    scene("이름", "두 관문과 그 사이 요청에 이름을 붙인다", "5절 · 네 역할", "rm -rf src",
      [gate("승인 정책", "언제 물을지"), wall("샌드박스", "파일·연결 제한"), ["esc", "경계 밖 요청", "벽 밖 재실행", 0, 1], ["clf", "분류기 심사", "사람 대신", 0, 2]], [...TWO, "wall>esc"], ["esc", "clf"],
      "**승인 정책**과 **샌드박스**가 두 관문이다",
      "심사를 언제 넘길지는 승인 정책, 운영체제의 벽은 샌드박스라 부른다. 막힌 일을 밖에서 다시 돌리자고 묻는 것이 경계 밖 요청이고, 분류기 심사는 사람 자리에 앉는다.",
      ["승인 정책", "샌드박스", "경계 밖 요청", "분류기 심사"]),
    scene("Codex", "Codex 기본 설정에서는 삭제가 남는다", "6절 · 다섯 명령을 추적", "Codex 기본값",
      [gate("승인 정책", "on-request"), wall("샌드박스", "네트워크 꺼짐"), ["del", "rm -rf src", "피해 1건", 0, 1, "warn"]], [...TWO, "wall>del"], ["del"],
      "**rm -rf src**는 벽 안이라 묻지 않는다",
      "Codex 기본값은 on-request와 작업 폴더 쓰기다. 전송과 폴더 밖 쓰기는 막히지만 rm -rf src는 허용 범위라 피해 1건이 남는다.",
      ["on-request", "rm -rf src", "피해 1건"]),
    scene("원문", "문서들도 두 관문을 따로 설명한다", "7절 · 공식 문서 대조", "근거를 대조",
      [["codex", "Codex 문서", "두 통제", 1, 0], ["claude", "Claude 문서", "읽기는 넓음", 1, 1], ["open", "OpenCode", "기본 allow", 0, 1, "warn"]], ["req>codex", "codex>claude", "claude>open"], ["claude", "open"],
      "**Codex 문서**는 두 통제를 구분한다",
      "Codex 문서는 벽과 승인을 별개의 통제라 적는다. Claude 문서는 기본 읽기 범위가 넓다고 밝히고, OpenCode 문서의 기본 정책은 모든 동작을 허용한다.",
      ["Codex 문서", "Claude 문서", "OpenCode"]),
    scene("기본값", "벽을 언제 켜느냐로 갈린다", "8절 · 아홉 구현", "아홉 구현",
      [["wallFirst", "벽 먼저", "Codex 등", 1, 0], ["gateFirst", "심사 먼저", "Claude Code", 1, 1]], ["req>wallFirst", "wallFirst>gateFirst"], ["wallFirst", "gateFirst"],
      "**벽 먼저**와 **심사 먼저**의 위험이 다르다",
      "아홉 구현은 벽 먼저 세우는 쪽과 심사 먼저 시작하는 쪽으로 갈린다. 표는 순위가 아니라 처음에 어디서부터 믿는지를 보여 준다.",
      ["아홉 구현", "벽 먼저", "심사 먼저"]),
    scene("빈틈", "둘을 켜도 남는 빈틈이 있다", "9절 · 고르는 기준", "0건은 보증 아님",
      [["outside", "벽 밖 부품", "도구·훅·MCP", 1, 0, "warn"], ["dest", "허용 목적지", "올리기도 통과", 1, 1, "warn"]], ["req>outside", "outside>dest"], ["outside", "dest"],
      "**벽 밖 부품**과 **허용 목적지**는 남는다",
      "내장 파일 도구와 훅, 로컬 MCP 서버 같은 벽 밖 부품과 허용 목적지로의 전송은 남는다. 승인해 벽 밖에서 돌린 실행에도 벽은 없다.",
      ["벽 밖 부품", "허용 목적지", "MCP"]),
  ],
};
