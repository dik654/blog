import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: factory(공장이 속도를 정한다). 가정: 공장 하나가 25 µs마다 상태 하나, 필요 공급률 초당 약 1.5×10⁵개(Toffoli 6.5×10⁹개 ÷ 43,452초) → 4개.
 */
export const FTQC_FACTORY_SHORT: ShortExplainerSpec = {
  id: "ftqc-magic-factory",
  tag: "결함 허용 계산",
  question: "T 게이트를 걸 때마다 무엇이 소모될까?",
  scenes: [
    {
      label: "계산",
      title: "계산 영역은 Clifford만 직접 겁니다",
      subtitle: "T는 부호 안에서 못 겁니다",
      diagram: {
        nodes: [{ id: "calc", label: "계산 영역", role: "Clifford와 측정", x: C[0], y: R[0], w: 284, tone: "accent" }],
        marks: [{ x: 144, y: 130, text: "T 게이트는 직접 못 걺", tone: "warn", anchor: "middle" }],
        highlight: ["calc"],
      },
      takeaway: "**계산 영역**은 T를 직접 걸 수 없습니다",
      narration: "논리 큐비트가 모인 계산 영역은 격자 수술과 측정 같은 Clifford 연산만 직접 걸 수 있습니다. T가 필요한 지점에서는 다른 곳에서 만든 재료가 필요합니다.",
      mentions: ["계산 영역"],
    },
    {
      label: "공장",
      title: "옆에 매직 상태를 만드는 공장을 둡니다",
      subtitle: "T가 걸린 상태를 미리 만듭니다",
      diagram: {
        nodes: [
          { id: "fac", label: "공장", role: "매직 상태 생산", x: C[0], y: R[0], w: 284, tone: "accent" },
          { id: "calc", label: "계산 영역", role: "Clifford와 측정", x: C[0], y: R[1], w: 284, tone: "muted" },
        ],
        edges: [{ from: "fac", to: "calc", label: "상태" }],
        highlight: ["fac"],
      },
      takeaway: "**공장**이 T가 걸린 상태를 만들어 보냅니다",
      narration: "계산 영역 옆의 공장이 T가 이미 걸린 특수한 상태를 만들어 선으로 보냅니다. 이 상태를 매직 상태라 부릅니다.",
      mentions: ["공장", "상태"],
    },
    {
      label: "원료",
      title: "원료는 품질이 낮은 상태입니다",
      subtitle: "오류가 물리 수준 10⁻³",
      diagram: {
        nodes: [
          { id: "raw", label: "낮은 품질 상태", role: "오류 10⁻³", x: C[0], y: R[0], w: 284, tone: "warn" },
          { id: "fac", label: "공장", role: "매직 상태 생산", x: C[0], y: R[1], w: 284, tone: "base" },
          { id: "calc", label: "계산 영역", role: "Clifford와 측정", x: C[0], y: R[2], w: 284, tone: "muted" },
        ],
        edges: [{ from: "fac", to: "calc", label: "상태" }, { from: "raw", to: "fac" }],
        pulses: [{ from: "raw", to: "fac", kind: "payload" }],
        highlight: ["raw"],
      },
      takeaway: "**낮은 품질 상태**는 오류가 10⁻³ 수준입니다",
      narration: "부호 안에 상태를 넣는 과정은 보호받지 못해 오류가 물리 수준 10⁻³입니다. 이 상태 여럿이 공장의 원료입니다.",
      mentions: ["낮은 품질 상태", "공장"],
    },
    {
      label: "통과",
      title: "검사를 통과한 것만 내보냅니다",
      subtitle: "품질이 크게 올라갑니다",
      diagram: {
        nodes: [
          { id: "raw", label: "낮은 품질 상태", role: "오류 10⁻³", x: C[0], y: R[0], w: 284, tone: "muted" },
          { id: "fac", label: "공장", role: "검사 통과만 출력", x: C[0], y: R[1], w: 284, tone: "accent" },
          { id: "calc", label: "계산 영역", role: "Clifford와 측정", x: C[0], y: R[2], w: 284, tone: "muted" },
        ],
        edges: [{ from: "fac", to: "calc", label: "높은 품질" }, { from: "raw", to: "fac" }],
        pulses: [{ from: "fac", to: "calc", kind: "payload" }],
        highlight: ["fac"],
      },
      takeaway: "**높은 품질** 상태만 계산 영역으로 갑니다",
      narration: "공장은 원료 여럿으로 검사를 하고 통과한 것만 내보냅니다. 15대1 증류를 한 번 하면 오류가 3.5×10⁻⁸ 수준으로 내려가는 설명용 계산입니다.",
      mentions: ["높은 품질", "공장"],
      footnote: "계수 35는 교과서 값이며 이 글이 원문을 확인하지 못했습니다.",
    },
    {
      label: "소모",
      title: "T 게이트 하나가 상태 하나를 먹습니다",
      subtitle: "다시 쓸 수 없습니다",
      diagram: {
        nodes: [
          { id: "fac", label: "공장", role: "검사 통과만 출력", x: C[0], y: R[0], w: 284, tone: "muted" },
          { id: "calc", label: "계산 영역", role: "Clifford와 측정", x: C[0], y: R[1], w: 284, tone: "base" },
          { id: "tg", label: "T 게이트", role: "상태 하나 소모", x: C[0], y: R[2], w: 284, tone: "accent" },
        ],
        edges: [{ from: "fac", to: "calc", label: "높은 품질" }, { from: "calc", to: "tg", label: "측정" }],
        pulses: [{ from: "calc", to: "tg", kind: "request" }],
        highlight: ["tg"],
      },
      takeaway: "**T 게이트** 하나가 상태 하나를 소모합니다",
      narration: "T를 걸 때마다 상태 하나가 측정되어 사라집니다. 측정 결과가 1이면 S 하나를 더 걸어 고칩니다.",
      mentions: ["T 게이트"],
    },
    {
      label: "처리량",
      title: "공장이 몇 개냐가 처리량입니다",
      subtitle: "설명용 가정으로 4개",
      diagram: {
        nodes: [
          { id: "fac", label: "공장 4개", role: "25 µs마다 하나씩", x: C[0], y: R[0], w: 284, tone: "accent" },
          { id: "calc", label: "계산 영역", role: "초당 1.5×10⁵개 소비", x: C[0], y: R[1], w: 284, tone: "base" },
        ],
        edges: [{ from: "fac", to: "calc", label: "상태" }],
        pulses: [{ from: "fac", to: "calc", kind: "payload" }],
        marks: [{ x: 144, y: 152, text: "공장 하나 = 초당 4만 개", tone: "muted", anchor: "middle" }, { x: 144, y: 180, text: "4개 이상 필요(가정)", tone: "warn", anchor: "middle" }],
        highlight: ["fac"],
      },
      takeaway: "**공장 4개**가 있어야 소비를 따라갑니다",
      narration: "Toffoli 65억 개를 약 12시간에 끝내려면 계산 영역은 초당 약 15만 개를 소비해야 합니다. 공장 하나가 25 마이크로초마다 하나라고 가정하면 4개가 필요합니다.",
      mentions: ["공장 4개", "계산 영역"],
    },
  ],
};
