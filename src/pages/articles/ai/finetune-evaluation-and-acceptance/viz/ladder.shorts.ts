import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(1절, 3점 올랐다) → criteria(2절, 합격 기준을 먼저) → gates(6~7절, 두 문).
 * 숫자는 ../../finetune-evaluation-and-acceptance.tsx 머리 주석의 공유 숫자(설명용 가정): 평가셋 200문항, 기준선 0.74.
 */
const RULE: ShortNode = { id: "rule", label: "합격 기준", role: "학습 전에 적음", x: C[0], y: R[0], tone: "store" };
const EXAM: ShortNode = { id: "exam", label: "평가셋 200", role: "학습에 안 씀", x: C[1], y: R[0], tone: "store" };
const BASE: ShortNode = { id: "base", label: "기준선", role: "검색 + 예시 0.74", x: C[1], y: R[1], tone: "base" };
const TUNED: ShortNode = { id: "tuned", label: "맞춘 모델", role: "같은 평가셋으로 잼", x: C[1], y: R[2], tone: "accent" };

export const FINETUNE_ACCEPTANCE_SHORT: ShortExplainerSpec = {
  id: "finetune-acceptance-order",
  tag: "평가 · 합격 순서",
  question: "맞춘 모델의 합격은 어떤 순서로 정해야 할까?",
  scenes: [
    {
      label: "기준",
      title: "합격 기준을 학습 전에 먼저 적습니다",
      subtitle: "결과를 본 뒤에 정하면 항상 합격합니다",
      diagram: {
        nodes: [RULE],
        marks: [{ x: 144, y: 110, text: "지표, 기준선, 차이, 하락 한도", anchor: "middle", tone: "muted" }],
        highlight: ["rule"],
      },
      takeaway: "기준은 **학습 전에** 문서 한 장으로 먼저 적습니다",
      narration: "합격 기준은 지표, 비교할 기준선, 필요한 점수 차이, 허용하는 하락 한도를 적은 문서 한 장입니다. 결과를 본 뒤에 정하면 어떤 결과도 합격이 되므로 학습 전에 적습니다.",
      mentions: ["합격 기준"],
      textOnly: ["지표", "기준선"],
    },
    {
      label: "평가셋",
      title: "평가셋은 학습에 쓰지 않고 잠급니다",
      subtitle: "200문항, 해시를 남김",
      diagram: {
        nodes: [RULE, EXAM],
        edges: [{ from: "rule", to: "exam", label: "고정" }],
        pulses: [{ from: "rule", to: "exam", kind: "request" }],
        marks: [{ x: 144, y: 100, text: "학습 자료와 겹치지 않게 분리", anchor: "middle", tone: "muted" }],
        highlight: ["exam"],
      },
      takeaway: "**평가셋 200**은 해시를 남기고 학습에 쓰지 않습니다",
      narration: "합격 기준에 쓸 평가셋 200문항을 학습 자료와 분리해 고정하고 파일 해시를 기록합니다. 이후 어느 모델이든 이 같은 문항으로 잽니다.",
      mentions: ["평가셋 200", "합격 기준"],
      textOnly: ["학습 자료"],
    },
    {
      label: "기준선",
      title: "학습하기 전에 학습 없는 방법의 점수를 잽니다",
      subtitle: "같은 평가셋, 검색과 예시만 붙인 모델",
      diagram: {
        nodes: [RULE, EXAM, BASE],
        edges: [{ from: "exam", to: "base", label: "채점" }],
        pulses: [{ from: "exam", to: "base", kind: "payload" }],
        highlight: ["base"],
      },
      takeaway: "학습 없는 **기준선**이 0.74라는 점수를 먼저 얻습니다",
      narration: "검색과 예시 몇 개만 붙인 기준선을 평가셋 200문항으로 채점해 0.74를 얻습니다. 학습 뒤의 모델이 얼마나 나아져야 학습이 값을 한 것인지는 이 점수가 정합니다.",
      mentions: ["기준선", "평가셋 200"],
    },
    {
      label: "맞춘 모델",
      title: "맞춘 모델도 같은 평가셋으로 한 번 잽니다",
      subtitle: "기준과 다른 문항을 쓰면 비교가 안 됩니다",
      diagram: {
        nodes: [RULE, EXAM, BASE, TUNED],
        edges: [{ from: "base", to: "tuned", label: "비교", dir: "both" }],
        pulses: [{ from: "exam", to: "base", kind: "payload" }],
        highlight: ["tuned"],
      },
      takeaway: "**맞춘 모델**은 같은 문항으로 기준선과 나란히 놓습니다",
      narration: "맞춘 모델을 같은 평가셋으로 채점하고 기준선과 짝지어 비교합니다. 문항이 다르면 점수 차이가 모델 때문인지 문항 때문인지 알 수 없습니다.",
      mentions: ["맞춘 모델", "기준선"],
    },
    {
      label: "두 문",
      title: "점수 말고 회귀와 망각이라는 두 문이 더 있습니다",
      subtitle: "전체 점수가 올라도 특정 범주는 떨어질 수 있습니다",
      diagram: {
        nodes: [
          RULE,
          EXAM,
          BASE,
          TUNED,
          { id: "regress", label: "회귀 문", role: "고친 실패 40건", x: C[0], y: R[2], tone: "warn" },
          { id: "forget", label: "망각 문", role: "다른 일 100건", x: C[1], y: R[3], tone: "warn" },
        ],
        edges: [{ from: "tuned", to: "forget", label: "점검" }, { from: "tuned", to: "regress", label: "점검", dir: "forward" }],
        pulses: [{ from: "tuned", to: "forget", kind: "request" }],
        highlight: ["regress", "forget"],
      },
      takeaway: "**회귀 문**과 **망각 문**을 모두 지나야 합니다",
      narration: "회귀 문은 예전에 고친 실패 40건이 다시 틀리지 않는지, 망각 문은 내 과제가 아닌 일 100건이 크게 나빠지지 않았는지 봅니다.",
      mentions: ["회귀 문", "망각 문"],
    },
    {
      label: "판정",
      title: "기준에 적은 대로 합격 여부를 가립니다",
      subtitle: "점수와 두 문이 모두 통과해야 합니다",
      diagram: {
        nodes: [
          RULE,
          EXAM,
          BASE,
          TUNED,
          { id: "regress", label: "회귀 문", role: "고친 실패 40건", x: C[0], y: R[2], tone: "base" },
          { id: "forget", label: "망각 문", role: "다른 일 100건", x: C[1], y: R[3], tone: "base" },
          { id: "verdict", label: "합격 판정", role: "적어 둔 기준대로", x: C[0], y: R[3], tone: "accent" },
        ],
        edges: [{ from: "regress", to: "verdict", label: "통과" }, { from: "forget", to: "verdict", label: "통과" }],
        pulses: [{ from: "regress", to: "verdict", kind: "payload" }, { from: "forget", to: "verdict", kind: "payload", delay: 0.6 }],
        highlight: ["verdict"],
      },
      takeaway: "**합격 판정**은 처음 적어 둔 기준과 맞춰 봅니다",
      narration: "점수, 회귀 문, 망각 문의 결과를 맨 처음 적은 합격 기준에 대 보고 합격 판정을 내립니다. 기준을 판정 뒤에 고치지 않는 것이 이 순서의 목적입니다.",
      mentions: ["합격 판정", "합격 기준"],
    },
  ],
};
