import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: decision(8절). 표의 여섯 줄을 네 질문의 순서로 보인다. */
const WORK = (role: string): ShortNode => ({ id: "work", label: "내 작업", role, x: C[0], y: R[0], tone: "accent" });
const PATH = (id: string, label: string, role: string, row: 0 | 1, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id, label, role, x: C[1], y: R[row], tone });

export const DECISION_SHORT: ShortExplainerSpec = {
  id: "code-mode-decision",
  tag: "7장 · 고르기",
  question: "어느 길로 부를까?",
  scenes: [
    {
      label: "적은 도구",
      title: "도구가 적으면 전부 싣고 직접 부른다",
      subtitle: "10개 미만, 정의가 작을 때",
      diagram: {
        nodes: [WORK("도구 수를 봄"), PATH("all", "전부 싣기", "직접 호출", 0), { id: "few", label: "10개 미만", role: "정의가 작음", x: C[0], y: R[1] }],
        edges: [{ from: "work", to: "all" }, { from: "few", to: "work" }],
        pulses: [{ from: "work", to: "all", kind: "request" }],
        highlight: ["all"],
      },
      takeaway: "적은 도구에는 **전부 싣기**가 낫다",
      narration: "도구가 10개 미만이고 정의가 작으면 검색 도구와 찾기 비용이 이득을 넘으므로, 문서의 기준으로는 전부 싣기와 직접 호출이 맞다.",
      mentions: ["전부 싣기", "직접 호출"],
    },
    {
      label: "많은 도구",
      title: "많고 일부만 쓰면 찾아서 싣는다",
      subtitle: "캐시 앞부분은 그대로",
      diagram: {
        nodes: [WORK("도구가 많음"), PATH("find", "찾아 싣기", "defer_loading", 0), { id: "rare", label: "일부만 씀", role: "일마다 몇 개", x: C[0], y: R[1] }],
        edges: [{ from: "work", to: "find" }, { from: "rare", to: "work" }],
        pulses: [{ from: "work", to: "find", kind: "request" }],
        highlight: ["find"],
      },
      takeaway: "정의가 많으면 **찾아 싣기**로 캐시도 지킨다",
      narration: "도구가 많고 일마다 쓰는 것이 적으면 defer_loading과 검색으로 찾아 싣기를 고른다. 정의 몫이 줄고 앞부분이 안 바뀌어 캐시가 유지된다.",
      mentions: ["찾아 싣기", "defer_loading"],
    },
    {
      label: "큰 결과",
      title: "결과가 크면 먼저 도구를 고친다",
      subtitle: "남의 도구면 프로그램",
      diagram: {
        nodes: [WORK("결과가 큼"), PATH("filter", "필터", "내 도구", 0), PATH("code", "프로그램", "남의 도구", 1)],
        edges: [{ from: "work", to: "filter" }, { from: "filter", to: "code", dir: "none" }],
        pulses: [{ from: "work", to: "filter", kind: "request" }],
        highlight: ["filter", "code"],
      },
      takeaway: "**필터**가 먼저이고 안 되면 프로그램으로 거른다",
      narration: "내 도구라면 필터, 쪽 나누기, 상한이 가장 싸고 실행 환경이 필요 없다. 남의 도구의 큰 결과나 조회와 거르기의 반복은 프로그램으로 부른다.",
      mentions: ["필터", "프로그램"],
    },
    {
      label: "판단·쓰기",
      title: "판단과 쓰기는 직접 호출에 남는다",
      subtitle: "왕복을 건너뛸 수 없는 일",
      diagram: {
        nodes: [WORK("결과마다 판단"), PATH("loop", "직접 루프", "결과를 읽음", 0), PATH("ok", "승인", "쓰기 전 허락", 1, "warn")],
        edges: [{ from: "work", to: "loop" }, { from: "loop", to: "ok" }],
        pulses: [{ from: "loop", to: "ok", kind: "request" }],
        highlight: ["loop"],
      },
      takeaway: "쓰기는 **승인**을 거치는 직접 루프로 간다",
      narration: "매 결과를 보고 다음을 정하는 일은 직접 루프가 맞고, 쓰기와 되돌리기 어려운 행동은 직접 호출에 승인을 붙인다. 정확한 선택은 대표 요청에서 재서 정한다.",
      mentions: ["직접 루프", "승인"],
    },
  ],
};
