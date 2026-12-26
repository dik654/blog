import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: code-mode-cost(6절). 모델 경계를 지나는 token만 센다. 가정은 ../../agent-code-mode.tsx 머리 주석. */
const DIRECT = (role: string, tone: ShortNode["tone"] = "warn"): ShortNode => ({ id: "direct", label: "직접 호출", role, x: C[0], y: R[0], tone });
const PROGRAM = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "program", label: "프로그램", role, x: C[1], y: R[0], tone });

export const CODE_COST_SHORT: ShortExplainerSpec = {
  id: "code-mode-cost",
  tag: "7장 · 모델 통과",
  question: "두 길은 얼마나 다를까?",
  scenes: [
    {
      label: "직접",
      title: "직접 호출은 231,000 token이 지나간다",
      subtitle: "100,000 + 130,000 + 1,000",
      diagram: {
        nodes: [DIRECT("231,000"), PROGRAM("아직 계산 전", "muted"), { id: "data", label: "조회 결과", role: "두 번 입력", x: C[0], y: R[1], tone: "store" }],
        edges: [{ from: "data", to: "direct" }],
        pulses: [{ from: "data", to: "direct", kind: "payload" }],
        highlight: ["direct"],
      },
      takeaway: "**직접 호출**에서는 같은 100,000이 두 번 계산된다",
      narration: "직접 호출은 조회 결과 100,000, 세 번째 요청의 입력 130,000, 호출 25개를 적는 출력 1,000을 합쳐 231,000 token이 지나간다(가정).",
      mentions: ["직접 호출", "231,000"],
      textOnly: ["조회 결과"],
    },
    {
      label: "프로그램",
      title: "프로그램 길은 400 token이다",
      subtitle: "프로그램 250 + 요약 150",
      diagram: {
        nodes: [DIRECT("231,000"), PROGRAM("400"), { id: "data", label: "조회 결과", role: "환경 안에만", x: C[1], y: R[1], tone: "store" }],
        edges: [{ from: "data", to: "program" }],
        pulses: [{ from: "data", to: "program", kind: "payload" }],
        highlight: ["program"],
      },
      takeaway: "**프로그램** 길에서는 요약만 입력으로 간다",
      narration: "조회 결과와 로그는 실행 환경 안에만 있다. 모델 경계를 지나는 것은 프로그램 출력 250과 다섯 줄 요약 150을 더한 400 token이다.",
      mentions: ["프로그램", "400"],
    },
    {
      label: "재시도",
      title: "한 번 틀려 다시 써도 750이다",
      subtitle: "다시 쓴 250 + 오류 100",
      diagram: {
        nodes: [DIRECT("231,000"), PROGRAM("750"), { id: "retry", label: "다시 쓰기", role: "250 + 오류 100", x: C[1], y: R[1], tone: "warn" }],
        edges: [{ from: "retry", to: "program" }],
        pulses: [{ from: "retry", to: "program", kind: "request" }],
        marks: [{ x: 2, y: 100, text: "약 308배 차이", anchor: "start" }],
        highlight: ["retry"],
      },
      takeaway: "**다시 쓰기**를 해도 231,000의 약 1/308이다",
      narration: "단언문 정규식이 틀려 한 번 고치면 400에 다시 쓰기 250과 오류 100을 더해 750이다. 231,000과 견주면 약 308배 차이다.",
      mentions: ["다시 쓰기", "750", "231,000"],
    },
    {
      label: "한두 번",
      title: "호출이 한두 번이면 오히려 손해다",
      subtitle: "제공사 벤치마크의 값",
      diagram: {
        nodes: [DIRECT("왕복 그대로", "accent"), PROGRAM("비용 약 8% ↑", "warn")],
        marks: [{ x: 144, y: 100, text: "점수는 변화 없음", anchor: "middle" }],
        highlight: ["program"],
      },
      takeaway: "**직접 호출**이 낫다: 매 결과를 보고 판단할 때",
      narration: "Anthropic 문서의 평가에서 턴마다 순차 호출 한두 번인 벤치마크는 점수 변화 없이 비용이 약 8% 늘었다. 프로그램이 모델 왕복을 건너뛸 수 없으면 직접 호출이 낫다.",
      mentions: ["직접 호출", "8%"],
      textOnly: ["프로그램"],
    },
  ],
};
