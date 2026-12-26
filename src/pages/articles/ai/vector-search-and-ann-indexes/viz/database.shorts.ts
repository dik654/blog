// 본문 대응: vector-search-and-ann-indexes #vector-database-and-index
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

export const DATABASE_SHORT: ShortExplainerSpec = {
  id: "ann-database",
  tag: "5절 저장과 색인",
  question: "무엇이 검색을 정하나?",
  scenes: [
    {
      label: "책임",
      title: "저장 시스템과 비교 방법은 다르다",
      subtitle: "database와 index",
      diagram: {
        nodes: [
          {"id": "db", "label": "벡터 DB", "role": "저장과 필터", "x": 2, "y": 2, "tone": "accent"},
          {"id": "ix", "label": "색인", "role": "비교 방식", "x": 158, "y": 2, "tone": "muted"},
          {"id": "v", "label": "IVF", "role": "10개 구역만", "x": 158, "y": 76, "tone": "muted"},
        ],
        edges: [{"from": "db", "to": "ix"}, {"from": "ix", "to": "v"}],
        pulses: [{ "from": "ix", "to": "v", "kind": "request" as const }],
        highlight: ["db"],
      },
      takeaway: "**벡터 DB**를 골라도 검색 비용은 안 정해진다",
      narration: "벡터 DB는 저장, 메타데이터, 갱신, 필터, 영속성을 맡는다. 비교 방식은 색인이 정한다.",
      mentions: ["벡터 DB", "색인", "비교 방식"],
    },
    {
      label: "색인",
      title: "후보를 어떻게 줄일지 정한다",
      subtitle: "자료구조",
      diagram: {
        nodes: [
          {"id": "db", "label": "벡터 DB", "role": "저장과 필터", "x": 2, "y": 2, "tone": "base"},
          {"id": "ix", "label": "색인", "role": "비교 방식", "x": 158, "y": 2, "tone": "accent"},
          {"id": "v", "label": "IVF", "role": "10개 구역만", "x": 158, "y": 76, "tone": "base"},
        ],
        edges: [{"from": "db", "to": "ix"}, {"from": "ix", "to": "v"}],
        pulses: [{ "from": "db", "to": "ix", "kind": "payload" as const }],
        highlight: ["ix"],
      },
      takeaway: "**색인**은 IVF나 압축 같은 비교 방법이다",
      narration: "색인은 전수 비교, IVF, 압축처럼 후보와 거리 계산을 줄이는 법을 맡는다.",
      mentions: ["색인", "IVF"],
    },
    {
      label: "구역",
      title: "가까운 구역만 연다",
      subtitle: "IVF",
      diagram: {
        nodes: [
          {"id": "db", "label": "벡터 DB", "role": "저장과 필터", "x": 2, "y": 2, "tone": "base"},
          {"id": "ix", "label": "색인", "role": "비교 방식", "x": 158, "y": 2, "tone": "base"},
          {"id": "v", "label": "IVF", "role": "10개 구역만", "x": 158, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "db", "to": "ix"}, {"from": "ix", "to": "v"}],
        pulses: [{ "from": "ix", "to": "v", "kind": "payload" as const }],
        highlight: ["v"],
      },
      takeaway: "**IVF**는 100만 회를 11,000회로 줄인다",
      narration: "IVF는 중심 1,000회와 구역 10개의 문서 10,000회, 합쳐 11,000회만 비교한다. 약 90.9분의 1이다.",
      mentions: ["IVF"],
    },
    {
      label: "압축",
      title: "원본 대신 번호를 저장한다",
      subtitle: "PQ",
      diagram: {
        nodes: [
          {"id": "db", "label": "벡터 DB", "role": "저장과 필터", "x": 2, "y": 2, "tone": "base"},
          {"id": "ix", "label": "색인", "role": "비교 방식", "x": 158, "y": 2, "tone": "base"},
          {"id": "v", "label": "IVF", "role": "10개 구역만", "x": 158, "y": 76, "tone": "base"},
          {"id": "p", "label": "PQ", "role": "8바이트 코드", "x": 2, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "db", "to": "ix"}, {"from": "ix", "to": "v"}, {"from": "v", "to": "p"}],
        pulses: [{ "from": "v", "to": "p", "kind": "payload" as const }],
        highlight: ["p"],
      },
      takeaway: "**PQ**는 조회표로 거리를 근사한다",
      narration: "PQ는 원본 3,072바이트 대신 중심 번호 8개를 저장하고, 검색 때 조회표를 읽어 더한다.",
      mentions: ["PQ"],
    },
  ],
};
