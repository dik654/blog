import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../../../../../content/book-toc/flow/isms-aml/record-path.ts";

const drawDeliveryPurposeCheckRoutes = recordPath([
  ["입력", "배송지", "주소 한 건"],
  ["전달", "운송장", "배송 업체"],
  ["보관", "배송 완료", "기간 확인"],
]);

export const FIRST_LOOK: ShortExplainerSpec = {
  id: "delivery-purpose-check-routes", tag: "주소의 쓰임", question: "주문 한 건에서 어떤 기록을 찾아야 할까?",
  scenes: [
    {
      label: "입력", title: "구매자가 남긴 주소에서 출발한다",
      subtitle: "주문 번호를 기준으로 기록을 연결한다",
      diagram: drawDeliveryPurposeCheckRoutes(1, ["주문서", "필요한 항목", "주소", "알린 목적", "배송"]),
      takeaway: "이 **주소**를 받을 때 어떤 안내가 보였는지 찾는다.",
      narration: "시험 주문의 주소가 어떤 항목에 들어갔는지 확인한다. 그 항목을 받던 화면과 당시의 처리방침을 함께 보관한다.",
      mentions: ["주소"],
    },
    {
      label: "전달", title: "주소를 받은 곳을 따라간다",
      subtitle: "주문을 보낸 곳과 물건을 나를 곳을 잇는다",
      diagram: drawDeliveryPurposeCheckRoutes(2, ["전달 범위", "받는 곳", "배송 업체", "맡긴 일", "배달"]),
      takeaway: "**배송 업체**가 주소로 실제로 한 일을 확인한다.",
      narration: "택배를 맡긴 계약에 어떤 일을 하라고 적었는지 읽는다. 받은 주소를 그 일에만 쓰는지도 확인한다.",
      mentions: ["배송 업체"],
    },
    {
      label: "보관", title: "배송이 끝난 다음을 본다",
      subtitle: "보관할 근거와 기간을 따로 찾는다",
      diagram: drawDeliveryPurposeCheckRoutes(3, ["남은 주소", "배송 목적", "완료", "다른 근거", "확인 중"]),
      takeaway: "**배송 목적**을 이룬 시점에서 남은 사본을 살핀다.",
      narration: "물건이 도착했다. 다른 근거로 일부 정보를 더 보관해야 하는지, 삭제한다면 복구용 사본에서는 어떻게 처리할지 다음 글에서 살핀다.",
      mentions: ["배송 목적"],
    },
  ],
};

const drawDeliveryPurposeCheckVersions = recordPath([
  ["첫 화면", "분석 제안", "분석 동의"],
  ["새 화면", "광고 추가", "별도 질문"],
  ["거절", "광고 선택", "저장 결과"],
]);

export const CHOICES: ShortExplainerSpec = {
  id: "delivery-purpose-check-versions", tag: "선택 기록", question: "옛 화면의 동의는 무엇을 뜻했을까?",
  scenes: [
    {
      label: "첫 화면", title: "첫 화면에는 이용 분석만 보였다",
      subtitle: "분석에 동의한 시점과 문구를 남긴다",
      diagram: drawDeliveryPurposeCheckVersions(1, ["처음 선택", "화면", "1판", "분석", "동의"]),
      takeaway: "**1판**에서 한 선택은 당시 보인 목적에 연결한다.",
      narration: "가게가 방문자가 어느 화면에서 주문을 그만두는지 살피려 한다. 이용자는 이 분석에 동의했다.",
      mentions: ["1판"],
    },
    {
      label: "새 화면", title: "세 번째 판에 광고 항목이 생겼다",
      subtitle: "두 문구에서 달라진 목적을 찾는다",
      diagram: drawDeliveryPurposeCheckVersions(2, ["새로 묻는 항목", "분석", "유지", "광고", "아직 미선택"]),
      takeaway: "**분석**을 허용한 기록에 광고가 빠져 있다.",
      narration: "두 번째 판에서 오자를 고쳤다. 세 번째 판에는 맞춤형 광고가 생겼다. 화면의 판만 바꿔 과거의 분석 동의를 새 광고 목적에 쓸 수는 없다.",
      mentions: ["분석"],
    },
    {
      label: "거절", title: "거절한 시점까지 기록한다",
      subtitle: "화면과 서버가 같은 판을 가리킨다",
      diagram: drawDeliveryPurposeCheckVersions(3, ["광고 선택", "화면 3판", "거절", "서버 3판", "거절"]),
      takeaway: "서버가 받은 **거절** 기록에는 광고라는 목적이 남아야 한다.",
      narration: "광고를 거절하고도 주문할 수 있었다. 그 선택이 어느 화면에서 어느 시각에 이루어졌는지 기록하면 나중에 오류를 재현할 수 있다.",
      mentions: ["거절"],
    },
  ],
};

