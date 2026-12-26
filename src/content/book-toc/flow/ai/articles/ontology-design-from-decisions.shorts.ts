// 장면 1 overview, 장면 2 decision, 장면 3 questions, 장면 4 entities, 장면 5 shapes, 장면 6 links, 장면 7 naming, 장면 8 drill, 장면 9 sources-check
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { ontoScenes } from "./onto-head-flow-bd19-21.ts";

// 글 머리 큰 그림: ai/ontology-design-from-decisions. 주인공 "지연 주문"은 장 그림에서 이어받는다. 값은 모두 글에 있다.
const ZOOM = { path: ["4권 만들기", "업무 개체 모델", "거꾸로 설계"], origin: { x: 222, y: 25 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-by-decision",
  tag: "거꾸로 설계",
  question: "개체는 어디서 뽑나?",
  scenes: ontoScenes(ZOOM, [
    {
      add: ["명사 14개", "요구 메모"],
      label: "명사",
      title: "메모에서 명사 열네 개가 나왔다",
      subtitle: "전부 상자로 그리면 결정이 없다",
      takeaway: "**명사 14개**를 그대로 그리지 않는다",
      narration: "지연 주문 요구 메모에서 명사 14개가 나왔지만 전부 개체는 아니다.",
      mentions: ["지연 주문", "명사 14개"],
      notes: ["주문·고객·창고…", "다 상자로 그릴까?"],
    },
    {
      add: ["결정 문장", "대체 발주"],
      label: "결정",
      title: "결정 한 문장을 먼저 쓴다",
      subtitle: "누가, 언제, 보고, 바꾸나",
      takeaway: "**결정 문장**이 설계의 출발이다",
      narration: "구매 담당자의 대체 발주 지시를 결정 문장으로 적고 지금의 40분 일과를 남긴다.",
      mentions: ["결정 문장"],
    },
    {
      add: ["질문 다섯", "답의 모양"],
      label: "질문",
      title: "결정에서 질문 다섯을 뽑는다",
      subtitle: "SO-1042/2가 정답 사례다",
      takeaway: "**질문 다섯**에 답의 모양을 정한다",
      narration: "질문 다섯마다 답의 모양과 정답을 아는 사례를 붙인다.",
      mentions: ["질문 다섯"],
    },
    {
      add: ["개체 후보", "7개"],
      label: "개체",
      title: "답에 행으로 나오는 말만 남긴다",
      subtitle: "식별자, 행위, 답의 행",
      takeaway: "**개체 후보**는 일곱 개다",
      narration: "식별자와 행위와 답의 행을 물어 개체 후보를 거른다.",
      mentions: ["개체 후보"],
    },
    {
      add: ["사건·상태", "속성 판정"],
      label: "판정",
      title: "사건·상태·역할은 질문이 정한다",
      subtitle: "지시는 개체, 입고는 속성",
      takeaway: "**사건·상태**는 셀 일이 있는지 본다",
      narration: "사건·상태·역할은 속성이 여럿인지, 이력을 묻는지로 판정한다.",
      mentions: ["사건·상태"],
    },
    {
      add: ["관계 여덟", "기수·이름"],
      label: "관계",
      title: "선마다 기수와 이름을 정한다",
      subtitle: "할당은 연결 개체",
      takeaway: "**관계 여덟**을 질문이 따라간다",
      narration: "관계 여덟마다 기수와 양쪽 이름을 정하고 따라가는 질문이 없으면 지운다.",
      mentions: ["관계 여덟"],
    },
    {
      add: ["업무 이름", "단위·별칭"],
      label: "이름",
      title: "상속은 아끼고 업무 말로 짓는다",
      subtitle: "leadTimeDays처럼 단위까지",
      takeaway: "**업무 이름**이 도구 설명이 된다",
      narration: "업무 이름과 별칭은 사람과 에이전트가 읽는 글이다.",
      mentions: ["업무 이름"],
    },
    {
      set: { 1: ["검증 실습", "회귀 시험"] },
      label: "실습",
      title: "만들지 않은 사람에게 시킨다",
      subtitle: "에이전트에게도 같은 질문",
      takeaway: "**검증 실습**의 답을 회귀 시험으로 남긴다",
      narration: "검증 실습에서 헤맨 곳을 고치고 질문 묶음을 남긴다.",
      mentions: ["검증 실습"],
    },
    {
      set: { 2: ["확인 범위", "못 본 것 표시"] },
      label: "확인",
      title: "확인한 것과 못 한 것",
      subtitle: "논문 본문은 대조 못 함",
      takeaway: "**확인 범위** 밖은 단정하지 않는다",
      narration: "설계 문서는 열어 읽었고 옛 논문은 노트에 기댄다는 확인 범위를 적는다.",
      mentions: ["확인 범위"],
    },
  ]),
};
