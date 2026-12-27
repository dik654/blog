import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { trace } from "./trace.ts";

export const RISK_CHAPTER = {
  id: "review-risk-priority", tag: "6장 위험 평가", question: "어떤 거래부터 살펴볼까?",
  scenes: trace("고객 거래", "출금 한 건", {
    title: "창구로 출금 요청이 들어왔다", subtitle: "누가 어떤 자료를 볼지 정한다",
    compare: ["한 번의 출금 요청", "접수", "고객 창구", "결정", "검토 담당"],
    takeaway: "같은 **고객 거래**도 담당자마다 확인할 내용이 다르다.",
    narration: "창구에서는 고객이 낸 자료를 확인한다. 거래의 배경에 의문이 남는다면 그 자료와 질문을 함께 검토 담당자에게 넘긴다.",
    mentions: ["고객 거래"],
  }, [
    {
      target: "isms-aml/aml-compliance", node: ["담당 구분", "출금 요청", "담당자"],
      title: "남은 질문을 누구에게 넘길까?", subtitle: "맡은 일과 넘길 자료를 정한다",
      compare: ["역할을 나눈 이유", "창구", "자료 확인", "검토 담당", "근거 검토"],
      takeaway: "판단에 필요한 기록을 **담당자**에게 전달한다.",
      narration: "고객이 낸 자료와 창구에서 확인한 사실을 구분해 정리한다. 어느 단계에서 추가 확인을 요청하고 누가 보고 여부를 정하는지 업무 절차에서 찾는다.",
      mentions: ["담당자"],
    },
    {
      target: "isms-aml/aml-rba-deep", node: ["위험 평가", "담당자", "점검 순서"],
      title: "주의를 더 기울일 곳을 고른다", subtitle: "사업 전체에서 위험이 어디에 남았는지 본다",
      compare: ["우선순위를 정할 때", "위험 요인", "상품과 채널", "기존 대책", "실제 효과"],
      takeaway: "위험 요인과 대책의 효과를 함께 보고 **점검 순서**를 정한다.",
      narration: "서비스를 제공하는 방식에 따라 확인이 어려운 지점이 달라진다. 사업자가 미리 평가한 위험을 기준으로 삼되 이번 거래에서 확인한 사실도 따로 살핀다.",
      mentions: ["점검 순서"],
    },
  ], { path: ["2권 거래 검토", "1부 고객", "6장 위험 평가"], origin: { x: 222, y: 25 } }),
} satisfies ShortExplainerSpec;