const drawDeliveryPurposeCheckDestinations = recordPath([
  ["지시", "배송 요청", "운송장"],
  ["추가 이용", "업체 제안", "자체 판촉"],
  ["판단", "새 용도", "이용 보류"],
]);

export const RECIPIENTS: ShortExplainerSpec = {
  id: "delivery-purpose-check-destinations", tag: "받는 곳", question: "누가 주소를 쓸 목적을 정했을까?",
  scenes: [
    {
      label: "지시", title: "쇼핑몰이 배송을 맡겼다",
      subtitle: "요청한 일과 실제 이용을 대조한다",
      diagram: drawDeliveryPurposeCheckDestinations(1, ["배송 위탁", "쇼핑몰 지시", "물건 배달", "업체 이용", "물건 배달"]),
      takeaway: "배송 업체가 **쇼핑몰 지시**에 따라 배달한다.",
      narration: "쇼핑몰은 주문을 받은 뒤 배송을 맡긴다. 이때 계약에 정한 업무와 재위탁 여부, 관리와 감독 기록을 살핀다.",
      mentions: ["쇼핑몰 지시"],
    },
    {
      label: "추가 이용", title: "업체가 판촉에 쓰고 싶어 한다",
      subtitle: "주소를 쓸 목적이 하나 더 생긴다",
      diagram: drawDeliveryPurposeCheckDestinations(2, ["두 가지 용도", "맡긴 일", "배송", "새 용도", "자체 판촉"]),
      takeaway: "**자체 판촉**은 업체가 따로 정한 목적이다.",
      narration: "업체가 자사의 우편 광고를 보내자고 한다. 배송을 위해 맺은 계약만으로 그 용도까지 허용했다고 볼 수 없다.",
      mentions: ["자체 판촉"],
    },
    {
      label: "판단", title: "추가 이용은 검토를 마칠 때까지 멈춘다",
      subtitle: "제공 근거와 안내할 내용을 다시 살핀다",
      diagram: drawDeliveryPurposeCheckDestinations(3, ["목적별 판단", "배송", "계약 확인", "자체 판촉", "이용 보류"]),
      takeaway: "**이용 보류**를 실제 전송 설정에도 반영한다.",
      narration: "누가 이용의 목적과 방법을 정하는지 확인하고 제공에 해당하는지 다시 판단한다. 필요한 근거와 안내를 확인할 때까지 판촉용으로 연결하지 않는다.",
      mentions: ["이용 보류"],
    },
  ],
};

const drawDeliveryPurposeCheckWithdraw = recordPath([
  ["철회", "허용 중", "오후 두 시"],
  ["예약", "전송 대기", "한 건 남음"],
  ["재검사", "예약 수정", "영 건 확인"],
]);

export const RECONCILE: ShortExplainerSpec = {
  id: "delivery-purpose-check-withdraw", tag: "철회 시험", question: "광고를 철회한 뒤에도 전송이 남았을까?",
  scenes: [
    {
      label: "철회", title: "오후 두 시에 철회했다",
      subtitle: "시험 주문의 선택을 바꾼다",
      diagram: drawDeliveryPurposeCheckWithdraw(1, ["기준 시각", "철회 요청", "두 시", "서버 접수", "두 시"]),
      takeaway: "**서버 접수** 시각을 확인하고 이후의 기록을 살핀다.",
      narration: "광고를 허용한 시험 계정에서 오후 두 시에 철회한다. 서버가 그 요청을 받은 기록으로 시간을 맞춘다.",
      mentions: ["서버 접수"],
    },
    {
      label: "예약", title: "두 시 오 분에 예약이 실행됐다",
      subtitle: "브라우저를 닫은 뒤의 전송도 검사한다",
      diagram: drawDeliveryPurposeCheckWithdraw(2, ["광고 전송 건수", "브라우저", "영 건", "예약 작업", "한 건"]),
      takeaway: "**예약 작업**이 예전 선택을 읽었다.",
      narration: "브라우저에는 새 광고 요청이 없다. 하지만 서버의 예약 작업이 예전 허용 기록을 읽고 한 건을 보냈다. 이 상태로 기능을 내보낼 수 없다.",
      mentions: ["예약 작업"],
    },
    {
      label: "재검사", title: "같은 순서로 다시 시험한다",
      subtitle: "수정 전후의 예약 처리 결과를 비교한다",
      diagram: drawDeliveryPurposeCheckWithdraw(3, ["철회한 목적", "즉시 전송", "영 건", "예약 전송", "영 건"]),
      takeaway: "**예약 전송**까지 멈췄는지 확인한 기록을 남긴다.",
      narration: "예약을 실행하는 순간에도 최신 선택을 확인하도록 고친다. 같은 시험을 반복해 두 경로의 전송이 모두 멈췄는지 살핀다.",
      mentions: ["예약 전송"],
    },
  ],
};
