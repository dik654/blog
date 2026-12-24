import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: distance(부호 거리와 억제 계수).
 * 물리 큐비트 수는 2d²−1: 17, 49, 97. 논리 오류는 거리를 2 늘릴 때마다 1/Λ(Λ=2.14는 2024년 한 초전도 실험의 보고값, 저자 평가).
 */
export const QEC_DISTANCE_SHORT: ShortExplainerSpec = {
  id: "qec-surface-distance",
  tag: "양자 오류 정정",
  question: "격자를 키우면 논리 오류는 얼마나 줄까?",
  scenes: [
    {
      label: "d=3",
      title: "가장 작은 표면 부호는 격자 3×3입니다",
      subtitle: "데이터 9개와 검사 8개",
      diagram: {
        nodes: [{ id: "d3", label: "격자 d=3", role: "물리 17개", x: C[0], y: R[0], tone: "accent" }],
        marks: [{ x: 144, y: 120, text: "2d²−1 = 17", tone: "muted", anchor: "middle" }, { x: 144, y: 190, text: "오류 1개까지 고침", tone: "accent", anchor: "middle" }],
        highlight: ["d3"],
      },
      takeaway: "격자 **d=3**은 물리 큐비트 17개입니다",
      narration: "거리 3은 데이터 9개와 검사 8개로 물리 큐비트 17개입니다. 오류 하나는 고치지만 둘이 겹치면 잘못 고칠 수 있습니다.",
      mentions: ["격자 d=3"],
    },
    {
      label: "d=5",
      title: "거리 5는 49개입니다",
      subtitle: "오류 둘까지 고칩니다",
      diagram: {
        nodes: [
          { id: "d3", label: "격자 d=3", role: "물리 17개", x: C[0], y: R[0], tone: "muted" },
          { id: "d5", label: "격자 d=5", role: "물리 49개", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "d3", to: "d5", label: "+2" }],
        marks: [{ x: 144, y: 120, text: "거리 +2마다 큐비트 2~3배", tone: "muted", anchor: "middle" }, { x: 144, y: 244, text: "오류 2개까지 고침", tone: "accent", anchor: "middle" }],
        highlight: ["d5"],
      },
      takeaway: "격자 **d=5**는 49개이고 오류 둘까지 고칩니다",
      narration: "거리를 2 늘려 5로 만들면 물리 큐비트는 49개이고, 오류 둘까지 바로잡습니다. 비용은 대략 거리의 제곱으로 늘어납니다.",
      mentions: ["격자 d=5"],
    },
    {
      label: "d=7",
      title: "거리 7은 97개입니다",
      subtitle: "실험 장치는 101큐비트",
      diagram: {
        nodes: [
          { id: "d3", label: "격자 d=3", role: "물리 17개", x: C[0], y: R[0], tone: "muted" },
          { id: "d5", label: "격자 d=5", role: "물리 49개", x: C[1], y: R[0], tone: "muted" },
          { id: "d7", label: "격자 d=7", role: "물리 97개", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "d3", to: "d5", label: "+2" }, { from: "d5", to: "d7", label: "+2" }],
        highlight: ["d7"],
      },
      takeaway: "격자 **d=7**은 97개이고 오류 셋까지 고칩니다",
      narration: "거리 7은 97개입니다. 2024년의 한 초전도 실험은 이 거리까지 101큐비트로 시험했고, 논문이 보고한 장치 규모입니다.",
      mentions: ["격자 d=7"],
    },
    {
      label: "억제",
      title: "거리를 2 늘릴 때마다 논리 오류가 나뉩니다",
      subtitle: "그 실험의 보고값 Λ=2.14",
      diagram: {
        nodes: [
          { id: "d7", label: "격자 d=7", role: "물리 97개", x: C[1], y: R[1], tone: "muted" },
          { id: "lerr", label: "논리 오류", role: "주기당 0.143%", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "d7", to: "lerr" }],
        pulses: [{ from: "d7", to: "lerr", kind: "payload" }],
        marks: [{ x: 144, y: 40, text: "거리 +2마다 ÷2.14", tone: "accent", anchor: "middle" }, { x: 144, y: 190, text: "d=9 약 0.067%(손계산)", tone: "muted", anchor: "middle" }],
        highlight: ["lerr"],
      },
      takeaway: "거리 +2마다 **논리 오류**가 2.14분의 1이 됩니다",
      narration: "거리 7에서 논리 오류는 주기당 0.143%였고, 거리를 2 늘릴 때마다 2.14분의 1이 된다고 보고했습니다. 이 비율을 억제 계수라 부릅니다.",
      mentions: ["논리 오류"],
      textOnly: ["억제 계수"], // 용어는 본문에서 정의하고 그림은 ÷2.14 선 라벨로 대신한다
      footnote: "저자가 보고한 값입니다. 실험 조건에 따라 달라집니다.",
    },
    {
      label: "문턱위",
      title: "물리 오류가 문턱을 넘으면 키울수록 나빠집니다",
      subtitle: "틀릴 부품만 늘기 때문",
      diagram: {
        nodes: [
          { id: "lerr", label: "논리 오류", role: "주기당 0.143%", x: C[0], y: R[1], tone: "muted" },
          { id: "above", label: "문턱 위", role: "Λ가 1보다 작음", x: C[0], y: R[2], tone: "warn" },
        ],
        edges: [{ from: "lerr", to: "above", label: "p 증가" }],
        highlight: ["above"],
      },
      takeaway: "**문턱 위**에서는 격자가 클수록 오히려 나쁩니다",
      narration: "물리 오류율이 문턱을 넘으면 억제 계수가 1보다 작아집니다. 그때는 격자를 키울수록 틀릴 부품만 늘어 논리 오류가 커집니다.",
      mentions: ["문턱 위"],
    },
  ],
};
