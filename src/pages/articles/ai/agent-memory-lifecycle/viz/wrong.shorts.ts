import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: wrong-note(7절). 한 달 세션 40번 중 25번, 헤매는 3턴, 턴당 1,500 token은 설명용 가정이다. */
const MEMO = (role: string, tone: ShortNode["tone"] = "warn"): ShortNode => ({ id: "memo", label: "틀린 메모", role, x: C[0], y: R[0], tone });
const RUN = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "run", label: "테스트 세션", role, x: C[1], y: R[0], tone });
const FIX: ShortNode = { id: "fix", label: "원문 대조", role: "두 번째에 고침", x: C[0], y: R[1], tone: "accent" };

export const MEMORY_WRONG_SHORT: ShortExplainerSpec = {
  id: "memory-wrong-note",
  tag: "8장 · 틀린 메모",
  question: "틀린 한 줄은 얼마일까?",
  scenes: [
    {
      label: "믿음",
      title: "세션은 메모를 의심하지 않고 따른다",
      subtitle: "옛 DB 포트가 색인에 있음",
      diagram: {
        nodes: [MEMO("옛 DB 포트"), RUN("그대로 접속", "warn")],
        edges: [{ from: "memo", to: "run" }],
        pulses: [{ from: "memo", to: "run", kind: "payload" }],
        marks: [{ x: 144, y: 100, text: "헤매는 3턴 = 4,500", anchor: "middle" }],
        highlight: ["run"],
      },
      takeaway: "**틀린 메모** 때문에 테스트 세션마다 4,500 token",
      narration: "DB 포트가 바뀌었는데 틀린 메모가 색인에 남으면, 테스트 세션은 실패하고 다시 알아내느라 3턴, 4,500 token을 쓴다.",
      mentions: ["틀린 메모", "테스트 세션", "4,500"],
    },
    {
      label: "방치",
      title: "25번의 세션이 같은 줄을 믿는다",
      subtitle: "25 × 4,500",
      diagram: {
        nodes: [MEMO("옛 DB 포트"), RUN("25번 반복", "warn")],
        edges: [{ from: "memo", to: "run" }],
        pulses: [{ from: "memo", to: "run", kind: "payload" }],
        marks: [{ x: 144, y: 100, text: "합계 112,500", anchor: "middle", tone: "warn" }],
        highlight: ["run"],
      },
      takeaway: "그대로 둔 한 달은 **112,500** token이다",
      narration: "한 달 40번 중 테스트 세션 25번이 모두 같은 줄을 믿고 시작해 112,500 token이 든다.",
      mentions: ["테스트 세션", "112,500"],
    },
    {
      label: "고침",
      title: "두 번 만에 고치면 9,000에서 멈춘다",
      subtitle: "이후 세션은 정상",
      diagram: {
        nodes: [MEMO("새 포트로", "store"), RUN("이후는 정상"), FIX],
        edges: [{ from: "fix", to: "memo" }, { from: "memo", to: "run" }],
        pulses: [{ from: "fix", to: "memo", kind: "payload" }],
        marks: [{ x: 144, y: 200, text: "9,000, 차이 103,500", anchor: "middle" }],
        highlight: ["fix"],
      },
      takeaway: "**원문 대조**로 고치면 9,000 token이다",
      narration: "정리 작업이 두 번째 실패 기록을 원문 대조해 고치면 2 × 4,500 = 9,000 token에 그친다. 방치한 경우와의 차이는 103,500 token이다.",
      mentions: ["원문 대조", "9,000", "103,500"],
    },
  ],
};
