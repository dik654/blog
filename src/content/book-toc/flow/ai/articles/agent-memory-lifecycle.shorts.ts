// 장면 1 overview, 장면 2 memo, 장면 3 layers, 장면 4 injection-budget, 장면 5 lifecycle, 장면 6 single-writer, 장면 7 wrong-note, 장면 8 instruction-files, 장면 9 compaction
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/agent-memory-lifecycle(3권 8장). 장 그림의 "세션 너머" 칸(C1·R0)을 확대한 그림이다.
 * 주인공 "요청 하나"(속이 빈 분홍 원)는 장 그림과 같은 C0·R0에 있다. 값이 옮겨 가는 것은 하늘색 네모다.
 * 숫자는 글에 있는 설명용 가정(8턴, 120,000, 3,050)이거나 글의 평가 조건에서 나온 값(57개 중 41개)이다.
 * 질문 하나: 어제 알아낸 것을 오늘 새 세션은 어떻게 알까?
 */
const ZOOM = { path: ["3권 에이전트", "창 관리", "세션 너머"], origin: { x: 222, y: 25 } } as const;

const req = (role: string): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone: "accent" });
const box = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, label, role, x: C[col], y: R[row], tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-agent-recall",
  tag: "8장 기억",
  question: "새 세션은 어떻게 알까?",
  scenes: [
    {
      label: "개요",
      title: "어제 알아낸 것이 새 세션에는 없다",
      subtitle: "1절 · 8턴이 사라짐",
      diagram: {
        nodes: [req("테스트 고쳐 줘"), box("old", "어제 세션", "8턴 헤맴", 1, 0, "muted"), box("new", "새 세션", "빈 창", 1, 1, "warn")],
        edges: [{ from: "req", to: "old", dir: "none" }, { from: "req", to: "new" }],
        pulses: [{ from: "req", to: "new", kind: "request" }],
        highlight: ["new"],
        zoom: ZOOM,
      },
      takeaway: "**새 세션**은 같은 실패를 처음부터 다시 만난다",
      narration: "요청 하나를 어제 세션은 8턴 걸려 풀었지만, 오늘 새 세션은 빈 창에서 시작해 같은 연결 오류를 만난다(가정).",
      mentions: ["요청 하나", "어제 세션", "새 세션"],
    },
    {
      label: "메모",
      title: "한 줄 메모를 파일에 적어 건넨다",
      subtitle: "2절 · 메모 60 token",
      diagram: {
        nodes: [req("테스트 고쳐 줘"), box("memo", "메모 파일", "DB 먼저 띄움", 0, 1, "store"), box("new", "새 세션", "메모를 읽음", 1, 1, "accent")],
        edges: [{ from: "memo", to: "new" }, { from: "req", to: "memo", dir: "none" }],
        pulses: [{ from: "memo", to: "new", kind: "payload" }],
        highlight: ["memo"],
        zoom: ZOOM,
      },
      takeaway: "**메모 파일** 한 줄이 8턴의 탐색을 없앤다",
      narration: "어제의 에이전트가 메모 파일에 DB를 먼저 띄운다는 한 줄을 적어 두면, 새 세션이 그것을 읽고 8턴을 건너뛴다. 저장은 내 앱이 /memories 아래에서 맡는다.",
      mentions: ["메모 파일", "새 세션"],
    },
    {
      label: "네 층",
      title: "기록, 메모, 정리된 표현, 색인으로 나눈다",
      subtitle: "3절 · 위로 갈수록 작다",
      diagram: {
        nodes: [req("색인을 받음"), box("index", "주입 색인", "모든 세션", 1, 0, "accent"), box("wiki", "정리 표현", "주제별 문서", 1, 1), box("memo", "메모", "눈에 띈 것", 0, 2, "store"), box("log", "기록", "대화 전체", 1, 2, "store")],
        edges: [{ from: "index", to: "req" }, { from: "wiki", to: "index" }, { from: "log", to: "wiki", dir: "none" }, { from: "memo", to: "log", dir: "none" }],
        pulses: [{ from: "index", to: "req", kind: "payload" }],
        highlight: ["index", "wiki"],
        zoom: ZOOM,
      },
      takeaway: "맨 위 **주입 색인**은 작고 모든 세션이 읽는다",
      narration: "아래의 기록과 메모는 양이 많고 드물게 읽힌다. 주제별 정리 표현 위에 주입 색인이 놓여, 요청 하나를 맡은 세션이 처음부터 받는 것은 색인뿐이다.",
      mentions: ["주입 색인", "정리 표현", "기록", "메모"],
    },
    {
      label: "싣기",
      title: "색인과 필요한 본문만 읽는다",
      subtitle: "4절 · 120,000 → 3,050",
      diagram: {
        nodes: [req("창에 3,050"), box("index", "주입 색인", "90줄 2,250", 1, 0, "accent"), box("body", "메모 2개", "본문 800", 1, 1, "store"), box("all", "전부 싣기", "120,000", 0, 1, "warn")],
        edges: [{ from: "index", to: "req" }, { from: "body", to: "index", dir: "none" }, { from: "all", to: "req", dashed: true }],
        pulses: [{ from: "index", to: "req", kind: "payload" }],
        highlight: ["index", "body"],
        zoom: ZOOM,
      },
      takeaway: "창에 싣는 것은 **3,050 token**뿐이다",
      narration: "메모 300개를 전부 싣기는 120,000 token이지만, 정리한 색인 2,250과 메모 2개의 본문 800이면 3,050 token이다(가정).",
      mentions: ["3,050", "전부 싣기", "120,000", "메모 2개"],
    },
    {
      label: "정리",
      title: "세션 밖의 정리가 색인을 작게 유지한다",
      subtitle: "5절 · 300개를 90개로",
      diagram: {
        nodes: [req("지금은 조용함"), box("log", "기록", "원문 대조", 1, 0, "store"), box("sweep", "오프라인 정리", "메모를 고침", 1, 1, "accent"), box("index", "주입 색인", "90줄로 줄임", 0, 1)],
        edges: [{ from: "log", to: "sweep" }, { from: "sweep", to: "index" }],
        pulses: [{ from: "log", to: "sweep", kind: "payload" }, { from: "sweep", to: "index", kind: "payload", delay: 0.8 }],
        highlight: ["sweep"],
        zoom: ZOOM,
      },
      takeaway: "**오프라인 정리**가 고치고 합치고 줄인다",
      narration: "정리를 세션 안에서 하면 본 작업과 창을 나눠 써야 한다. 그래서 오프라인 정리가 기록을 읽어 메모를 고치고 합치고, 색인을 90줄로 줄인다.",
      mentions: ["오프라인 정리", "기록", "90줄"],
    },
    {
      label: "주체",
      title: "한 문서에는 쓰는 주체를 하나만 둔다",
      subtitle: "6절 · 57개 중 41개",
      diagram: {
        nodes: [req("여럿이 씀"), box("table", "하나의 표", "41개만 남음", 1, 0, "warn"), box("page", "계약별 쪽", "57개 남음", 1, 1, "accent"), box("agent", "에이전트", "쪽마다 하나", 0, 1)],
        edges: [{ from: "agent", to: "page" }, { from: "req", to: "table" }],
        pulses: [{ from: "agent", to: "page", kind: "payload" }],
        highlight: ["table", "page"],
        zoom: ZOOM,
      },
      takeaway: "**계약별 쪽**으로 나누자 57개가 모두 남았다",
      narration: "여럿이 하나의 표에 쓰면 저장이 서로의 줄을 지워 57개 중 41개만 남는다. 에이전트마다 계약별 쪽을 맡기면 모두 남는다(글의 평가 조건).",
      mentions: ["하나의 표", "계약별 쪽", "에이전트", "41개"],
    },
    {
      label: "틀린 줄",
      title: "틀린 메모 한 줄은 모든 세션에 번진다",
      subtitle: "7절 · 112,500 대 9,000",
      diagram: {
        nodes: [req("옛 포트를 믿음"), box("index", "주입 색인", "틀린 한 줄", 1, 0, "warn"), box("sweep", "오프라인 정리", "원문과 대조", 1, 1, "accent")],
        edges: [{ from: "index", to: "req" }, { from: "sweep", to: "index" }],
        pulses: [{ from: "index", to: "req", kind: "payload" }],
        marks: [{ x: 2, y: 190, text: "방치 112,500 token", anchor: "start", tone: "warn" }],
        highlight: ["sweep"],
        zoom: ZOOM,
      },
      takeaway: "**틀린 한 줄**은 고치는 길이 있어야 멈춘다",
      narration: "옛 포트가 적힌 틀린 한 줄을 25번의 세션이 믿으면 112,500 token이 든다. 두 번 만에 원문 대조로 고치면 9,000 token에 그친다(가정).",
      mentions: ["틀린 한 줄", "112,500", "원문"],
    },
    {
      label: "지시",
      title: "사람이 쓰는 지시 파일은 짧은 지도다",
      subtitle: "8절 · 약 100~200줄",
      diagram: {
        nodes: [req("시작 때 읽음"), box("rule", "지시 파일", "사람이 씀", 1, 0, "accent"), box("memo", "자동 메모", "모델이 씀", 1, 1, "store"), box("docs", "저장소 문서", "상세는 여기", 0, 1)],
        edges: [{ from: "rule", to: "req" }, { from: "rule", to: "memo", dir: "none" }, { from: "docs", to: "rule", dir: "none" }],
        pulses: [{ from: "rule", to: "req", kind: "payload" }],
        highlight: ["rule", "docs"],
        zoom: ZOOM,
      },
      takeaway: "**지시 파일**은 사람, 메모는 모델이 쓴다",
      narration: "같은 주입 층에 사람이 쓰는 지시 파일이 들어온다. 약 100~200줄의 짧은 목차로 두고 상세는 저장소 문서에 두며, 자동 메모와는 쓰는 주체를 섞지 않는다.",
      mentions: ["지시 파일", "저장소 문서", "자동 메모"],
    },
    {
      label: "압축",
      title: "압축 요약은 다음 세션에 넘어가지 않는다",
      subtitle: "9절 · 검색은 기록 층의 수단",
      diagram: {
        nodes: [req("같은 세션"), box("comp", "압축 요약", "세션과 사라짐", 1, 0, "muted"), box("memo", "메모 파일", "다음 세션까지", 1, 1, "store"), box("find", "기록 검색", "조각을 찾음", 0, 1, "accent")],
        edges: [{ from: "comp", to: "req" }, { from: "find", to: "memo", dir: "none" }],
        pulses: [{ from: "comp", to: "req", kind: "payload" }],
        highlight: ["comp", "find"],
        zoom: ZOOM,
      },
      takeaway: "**압축 요약**은 세션이 끝나면 함께 사라진다",
      narration: "창이 차면 압축 요약이 같은 세션을 이어 주지만 다음 세션에는 가지 않는다. 살아남아야 할 것은 메모 파일에 남기고, 기록 검색은 맨 아래 층에서 꺼낸다.",
      mentions: ["압축 요약", "메모 파일", "기록 검색"],
      textOnly: ["새 세션"],
    },
  ],
};
