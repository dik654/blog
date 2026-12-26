import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 장면 1 overview, 장면 2 lora, 장면 3 qlora
/**
 * 글 머리 큰 그림: ai/lora-finetuning (4권 12장 12.1).
 * 질문 하나: 큰 가중치를 두고 무엇만 배울까?
 * 구체물: 요청 하나(글의 7B base와 20M adapter). 장 그림과 같은 분홍 원·C0·R0이다.
 * 장 그림의 칸 "LoRA 원리"(C1·R0)를 확대한 것이라 zoom.origin이 그 칸 가운데(222, 25)다.
 * 숫자는 모두 글의 설명용 가정 값이다.
 */
const ZOOM = { path: ["4권 만들기", "LoRA 맞춤", "LoRA 원리"], origin: { x: 222, y: 25 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string): ShortNode => N("req", "요청 하나", role, C[0], R[0], "accent");
const D = (d: ShortDiagram): ShortDiagram => ({ ...d, zoom: ZOOM });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-lora",
  tag: "12.1 LoRA",
  question: "무엇만 새로 배울까?",
  scenes: [
    {
      label: "두 경로",
      title: "70억 base는 두고 2천만 개만 배운다",
      subtitle: "입력은 두 경로를 모두 지난다",
      diagram: D({
        nodes: [REQ("학습 step"), N("base", "고정 base", "70억 개", C[0], R[1], "muted"), N("ad", "adapter", "2천만 개", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "base" }, { from: "req", to: "ad" }],
        pulses: [{ from: "req", to: "ad", kind: "request" }],
        highlight: ["base", "ad"],
      }),
      takeaway: "**고정 base**도 지나고 **adapter**만 고친다",
      narration: "요청 하나가 고정 base와 adapter를 모두 지난다. 바뀌어 저장되는 것은 adapter 2천만 개뿐이고 base 계산은 그대로 남는다. 수치는 가정이다.",
      mentions: ["요청 하나", "고정 base", "adapter"],
    },
    {
      label: "좁은 통로",
      title: "큰 변화량을 폭 r의 두 행렬로 나눈다",
      subtitle: "4096 → 8 → 4096",
      diagram: D({
        nodes: [REQ("학습 step"), N("base", "고정 base", "70억 개", C[0], R[1], "muted"), N("ad", "adapter", "2천만 개", C[1], R[1]), N("a", "A 행렬", "4096→8", C[1], R[2], "accent"), N("b", "B 행렬", "8→4096", C[1], R[3], "accent")],
        edges: [{ from: "req", to: "base" }, { from: "req", to: "ad" }, { from: "ad", to: "a", dir: "none" }, { from: "a", to: "b" }],
        pulses: [{ from: "a", to: "b", kind: "payload" }],
        highlight: ["a", "b"],
      }),
      takeaway: "**A 행렬**로 줄이고 **B 행렬**로 되펼친다",
      narration: "4096차원 layer에서 rank 8이면 A 행렬과 B 행렬의 값은 65,536개다. 행렬 곱의 rank는 가운데 폭 8을 넘지 못해 배울 수 있는 방향도 그만큼 묶인다.",
      mentions: ["A 행렬", "B 행렬"],
    },
    {
      label: "4-bit base",
      title: "base를 4-bit로 두어도 peak는 덜 준다",
      subtitle: "저장·연산·학습을 나눈다",
      diagram: D({
        nodes: [REQ("학습 step"), N("base", "고정 base", "4-bit 저장", C[0], R[1], "store"), N("ad", "adapter", "높은 정밀도", C[1], R[1]), N("calc", "복원 연산", "bf16 등", C[0], R[2], "accent"), N("act", "남는 항", "활성값", C[0], R[3], "warn")],
        edges: [{ from: "req", to: "base" }, { from: "req", to: "ad" }, { from: "base", to: "calc" }, { from: "calc", to: "act", dir: "none" }],
        pulses: [{ from: "base", to: "calc", kind: "payload" }],
        highlight: ["calc", "act"],
      }),
      takeaway: "**복원 연산**은 bf16, **남는 항**은 따로 센다",
      narration: "QLoRA는 고정 base를 4-bit code로 저장하고 곱할 때 복원 연산을 거친다. adapter는 더 높은 정밀도로 배운다. 활성값처럼 남는 항이 크면 peak는 4배 줄지 않는다.",
      mentions: ["고정 base", "복원 연산", "남는 항", "adapter"],
    },
  ],
};
