import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: result-passes(4절). 30일 CI 기록 1만 행(100,000), 실패 실행 25개의 로그 25 × 1,200. 모두 가정이다. */
const MODEL = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "model", label: "모델", role, x: C[0], y: R[0], tone });
const SERVER = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "server", label: "도구 서버", role, x: C[1], y: R[0], tone });
const LOG = (role: string): ShortNode => ({ id: "log", label: "대화 기록", role, x: C[0], y: R[1], tone: "store" });

export const RESULT_PASSES_SHORT: ShortExplainerSpec = {
  id: "code-mode-passes",
  tag: "7장 · 큰 결과",
  question: "큰 결과는 어디를 지날까?",
  scenes: [
    {
      label: "조회",
      title: "1만 행이 두 번째 요청의 입력에 실린다",
      subtitle: "한 행 10 token",
      diagram: {
        nodes: [MODEL("결과를 읽음", "accent"), SERVER("CI 1만 행", "warn"), LOG("100,000 남음")],
        edges: [{ from: "server", to: "model" }, { from: "model", to: "log" }],
        pulses: [{ from: "server", to: "model", kind: "payload" }],
        highlight: ["server"],
      },
      takeaway: "**모델**이 1만 행 100,000 token을 읽는다",
      narration: "도구 서버가 30일치 결과 10,000행을 돌려주면 두 번째 요청의 입력에 100,000 token이 실린다. 필요한 25개를 고르려면 모델이 창에서 읽어야 한다.",
      mentions: ["모델", "도구 서버"],
    },
    {
      label: "다시 적기",
      title: "모델이 호출 25개의 인자를 다시 적는다",
      subtitle: "출력 25 × 40 = 1,000",
      diagram: {
        nodes: [MODEL("호출 25개 작성", "accent"), SERVER("로그를 반환"), LOG("100,000 남음")],
        edges: [{ from: "model", to: "server" }, { from: "model", to: "log", dir: "none" }],
        pulses: [{ from: "model", to: "server", kind: "request" }],
        highlight: ["model"],
      },
      takeaway: "같은 데이터가 **모델**을 두 번째로 지난다",
      narration: "모델은 실패한 실행 25개를 골라 호출 25개를 적는다. 25개의 인자를 다시 적는 1,000 token의 출력이 두 번째 통과다.",
      mentions: ["모델", "호출 25개"],
    },
    {
      label: "쌓임",
      title: "세 번째 입력에는 100,000과 30,000이 실린다",
      subtitle: "로그 25개 × 1,200",
      diagram: {
        nodes: [MODEL("130,000 읽음", "warn"), SERVER("로그 30,000"), LOG("130,000 남음")],
        edges: [{ from: "server", to: "model" }, { from: "model", to: "log" }],
        pulses: [{ from: "server", to: "model", kind: "payload" }],
        highlight: ["log"],
      },
      takeaway: "**대화 기록**에 남은 결과가 요청마다 따라온다",
      narration: "로그 25개가 30,000 token을 더해 세 번째 요청의 입력은 130,000이 된다. 읽는 일은 한 번이어도 대화 기록은 작업이 끝날 때까지 창 자리를 차지한다.",
      mentions: ["대화 기록", "30,000"],
    },
    {
      label: "필터",
      title: "내 도구라면 거른 25행만 돌려준다",
      subtitle: "이름과 상태 필터",
      diagram: {
        nodes: [MODEL("250만 읽음", "accent"), SERVER("필터로 25행"), LOG("250 남음")],
        edges: [{ from: "server", to: "model" }, { from: "model", to: "log" }],
        pulses: [{ from: "server", to: "model", kind: "payload" }],
        marks: [{ x: 2, y: 160, text: "남의 도구는 못 고침", anchor: "start", tone: "warn" }],
        highlight: ["server"],
      },
      takeaway: "**도구 서버**를 고칠 수 있으면 필터가 가장 싸다",
      narration: "test 이름과 상태 필터를 달면 도구 서버가 25행만 돌려줘 가장 싸다. 남이 만든 도구는 고칠 수 없으니 필터를 모델이 짜서 돌리는 방법이 필요해진다.",
      mentions: ["도구 서버", "필터"],
    },
  ],
};
