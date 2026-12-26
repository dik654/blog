// 본문 대응: retrieval-ranking-funnel #hybrid-depth
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

export const LANES_SHORT: ShortExplainerSpec = {
  id: "funnel-lanes",
  tag: "2절 두 갈래",
  question: "한 검색으로 충분할까?",
  scenes: [
    {
      label: "코드",
      title: "철자가 고정된 질의",
      subtitle: "sparse",
      diagram: {
        nodes: [
          {"id": "code", "label": "XR-17B", "role": "정확한 문자열", "x": 2, "y": 2, "tone": "accent"},
          {"id": "bm", "label": "BM25", "role": "단어 겹침", "x": 2, "y": 76, "tone": "accent"},
          {"id": "para", "label": "로그인 질의", "role": "바꿔 쓴 문장", "x": 158, "y": 2, "tone": "muted"},
        ],
        edges: [{"from": "code", "to": "bm"}],
        pulses: [{ "from": "code", "to": "bm", "kind": "payload" as const }],
        highlight: ["code", "bm"],
      },
      takeaway: "**BM25**가 정확한 문자열에 강하다",
      narration: "흔치 않은 XR-17B는 BM25가 단어 일치로 1위에 놓는다. 의미 벡터는 순위가 밀릴 수 있다.",
      mentions: ["XR-17B", "정확한 문자열", "BM25"],
    },
    {
      label: "표현",
      title: "겹치는 단어가 없는 질의",
      subtitle: "dense",
      diagram: {
        nodes: [
          {"id": "code", "label": "XR-17B", "role": "정확한 문자열", "x": 2, "y": 2, "tone": "muted"},
          {"id": "bm", "label": "BM25", "role": "단어 겹침", "x": 2, "y": 76, "tone": "muted"},
          {"id": "para", "label": "로그인 질의", "role": "바꿔 쓴 문장", "x": 158, "y": 2, "tone": "accent"},
          {"id": "dn", "label": "dense", "role": "의미 거리", "x": 158, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "code", "to": "bm"}, {"from": "para", "to": "dn"}],
        pulses: [{ "from": "para", "to": "dn", "kind": "payload" as const }],
        highlight: ["para", "dn"],
      },
      takeaway: "**dense**가 뜻이 같은 문장을 잇는다",
      narration: "“세션이 조기에 만료된다”와 “로그인 유지 시간이 짧다”는 겹치는 단어가 없다. dense는 뜻으로 잇는다.",
      mentions: ["dense"],
    },
    {
      label: "합침",
      title: "두 목록을 문서 ID로",
      subtitle: "hybrid",
      diagram: {
        nodes: [
          {"id": "code", "label": "XR-17B", "role": "정확한 문자열", "x": 2, "y": 2, "tone": "base"},
          {"id": "para", "label": "로그인 질의", "role": "바꿔 쓴 문장", "x": 158, "y": 2, "tone": "base"},
          {"id": "bm", "label": "BM25", "role": "단어 겹침", "x": 2, "y": 76, "tone": "base"},
          {"id": "dn", "label": "dense", "role": "의미 거리", "x": 158, "y": 76, "tone": "base"},
          {"id": "u", "label": "합집합", "role": "중복 한 번", "x": 2, "y": 150, "tone": "accent"},
        ],
        edges: [{"from": "code", "to": "bm"}, {"from": "para", "to": "dn"}, {"from": "bm", "to": "u"}, {"from": "dn", "to": "u"}],
        pulses: [{ "from": "bm", "to": "u", "kind": "payload" as const }],
        highlight: ["u"],
      },
      takeaway: "**합집합**은 순서가 아직 없다",
      narration: "두 검색의 상위 결과를 문서 ID로 합치면 중복이 한 번만 남는다. 순서는 RRF가 따로 정한다.",
      mentions: ["합집합"],
    },
  ],
};
