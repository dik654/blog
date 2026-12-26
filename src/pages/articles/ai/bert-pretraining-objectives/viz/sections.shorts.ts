import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const BPO_COMPARE: ShortExplainerSpec = {
  id: "bpo-compare",
  tag: "사전학습 · 비교",
  question: "무엇만 바꿔야 할까?",
  scenes: [
    {
      label: "조건",
      title: "다른 것은 모두 맞춘다",
      subtitle: "4절 · 한 축만 변경",
      diagram: {
        nodes: [
          { id: "n0", label: "고정 조건", role: "구조·자료·마스킹", x: C[0], y: R[0], h: 96, tone: "accent" },
          { id: "n1", label: "objective", role: "이것만 변경", x: C[1], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }],
        highlight: ["n0", "n1"],
        pulses: [{ from: "n0", to: "n1", kind: "payload" }],
      },
      takeaway: "**objective** 하나만 바꿔야 효과를 읽는다",
      narration: "고정 조건을 맞춘 뒤 objective 하나만 바꾼다.",
      mentions: ["고정 조건", "objective"],
    },
    {
      label: "비용",
      title: "generator까지 계산에 넣는다",
      subtitle: "4절 · 전체 compute",
      diagram: {
        nodes: [
          { id: "n0", label: "고정 조건", role: "구조·자료·마스킹", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "objective", role: "이것만 변경", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "전체 compute", role: "generator 포함", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        highlight: ["n2"],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
      },
      takeaway: "**전체 compute**를 같이 적는다",
      narration: "전체 compute에는 generator와 discriminator가 모두 들어간다.",
      mentions: ["전체 compute"],
    },
    {
      label: "평가",
      title: "같은 downstream에서 잰다",
      subtitle: "4절 · 공통 전이",
      diagram: {
        nodes: [
          { id: "n0", label: "고정 조건", role: "구조·자료·마스킹", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "objective", role: "이것만 변경", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "전체 compute", role: "generator 포함", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "공통 과제", role: "같은 예산", x: C[0], y: R[1], tone: "accent" },
          { id: "n4", label: "약한 조각", role: "관계·긴 입력", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }],
        highlight: ["n3", "n4"],
        pulses: [{ from: "n3", to: "n4", kind: "payload" }],
      },
      takeaway: "**약한 조각**까지 나눠 본다",
      narration: "공통 과제로 평가하고 약한 조각을 따로 본다.",
      mentions: ["공통 과제", "약한 조각"],
    },
    {
      label: "논문",
      title: "논문의 결과를 하나로 줄이지 않는다",
      subtitle: "4절 · RoBERTa 등",
      diagram: {
        nodes: [
          { id: "n0", label: "고정 조건", role: "구조·자료·마스킹", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "objective", role: "이것만 변경", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "전체 compute", role: "generator 포함", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "공통 과제", role: "같은 예산", x: C[0], y: R[1], tone: "base" },
          { id: "n4", label: "약한 조각", role: "관계·긴 입력", x: C[0], y: R[2], tone: "base" },
          { id: "n5", label: "논문 결과", role: "여러 변경 섞임", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }, { from: "n4", to: "n5" }],
        highlight: ["n5"],
        pulses: [{ from: "n4", to: "n5", kind: "payload" }],
      },
      takeaway: "**논문 결과**는 objective 하나의 효과가 아니다",
      narration: "논문 결과에는 구조와 recipe 변경이 함께 있다.",
      mentions: ["objective", "논문 결과"],
    },
  ],
};

export const BPO_RTD: ShortExplainerSpec = {
  id: "bpo-rtd",
  tag: "사전학습 · RTD",
  question: "바뀐 token을 어떻게 맞히나?",
  scenes: [
    {
      label: "바꾸기",
      title: "일부 token을 그럴듯하게 바꾼다",
      subtitle: "3절 · 위치마다 판별",
      diagram: {
        nodes: [
          { id: "n0", label: "원래 문장", role: "token 열", x: C[0], y: R[0], h: 96, tone: "base" },
          { id: "n1", label: "Generator", role: "일부를 교체", x: C[1], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }],
        highlight: ["n1"],
        pulses: [{ from: "n0", to: "n1", kind: "payload" }],
      },
      takeaway: "**Generator**가 대체 token을 제안한다",
      narration: "Generator는 일부 위치에 그럴듯한 대체 token을 제안한다.",
      mentions: ["Generator"],
    },
    {
      label: "판별",
      title: "위치마다 원본인지 바뀌었는지 가린다",
      subtitle: "3절 · 위치마다 판별",
      diagram: {
        nodes: [
          { id: "n0", label: "원래 문장", role: "token 열", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "Generator", role: "일부를 교체", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "Discriminator", role: "위치별 판별", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        highlight: ["n2"],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
      },
      takeaway: "**Discriminator**는 모든 대상 위치에서 정답을 받는다",
      narration: "Discriminator는 입력의 각 위치가 원본인지 바뀐 것인지 예측한다.",
      mentions: ["Discriminator"],
    },
    {
      label: "약속",
      title: "같은 token이 다시 나오면 정답을 정해 둔다",
      subtitle: "3절 · label 규칙",
      diagram: {
        nodes: [
          { id: "n0", label: "원래 문장", role: "token 열", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "Generator", role: "원래 token을 냄", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "Label 규칙", role: "어느 쪽인지 고정", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "구현 확인", role: "convention 차이", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        highlight: ["n3"],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
      },
      takeaway: "**Label 규칙** 은 구현마다 확인한다",
      narration: "Generator가 우연히 원래 token을 냈을 때 원본으로 볼지 바뀐 것으로 볼지, Label 규칙을 먼저 고정한다.",
      mentions: ["Label 규칙", "Generator"],
    },
  ],
};
