// 장면 1 overview, 장면 2 alert-case-decision, 장면 3 report-evidence-confidentiality, 장면 4 str-release
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../record-path.ts";

const drawHanulReviewReasons = recordPath([
  ["인계", "검토할 건", "송금 기록"],
  ["사실", "추가 자료", "다른 이름"],
  ["검토", "고객의 설명", "남은 의문"],
  ["판단", "검토 기록", "판단 근거"],
], {
  path: ["2권 거래 검토", "7장 경보", "보고 검토"], origin: { x: 66, y: 99 },
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hanul-review-reasons", tag: "보고 검토", question: "세 번째 청구서를 받은 뒤에도 남는 질문은 무엇일까?",
  scenes: [
    {
      label: "인계", title: "세 번째 대금의 지급 근거를 찾는다",
      subtitle: "경보가 울린 날에는 두 장만 있었다",
      diagram: drawHanulReviewReasons(1, ["송금 기록", "거래처", "세 곳", "당시 청구서", "두 장"]),
      takeaway: "**당시 청구서**로 확인하지 못한 한 곳이 남았다.",
      narration: "한울무역의 거래처가 늘었다. 전날 담당자가 확인한 자료를 받아서 어떤 지급의 근거를 더 확인해야 하는지 찾는다.",
      mentions: ["당시 청구서"],
    },
    {
      label: "사실", title: "셋째 청구서의 상호를 대조한다",
      subtitle: "송금 내역과 청구서의 이름이 다르다",
      diagram: drawHanulReviewReasons(2, ["셋째 거래", "돈을 받은 곳", "한강상사", "청구한 곳", "솔빛상사"]),
      takeaway: "**한강상사**가 돈을 받았고 솔빛상사가 청구했다.",
      narration: "다음 날 청구서가 한 장 더 왔다. 가상의 두 업체가 서로 다른 이름으로 기록돼 있다. 두 이름이 다르다는 사실만 먼저 적는다.",
      mentions: ["한강상사"],
    },
    {
      label: "검토", title: "대신 받았다는 설명을 검토한다",
      subtitle: "현재 자료로 어디까지 확인할 수 있을까?",
      diagram: drawHanulReviewReasons(3, ["확인한 자료", "고객의 설명", "대리 수령", "약정 근거", "확인 전"]),
      takeaway: "**대리 수령**이 가능한 관계인지 살핀다.",
      narration: "고객은 한강상사가 판매자를 대신해 대금을 받는다고 설명했다. 현재 자료로 그 관계가 확인되는지 살피고, 설명과 맞는 점과 부족한 점을 나눠 적는다.",
      mentions: ["대리 수령"],
    },
    {
      label: "판단", title: "각 판단의 근거와 담당자를 남긴다",
      subtitle: "법에 따른 보고 요건을 검토한다",
      diagram: drawHanulReviewReasons(4, ["검토 기록", "사실", "이름 차이", "검토 결과", "근거와 결정"]),
      takeaway: "확인한 사실과 **판단 근거**를 구분해 남긴다.",
      narration: "보고할 요건에 해당하면 지체 없이 보고한다. 내부에서 누구에게 어떤 자료를 보여 줄 수 있는지도 제한한다. 이 예시는 불일치 하나만으로 결론을 정하지 않는다.",
      mentions: ["판단 근거"],
    },
  ],
};
