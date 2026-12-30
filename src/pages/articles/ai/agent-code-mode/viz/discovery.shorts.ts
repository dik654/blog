import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: tool-discovery(2절). 숫자는 ../../agent-code-mode.tsx 머리 주석의 공유 숫자표와 같고 모두 가정이다. */
const APP: ShortNode = { id: "app", label: "내 앱", role: "정의 64개 전송", x: C[0], y: R[0] };
const WINDOW = (role: string): ShortNode => ({ id: "window", label: "모델의 창", role, x: C[1], y: R[0], tone: "accent" });
const STORE = (tone: ShortNode["tone"] = "store"): ShortNode => ({ id: "store", label: "정의 창고", role: "60개 창 밖", x: C[0], y: R[1], tone });
const SEARCH = (role: string): ShortNode => ({ id: "search", label: "검색 도구", role, x: C[1], y: R[1], tone: "accent" });

export const TOOL_DISCOVERY_SHORT: ShortExplainerSpec = {
  id: "code-mode-find",
  tag: "7장 · 찾아 싣기",
  question: "정의는 언제 창에 들어올까?",
  scenes: [
    {
      label: "보내기",
      title: "요청에는 모두 싣되 창에는 일부만 둔다",
      subtitle: "60개에 defer_loading 표시",
      diagram: {
        nodes: [APP, WINDOW("기존 4개+검색"), { ...STORE(), role: "defer_loading" }, SEARCH("창에 처음부터")],
        edges: [{ from: "app", to: "window" }, { from: "app", to: "store" }, { from: "search", to: "window" }],
        pulses: [{ from: "app", to: "window", kind: "payload" }],
        highlight: ["store", "search"],
      },
      takeaway: "**defer_loading**은 창에 드는 것만 정한다",
      narration: "내 앱은 전체 정의 64개를 요청마다 보낸다. defer_loading을 단 60개는 정의 창고에 머물고, 모델의 창에는 기존 도구 4개와 검색 도구가 들어간다. 안내 354토큰을 더해 1,104토큰이다.",
      footnote: "defer_loading: 정의를 처음에는 창에 올리지 말라는 표시다.",
      mentions: ["내 앱", "정의 창고", "검색 도구", "모델의 창", "defer_loading"],
    },
    {
      label: "검색",
      title: "모델이 검색 도구로 도구를 찾는다",
      subtitle: "regex 또는 bm25 변형",
      diagram: {
        nodes: [APP, WINDOW("검색을 호출"), STORE(), SEARCH("이름·설명 훑기")],
        edges: [{ from: "window", to: "search" }, { from: "search", to: "store", dir: "both" }],
        pulses: [{ from: "window", to: "search", kind: "request" }],
        marks: [{ x: 2, y: 160, text: "regex 또는 bm25", anchor: "start" }],
        highlight: ["search"],
      },
      takeaway: "검색은 **이름과 설명**으로만 도구를 만난다",
      narration: "regex 변형은 모델이 정규식을 쓰고 bm25 변형은 자연어로 묻는다. 둘 다 도구 이름, 설명, 인자 이름과 인자 설명을 훑으므로, 설명이 일의 말투와 어긋나면 있는 도구도 못 찾는다.",
      mentions: ["regex", "bm25", "설명"],
      textOnly: ["모델"],
    },
    {
      label: "펼치기",
      title: "찾은 정의 3개만 창에 펼쳐진다",
      subtitle: "450 token이 기록에 남는다",
      diagram: {
        nodes: [APP, WINDOW("1,104 + 450"), STORE(), SEARCH("3개를 돌려줌")],
        edges: [{ from: "search", to: "window", label: "450" }, { from: "store", to: "search", dir: "none" }],
        pulses: [{ from: "search", to: "window", kind: "payload" }],
        marks: [{ x: 2, y: 140, text: "tool_reference → 정의", anchor: "start" }],
        highlight: ["window"],
      },
      takeaway: "찾은 **3개**의 정의가 창에 450 token을 더한다",
      narration: "결과는 기본 최대 5개의 tool_reference로 돌아오고 서버가 정의로 펼친다. CI 기록 조회, 실행 로그 조회, 배포 목록 3개를 찾으면 450 token이 더해지고 이후 요청에도 남는다.",
      mentions: ["tool_reference", "450", "3개"],
    },
  ],
};
