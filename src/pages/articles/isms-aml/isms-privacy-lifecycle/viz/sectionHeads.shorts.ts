import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../../../../../content/book-toc/flow/isms-aml/record-path.ts";

const drawRestoredDeliveryAddressLocations = recordPath([
  ["입력", "주소 입력", "원본 저장"],
  ["검색", "복사 전", "색인 갱신"],
  ["파기", "원본 제거", "색인 대조"],
]);

export const FIRST_LOOK: ShortExplainerSpec = {
  id: "restored-address-locations", tag: "주소의 사본", question: "하나를 지웠는데 왜 한 건이 더 남았을까?",
  scenes: [
    {
      label: "입력", title: "주소를 한 번 입력했다",
      subtitle: "주문서에 남는 한 건부터 표시한다",
      diagram: drawRestoredDeliveryAddressLocations(1, ["주문 기록", "주문 번호", "7번", "배송지", "한 건"]),
      takeaway: "**주문 번호**로 같은 주소가 쓰인 곳을 따라간다.",
      narration: "주문 번호 칠에 해당하는 배송지를 지우려 한다. 시험 자료를 쓰되 배송지 자체를 대조 기록에 다시 복사하지 않는다.",
      mentions: ["주문 번호"],
    },
    {
      label: "검색", title: "검색을 빠르게 하려고 주소를 복사했다",
      subtitle: "원본과 다른 순서로 쓰는 사본이 생겼다",
      diagram: drawRestoredDeliveryAddressLocations(2, ["저장 지점", "주문서", "한 건", "검색 색인", "한 건"]),
      takeaway: "같은 값이 **검색 색인**에도 들어갔다.",
      narration: "주소로 주문을 찾으려고 만든 색인에 별도의 값이 남았다. 색인을 고치는 작업은 주문서를 바꾸는 작업보다 늦어질 수도 있다.",
      mentions: ["검색 색인"],
    },
    {
      label: "파기", title: "주문서에서 먼저 지웠다",
      subtitle: "같은 주문 번호로 두 곳을 조회한다",
      diagram: drawRestoredDeliveryAddressLocations(3, ["주문 번호로 조회", "주문서", "영 건", "검색 색인", "한 건"]),
      takeaway: "**영 건**이라는 주문서의 결과만으로는 부족하다.",
      narration: "검색 색인에는 같은 주문 번호로 여전히 주소가 나온다. 담당자에게 색인 처리를 다시 요청하고 결과를 확인한다.",
      mentions: ["영 건"],
    },
  ],
};

const drawRestoredDeliveryAddressCalendar = recordPath([
  ["기산점", "채용 마감", "8월 14일"],
  ["이달", "첫날", "17일 경과"],
  ["다음 달", "13일 더함", "9월 13일"],
]);

export const DEADLINE: ShortExplainerSpec = {
  id: "restored-address-calendar", tag: "보유 기한", question: "달력에서 30일을 어떻게 셀까?",
  scenes: [
    {
      label: "기산점", title: "채용을 마친 날을 기준으로 잡았다",
      subtitle: "별도 사례로 이력서 한 건의 날짜를 계산한다",
      diagram: drawRestoredDeliveryAddressCalendar(1, ["계산 예시", "채용 종료", "8월 14일", "첫날", "8월 15일"]),
      takeaway: "예시 규정은 **8월 15일**부터 날짜를 센다.",
      narration: "날짜 계산을 위해 지원자의 이력서를 보자. 이 예시는 채용을 마친 다음 날부터 삼십 일을 세기로 했다. 모든 개인정보에 적용되는 기간은 아니다.",
      mentions: ["8월 15일"],
    },
    {
      label: "이달", title: "팔월에는 며칠이 남았을까?",
      subtitle: "15일부터 31일까지를 포함한다",
      diagram: drawRestoredDeliveryAddressCalendar(2, ["팔월에 센 기간", "전체", "30일", "팔월", "17일"]),
      takeaway: "**17일**을 세면 열세 날이 더 남는다.",
      narration: "십오 일과 마지막 날을 모두 포함해 십칠 일이 지났다. 나머지 열세 날은 다음 달 달력에서 센다.",
      mentions: ["17일"],
    },
    {
      label: "다음 달", title: "9월 13일에 30일이 찬다",
      subtitle: "구월 첫날부터 13일을 더 센다",
      diagram: drawRestoredDeliveryAddressCalendar(3, ["기준일 다음 날부터", "팔월", "17일", "구월", "13일"]),
      takeaway: "팔월과 구월을 합해 삼십 일이 되는 때는 **9월 13일**이다.",
      narration: "예시에 정한 날짜에 보관 근거가 끝나는지 확인한다. 다른 법령에 따른 보존 의무가 있다면 대상 항목과 종료 조건을 구별해 관리한다.",
      mentions: ["9월 13일"],
    },
  ],
};

