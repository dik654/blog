// 장면 1 retrieval, 장면 2 hybrid-depth, 장면 3 late-interaction, 장면 4 ranking-evaluation
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = {"path": ["4권 만들기", "문서 RAG", "검색 재정렬"], "origin": {"x": 66, "y": 99}} as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-funnel",
  tag: "검색과 재정렬",
  question: "정답은 어디서 빠지나?",
  scenes: [
    {
      label: "넓게 찾기",
      title: "허용 범위에서 후보를 모은다",
      subtitle: "1절 · retrieval",
      diagram: {
        nodes: [
          {"id": "q", "label": "질의 둘", "role": "XR-17B·로그인", "x": 2, "y": 2, "tone": "accent"},
          {"id": "acl", "label": "허용 문서", "role": "tenant-a·공개", "x": 158, "y": 2, "tone": "accent"},
          {"id": "bm", "label": "BM25", "role": "단어 일치", "x": 2, "y": 76, "tone": "muted"},
          {"id": "dn", "label": "dense", "role": "의미 검색", "x": 158, "y": 76, "tone": "muted"},
        ],
        edges: [{"from": "q", "to": "bm"}, {"from": "acl", "to": "dn"}],
        pulses: [{ "from": "acl", "to": "dn", "kind": "request" as const }],
        highlight: ["q", "acl"],
        zoom: ZOOM,
      },
      takeaway: "**허용 문서** 안에서만 후보를 찾는다",
      narration: "질의 둘은 제품 코드 XR-17B와 “로그인이 계속 풀린다”다. 권한이 있는 tenant-a와 공개 문서인 허용 문서만 검색한다.",
      mentions: ["질의 둘", "허용 문서"],
    },
    {
      label: "합치기",
      title: "두 검색의 실패를 메운다",
      subtitle: "2절 · hybrid depth",
      diagram: {
        nodes: [
          {"id": "q", "label": "질의 둘", "role": "XR-17B·로그인", "x": 2, "y": 2, "tone": "base"},
          {"id": "bm", "label": "BM25", "role": "단어 일치", "x": 2, "y": 76, "tone": "accent"},
          {"id": "dn", "label": "dense", "role": "의미 검색", "x": 158, "y": 76, "tone": "accent"},
          {"id": "u", "label": "후보 합집합", "role": "8개·순서 없음", "x": 2, "y": 150, "tone": "accent"},
          {"id": "rr", "label": "재정렬 창", "role": "3개만 읽음", "x": 158, "y": 150, "tone": "base"},
        ],
        edges: [{"from": "q", "to": "bm"}, {"from": "bm", "to": "u"}, {"from": "dn", "to": "u"}, {"from": "u", "to": "rr"}],
        pulses: [{ "from": "q", "to": "bm", "kind": "payload" as const }],
        highlight: ["bm", "dn", "u"],
        zoom: ZOOM,
      },
      takeaway: "**재정렬 창** 밖의 정답은 다시 못 본다",
      narration: "BM25와 dense가 각각 5개씩 내고, 겹친 d1과 d3를 한 번만 세어 후보 합집합 8개가 된다. 재정렬 창은 그보다 좁게 잡는다.",
      mentions: ["BM25", "dense", "후보 합집합", "재정렬 창"],
    },
    {
      label: "다시 읽기",
      title: "토큰 단위로 견준다",
      subtitle: "3절 · late interaction",
      diagram: {
        nodes: [
          {"id": "bm", "label": "BM25", "role": "단어 일치", "x": 2, "y": 76, "tone": "muted"},
          {"id": "u", "label": "후보 합집합", "role": "8개·순서 없음", "x": 2, "y": 150, "tone": "base"},
          {"id": "rr", "label": "재정렬 창", "role": "3개만 읽음", "x": 158, "y": 150, "tone": "base"},
          {"id": "mx", "label": "MaxSim", "role": "0.82+0.75+0.72", "x": 158, "y": 224, "tone": "accent"},
        ],
        edges: [{"from": "bm", "to": "u"}, {"from": "u", "to": "rr"}, {"from": "rr", "to": "mx"}],
        pulses: [{ "from": "rr", "to": "mx", "kind": "payload" as const }],
        highlight: ["mx"],
        zoom: ZOOM,
      },
      takeaway: "**MaxSim**은 토큰마다 최댓값을 더한다",
      narration: "질의 토큰 3개가 문서 토큰에서 고른 최댓값을 더하면 MaxSim이 2.29다. 문서 벡터는 미리 계산해 둔다.",
      mentions: ["MaxSim"],
    },
    {
      label: "재기",
      title: "보이는 상위 결과를 평가한다",
      subtitle: "4절 · 평가 지표",
      diagram: {
        nodes: [
          {"id": "u", "label": "후보 합집합", "role": "8개·순서 없음", "x": 2, "y": 150, "tone": "muted"},
          {"id": "rr", "label": "재정렬 창", "role": "3개만 읽음", "x": 158, "y": 150, "tone": "base"},
          {"id": "mx", "label": "MaxSim", "role": "0.82+0.75+0.72", "x": 158, "y": 224, "tone": "muted"},
          {"id": "ev", "label": "상위 지표", "role": "P@5=0.6", "x": 2, "y": 224, "tone": "accent"},
        ],
        edges: [{"from": "u", "to": "rr"}, {"from": "rr", "to": "mx"}],
        pulses: [{ "from": "rr", "to": "mx", "kind": "request" as const }],
        highlight: ["ev"],
        zoom: ZOOM,
      },
      takeaway: "**상위 지표**는 후보 재현율과 다르다",
      narration: "상위 5개 가운데 정답이 3개면 상위 지표 P@5는 0.6이다. 첫 정답의 위치는 MRR로 따로 본다.",
      mentions: ["상위 지표"],
    },
  ],
};
