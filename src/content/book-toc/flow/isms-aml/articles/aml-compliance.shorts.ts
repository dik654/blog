// 장면 1 overview, 장면 2 aml-control-system, 장면 3 cdd-monitor-str, 장면 4 aml-release
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../record-path.ts";

const drawHanulCaseHandoff = recordPath([
  ["접수", "출금 요청", "자료 확인"],
  ["담당 구분", "고객 자료", "담당자"],
  ["판단", "새 거래처", "검토 기록"],
  ["검증", "검토 기록", "책임 확인"],
], {
  path: ["2권 거래 검토", "6장 위험 평가", "담당 구분"], origin: { x: 222, y: 25 },
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hanul-case-handoff", tag: "담당 구분", question: "출금 한 건에 관해 남은 질문을 누구에게 넘길까?",
  scenes: [
    {
      label: "접수", title: "한울무역이 거래 대금을 보낸다",
      subtitle: "창구에서 들은 목적과 거래 내역을 적는다",
      diagram: drawHanulCaseHandoff(1, ["창구 직원의 기록", "고객 설명", "매입 대금", "받는 곳", "거래처 세 곳"]),
      takeaway: "**거래처 세 곳**에 보낼 대금이라는 설명을 들었다.",
      narration: "예시 회사인 한울무역이 대금을 지급하려고 한다. 창구 직원은 회사가 제출한 자료와 고객이 설명한 내용을 구별해 기록한다.",
      mentions: ["거래처 세 곳"],
    },
    {
      label: "담당 구분", title: "기록과 맞지 않는 부분을 찾는다",
      subtitle: "창구에서 검토 담당자에게 자료를 넘긴다",
      diagram: drawHanulCaseHandoff(2, ["확인할 내용", "창구 직원", "고객과 목적", "검토 담당", "달라진 점"]),
      takeaway: "**검토 담당** 직원이 이전 거래와 다른 부분을 확인한다.",
      narration: "지난달까지와 달리 처음 거래하는 업체가 늘었다. 창구에서는 기존 고객 정보와 새 자료를 남기고, 검토 담당자에게 무엇을 확인해야 하는지 알린다.",
      mentions: ["검토 담당"],
    },
    {
      label: "판단", title: "설명을 확인할 자료가 있을까?",
      subtitle: "거래 상대와 청구서를 나란히 놓는다",
      diagram: drawHanulCaseHandoff(3, ["확인한 자료", "거래 기록", "세 곳", "청구서", "두 곳"]),
      takeaway: "**청구서** 두 장만으로는 한 곳의 거래를 설명하기 어렵다.",
      narration: "거래처 한 곳의 지급 근거가 확인되지 않았다. 다른 자료가 있는지 검토한다. 확인한 사실과 남은 의문을 권한 있는 담당자에게 전달한다.",
      mentions: ["청구서"],
    },
    {
      label: "검증", title: "결정의 근거를 다시 찾는다",
      subtitle: "누가 어떤 자료를 보고 판단했는지 확인한다",
      diagram: drawHanulCaseHandoff(4, ["서로 다른 일", "보고 책임자", "보고 판단", "독립 점검", "기록 대조"]),
      takeaway: "**보고 판단**을 내린 시점에 어떤 자료가 있었는지 확인한다.",
      narration: "검토한 사람이 결론과 이유를 기록한다. 별도 점검 담당자는 그 시점에 볼 수 있던 자료를 바탕으로 어떤 과정을 거쳤는지 다시 따라간다.",
      mentions: ["보고 판단"],
    },
  ],
};
