import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { snakeFlow } from "./adapt-ontology-diagrams.ts";

/** 4권 5부 ‘업무 데이터를 개체 모델로 올린다’ 흐름. 권 그림의 5부 칸(C1·R2)의 확대다: zoom.origin이 그 상자 가운데(222, 173)다.
 * 본문 대응: ontology-walkthrough → traditions → design → lift → actions → agent-tools. 주인공 ‘지연 주문’(지어낸 주문 라인 SO-1042/2)은 분홍 원 점. */
const focus = snakeFlow({ path: ["4권 만들기", "업무 개체 모델"], origin: { x: 222, y: 173 } }, [
  ["지연 주문", "SO-1042/2"],
  ["결정 하나", "화면까지"],
  ["네 가지 뜻", "말부터 가르기"],
  ["거꾸로 설계", "질문에서 개체"],
  ["표를 객체로", "키와 관문"],
  ["쓰는 행위", "원 시스템 반영"],
  ["도구로 주기", "에이전트 몫"],
]);

export const BUILD_ONTOLOGY_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-onto",
  tag: "5부 개체 모델",
  question: "지연 주문을 어떻게 처리할까?",
  scenes: [
    {
      label: "출발",
      title: "약속 납기를 못 맞출 주문 라인 하나가 있다",
      subtitle: "부의 흐름: 결정에서 도구까지",
      diagram: focus(0),
      takeaway: "**지연 주문** 하나를 다섯 부 끝까지 끌고 간다",
      narration: "지연 주문은 지어낸 유통사의 주문 라인 SO-1042/2다. 이 한 건을 찾아 대체 발주를 내는 일이 어떤 모델을 요구하는지 따라간다.",
      mentions: ["지연 주문", "SO-1042/2"],
    },
    {
      label: "19장",
      title: "결정 하나를 화면까지 한 번에 따라간다",
      subtitle: "다음 층에서 확대: 19장의 글",
      diagram: focus(1, { 0: "15일 늦음" }),
      takeaway: "**결정 하나**에서 개체와 관계와 행위가 나온다",
      narration: "19장은 결정 하나를 끝까지 따라간다. 구매 담당자의 질문 다섯 개에서 개체와 관계를 뽑고, 손으로 15일 지연을 계산한다.",
      mentions: ["결정 하나"],
    },
    {
      label: "20장",
      title: "같은 주문 라인을 네 가지 방식으로 적는다",
      subtitle: "다음 층에서 확대: 20장의 글",
      diagram: focus(2, { 0: "네 번 적어 봄" }),
      takeaway: "**네 가지 뜻**을 가르면 무엇을 만들지 분명해진다",
      narration: "20장은 온톨로지라는 말의 네 가지 뜻을 가른다. 트리플, 속성 그래프, 업무 객체, 지표 정의가 같은 주문 라인을 어떻게 적는지 견준다.",
      mentions: ["네 가지 뜻"],
    },
    {
      label: "21장",
      title: "결정 문장에서 거꾸로 개체와 키를 정한다",
      subtitle: "다음 층에서 확대: 21장의 글 둘",
      diagram: focus(3, { 0: "질문의 답 행" }),
      takeaway: "**거꾸로 설계**는 질문의 답에서 개체를 뽑는다",
      narration: "21장의 거꾸로 설계는 결정 문장을 질문으로 쪼갠다. 개체를 고른 뒤에는 키가 바뀌어도 편집이 붙어 있도록 식별자와 이력을 정한다.",
      mentions: ["거꾸로 설계"],
    },
    {
      label: "22장",
      title: "표 세 장의 키를 맞춰 객체로 올린다",
      subtitle: "다음 층에서 확대: 22장의 글",
      diagram: focus(4, { 0: "키 셋이 다름" }),
      takeaway: "**표를 객체로** 올릴 때는 관문에 걸린 행을 뺀다",
      narration: "22장은 표를 객체로 올린다. 품번 표기를 맞추고 같은 거래처를 하나로 묶은 뒤, 검사에 걸린 행은 예외 목록으로 보낸다.",
      mentions: ["표를 객체로"],
    },
    {
      label: "23장",
      title: "화면에서 낸 지시가 구매 시스템까지 간다",
      subtitle: "다음 층에서 확대: 23장의 글",
      diagram: focus(5, { 0: "대체 발주 필요" }),
      takeaway: "**쓰는 행위**가 있어야 결정이 실제로 바뀐다",
      narration: "23장에서는 쓰는 행위를 만든다. 원 시스템을 부르는 순서, 실패했을 때 남는 구멍, 누가 누를 수 있는지를 정한다.",
      mentions: ["쓰는 행위"],
    },
    {
      label: "24장",
      title: "에이전트에게는 표 대신 객체와 행위를 준다",
      subtitle: "다음 층에서 확대: 24장의 글",
      diagram: focus(6, { 0: "에이전트에 물음" }),
      takeaway: "**도구로 주기**에서 조회와 제안만 열어 둔다",
      narration: "24장은 객체와 행위를 도구로 주기를 다룬다. 자유 SQL이 취소된 주문까지 끌어오는 모습을 보고, 권한과 승인 자리를 정한다.",
      mentions: ["도구로 주기"],
    },
  ],
};
