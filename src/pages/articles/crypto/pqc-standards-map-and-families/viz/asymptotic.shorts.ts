import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: lattice(2026-12 격자 결과를 읽는 법). 저장소 정리문의 시간 식 2^(c·rank⁸·(log₂ n)²)에 ML-KEM-768(rank 3, n 256)을 대입한다.
 * 3⁸ = 6,561, (log₂ 256)² = 64, 6,561 × 64 = 419,904. 목표는 NIST IR 8547 표가 ML-KEM-768에 붙인 고전 보안 강도 192비트.
 */

const THEOREM = (tone?: ShortNode["tone"]): ShortNode => ({ id: "th", label: "정리의 시간", role: "준다항 시간", x: C[0], y: R[0], tone });
const PARAM: ShortNode = { id: "param", label: "ML-KEM-768", role: "rank 3, n 256", x: C[0], y: R[1], tone: "store" };
const AUTH: ShortNode = { id: "auth", label: "저자 평가", role: "실용적이지 않음", x: C[1], y: R[0], tone: "muted" };
const EXP: ShortNode = { id: "exp", label: "지수", role: "c × 419,904", x: C[1], y: R[1], tone: "accent" };
const GOAL: ShortNode = { id: "goal", label: "보안 목표", role: "2^192", x: C[1], y: R[2], tone: "store" };
const GAP: ShortNode = { id: "gap", label: "차이", role: "지수가 2,187배", x: C[0], y: R[2], tone: "warn" };
const LESSON: ShortNode = { id: "lesson", label: "대비", role: "교훈 셋", x: C[0], y: R[3], tone: "accent" };

export const PQC_ASYMPTOTIC_SHORT: ShortExplainerSpec = {
  id: "pqc-asymptotic-reading",
  tag: "점근 결과 읽기",
  question: "격자 문제를 푸는 새 양자 알고리즘이 나왔다는데 ML-KEM은 깨진 걸까?",
  scenes: [
    {
      label: "식",
      title: "정리는 시간을 지수의 식으로 적습니다",
      subtitle: "rank는 모듈 계수, n은 다항식의 차수",
      diagram: { nodes: [THEOREM("accent"), PARAM, AUTH], highlight: ["th"] },
      takeaway: "시간은 **2^(c·rank⁸·log²n)**입니다",
      narration: "저장소의 정리문은 시간이 2의 c·rank⁸·(log₂ n)² 제곱이라고 적습니다. n이 아주 커질 때 제곱 자리가 완만하게 자라는 준다항 시간이고, 아래 칸이 우리가 넣어 볼 ML-KEM-768입니다.",
      mentions: ["준다항 시간", "ML-KEM-768"],
      textOnly: ["2^(c·rank⁸·log²n)"],
    },
    {
      label: "대입",
      title: "ML-KEM-768의 값을 넣습니다",
      subtitle: "계수 3, 차수 256",
      diagram: { nodes: [THEOREM(), PARAM, AUTH], edges: [{ from: "th", to: "param" }], pulses: [{ from: "th", to: "param", kind: "request" }], highlight: ["param"] },
      takeaway: "**ML-KEM-768**은 rank 3, n 256입니다",
      narration: "ML-KEM-768은 모듈 계수 3, 다항식 차수 256이라 rank⁸은 3⁸ = 6,561이고 log₂ 256 = 8이므로 제곱은 64입니다.",
      mentions: ["ML-KEM-768"],
    },
    {
      label: "지수",
      title: "지수는 상수 c의 41만 9,904배입니다",
      subtitle: "6,561 × 64",
      diagram: { nodes: [THEOREM(), PARAM, AUTH, EXP], edges: [{ from: "param", to: "exp" }], pulses: [{ from: "param", to: "exp", kind: "payload" }], highlight: ["exp"] },
      takeaway: "지수가 **c × 419,904**입니다",
      narration: "6,561에 64를 곱하면 지수는 c × 419,904입니다. 상수 c는 정리문에 값이 없는 자연수라 알 수 없고, 가장 후하게 1이라 두어도 이 크기입니다.",
      mentions: ["지수", "c × 419,904"],
    },
    {
      label: "목표",
      title: "보안 목표 2^192와 견줍니다",
      subtitle: "NIST 표가 붙인 고전 보안 강도 192비트",
      diagram: { nodes: [THEOREM(), PARAM, AUTH, EXP, GOAL], edges: [{ from: "param", to: "exp" }, { from: "exp", to: "goal" }], highlight: ["goal"] },
      takeaway: "목표는 **2^192**입니다",
      narration: "NIST IR 8547의 표는 ML-KEM-768에 고전 보안 강도 192비트를 붙이므로 보안 목표는 2^192입니다. 공격이 2^192 안쪽이어야 위협인데 정리가 주는 시간의 지수는 c × 419,904입니다.",
      mentions: ["보안 목표", "2^192"],
    },
    {
      label: "차이",
      title: "지수만 비교해도 2,187배 큽니다",
      subtitle: "419,904 ÷ 192 = 2,187",
      diagram: { nodes: [THEOREM(), PARAM, AUTH, EXP, GOAL, GAP], edges: [{ from: "goal", to: "gap" }], pulses: [{ from: "goal", to: "gap", kind: "payload" }], highlight: ["gap"] },
      takeaway: "지수가 목표의 **2,187배**입니다",
      narration: "419,904를 192로 나누면 정확히 2,187이므로 정리가 주는 시간의 지수는 목표 지수의 2,187배이고 상수 c가 1일 때의 비교입니다. 그래서 저자들도 ML-KEM·ML-DSA의 매개변수에는 실용적이지 않다고 적습니다.",
      mentions: ["2,187배"],
    },
    {
      label: "교훈",
      title: "그래도 대비는 남습니다",
      subtitle: "하이브리드, 암호 민첩성, 다른 가정",
      diagram: { nodes: [THEOREM(), PARAM, AUTH, EXP, GOAL, GAP, LESSON], edges: [{ from: "gap", to: "lesson" }], highlight: ["lesson"] },
      takeaway: "하이브리드·민첩성·다른 가정이 **교훈 셋**입니다",
      narration: "점근 결과는 구체 매개변수의 위협이 아니지만 구조가 있는 격자가 약할 수 있다는 걱정에 근거를 줍니다. 교훈 셋은 하이브리드, 알고리즘을 바꿀 수 있는 민첩성, 가정이 다른 대안을 유지하는 것입니다.",
      mentions: ["교훈 셋"],
    },
  ],
};
