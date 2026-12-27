import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../../../../../content/book-toc/flow/isms-aml/record-path.ts";

const drawIrIssuer = recordPath([
  ["발급자", "서명된 토큰", "서명 확인"],
  ["권한", "조회 요청", "범위 안"],
  ["요청자", "앱의 키", "미확인"],
]);

export const BEARER_RANGE: ShortExplainerSpec = {
  id: "ir-issuer", tag: "소지자", question: "누가 발급했는지 알면 누가 보냈는지도 알 수 있을까?",
  scenes: [
    {
      label: "발급자", title: "서버가 발급한 토큰이 맞을까?",
      subtitle: "서명된 접근 토큰의 예",
      diagram: drawIrIssuer(1, ["서명 검증의 범위", "토큰 내용", "변경 확인", "발급자", "신뢰한 곳"]),
      takeaway: "**발급자**의 서명을 먼저 확인한다.",
      narration: "서명을 붙여 발급하는 접근 토큰을 예로 들자. 서비스는 신뢰하는 발급자의 키로 그 서명을 검증하고 발급한 뒤 내용이 바뀌지 않았는지 살핀다.",
      mentions: ["발급자"],
    },
    {
      label: "권한", title: "주문을 읽을 권한이 있을까?",
      subtitle: "요청한 동작을 비교한다",
      diagram: drawIrIssuer(2, ["조회만 허용한 예", "주문 조회", "범위 안", "주문 취소", "범위 밖"]),
      takeaway: "**주문 취소**에는 다른 권한이 필요하다.",
      narration: "발급자와 유효 기간, 대상 서비스를 확인해도 모든 작업이 허용되는 것은 아니다. 서버는 이번 요청이 토큰으로 허용한 일에 들어가는지 확인한다.",
      mentions: ["주문 취소"],
    },
    {
      label: "요청자", title: "지금 요청한 앱의 키도 봤을까?",
      subtitle: "소지자 토큰이 확인하지 않는 것",
      diagram: drawIrIssuer(3, ["서로 다른 두 판단", "발급자 서명", "검증함", "앱의 키", "증명 없음"]),
      takeaway: "**발급자 서명**만으로는 요청한 앱이 어떤 키를 가지고 있는지 알 수 없다.",
      narration: "발급할 때 누가 서명했는지와 이 요청을 보내는 앱이 어떤 키를 쓸 수 있는지는 별개의 질문이다. 후자를 확인하려면 앱이 직접 키를 썼다는 증거가 필요하다.",
      mentions: ["발급자 서명"],
    },
  ],
};

const drawIrRequest = recordPath([
  ["발급", "앱 공개키", "토큰에 연결"],
  ["요청", "이번 조회", "앱이 서명"],
  ["서버 확인", "증명 도착", "관계 확인"],
]);

export const REQUEST_CHECK: ShortExplainerSpec = {
  id: "ir-request", tag: "요청 증명", question: "DPoP를 쓰는 서버는 토큰과 무엇을 맞춰 볼까?",
  scenes: [
    {
      label: "발급", title: "토큰과 앱의 키를 연결한다",
      subtitle: "공개키를 알아볼 짧은 값이 지문이다",
      diagram: drawIrRequest(1, ["발급할 때", "앱", "공개키 제시", "발급 서버", "지문 연결"]),
      takeaway: "**발급 서버**는 공개키의 지문을 토큰과 연결한다.",
      narration: "발급 서버가 앱의 증명을 확인했다. 나중에 다른 서버도 어느 공개키와 연결된 토큰인지 확인할 수 있게 지문을 남긴다. 앱의 개인키는 앱 쪽에 보관한다.",
      mentions: ["발급 서버"],
    },
    {
      label: "요청", title: "이번 주문 조회에 맞는 증명을 보낸다",
      subtitle: "앱이 요청의 내용과 토큰을 연결한다",
      diagram: drawIrRequest(2, ["주문을 읽는 요청", "요청 방식", "조회", "요청 대상", "주문 한 건"]),
      takeaway: "증명에는 **요청 방식**도 담긴다.",
      narration: "앱은 요청할 주소와 방식, 시각과 새 번호를 포함해 증명을 만든다. 보호된 자료를 요청할 때는 함께 제시하는 접근 토큰을 확인할 값도 넣고 앱의 키로 서명한다.",
      mentions: ["요청 방식"],
    },
    {
      label: "서버 확인", title: "검증한 키가 발급 기록과 맞는지 본다",
      subtitle: "서버는 요청과 증명을 함께 확인한다",
      diagram: drawIrRequest(3, ["요청을 받은 서버", "서명한 키", "지문 일치", "대상과 방식", "요청과 일치"]),
      takeaway: "**서명한 키**가 맞아도 이번 요청과 증명의 관계를 확인해야 한다.",
      narration: "서버는 서명 검증에 쓴 키와 토큰의 연결을 확인한다. 실제 요청의 주소와 방식, 함께 온 접근 토큰이 증명과 맞는지 대조하고 시간과 중복 여부도 살핀다.",
      mentions: ["서명한 키"],
    },
  ],
};

