import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/** 본문 대응: boundary. 256분의 1과 45%가 다른 비교인 까닭. */
export const COPPER_HEAD_SHORT: ShortExplainerSpec = {
  id: "dch-copper",
  tag: "랙 직류 배전",
  question: "45%는 어디서 왔을까?",
  scenes: [
    {
      label: "교류",
      title: "교류 3상은 도체가 셋이다",
      subtitle: "415V, 선전류 1,391A(역률 1)",
      diagram: {
        nodes: [N("ac", "교류 3상", "415V", C[0], R[0]), N("acs", "도체 합계", "4,173A·도체", C[1], R[0], "accent"), N("j", "같은 조건", "전류밀도", C[1], R[1], "muted")],
        edges: [{ from: "ac", to: "acs" }, { from: "acs", to: "j", dir: "none" }],
        highlight: ["acs"],
      },
      takeaway: "단면은 **전류**에 비례한다고 둔다",
      narration: "교류 3상 415V는 선전류 1,391A가 도체 셋에 흘러 도체 합계가 4,173A·도체다. 전류밀도가 같으면 단면은 전류에 비례한다.",
      mentions: ["교류 3상", "도체 합계"],
    },
    {
      label: "직류",
      title: "800V 직류는 도체 둘에 1,250A다",
      subtitle: "합계 2,500A·도체",
      diagram: {
        nodes: [N("ac", "교류 합계", "4,173", C[0], R[0], "muted"), N("dc", "직류 합계", "2,500", C[1], R[0], "accent"), N("cut", "단면 절감", "약 40%", C[1], R[1], "store")],
        edges: [{ from: "ac", to: "dc", dir: "none" }, { from: "dc", to: "cut" }],
        pulses: [{ from: "dc", to: "cut", kind: "payload" }],
        highlight: ["dc", "cut"],
      },
      takeaway: "도체 수와 전류만으로 **약 40%**다",
      narration: "직류는 도체 둘에 1,250A라 직류 합계가 2,500이다. 교류 합계와 견주면 단면 절감은 약 40%, 역률 0.95면 약 43%다.",
      mentions: ["직류 합계", "교류 합계", "단면 절감"],
    },
    {
      label: "견주기",
      title: "256분의 1과 45%는 다른 질문의 답이다",
      subtitle: "발열과 단면",
      diagram: {
        nodes: [N("nv", "구리 45%", "엔비디아", C[0], R[0], "warn"), N("dc", "검산 40%", "조건은 가정", C[1], R[0]), N("heat", "256분의 1", "고정 단면 발열", C[1], R[1], "muted")],
        edges: [{ from: "nv", to: "dc", dir: "none" }],
        marks: [{ x: 70, y: 100, text: "검증은 아니다", tone: "muted" }],
        highlight: ["nv", "dc"],
      },
      takeaway: "**검산**이 비슷해도 공급자 값의 검증은 아니다",
      narration: "검산 40%는 구리 45%와 방향과 크기가 비슷하지만 조건이 똑같지 않다. 256분의 1은 단면을 고정한 발열 비교다.",
      mentions: ["구리 45%", "256분의 1", "검산"],
    },
  ],
};
