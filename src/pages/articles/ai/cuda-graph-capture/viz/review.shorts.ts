// 절 머리 그림: 본문이 묻는 조건만 그리고 답은 그리지 않는다.
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const CG_REVIEW: ShortExplainerSpec = {
  id: "cg-review",
  tag: "21절",
  question: "답을 보기 전에 무엇을 예상할까?",
  scenes: [
    {
      label: "변수",
      title: "Python 값만 바꾸면",
      subtitle: "21절 · 변수",
      diagram: { nodes: [{ id: "n0", label: "기록 때 A", role: "3", x: C[0], y: R[0], tone: "base" }, { id: "n1", label: "변수만 B", role: "5", x: C[1], y: R[0], tone: "base" }, { id: "n2", label: "정적 재생", role: "22와 30", x: C[1], y: R[1], tone: "accent" }], edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }], highlight: ["n2"], pulses: [{ from: "n0", to: "n1", kind: "request" }] },
      takeaway: "**정적 재생** 을 먼저 예상한다",
      narration: "A의 값을 남긴 채 Python 변수만 B로 바꾸면 정적 재생 결과가 무엇일지 예상해 본다.",
      mentions: ["정적 재생"],
    },
    {
      label: "시간",
      title: "제출이 줄어도 남는 시간",
      subtitle: "21절 · 시간",
      diagram: { nodes: [{ id: "n0", label: "작업 전달", role: "2 μs", x: C[0], y: R[0], tone: "base" }, { id: "n1", label: "계산", role: "3 μs", x: C[1], y: R[0], tone: "base" }, { id: "n2", label: "완료 시각", role: "14 μs", x: C[1], y: R[1], tone: "accent" }], edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }], highlight: ["n2"], pulses: [{ from: "n0", to: "n1", kind: "request" }] },
      takeaway: "**완료 시각** 을 먼저 예상한다",
      narration: "제출 횟수가 줄어도 완료 시각이 14 μs에 머무는 까닭을 예상해 본다.",
      mentions: ["완료 시각"],
    },
    {
      label: "크기",
      title: "준비한 크기를 넘기면",
      subtitle: "21절 · 크기",
      diagram: { nodes: [{ id: "n0", label: "준비 최대", role: "32", x: C[0], y: R[0], tone: "base" }, { id: "n1", label: "새 입력", role: "33토큰", x: C[1], y: R[0], tone: "base" }, { id: "n2", label: "재생 여부", role: "판정", x: C[1], y: R[1], tone: "accent" }], edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }], highlight: ["n2"], pulses: [{ from: "n0", to: "n1", kind: "request" }] },
      takeaway: "**재생 여부** 을 먼저 예상한다",
      narration: "준비한 최대 크기가 32일 때 33토큰을 보내면 어떻게 되는지 예상해 본다.",
      mentions: ["재생 여부"],
    },
  ],
};
