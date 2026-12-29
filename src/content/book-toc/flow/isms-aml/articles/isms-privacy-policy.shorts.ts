// 장면 1 overview, 장면 2 notice-consent-boundary, 장면 3 sharing-cookie-controls, 장면 4 policy-release
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../record-path.ts";

const drawDeliveryPurposeCheck = recordPath([
  ["안내 대조", "보관한 주소", "알린 목적"],
  ["선택 확인", "화면 기록", "광고 거절"],
  ["전송 대조", "받는 곳", "광고 한 건"],
  ["수정 확인", "전송 내역", "배포 보류"],
], {
  path: ["1권 운영 기록", "5장 보관", "안내 대조"], origin: { x: 222, y: 25 },
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "delivery-purpose-check", tag: "안내 대조", question: "배송 주소를 맡기면서 광고에도 동의했을까?",
  scenes: [
    {
      label: "안내 대조", title: "주문서에서 주소를 받았다",
      subtitle: "어디에 쓰겠다고 알렸는지 먼저 찾는다",
      diagram: drawDeliveryPurposeCheck(1, ["주문 한 건", "화면 안내", "배송", "운송장", "배송지"]),
      takeaway: "주문서에는 **배송**에 필요한 주소라고 적혀 있다.",
      narration: "물건을 받을 곳을 주문서에 썼다. 운송장에 주소가 인쇄됐다. 처리방침을 읽으며 그 주소가 또 어디로 가는지 따라가 보자.",
      mentions: ["배송"],
    },
    {
      label: "선택 확인", title: "구매자는 광고를 거절했다",
      subtitle: "배송에 필요한 주소와 선택한 목적을 구분한다",
      diagram: drawDeliveryPurposeCheck(2, ["주문서 3판", "배송 주소", "입력", "선택 광고", "거절"]),
      takeaway: "주소를 **입력**한 구매자는 광고를 거절했다.",
      narration: "주소를 입력하고 주문을 마쳤다. 이 쇼핑몰은 맞춤형 광고에 쓸 식별자를 보내기 전에 구매자가 해당 목적에 동의했는지 따로 확인하기로 했다.",
      mentions: ["입력"],
    },
    {
      label: "전송 대조", title: "거절했는데 광고 요청이 한 건 찍혔다",
      subtitle: "배송지와 광고 식별자가 간 곳을 따로 본다",
      diagram: drawDeliveryPurposeCheck(3, ["실제 전송 기록", "배송 업체", "주소", "광고 업체", "식별자"]),
      takeaway: "**광고 업체**에 간 식별자는 거절한 선택과 맞지 않는다.",
      narration: "배송 업체에는 주소가 갔다. 광고 업체에는 방문자를 알아보는 값이 갔다. 주소를 보내지 않았어도 광고 목적의 전송이 있었으므로 이 사례의 약속을 어겼다.",
      mentions: ["광고 업체"],
    },
    {
      label: "수정 확인", title: "고친 뒤 거절을 다시 시험한다",
      subtitle: "화면과 서버가 같은 선택을 따르는지 살핀다",
      diagram: drawDeliveryPurposeCheck(4, ["거절 후 광고 전송", "수정 전", "한 건", "수정 후", "영 건"]),
      takeaway: "**수정 후**에는 서버에 남은 전송 예약도 확인한다.",
      narration: "기존 전송 기록을 보존하고 새 기능의 배포를 보류한다. 원인을 고친 다음 선택 전과 거절 뒤에 광고 요청이 사라졌는지, 철회한 뒤에도 서버에 예약이 남지 않는지 확인한다.",
      mentions: ["수정 후"],
    },
  ],
};
