// 장면 1 overview, 장면 2 purpose-retention-ledger, 장면 3 deletion-derived-data, 장면 4 lifecycle-release
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../record-path.ts";

const drawRestoredDeliveryAddress = recordPath([
  ["주소 조회", "알린 목적", "처리 내역"],
  ["기한 확인", "보관 이유", "기한 도달"],
  ["사본 확인", "처리 내역", "검색 결과"],
  ["복원 시험", "삭제 기록", "처리 결과"],
], {
  path: ["1권 운영 기록", "5장 보관", "파기 확인"], origin: { x: 222, y: 99 },
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "restored-address", tag: "파기 확인", question: "지운 주소가 복구 뒤에 다시 보이는 이유는 뭘까?",
  scenes: [
    {
      label: "주소 조회", title: "어제 지운 배송지가 다시 나타났다",
      subtitle: "지난주 사본에는 옛 주소가 있었다",
      diagram: drawRestoredDeliveryAddress(1, ["같은 주문", "어제 화면", "주소 없음", "복원한 사본", "주소 있음"]),
      takeaway: "**복원한 사본**에는 삭제 기록이 없었다.",
      narration: "배송이 끝나고 다른 보유 근거도 남지 않은 주소 한 건을 지웠다. 그런데 어제보다 앞선 시점으로 되돌리자 그 주소가 복원됐다.",
      mentions: ["복원한 사본"],
    },
    {
      label: "기한 확인", title: "어느 때까지 보관할 수 있었을까?",
      subtitle: "처음에 알린 목적과 다른 보존 근거를 확인한다",
      diagram: drawRestoredDeliveryAddress(2, ["주소 한 건", "배송 목적", "달성", "다른 근거", "없음"]),
      takeaway: "이 예에서는 **다른 근거**가 없어 주소가 더 필요하지 않다.",
      narration: "배송을 마친 시각과 실제로 보관할 필요가 없어진 시각을 확인한다. 다른 법령이 따로 보존하도록 정한 항목도 있는지 살핀다.",
      mentions: ["다른 근거"],
    },
    {
      label: "사본 확인", title: "주문서와 검색 화면이 다르다",
      subtitle: "한 곳을 지워도 다른 곳에 남을 수 있다",
      diagram: drawRestoredDeliveryAddress(3, ["주소 조회", "주문서", "영 건", "검색 색인", "한 건"]),
      takeaway: "**검색 색인** 한 곳만 남아도 삭제 작업은 끝나지 않았다.",
      narration: "주문서를 조회하면 주소가 사라져 있다. 검색 화면에 남은 예전 주소를 찾으려면 처음부터 주소가 복사된 곳을 기록해 두어야 한다.",
      mentions: ["검색 색인"],
    },
    {
      label: "복원 시험", title: "옛 사본을 격리한 채 열어 본다",
      subtitle: "복원 시점 뒤에 이뤄진 삭제를 반영한다",
      diagram: drawRestoredDeliveryAddress(4, ["주문서와 검색 결과", "반영 전", "한 건", "반영 후", "영 건"]),
      takeaway: "**반영 후** 원래 주소가 검색되지 않는지 다시 확인한다.",
      narration: "복구용 사본을 이용자에게 연결하기 전에 삭제 기록을 적용한다. 주문서와 검색 결과에서 같은 주소가 사라졌는지 함께 확인한다.",
      mentions: ["반영 후"],
    },
  ],
};
