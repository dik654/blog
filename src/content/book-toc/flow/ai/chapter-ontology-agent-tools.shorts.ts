import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { snakeFlow } from "./adapt-ontology-diagrams.ts";

/** 4권 5부 24장 ‘에이전트에게 쥐여 준다’ 흐름. 부 그림의 24장 칸에서 확대한다(origin 222, 247).
 * 본문 대응: ontology-as-agent-tools. */
const focus = snakeFlow({ path: ["4권 만들기", "업무 개체 모델", "도구로 주기"], origin: { x: 222, y: 247 } }, [
  ["지연 주문", "에이전트에 물음"],
  ["도구로 주기", "객체와 행위"],
  ["고객 현장", "6부"],
]);

export const ONTOLOGY_AGENT_TOOLS_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-onto-tools",
  tag: "24장 도구",
  question: "에이전트엔 뭘 줄까?",
  scenes: [
    {
      label: "도입",
      title: "자유 SQL은 취소된 주문도 끌어온다",
      subtitle: "표 대신 객체와 행위",
      diagram: focus(0),
      takeaway: "**지연 주문**을 에이전트에게 물어본다",
      narration: "지연 주문을 묻자 에이전트가 SQL로 두 줄을 돌려준다. 하나는 열흘 전에 취소된 주문이다.",
      mentions: ["지연 주문"],
    },
    {
      label: "24.1",
      title: "조회와 링크 따라가기, 행위 제안을 도구로 연다",
      subtitle: "도구로 주기 글에서 확대",
      diagram: focus(1, { 0: "맞는 줄만 답", 1: "제안만 열기" }),
      takeaway: "**도구로 주기**에서 승인은 사람에게 남긴다",
      narration: "도구로 주기는 이름과 설명, 권한을 정하는 일이다. 에이전트 권한은 사용자 권한 안에 두고, 쓰기는 제안까지만 연다.",
      mentions: ["도구로 주기"],
    },
    {
      label: "다음",
      title: "만든 것을 고객 현장에 올리러 간다",
      subtitle: "다음: 고객 현장",
      diagram: focus(2, { 0: "도구까지 끝남" }),
      takeaway: "다음 칸 **고객 현장**에 결과를 넘긴다",
      narration: "6부의 고객 현장으로 넘어간다. 첫 방문에서 인수인계까지의 12주를 따라간다.",
      mentions: ["고객 현장"],
    },
  ],
};
