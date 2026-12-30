// 장면 1 overview, 장면 2 tool-discovery, 장면 3 search-and-cache, 장면 4 result-passes, 장면 5 code-mode-definition, 장면 6 code-mode-cost, 장면 7 requirements, 장면 8 decision
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/agent-code-mode(3권 7장). 장 그림의 "많은 도구" 칸(C1·R0)을 확대한 그림이다.
 * 주인공 "요청 하나"(속이 빈 분홍 원)는 장 그림과 같은 C0·R0에 있다. 값이 옮겨 가는 것은 하늘색 네모다.
 * 숫자는 모두 글에 있는 설명용 가정이다.
 * 질문 하나: 도구가 64개로 늘면 요청의 입력에서 무엇을 어떻게 덜어 낼까?
 */
const ZOOM = { path: ["3권 에이전트", "창 관리", "많은 도구"], origin: { x: 222, y: 25 } } as const;

const req = (role: string): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone: "accent" });
const model = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "model", label: "모델", role, x: C[1], y: R[0], tone });
const box = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, label, role, x: C[col], y: R[row], tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-code-mode",
  tag: "7장 도구",
  question: "늘어난 도구를 어떻게 덜까?",
  scenes: [
    {
      label: "정의",
      title: "도구 정의가 일보다 먼저 창을 채운다",
      subtitle: "1절 · 954 → 9,954",
      diagram: {
        nodes: [req("테스트 고쳐 줘"), model("9,954를 읽음"), box("defs", "도구 정의", "64개가 동봉", 0, 1, "warn")],
        edges: [{ from: "req", to: "model" }, { from: "defs", to: "req" }],
        pulses: [{ from: "req", to: "model", kind: "request" }],
        highlight: ["defs"],
        zoom: ZOOM,
      },
      takeaway: "**요청 하나**에 도구 정의 64개가 따라붙는다",
      narration: "저장소의 서버 다섯 개를 붙이면 요청 하나에 도구 정의 64개가 실려, 모델이 읽는 첫 입력이 954에서 9,954 token이 된다(가정). 도구가 돌려주는 큰 결과도 창을 채운다.",
      mentions: ["요청 하나", "도구 정의", "모델"],
    },
    {
      label: "찾기",
      title: "기존 도구 넷에 검색 도구를 더해 정의를 찾는다",
      subtitle: "2절 · 40번에 398,160 → 61,710",
      diagram: {
        nodes: [req("앞부분 1,104"), model("정의 3개 추가"), box("search", "검색 도구", "기존 4개에 추가", 0, 1, "accent"), box("store", "정의 창고", "60개 창 밖", 0, 2, "store")],
        edges: [{ from: "req", to: "model" }, { from: "search", to: "req" }, { from: "store", to: "search", label: "450" }],
        pulses: [{ from: "store", to: "search", kind: "payload" }],
        highlight: ["search", "store"],
        zoom: ZOOM,
      },
      takeaway: "**검색 도구**가 정의 3개만 창으로 꺼낸다",
      narration: "모델은 기존 도구 넷과 검색 도구로 시작한다. 정의 창고에서 세 개를 찾으면 둘째 요청부터 450토큰이 더 든다. 캐시 없이 40번 계산하면 정의와 안내는 398,160토큰에서 61,710토큰으로 줄어든다.",
      mentions: ["검색 도구", "정의 창고", "모델"],
    },
    {
      label: "캐시",
      title: "앞부분이 그대로라 캐시가 유지된다",
      subtitle: "3절 · 비용을 기본 단가로 환산한 토큰 수",
      diagram: {
        nodes: [req("테스트 고쳐 줘"), model("캐시로 읽음"), box("prefix", "캐시 앞부분", "1,104 그대로", 0, 1, "store"), box("found", "찾은 정의", "450 뒤에 붙음", 0, 2, "accent")],
        edges: [{ from: "req", to: "model" }, { from: "prefix", to: "req" }, { from: "found", to: "prefix", dir: "none" }],
        pulses: [{ from: "req", to: "model", kind: "request" }],
        highlight: ["prefix", "found"],
        zoom: ZOOM,
      },
      takeaway: "**찾은 정의**는 뒤에 붙어 앞부분을 깨지 않는다",
      narration: "찾은 정의는 대화 중간에 붙으니 캐시 앞부분은 바뀌지 않는다. 5분 수명 캐시로 40번 요청할 때 정의와 안내에 드는 비용을 기본 단가로 환산한다. 모두 실으면 51,263.1토큰, 검색하면 7,958.1토큰이다(가정).",
      mentions: ["찾은 정의", "캐시 앞부분"],
    },
    {
      label: "큰 결과",
      title: "큰 결과는 모델을 두 번 지나고 남는다",
      subtitle: "4절 · 1만 행 100,000 token",
      diagram: {
        nodes: [req("실패 기록 찾기"), model("읽고 다시 적음", "warn"), box("server", "도구 서버", "CI 1만 행", 1, 1, "warn"), box("log", "대화 기록", "결과가 남음", 0, 1, "store")],
        edges: [{ from: "req", to: "model" }, { from: "server", to: "model", label: "100,000" }, { from: "log", to: "req" }],
        pulses: [{ from: "server", to: "model", kind: "payload" }],
        highlight: ["server", "log"],
        zoom: ZOOM,
      },
      takeaway: "**도구 서버**의 결과가 모델을 거쳐 기록에 쌓인다",
      narration: "도구 서버가 30일 기록 1만 행을 돌려주면 모델은 100,000 token을 읽고, 실패한 실행 25개를 골라 인자를 다시 적는다. 결과는 대화 기록에 남아 이후 요청마다 따라온다.",
      mentions: ["도구 서버", "대화 기록", "모델"],
    },
    {
      label: "코드",
      title: "모델이 쓴 프로그램이 도구를 대신 부른다",
      subtitle: "5절 · 결과는 환경 안에 머문다",
      diagram: {
        nodes: [req("실패 기록 찾기"), model("프로그램 250"), box("env", "실행 환경", "호출과 거르기", 1, 1, "accent"), box("server", "도구 서버", "CI 기록", 1, 2)],
        edges: [{ from: "req", to: "model" }, { from: "model", to: "env" }, { from: "env", to: "server", dir: "both" }],
        pulses: [{ from: "model", to: "env", kind: "payload" }, { from: "server", to: "env", kind: "payload", delay: 0.8 }],
        highlight: ["env"],
        zoom: ZOOM,
      },
      takeaway: "호출과 거르기가 **실행 환경** 안에서 돈다",
      narration: "모델은 250 token짜리 프로그램을 써서 넘긴다. 실행 환경이 도구 서버를 부르고 1만 행을 거르는 동안 중간 결과는 모델 창에 들어가지 않는다.",
      mentions: ["실행 환경", "도구 서버", "프로그램"],
    },
    {
      label: "비용",
      title: "모델을 거치는 양이 231,000토큰에서 400토큰으로 줄어든다",
      subtitle: "6절 · 틀리면 750",
      diagram: {
        nodes: [req("실패 기록 찾기"), model("400토큰", "accent"), box("env", "실행 환경", "프로그램 250", 1, 1), box("retry", "다시 쓰기", "합계 750", 0, 1, "warn")],
        edges: [{ from: "req", to: "model" }, { from: "env", to: "model", label: "요약 150" }, { from: "retry", to: "env", dir: "none" }],
        pulses: [{ from: "env", to: "model", kind: "payload" }],
        marks: [{ x: 2, y: 190, text: "직접 호출은 231,000", anchor: "start" }],
        highlight: ["model", "retry"],
        zoom: ZOOM,
      },
      takeaway: "모델 경계를 지나는 것은 **400 token**뿐이다",
      narration: "직접 호출하면 231,000토큰이 모델을 지난다. 프로그램을 쓰면 출력 250과 요약 입력 150을 더해 400토큰이다. 다시 쓰기 한 번과 오류 메시지를 합치면 750토큰이다(가정).",
      mentions: ["400", "다시 쓰기", "231,000", "모델"],
    },
    {
      label: "조건",
      title: "코드는 가두고 쓰기는 직접 호출로 남긴다",
      subtitle: "7절 · 검사는 내 앱이 한다",
      diagram: {
        nodes: [req("파일도 고침"), model("직접 요청"), box("env", "샌드박스", "프로그램 가둠", 0, 1, "muted"), box("app", "내 앱", "권한 검사", 1, 1, "accent"), box("approve", "승인", "사람이 허락", 1, 2, "warn")],
        edges: [{ from: "req", to: "model" }, { from: "model", to: "app", label: "쓰기" }, { from: "app", to: "approve" }, { from: "env", to: "app", dir: "none" }],
        pulses: [{ from: "model", to: "app", kind: "request" }],
        highlight: ["app", "approve"],
        zoom: ZOOM,
      },
      takeaway: "쓰기는 **승인**을 거치는 직접 호출로 남긴다",
      narration: "모델이 쓴 코드는 샌드박스에서 돌리고, 도구 인자와 권한은 내 앱이 검사한다. 파일을 고치는 쓰기는 프로그램에 넣지 않고 직접 요청해 승인을 받는다.",
      mentions: ["샌드박스", "내 앱", "승인"],
      textOnly: ["직접 호출", "도구 정의"],
    },
    {
      label: "선택",
      title: "정의 수, 결과 크기, 쓰기로 길을 고른다",
      subtitle: "8절 · 대표 요청으로 재서 정한다",
      diagram: {
        nodes: [req("어느 길로?"), model("판단이 필요"), box("search", "찾아 싣기", "정의가 많을 때", 0, 1, "accent"), box("code", "프로그램", "결과가 클 때", 0, 2, "accent"), box("direct", "직접 호출", "쓰기와 판단", 1, 1, "warn")],
        edges: [{ from: "req", to: "model" }, { from: "req", to: "search" }, { from: "model", to: "direct" }, { from: "search", to: "code", dir: "none" }],
        pulses: [{ from: "req", to: "search", kind: "request" }],
        highlight: ["search", "code", "direct"],
        zoom: ZOOM,
      },
      takeaway: "**직접 호출**은 쓰기와 매번 판단할 일에 남긴다",
      narration: "정의가 많으면 찾아 싣기를, 남의 도구가 큰 결과를 주면 프로그램을 고른다. 매 결과를 보고 판단하거나 쓰기가 있으면 직접 호출이 맞고, 도구가 10개 미만이고 정의가 작으면 전부 싣는 편이 낫다.",
      mentions: ["찾아 싣기", "프로그램", "직접 호출"],
    },
  ],
};
