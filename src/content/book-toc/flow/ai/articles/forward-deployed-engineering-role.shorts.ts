// 장면 1 overview, 장면 2 origin, 장면 3 duties, 장면 4 neighbors, 장면 5 pair, 장면 6 road, 장면 7 why-now, 장면 8 numbers, 장면 9 critique, 장면 10 sources-check
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/forward-deployed-engineering-role. 장 층(chapter:field-role) "직무의 일" 칸(C1·R0)을 확대한 그림이다.
 * 주인공 "지연 주문"(속이 빈 분홍 원)은 장 그림과 같은 자리(C0·R0)이고 절마다 역할 문구가 바뀐다. 숫자는 모두 본문에 있는 값이다.
 */
const ZOOM = { path: ["현장 적용", "현장의 일", "직무의 일"], origin: { x: 222, y: 25 } } as const;
const AT = [[C[1], R[0]], [C[1], R[1]], [C[0], R[1]]] as const;

function scene(label: string, title: string, subtitle: string, hero: string, boxes: readonly (readonly [string, string])[], takeaway: string, narration: string) {
  const nodes: ShortNode[] = [
    { id: "req", label: "지연 주문", role: hero, x: C[0], y: R[0], tone: "accent" },
    ...boxes.map(([name, role], n): ShortNode => ({ id: `b${n}`, label: name, role, x: AT[n][0], y: AT[n][1], tone: n === boxes.length - 1 ? "accent" : "base" })),
  ];
  const edges = boxes.map((_, n) => ({ from: n === 0 ? "req" : `b${n - 1}`, to: `b${n}` }));
  const text = `${takeaway.replace(/\*\*/g, "")} ${narration}`;
  return {
    label, title, subtitle, takeaway, narration,
    diagram: { nodes, edges, pulses: [{ ...edges[edges.length - 1], kind: "request" as const }], zoom: ZOOM, highlight: boxes.map((_, n) => `b${n}`) },
    mentions: nodes.map((node) => node.label).filter((name) => text.includes(name)),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "fdr-article",
  tag: "직무의 일",
  question: "현장 엔지니어의 일은?",
  scenes: [
    scene("47쪽", "요청서 뒤의 결정을 찾는다", "1절 · 지어낸 예 SO-1042/2", "15일 늦음", [["요청서", "지표 12개"], ["결정 하나", "대체 발주"]], "**지연 주문**은 화면이 아니라 **결정 하나**가 필요하다", "지연 주문 SO-1042의 둘째 줄은 15일 늦는다. 요청서의 지표 12개에서 현장 엔지니어가 찾는 것은 대체 발주라는 결정 하나다."),
    scene("이름", "고객 곁에서 때우던 일이 도구가 된다", "2절 · Palantir의 델타", "고객 곁에서 봄", [["FDE", "고객 사무실"], ["제품 도구", "Foundry로"]], "**FDE**의 수작업이 **제품 도구**의 재료였다", "지연 주문 같은 문제를 고객 곁에서 때우던 FDE의 일을 제품 개발 쪽이 제품 도구로 만들었다는 것이 회고의 설명이다."),
    scene("공고", "공고 세 곳이 겹치는 책임", "3절 · 2026-12-25 열람", "운영에서 풂", [["운영 코드", "고객 환경 안"], ["운영 채택", "업무 영향"], ["환류", "제품 쪽으로"]], "**운영 코드**, **운영 채택**, **환류**가 겹친다", "지연 주문을 운영 코드로 풀고, 운영 채택으로 성공을 재며, 배운 것을 환류하는 것이 공고 세 곳의 공통 책임이다."),
    scene("이웃", "세 질문으로 이웃 직무와 가른다", "4절 · 영업·컨설턴트와 비교", "누가 책임지나", [["운영 코드", "직접 쓰는가"], ["고객 결과", "평가 기준인가"], ["환류", "제품으로 가나"]], "**고객 결과**와 **환류**까지 책임지는지 묻는다", "지연 주문을 두고 누가 운영 코드를 쓰고 고객 결과로 평가받으며 환류까지 하는지를 묻는다."),
    scene("짝", "정하는 사람과 만드는 사람", "5절 · 에코와 델타", "짝이 맡음", [["에코", "문제를 정함"], ["델타", "시제품 배포"]], "**에코**가 정하고 **델타**가 만들어 배포한다", "지연 주문에서 무엇을 풀지는 에코가 정하고, 델타는 빠르게 시제품을 만들어 배포한다. 작은 회사는 한 사람이 둘을 겸한다."),
    scene("환류", "임시 해결이 일반 기능이 된다", "6절 · 자갈길과 고속도로", "임시로 풂", [["임시 해결", "고객 전용"], ["제품팀", "일반화"], ["일반 기능", "여러 고객"]], "**임시 해결**을 **제품팀**이 **일반 기능**으로 바꾼다", "지연 주문을 위해 낸 임시 해결이 제품팀으로 넘어가면 다음 고객도 쓰는 일반 기능이 된다. 넘기는 선이 끊기면 길만 쌓인다."),
    scene("AI", "AI 회사가 이 직무를 늘리는 이유", "7절 · 당사자와 2차 보도", "사람이 가야 풂", [["에이전트", "바꿀 제품 없음"], ["막히는 자리", "권한·합의"]], "**에이전트**는 고객마다 발견이 필요하고 **막히는 자리**가 있다", "지연 주문처럼 고객마다 다른 일은 에이전트에게 시킬 것부터 정해야 한다. 데이터 권한과 합의가 막히는 자리라 사람을 보낸다는 설명이다."),
    scene("숫자", "증가율과 비율은 분모를 먼저 본다", "8절 · 5,230%와 24명", "크기는 따로", [["53.3배", "5,230% 높다"], ["17명 중 4명", "23.5%"]], "**53.3배**도 **17명 중 4명**도 분모를 봐야 한다", "지연 주문과 달리 직무의 크기를 말하는 숫자는 분모를 봐야 한다. 53.3배는 시작이 작았을 수 있고 17명 중 4명은 한 명이 약 6%p다."),
    scene("비판", "환류가 끊기면 컨설팅과 같다", "9절 · 점검 질문 셋", "다음에도 쓰나", [["맞춤 해법", "수천 개 누적"], ["점검 질문", "셋 다 아니오?"]], "**맞춤 해법**만 쌓이면 시간을 파는 일이다", "지연 주문마다 맞춤 해법만 남기면 컨설팅과 다를 게 없다. 이 글이 정리한 점검 질문 셋으로 스스로 확인한다."),
    scene("확인", "확인한 것과 못 한 것을 가른다", "10절 · 열람 범위", "숫자는 가정", [["연 주소", "2026-12-25"], ["못 연 것", "403·영상 원문"]], "**연 주소**와 **못 연 것**을 나눠 적는다", "지연 주문의 숫자는 지어낸 것이다. 직접 연 주소와 못 연 것은 나눠 남긴다."),
  ],
};
