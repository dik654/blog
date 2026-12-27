// 장면 1 overview, 장면 2 bearer-weakness, 장면 3 dpop-proof, 장면 4 dpop-replay, 장면 5 mtls, 장면 6 choosing
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../record-path.ts";

const drawIrSender = recordPath([
  ["발급", "조회 허용", "토큰 발급"],
  ["확인 범위", "소지자", "권한 확인"],
  ["요청마다", "공개키", "증명 대조"],
  ["중복 확인", "발급 시각", "번호 확인"],
  ["연결마다", "인증서", "지문 대조"],
  ["운영 조건", "두 방법", "적용 결정"],
], {
  path: ["1권 운영 기록", "2장 접근", "요청자 확인"], origin: { x: 66, y: 99 },
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ir-sender", tag: "요청자 확인", question: "조회 권한을 받은 앱에서 보낸 요청인지 어떻게 확인할까?",
  scenes: [
    {
      label: "발급", title: "주문 조회 권한을 앱에 준다",
      subtitle: "서버가 접근 토큰을 발급한다",
      diagram: drawIrSender(1, ["한 앱이 받은 권한", "허용한 일", "주문 조회", "유효 기간", "60분 가정"]),
      takeaway: "**주문 조회**에 쓸 접근 토큰이 발급됐다.",
      narration: "배송 문의를 처리할 앱에 주문 한 건을 읽을 권한을 줬다. 앱은 주문을 조회할 때 그 권한을 나타내는 토큰을 서버에 제시한다.",
      mentions: ["주문 조회"],
    },
    {
      label: "확인 범위", title: "토큰으로 확인할 수 있는 범위",
      subtitle: "이 앱이 처음에 토큰을 받았을까?",
      diagram: drawIrSender(2, ["소지자 토큰으로 보는 것", "조회 범위", "확인 가능", "앱의 키", "확인 안 함"]),
      takeaway: "소지자 토큰을 쓸 때는 **앱의 키**를 따로 확인하지 않는다.",
      narration: "서버는 토큰이 유효한지와 요청이 허용한 범위 안에 있는지 확인한다. 이 단계에서는 토큰을 제시한 앱과 처음 받은 앱이 같은지 알기 어렵다.",
      mentions: ["앱의 키"],
    },
    {
      label: "요청마다", title: "앱이 이번 요청에 서명한다",
      subtitle: "요청마다 증명을 확인하는 DPoP",
      diagram: drawIrSender(3, ["요청에서 대조할 두 값", "토큰", "공개키 지문", "요청 증명", "서명한 키"]),
      takeaway: "**토큰**에 연결된 키와 증명에 쓰인 키가 맞는지 확인한다.",
      narration: "앱은 자신이 보관하는 개인키로 이번 요청에 대한 증명을 만든다. 서버는 증명의 서명을 검증하고 그 공개키가 토큰에 연결된 키와 같은지 대조한다.",
      mentions: ["토큰"],
    },
    {
      label: "중복 확인", title: "방금 본 증명을 다시 받았다",
      subtitle: "시각과 번호를 함께 확인한다",
      diagram: drawIrSender(4, ["번호를 기록하는 서버 예시", "처음 본 번호", "새로 기록", "이미 본 번호", "거절"]),
      takeaway: "허용 기간 안에 **이미 본 번호**인지 확인한다.",
      narration: "증명이 아직 유효한 시간에 들어와도 같은 증명을 두 번 받아서는 안 되는 서비스가 있다. 이런 서비스에서는 허용 기간 동안 확인한 증명의 번호를 기억한다.",
      mentions: ["이미 본 번호"],
    },
    {
      label: "연결마다", title: "연결을 맺을 때 키를 확인한다",
      subtitle: "클라이언트 인증서를 쓰는 mTLS",
      diagram: drawIrSender(5, ["상호 TLS", "연결할 때", "인증서 확인", "요청할 때", "지문 대조"]),
      takeaway: "**요청할 때**는 연결에 쓴 인증서와 토큰이 맞는지 대조한다.",
      narration: "상호 TLS에서는 연결을 맺는 동안 앱도 인증서를 제시한다. 서버는 요청이 들어올 때 그 연결에서 확인한 인증서와 토큰에 연결된 인증서를 대조한다.",
      mentions: ["요청할 때"],
    },
    {
      label: "운영 조건", title: "누가 키와 인증서를 관리할까?",
      subtitle: "서비스가 확인할 수 있는 지점을 찾는다",
      diagram: drawIrSender(6, ["선택할 때 살필 조건", "DPoP", "요청별 증명", "상호 TLS", "인증서 관리"]),
      takeaway: "**DPoP**와 상호 TLS 모두 앱의 개인키를 보호해야 한다.",
      narration: "요청을 받는 서버가 연결의 인증서를 확인할 수 있는지, 앱이 매번 증명을 만들 수 있는지 살핀다. 어느 방법을 쓰든 인증 수단을 교체하고 잃어버렸을 때 대응할 절차가 필요하다.",
      mentions: ["DPoP"],
    },
  ],
};
