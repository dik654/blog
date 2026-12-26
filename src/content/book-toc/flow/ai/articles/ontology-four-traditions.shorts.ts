// 장면 1 overview, 장면 2 four-writings, 장면 3 triples, 장면 4 property-graph, 장면 5 ops-object, 장면 6 metric-layer, 장면 7 compare, 장면 8 lock-in, 장면 9 sources-check
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { ontoScenes } from "./onto-head-flow-bd19-21.ts";

// 글 머리 큰 그림: ai/ontology-four-traditions. 주인공 "지연 주문"은 장 그림에서 이어받는다. 값은 모두 글에 있다.
const ZOOM = { path: ["4권 만들기", "업무 개체 모델", "네 가지 뜻"], origin: { x: 222, y: 25 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-four-views",
  tag: "네 가지 뜻",
  question: "온톨로지는 무얼 가리키나?",
  scenes: ontoScenes(ZOOM, [
    {
      add: ["한 단어", "온톨로지"],
      label: "한 단어",
      title: "회의에서 네 사람이 다른 것을 떠올렸다",
      subtitle: "같은 말, 다른 물건",
      takeaway: "**한 단어**만 믿고 도구를 고르면 안 된다",
      narration: "지연 주문을 온톨로지라는 한 단어로 풀자고 했지만 가리키는 것이 달랐다.",
      mentions: ["지연 주문", "한 단어"],
      notes: ["회의에서 나온 말", "네 사람의 다른 기대"],
    },
    {
      add: ["네 표기", "같은 라인"],
      label: "네 표기",
      title: "주문 라인 하나를 네 가지로 적는다",
      subtitle: "트리플, 그래프, 객체, 지표",
      takeaway: "**네 표기**는 무엇을 비워 두는지가 다르다",
      narration: "같은 라인을 네 표기로 적으면 고치는 길과 합계의 자리가 갈린다.",
      mentions: ["네 표기"],
    },
    {
      add: ["트리플", "SHACL 검사"],
      label: "트리플",
      title: "합치면 8개가 남고 충돌도 남는다",
      subtitle: "ERP 4개와 구매 6개",
      takeaway: "**트리플**은 합치기가 쉽고 충돌은 조용하다",
      narration: "트리플 둘을 합치면 겹친 것은 줄지만 날짜 둘은 SHACL 검사로만 잡힌다.",
      mentions: ["트리플", "SHACL"],
    },
    {
      add: ["속성 그래프", "선에 수량"],
      label: "그래프",
      title: "선에 수량을 적고 따라간다",
      subtitle: "대체의 대체도 한 줄",
      takeaway: "**속성 그래프**는 경로 질문에 강하다",
      narration: "속성 그래프는 선에 40을 얹고 여러 칸의 대체 사슬을 따라간다.",
      mentions: ["속성 그래프"],
    },
    {
      add: ["업무 객체", "행위와 로그"],
      label: "객체",
      title: "약속 납기 수정 한 번을 비교한다",
      subtitle: "01-15에서 01-30으로",
      takeaway: "**업무 객체**만 행위와 로그를 기본으로 갖는다",
      narration: "업무 객체에서는 행위를 제출하고 누가 왜 고쳤는지 로그가 남는다.",
      mentions: ["업무 객체"],
    },
    {
      add: ["지표 정의", "수량 80·40"],
      label: "지표",
      title: "지표 정의는 숫자의 뜻을 못박는다",
      subtitle: "조인하면 80, 맞는 값 40",
      takeaway: "**지표 정의**는 식을 한 곳에 둔다",
      narration: "지표 정의는 라인을 한 번만 세게 해 80과 40이 갈리지 않게 한다.",
      mentions: ["지표 정의"],
    },
    {
      add: ["층으로", "함께 쓰기"],
      label: "함께",
      title: "네 가지를 층으로 함께 쓴다",
      subtitle: "서로 대체하지 않는다",
      takeaway: "**층으로** 나눠 맡긴다",
      narration: "표, 지표, 객체를 층으로 쌓고 필요할 때 트리플과 그래프를 더한다.",
      mentions: ["층으로"],
    },
    {
      set: { 2: ["종속·낡음", "키 소유"] },
      label: "경고",
      title: "종속과 낡음이라는 경고",
      subtitle: "분석가 의견과 한 사람의 경험",
      takeaway: "**종속·낡음**을 먼저 대비한다",
      narration: "종속·낡음 경고에는 회사가 키를 갖고 변경 영향을 확인하는 것으로 답한다.",
      mentions: ["종속·낡음"],
    },
    {
      set: { 3: ["확인 범위", "못 한 것 표시"] },
      label: "확인",
      title: "실행한 것과 못 한 것",
      subtitle: "OWL 추론과 Neo4j는 안 돌렸다",
      takeaway: "**확인 범위** 밖은 말하지 않는다",
      narration: "숫자는 직접 돌렸고 문서는 요약 도구로 읽었다는 확인 범위를 적는다.",
      mentions: ["확인 범위"],
    },
  ]),
};