const drawIrDuplicate = recordPath([
  ["허용 시간", "서버의 정책", "60초 가정"],
  ["기록", "초당 200건", "번호 보관"],
  ["필요한 수", "60초 동안", "1만 2천 개"],
]);

export const PROOF_WINDOW: ShortExplainerSpec = {
  id: "ir-duplicate", tag: "중복 확인", question: "확인한 증명 번호를 얼마 동안 기억할까?",
  scenes: [
    {
      label: "허용 시간", title: "서버에서 허용할 시간을 정한다",
      subtitle: "이 예에서는 60초로 잡는다",
      diagram: drawIrDuplicate(1, ["서로 다른 유효 기간", "접근 토큰", "60분 예시", "요청 증명", "60초 예시"]),
      takeaway: "**요청 증명**의 유효 시간을 따로 둔다.",
      narration: "토큰이 유효한 시간과 이번 요청을 위해 만든 증명이 유효한 시간은 다르다. 계산을 위해 서버가 한 증명을 받아들일 수 있는 전체 시간을 60초로 놓는다.",
      mentions: ["요청 증명"],
    },
    {
      label: "기록", title: "새 번호를 매초 200개씩 기록한다",
      subtitle: "한 번 쓴 증명을 구별하는 예",
      diagram: drawIrDuplicate(2, ["유효한 번호를 모으면", "1초", "200개", "10초", "2천 개"]),
      takeaway: "같은 속도로 **10초** 동안 2천 개가 들어온다.",
      narration: "새로운 증명이 초당 200건씩 도착한다고 하자. 서버는 앞서 확인한 번호와 같은지 살피고 새 번호를 기억한다. 아직 유효한 번호는 그 사이에 버리지 않는다.",
      mentions: ["10초"],
    },
    {
      label: "필요한 수", title: "한 번에 기억하는 번호는 몇 개일까?",
      subtitle: "초당 200개가 60초간 쌓인다",
      diagram: drawIrDuplicate(3, ["보관할 번호 수", "30초", "6천 개", "60초", "1만 2천 개"]),
      takeaway: "**60초** 동안 새 번호가 1만 2천 개 쌓인다.",
      narration: "200에 60을 곱하면 1만 2천이다. 이는 요청 속도와 유효 시간이 일정하다고 가정한 수치다. 실제 메모리를 구할 때는 번호 하나의 크기와 저장에 드는 부가 공간도 봐야 한다.",
      mentions: ["60초"],
    },
  ],
};

const drawIrOperations = recordPath([
  ["요청 확인", "앱의 서명", "요청마다"],
  ["연결 확인", "인증서", "연결마다"],
  ["공통 관리", "열쇠 보관", "교체 계획"],
]);

export const OPERATIONS_CHECK: ShortExplainerSpec = {
  id: "ir-operations", tag: "선택 기준", question: "어느 지점에서 앱의 키를 확인할 수 있을까?",
  scenes: [
    {
      label: "요청 확인", title: "요청 단위로 증명을 받는 경우",
      subtitle: "앱과 서버가 나누어 맡는 일",
      diagram: drawIrOperations(1, ["DPoP를 쓰면", "앱", "요청에 서명", "서버", "증명 확인"]),
      takeaway: "**앱**이 매번 증명을 만들 수 있는지 살핀다.",
      narration: "앱이 보관하는 키로 요청에 서명할 수 있어야 한다. 서버는 요청과 증명을 함께 확인하고 같은 증명을 다시 받았을 때 어떻게 처리할지 정한다.",
      mentions: ["앱"],
    },
    {
      label: "연결 확인", title: "연결을 맺는 곳에서 인증서를 보는 경우",
      subtitle: "인증서를 확인한 곳과 자료를 주는 곳",
      diagram: drawIrOperations(2, ["상호 TLS를 쓰면", "연결 지점", "인증서 확인", "자료 서버", "토큰과 대조"]),
      takeaway: "**자료 서버**까지 인증서 정보가 믿을 수 있게 전달돼야 한다.",
      narration: "연결을 맺은 서버와 자료를 꺼내는 서버가 다를 수 있다. 이때 인증서 정보를 어떻게 신뢰할 수 있게 전달할지, 만료된 인증서는 누가 바꿀지도 확인한다.",
      mentions: ["자료 서버"],
    },
    {
      label: "공통 관리", title: "둘 다 개인키를 안전하게 보관한다",
      subtitle: "키를 잃어버린 경우도 준비한다",
      diagram: drawIrOperations(3, ["키 관리 기록", "평소", "보관과 교체", "분실 신고", "사용 중지"]),
      takeaway: "**분실 신고**가 들어오면 중지할 키와 관련 토큰을 찾을 수 있어야 한다.",
      narration: "발급한 토큰과 키를 연결해 관리하면 어떤 키에 문제가 생겼을 때 영향 범위를 찾기 쉽다. 해당 키의 사용을 중단하고 새 키를 등록하는 절차도 준비한다.",
      mentions: ["분실 신고"],
    },
  ],
};
