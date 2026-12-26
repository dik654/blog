// 절 머리 그림: 본문이 묻는 조건만 그리고 답은 그리지 않는다.
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const AK_REVIEW: ShortExplainerSpec = {
  id: "ak-review",
  tag: "21절",
  question: "답을 보기 전에 무엇을 예상할까?",
  scenes: [
    {
      label: "조각",
      title: "첫 key만 남기면 안 되는 까닭",
      subtitle: "21절 · 조각",
      diagram: { nodes: [{ id: "n0", label: "새 query", role: "한 행", x: C[0], y: R[0], tone: "base" }, { id: "n1", label: "10조각", role: "40칸", x: C[1], y: R[0], tone: "base" }, { id: "n2", label: "허용 연결", role: "36개", x: C[1], y: R[1], tone: "accent" }], edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }], highlight: ["n2"], pulses: [{ from: "n0", to: "n1", kind: "request" }] },
      takeaway: "**허용 연결** 을 먼저 예상한다",
      narration: "새 query가 한 행뿐일 때 왜 첫 key만 남기면 안 되는지, 칸 수와 연결 수가 왜 다른지 예상해 본다.",
      mentions: ["허용 연결"],
    },
    {
      label: "평균",
      title: "부분 평균을 그대로 나누면",
      subtitle: "21절 · 평균",
      diagram: { nodes: [{ id: "n0", label: "부분 평균", role: "2 · 5 · 7.5", x: C[0], y: R[0], tone: "base" }, { id: "n1", label: "단순 나눗셈", role: "같은 비중", x: C[1], y: R[0], tone: "base" }, { id: "n2", label: "원래 출력", role: "4.5", x: C[1], y: R[1], tone: "accent" }], edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }], highlight: ["n2"], pulses: [{ from: "n0", to: "n1", kind: "request" }] },
      takeaway: "**원래 출력** 을 먼저 예상한다",
      narration: "세 부분 평균을 똑같이 더해 나눈 값과, 원래 출력 4.5를 되찾는 데 더 필요한 것을 예상해 본다.",
      mentions: ["원래 출력"],
    },
    {
      label: "선택",
      title: "지원 여부가 다른 두 후보",
      subtitle: "21절 · 선택",
      diagram: { nodes: [{ id: "n0", label: "A 후보", role: "미지원", x: C[0], y: R[0], tone: "base" }, { id: "n1", label: "B 후보", role: "지원", x: C[1], y: R[0], tone: "base" }, { id: "n2", label: "자동·명시", role: "선택 방식", x: C[1], y: R[1], tone: "accent" }], edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }], highlight: ["n2"], pulses: [{ from: "n0", to: "n1", kind: "request" }] },
      takeaway: "**자동·명시** 을 먼저 예상한다",
      narration: "A가 미지원이고 B가 지원일 때 자동 선택과 명시 선택의 결과가 어떻게 갈리는지 예상해 본다.",
      mentions: ["자동·명시"],
    },
  ],
};
