// 장면 1 problem, 장면 2 context-assembly, 장면 3 metrics, 장면 4 failure-attribution, 장면 5 ablation-oracle, 장면 6 official-basis
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = {"path": ["4권 만들기", "문서 RAG", "문맥 조립"], "origin": {"x": 66, "y": 173}} as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-ctxeval",
  tag: "문맥 조립과 평가",
  question: "없는 주장은 어디서 났나?",
  scenes: [
    {
      label: "문제",
      title: "근거가 있어도 답은 샌다",
      subtitle: "1절 · 근거와 답",
      diagram: {
        nodes: [
          {"id": "req", "label": "요청 q-732", "role": "두 질문", "x": 2, "y": 2, "tone": "base"},
          {"id": "doc", "label": "d-17·d-04", "role": "1,200토큰", "x": 158, "y": 2, "tone": "base"},
          {"id": "ans", "label": "답의 주장", "role": "claim-3 포함", "x": 2, "y": 76, "tone": "warn"},
          {"id": "met", "label": "두 갈래 지표", "role": "1.0과 2/3", "x": 2, "y": 150, "tone": "muted"},
        ],
        edges: [{"from": "req", "to": "doc"}, {"from": "ans", "to": "met"}],
        pulses: [{ "from": "ans", "to": "met", "kind": "request" as const }],
        highlight: ["ans"],
        zoom: ZOOM,
      },
      takeaway: "**답의 주장** 하나가 근거에 없다",
      narration: "요청 q-732는 두 질문의 근거 d-17·d-04를 찾았지만, 답의 주장 셋 가운데 하나는 어느 근거에도 없다.",
      mentions: ["요청 q-732", "두 질문", "d-17·d-04", "답의 주장"],
    },
    {
      label: "조립",
      title: "고르고 나서 직렬화한다",
      subtitle: "2절 · 문맥 조립",
      diagram: {
        nodes: [
          {"id": "req", "label": "요청 q-732", "role": "두 질문", "x": 2, "y": 2, "tone": "base"},
          {"id": "doc", "label": "d-17·d-04", "role": "1,200토큰", "x": 158, "y": 2, "tone": "base"},
          {"id": "ctx", "label": "최종 문맥", "role": "ID와 경계", "x": 158, "y": 76, "tone": "accent"},
          {"id": "ans", "label": "답의 주장", "role": "claim-3 포함", "x": 2, "y": 76, "tone": "muted"},
        ],
        edges: [{"from": "req", "to": "doc"}, {"from": "doc", "to": "ctx"}, {"from": "ctx", "to": "ans"}],
        pulses: [{ "from": "doc", "to": "ctx", "kind": "payload" as const }],
        highlight: ["ctx"],
        zoom: ZOOM,
      },
      takeaway: "**최종 문맥**에 ID와 경계를 남긴다",
      narration: "근거 예산 2,048토큰 안에서 d-17·d-04를 골라 최종 문맥을 만든다. 문서 ID와 경계를 지켜야 되짚는다.",
      mentions: ["d-17·d-04", "최종 문맥", "ID와 경계"],
    },
    {
      label: "지표",
      title: "문맥과 답을 따로 잰다",
      subtitle: "3절 · 두 지표",
      diagram: {
        nodes: [
          {"id": "ctx", "label": "최종 문맥", "role": "ID와 경계", "x": 158, "y": 76, "tone": "base"},
          {"id": "ans", "label": "답의 주장", "role": "claim-3 포함", "x": 2, "y": 76, "tone": "base"},
          {"id": "met", "label": "두 갈래 지표", "role": "1.0과 2/3", "x": 2, "y": 150, "tone": "accent"},
          {"id": "fail", "label": "첫 실패", "role": "generation", "x": 158, "y": 150, "tone": "muted"},
        ],
        edges: [{"from": "ctx", "to": "ans"}, {"from": "ans", "to": "met"}, {"from": "met", "to": "fail"}],
        pulses: [{ "from": "ans", "to": "met", "kind": "payload" as const }],
        highlight: ["met"],
        zoom: ZOOM,
      },
      takeaway: "**두 갈래 지표**는 서로 다른 질문이다",
      narration: "문맥은 관련 근거를 다 담아 1.0이고, 답은 주장 셋 중 둘만 지지돼 2/3이다. 한 점수로 합치지 않는다.",
      mentions: ["두 갈래 지표"],
    },
    {
      label: "귀속",
      title: "처음 끊긴 곳을 찾는다",
      subtitle: "4절 · 첫 실패",
      diagram: {
        nodes: [
          {"id": "doc", "label": "d-17·d-04", "role": "1,200토큰", "x": 158, "y": 2, "tone": "base"},
          {"id": "ctx", "label": "최종 문맥", "role": "ID와 경계", "x": 158, "y": 76, "tone": "base"},
          {"id": "ans", "label": "답의 주장", "role": "claim-3 포함", "x": 2, "y": 76, "tone": "base"},
          {"id": "met", "label": "두 갈래 지표", "role": "1.0과 2/3", "x": 2, "y": 150, "tone": "muted"},
          {"id": "fail", "label": "첫 실패", "role": "generation", "x": 158, "y": 150, "tone": "accent"},
        ],
        edges: [{"from": "doc", "to": "ctx"}, {"from": "ctx", "to": "ans"}, {"from": "ans", "to": "met"}, {"from": "met", "to": "fail"}],
        pulses: [{ "from": "met", "to": "fail", "kind": "payload" as const }],
        highlight: ["fail"],
        zoom: ZOOM,
      },
      takeaway: "**첫 실패**는 generation에 있다",
      narration: "근거는 후보에도 문맥에도 남았고 답에서만 지지가 끊겼다. 그래서 첫 실패는 generation으로 귀속한다.",
      mentions: ["첫 실패", "generation"],
    },
    {
      label: "대조",
      title: "빼거나 완벽하게 바꿔 본다",
      subtitle: "5절 · ablation",
      diagram: {
        nodes: [
          {"id": "ans", "label": "답의 주장", "role": "claim-3 포함", "x": 2, "y": 76, "tone": "base"},
          {"id": "met", "label": "두 갈래 지표", "role": "1.0과 2/3", "x": 2, "y": 150, "tone": "base"},
          {"id": "fail", "label": "첫 실패", "role": "generation", "x": 158, "y": 150, "tone": "base"},
          {"id": "cmp", "label": "대조 실험", "role": "ablation·oracle", "x": 2, "y": 224, "tone": "accent"},
        ],
        edges: [{"from": "ans", "to": "met"}, {"from": "met", "to": "fail"}],
        pulses: [{ "from": "met", "to": "fail", "kind": "request" as const }],
        highlight: ["cmp"],
        zoom: ZOOM,
      },
      takeaway: "**대조 실험**은 점수와 다른 질문이다",
      narration: "대조 실험은 검색을 뺀 ablation과 완벽한 검색을 넣는 oracle이다. 현재 기여와 남은 여유를 따로 본다.",
      mentions: ["대조 실험"],
    },
    {
      label: "근거",
      title: "수치의 출처를 확인한다",
      subtitle: "6절 · 원 자료",
      diagram: {
        nodes: [
          {"id": "met", "label": "두 갈래 지표", "role": "1.0과 2/3", "x": 2, "y": 150, "tone": "base"},
          {"id": "cmp", "label": "대조 실험", "role": "ablation·oracle", "x": 2, "y": 224, "tone": "base"},
          {"id": "src", "label": "원 자료", "role": "논문·문서", "x": 158, "y": 224, "tone": "accent"},
          {"id": "fail", "label": "첫 실패", "role": "generation", "x": 158, "y": 150, "tone": "muted"},
        ],
        edges: [{"from": "met", "to": "fail"}],
        pulses: [{ "from": "met", "to": "fail", "kind": "request" as const }],
        highlight: ["src"],
        zoom: ZOOM,
      },
      takeaway: "**원 자료**의 조건 밖으로 넓히지 않는다",
      narration: "수치는 원 자료인 논문과 버전 고정 문서에서 가져왔다. 다른 모델과 데이터의 정확도를 보장하지 않는다.",
      mentions: ["원 자료"],
    },
  ],
};