const drawRestoredDeliveryAddressSearch = recordPath([
  ["목록", "원본 한 건", "파생값 찾기"],
  ["연결", "분석 자료", "번호 대조"],
  ["판단", "처리 근거", "항목별 확인"],
]);

export const COPIES: ShortExplainerSpec = {
  id: "restored-address-search", tag: "남은 값", question: "주소 외에 어떤 값이 남을 수 있을까?",
  scenes: [
    {
      label: "목록", title: "주소에서 배송 권역을 뽑았다",
      subtitle: "어떤 자료가 원본을 따라 생겼는지 적는다",
      diagram: drawRestoredDeliveryAddressSearch(1, ["주소로 만든 값", "주문 자료", "배송지", "분석 자료", "배송 권역"]),
      takeaway: "분석 자료에 **배송 권역**이 남을 수 있다.",
      narration: "지역별 배송량을 확인하려 주문별로 권역을 표시했다. 권역만 보고 누군지 알 수 없어도 다른 기록을 연결할 수 있는지 확인해야 한다.",
      mentions: ["배송 권역"],
    },
    {
      label: "연결", title: "주문 번호도 함께 남았다",
      subtitle: "누구와 연결되는지 확인할 단서를 찾는다",
      diagram: drawRestoredDeliveryAddressSearch(2, ["같은 주문", "배송지 기록", "7번", "분석 자료", "7번"]),
      takeaway: "**분석 자료**와 주문 기록을 다시 연결할 수 있다.",
      narration: "분석 자료에서 주문 번호를 따라가면 원래 주문자와 연결할 수 있다. 주소를 지웠다는 사실만 보고 연관 자료의 처리를 끝내지 않는다.",
      mentions: ["분석 자료"],
    },
    {
      label: "판단", title: "사본마다 목적과 근거를 확인한다",
      subtitle: "필요한 처리를 항목별로 기록한다",
      diagram: drawRestoredDeliveryAddressSearch(3, ["점검할 두 곳", "검색 색인", "삭제 확인", "분석 자료", "범위 검토"]),
      takeaway: "**범위 검토**가 남았으면 완료로 처리할 수 없다.",
      narration: "삭제해야 할 자료와 별도의 보존 근거가 있는 자료를 가린다. 무엇을 어떤 이유로 처리했는지 확인할 기록을 각 항목에 남긴다.",
      mentions: ["범위 검토"],
    },
  ],
};

const drawRestoredDeliveryAddressReplay = recordPath([
  ["격리", "지난주 사본", "연결 보류"],
  ["반영", "어제 기록", "주소 삭제"],
  ["확인", "두 경로", "조회 시험"],
]);

export const RECONCILE: ShortExplainerSpec = {
  id: "restored-address-replay", tag: "복원 순서", question: "다시 연 서비스에 옛 주소가 나타나지 않으려면?",
  scenes: [
    {
      label: "격리", title: "지난주 사본을 시험용으로 복원한다",
      subtitle: "이용자가 조회할 수 없게 분리해 둔다",
      diagram: drawRestoredDeliveryAddressReplay(1, ["접근 범위", "복원 담당자", "제한 허용", "일반 조회", "연결 보류"]),
      takeaway: "**일반 조회**를 막아 둔 채 먼저 복원한다.",
      narration: "지난주 사본에는 그 뒤에 일어난 삭제가 빠져 있다. 시험용으로 복원한 자료에는 지정된 담당자만 접근할 수 있다.",
      mentions: ["일반 조회"],
    },
    {
      label: "반영", title: "어제의 처리 기록을 적용한다",
      subtitle: "원본과 검색 색인을 모두 확인한다",
      diagram: drawRestoredDeliveryAddressReplay(2, ["주소 한 건", "복원 직후", "남아 있음", "삭제 반영", "사라짐"]),
      takeaway: "**삭제 반영** 뒤에 검색 색인도 갱신한다.",
      narration: "삭제 대상과 처리 순서를 표시해 둔 기록을 불러온다. 이미 지운 항목이 다시 나타나지 않도록 같은 기록을 두 번 적용해도 결과가 같은지 검사한다.",
      mentions: ["삭제 반영"],
    },
    {
      label: "확인", title: "열기 직전에 두 경로를 다시 확인한다",
      subtitle: "주소가 한 곳이라도 남으면 연결을 보류한다",
      diagram: drawRestoredDeliveryAddressReplay(3, ["확인 결과", "주문 조회", "영 건", "주소 검색", "영 건"]),
      takeaway: "**주소 검색**에서 사라진 결과까지 기록한다.",
      narration: "삭제하기 전의 사본을 바로 연결해 버리면 주소가 다시 노출될 수 있다. 두 경로를 확인하고 나서 나머지 복구 조건도 검토한다.",
      mentions: ["주소 검색"],
    },
  ],
};
