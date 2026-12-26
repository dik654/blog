// 장면 1 overview, 장면 2 grain, 장면 3 keys, 장면 4 columns, 장면 5 five, 장면 6 trust, 장면 7 access, 장면 8 least, 장면 9 mask, 장면 10 limits, 장면 11 sources-check
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/field-data-discovery-and-access. 장 층(chapter:field-twelve-weeks) "표 읽기" 칸을 확대한 그림이다. 표의 값은 지어낸 가정이고 일치율은 가상 파일에서 센 값이다.
 * 주인공 "지연 주문"(속이 빈 분홍 원)은 장 그림과 같은 자리(C0·R0)이고 절마다 역할 문구가 바뀐다. 숫자는 모두 본문에 있는 값이다.
 */
const ZOOM = { path: ["현장 적용", "낯선 데이터", "표 읽기"], origin: { x: 222, y: 25 } } as const;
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
  id: "fdd-article",
  tag: "표 읽기",
  question: "어느 열을 믿을까?",
  scenes: [
    scene("표 두 장", "계정 전에 파일 두 개가 온다", "1절 · 첫 월요일", "지연 후보", [["받은 표", "라인·발주"], ["12영업일", "계정 대기"]], "**받은 표**로 **12영업일**을 먼저 쓴다", "지연 주문을 가릴 계정은 아직 없다. 받은 표 두 장으로 12영업일의 대기 시간을 쓴다."),
    scene("낟알", "한 행이 무엇인지부터 센다", "2절 · 1,500행", "발주 연결", [["낟알", "변경 기록"], ["최신 행만", "1,476건"]], "**낟알**이 변경 기록이라 **최신 행만** 남긴다", "지연 주문에 붙는 발주는 낟알이 변경 기록이라 최신 행만 남겨야 한 번씩 센다."),
    scene("일치율", "방향을 붙여 잇는 비율을 잰다", "3절 · 93.8%와 49.1%", "라인 ↔ 발주", [["발주 쪽", "93.8%"], ["라인 쪽", "49.1%"]], "**발주 쪽**과 **라인 쪽**은 분모가 다르다", "지연 주문 라인과 발주를 이으면 발주 쪽은 93.8%, 라인 쪽은 49.1%다. 둘은 모순이 아니다."),
    scene("양 끝", "날짜 열의 끝값을 연다", "4절 · 열 분포", "날짜 비교", [["9999-12-31", "83행"], ["날짜 없음", "따로 표시"]], "**9999-12-31**은 **날짜 없음**이다", "지연 주문 판정 전에 날짜 끝을 본다. 9999-12-31은 날짜 없음으로 표시해야 거짓 지연이 없다."),
    scene("대조", "아는 다섯 건과 맞춰 본다", "5절 · 4/5 일치", "아는 답", [["서 대리", "5건"], ["전화 날짜", "표에 없음"]], "**서 대리** 답과 어긋난 건은 **전화 날짜**다", "지연 주문을 아는 서 대리의 답과 맞춘다. 어긋난 한 건은 시스템에 없는 전화 날짜 때문이다."),
    scene("판정", "믿을 열과 의심 열을 가른다", "6절 · 판정표", "판정 근거", [["po.eta", "의심 열"], ["출처 표시", "함께 보임"]], "**po.eta**는 의심이라 **출처 표시**와 쓴다", "지연 주문의 핵심 열 po.eta는 의심이다. 버리지 않고 출처 표시를 붙여 쓴다."),
    scene("요청", "요청서 한 장으로 협상한다", "7절 · 접근", "정식 접근", [["데이터 팀", "허락 필요"], ["요청서 한 장", "열 19개"]], "**요청서 한 장**으로 **데이터 팀**과 협상한다", "지연 주문을 매일 보려면 데이터 팀의 허락이 필요해 요청서 한 장에 열을 좁혀 적는다."),
    scene("권한", "읽기만, 필요한 열만 연다", "8절 · 최소 권한", "읽기 모델", [["열 단위 권한", "필요한 것만"], ["읽기 전용", "쓰기 거절"]], "**열 단위 권한**과 **읽기 전용**으로 연다", "지연 주문 목록은 읽기만 하면 되므로 열 단위 권한과 읽기 전용 연결로 만든다."),
    scene("가림", "받은 파일의 이름을 지운다", "9절 · 개인정보", "남은 이름", [["비고 열", "통째 삭제"], ["키 토큰", "묶을 때"]], "**비고 열**은 지우고 **키 토큰**을 쓴다", "지연 주문 파일에도 이름이 남는다. 비고 열은 지우고 묶어야 하는 값은 키 토큰으로 바꾼다."),
    scene("보안 안", "망이 막히면 준비가 달라진다", "10절 · 고객 환경", "고객 망", [["반입 묶음", "도구·패키지"], ["망의 질문", "첫 제약"]], "**반입 묶음**과 **망의 질문**을 첫날 챙긴다", "지연 주문 도구를 고객 망 안에서 돌리려면 반입 묶음과 망의 질문이 필요하다."),
    scene("확인", "지어낸 값과 읽은 글을 가른다", "11절 · 확인 범위", "가정의 예", [["읽은 글", "2026-12-25"], ["실행한 코드", "출력 확인"]], "**읽은 글**과 **실행한 코드**를 가른다", "지연 주문의 표 값은 지어낸 것이다. 읽은 글과 실행한 코드가 확인한 범위다."),
  ],
};
