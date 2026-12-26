// 장면 1 overview, 장면 2 labels, 장면 3 metrics, 장면 4 release
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = {"path": ["4권 만들기", "임베딩 검색", "검색 평가"], "origin": {"x": 222, "y": 247}} as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-embeval",
  tag: "임베딩 평가",
  question: "무엇이 정답일까?",
  scenes: [
    {
      label: "개요",
      title: "정답을 정하기 전에는 점수가 없다",
      subtitle: "1절 · 평가의 출발",
      diagram: {
        nodes: [
          {"id": "req", "label": "요청 하나", "role": "연차는 며칠?", "x": 2, "y": 2, "tone": "base"},
          {"id": "a", "label": "문서 A", "role": "정책 원문", "x": 158, "y": 2, "tone": "accent"},
          {"id": "b", "label": "문서 B", "role": "직원 FAQ", "x": 158, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "req", "to": "a"}, {"from": "req", "to": "b"}],
        pulses: [{ "from": "req", "to": "a", "kind": "payload" as const }],
        highlight: ["a", "b"],
        zoom: ZOOM,
      },
      takeaway: "**문서 A**와 **문서 B**가 모두 답일 수 있다",
      narration: "요청 하나가 연차는 며칠인가라는 질문이다. 정책 원문 문서 A와 직원 FAQ 문서 B가 모두 답이 된다.",
      mentions: ["요청 하나", "문서 A", "정책 원문", "문서 B", "직원 FAQ"],
    },
    {
      label: "라벨",
      title: "정답 여럿을 함께 적는다",
      subtitle: "2절 · multi-positive",
      diagram: {
        nodes: [
          {"id": "req", "label": "요청 하나", "role": "연차는 며칠?", "x": 2, "y": 2, "tone": "base"},
          {"id": "a", "label": "문서 A", "role": "정책 원문", "x": 158, "y": 2, "tone": "base"},
          {"id": "b", "label": "문서 B", "role": "직원 FAQ", "x": 158, "y": 76, "tone": "base"},
          {"id": "lab", "label": "정답 집합", "role": "판 고정", "x": 2, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "req", "to": "a"}, {"from": "req", "to": "b"}, {"from": "req", "to": "lab"}],
        pulses: [{ "from": "req", "to": "lab", "kind": "payload" as const }],
        highlight: ["lab"],
        zoom: ZOOM,
      },
      takeaway: "**정답 집합**에 A와 B를 함께 남긴다",
      narration: "A만 positive로 두면 B를 올린 일이 오답이 된다. 정답 집합은 corpus 판과 함께 label로 고정한다.",
      mentions: ["정답 집합"],
    },
    {
      label: "지표",
      title: "몇 개를 찾았나와 어디에 뒀나",
      subtitle: "3절 · Recall과 NDCG",
      diagram: {
        nodes: [
          {"id": "req", "label": "요청 하나", "role": "연차는 며칠?", "x": 2, "y": 2, "tone": "base"},
          {"id": "lab", "label": "정답 집합", "role": "판 고정", "x": 2, "y": 76, "tone": "base"},
          {"id": "rec", "label": "Recall .75", "role": "4개 중 3개", "x": 2, "y": 150, "tone": "accent"},
          {"id": "nd", "label": "NDCG", "role": "순위까지", "x": 158, "y": 150, "tone": "accent"},
        ],
        edges: [{"from": "req", "to": "lab"}, {"from": "lab", "to": "rec"}, {"from": "rec", "to": "nd"}],
        pulses: [{ "from": "lab", "to": "rec", "kind": "payload" as const }],
        highlight: ["rec", "nd"],
        zoom: ZOOM,
      },
      takeaway: "**Recall .75**는 순위를 말하지 않는다",
      narration: "relevant 4개 중 top-10에 3개면 Recall .75다. 같은 셋이라도 순위가 1위냐 10위냐에 따라 NDCG는 달라진다.",
      mentions: ["Recall .75", "NDCG"],
    },
    {
      label: "선택",
      title: "필수 조건 뒤에 비용을 견준다",
      subtitle: "4절 · Pareto",
      diagram: {
        nodes: [
          {"id": "req", "label": "요청 하나", "role": "연차는 며칠?", "x": 2, "y": 2, "tone": "base"},
          {"id": "lab", "label": "정답 집합", "role": "판 고정", "x": 2, "y": 76, "tone": "base"},
          {"id": "rec", "label": "Recall .75", "role": "4개 중 3개", "x": 2, "y": 150, "tone": "base"},
          {"id": "gate", "label": "필수 slice", "role": "먼저 통과", "x": 2, "y": 224, "tone": "accent"},
          {"id": "par", "label": "A·C 남음", "role": "B는 지배됨", "x": 158, "y": 224, "tone": "accent"},
        ],
        edges: [{"from": "req", "to": "lab"}, {"from": "lab", "to": "rec"}, {"from": "rec", "to": "gate"}, {"from": "gate", "to": "par"}],
        pulses: [{ "from": "rec", "to": "gate", "kind": "payload" as const }],
        highlight: ["gate", "par"],
        zoom: ZOOM,
      },
      takeaway: "**필수 slice**를 넘은 후보끼리 비용을 견준다",
      narration: "필수 slice를 통과한 후보만 견준다. A가 B를 지배하지만 C는 품질이 높고 느려서 A·C 남음으로 끝난다.",
      mentions: ["필수 slice", "A·C 남음"],
    },
  ],
};
