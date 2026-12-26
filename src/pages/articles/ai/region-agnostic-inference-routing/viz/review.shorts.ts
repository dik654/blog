// 절 머리 그림: 본문이 묻는 조건만 그리고 답은 그리지 않는다.
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const RA_TWO_PATHS: ShortExplainerSpec = {
  id: "ra-two-paths",
  tag: "부품 1",
  question: "두 길은 어떻게 다를까?",
  scenes: [
    {
      label: "요청",
      title: "요청마다 지나가는 길",
      subtitle: "부품 1 · 요청",
      diagram: { nodes: [{ id: "n0", label: "요청 하나", role: "밀리초 예산", x: C[0], y: R[0], tone: "base" }, { id: "n1", label: "게이트웨이", role: "키·한도 확인", x: C[1], y: R[0], tone: "accent" }, { id: "n2", label: "파드", role: "선택", x: C[1], y: R[1], tone: "base" }], edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }], highlight: ["n1"], pulses: [{ from: "n0", to: "n1", kind: "request" }] },
      takeaway: "**게이트웨이** 을 따로 본다",
      narration: "요청마다 실행되는 길이라 지연 예산이 밀리초 단위다.",
      mentions: ["게이트웨이"],
    },
    {
      label: "결정",
      title: "설정을 밀어 넣는 길",
      subtitle: "부품 1 · 결정",
      diagram: { nodes: [{ id: "n0", label: "컨트롤러", role: "15분에 한 번", x: C[0], y: R[0], tone: "base" }, { id: "n1", label: "설정", role: "배치·가중치", x: C[1], y: R[0], tone: "accent" }, { id: "n2", label: "요청 경로", role: "값만 받음", x: C[1], y: R[1], tone: "base" }], edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }], highlight: ["n1"], pulses: [{ from: "n0", to: "n1", kind: "request" }] },
      takeaway: "**설정** 을 따로 본다",
      narration: "결정 경로는 주기적으로 다시 계산해 설정을 밀어 넣을 뿐 요청이 지나가는 길에 서지 않는다.",
      mentions: ["설정"],
    },
    {
      label: "장애",
      title: "한쪽이 멈출 때",
      subtitle: "부품 1 · 장애",
      diagram: { nodes: [{ id: "n0", label: "컨트롤러", role: "멈춤", x: C[0], y: R[0], tone: "base" }, { id: "n1", label: "마지막 설정", role: "유지", x: C[1], y: R[0], tone: "base" }, { id: "n2", label: "요청", role: "계속 흐름", x: C[1], y: R[1], tone: "accent" }], edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }], highlight: ["n2"], pulses: [{ from: "n0", to: "n1", kind: "request" }] },
      takeaway: "**요청** 을 따로 본다",
      narration: "컨트롤러가 멈춰도 요청은 마지막 설정으로 계속 흐르고 배치 갱신만 멈춘다.",
      mentions: ["요청"],
    },
  ],
};
