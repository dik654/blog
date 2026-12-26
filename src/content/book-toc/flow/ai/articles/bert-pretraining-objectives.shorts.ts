// 장면 1 overview, 장면 2 nsp-sop, 장면 3 rtd, 장면 4 comparison.
// 11장 인코더 흐름(chapter-encoder-bert)의 "MLM" 칸에서 갈라지는 곁가지 글이다.
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-bert-objs",
  tag: "사전학습 목표",
  question: "무엇이 정답 단위일까?",
  scenes: [
    {
      label: "곁가지",
      title: "MLM 칸에서 label 붙이는 법이 갈라진다",
      subtitle: "1절 · 네 가지 질문",
      diagram: {
        nodes: [
          { id: "n0", label: "MLM", role: "본 흐름", x: C[0], y: R[0], tone: "muted" },
          { id: "n1", label: "사전학습 목표", role: "곁가지 글", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "네 질문", role: "예·label·비용", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1", dashed: true }, { from: "n1", to: "n2" }],
        highlight: ["n2"],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
        zoom: { path: ["1권 이론", "트랜스포머", "인코더와 BERT"], origin: { x: 66, y: 99 } },
      },
      takeaway: "**사전학습 목표**는 예와 label로 나눠 본다",
      narration: "11장 인코더의 MLM 칸에서 갈라지는 곁가지다. 사전학습 목표를 네 질문으로 나눈다.",
      mentions: ["MLM", "사전학습 목표", "네 질문"],
    },
    {
      label: "문장 쌍",
      title: "negative를 만드는 재료가 다르다",
      subtitle: "2절 · NSP와 SOP",
      diagram: {
        nodes: [
          { id: "n0", label: "A·B segment", role: "실제로 이어짐", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "NSP", role: "random R", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "SOP", role: "B→A 역순", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        highlight: ["n2"],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
        zoom: { path: ["1권 이론", "트랜스포머", "인코더와 BERT"], origin: { x: 66, y: 99 } },
      },
      takeaway: "**NSP**는 다른 문서, **SOP**는 역순이다",
      narration: "A·B segment에서 NSP는 random R을, SOP는 B→A를 negative로 만든다.",
      mentions: ["A·B segment", "NSP", "SOP"],
    },
    {
      label: "토큰 판별",
      title: "입력 모든 자리를 채점한다",
      subtitle: "3절 · RTD",
      diagram: {
        nodes: [
          { id: "n0", label: "generator", role: "우유로 교체", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "discriminator", role: "원본·바뀜 판별", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "5곳 채점", role: "eligible 전부", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        highlight: ["n2"],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
        zoom: { path: ["1권 이론", "트랜스포머", "인코더와 BERT"], origin: { x: 66, y: 99 } },
      },
      takeaway: "**5곳 채점**이 두 곳만 채점하는 것보다 조밀하다",
      narration: "generator가 바꾼 token을 discriminator가 가린다. 5곳 채점이다.",
      mentions: ["generator", "discriminator", "5곳 채점"],
    },
    {
      label: "공정 비교",
      title: "objective 하나만 바꿔 비교한다",
      subtitle: "4절 · 같은 예산",
      diagram: {
        nodes: [
          { id: "n0", label: "고정 조건", role: "구조·자료·예산", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "전이 평가", role: "같은 과제", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "논문 결과", role: "여러 변경 섞임", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        highlight: ["n2"],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
        zoom: { path: ["1권 이론", "트랜스포머", "인코더와 BERT"], origin: { x: 66, y: 99 } },
      },
      takeaway: "**논문 결과**를 objective 하나의 효과로 읽지 않는다",
      narration: "고정 조건을 맞춘 전이 평가를 해야 하고 논문 결과는 여러 변경이 섞였다.",
      mentions: ["고정 조건", "전이 평가", "논문 결과"],
    },
  ],
};
