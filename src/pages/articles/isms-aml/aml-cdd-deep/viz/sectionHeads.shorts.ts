import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../../../../../content/book-toc/flow/isms-aml/record-path.ts";

const drawHanulCustomerCheckAuthority = recordPath([
  ["회사", "법인 명의", "등기 확인"],
  ["사람", "대리 신청", "신원 대조"],
  ["범위", "권한 확인", "보완 요청"],
]);

export const FIRST_LOOK: ShortExplainerSpec = {
  id: "hanul-customer-check-authority", tag: "신청 권한", question: "신청서에 회사 이름이 있으면 충분할까?",
  scenes: [
    {
      label: "회사", title: "신청서에 한울무역이라고 적었다",
      subtitle: "등기 자료의 법인 번호와 대조한다",
      diagram: drawHanulCustomerCheckAuthority(1, ["회사 확인", "신청서", "법인 번호", "등기 자료", "번호 일치"]),
      takeaway: "**법인 번호**로 같은 회사를 가리키는지 확인한다.",
      narration: "비슷한 이름의 회사와 구별하려면 등록된 번호를 확인한다. 자료를 발급한 곳과 기준일도 기록한다.",
      mentions: ["법인 번호"],
    },
    {
      label: "사람", title: "신청하러 온 사람을 확인한다",
      subtitle: "회사가 실제로 맡긴 일도 확인한다",
      diagram: drawHanulCustomerCheckAuthority(2, ["신청자 자료", "신분 확인", "대리인", "권한 자료", "위임장"]),
      takeaway: "**위임장**에서 신청할 수 있는 일의 범위를 읽는다.",
      narration: "대리인이 누구인지 확인한 뒤 회사를 대신해 무엇을 할 수 있는지 살핀다. 두 가지를 각각 확인해 기록한다.",
      mentions: ["위임장"],
    },
    {
      label: "범위", title: "위임장에는 조회 권한만 있다",
      subtitle: "자료를 볼 권한과 거래를 맡길 권한이 다르다",
      diagram: drawHanulCustomerCheckAuthority(3, ["권한 범위", "허용한 일", "내역 조회", "신청한 일", "거래 지시"]),
      takeaway: "**거래 지시**까지 위임받았는지 확인할 자료가 더 필요하다.",
      narration: "신청한 사람은 맞지만 제출한 위임장은 내역 조회만 허용한다. 거래 지시를 맡길 권한을 확인하기 전에 신청을 그대로 처리하지 않는다.",
      mentions: ["거래 지시"],
    },
  ],
};

const drawHanulCustomerCheckShares = recordPath([
  ["첫 단계", "한울무역", "법인 A"],
  ["둘째 단계", "법인 A", "김민지"],
  ["간접 지분", "두 지분", "30퍼센트"],
]);

export const OWNERS: ShortExplainerSpec = {
  id: "hanul-customer-check-shares", tag: "간접 지분", question: "김민지가 한울무역을 직접 소유하지 않아도 지분이 있을까?",
  scenes: [
    {
      label: "첫 단계", title: "한울무역의 주주를 찾는다",
      subtitle: "주주 명부에서 법인 A의 몫을 읽는다",
      diagram: drawHanulCustomerCheckShares(1, ["한울무역 지분", "법인 A", "60퍼센트", "그 밖의 주주", "40퍼센트"]),
      takeaway: "**법인 A**에서 출발해 한 단계 더 올라간다.",
      narration: "법인 에이가 한울무역의 주식 백 주 중 예순 주를 가졌다고 하자. 법인 에이의 주주는 누구인지 확인한다.",
      mentions: ["법인 A"],
    },
    {
      label: "둘째 단계", title: "법인 A의 지분 절반을 확인한다",
      subtitle: "두 자료의 기준일이 같은지 확인한다",
      diagram: drawHanulCustomerCheckShares(2, ["법인 A 지분", "김민지", "50퍼센트", "그 밖의 주주", "50퍼센트"]),
      takeaway: "**김민지**는 법인 에이의 지분 절반을 가진다.",
      narration: "김민지는 예시 인물이다. 법인 에이 지분의 절반을 가진다. 한울무역 전체의 절반을 가진 것으로 계산하면 안 된다.",
      mentions: ["김민지"],
    },
    {
      label: "간접 지분", title: "60퍼센트의 절반은 30퍼센트다",
      subtitle: "한 경로의 계산 결과를 확인한다",
      diagram: drawHanulCustomerCheckShares(3, ["한울무역 전체 기준", "법인 A 몫", "60퍼센트", "그중 절반", "30퍼센트"]),
      takeaway: "**간접 지분**은 삼십 퍼센트다. 다른 지배 관계도 따로 확인한다.",
      narration: "이 경로에서는 육십 퍼센트에 오십 퍼센트를 곱한다. 다른 지분 경로나 의결권 약정이 있다면 자료의 중복과 실제 지배 관계를 더 살핀다.",
      mentions: ["간접 지분"],
    },
  ],
};

const drawHanulCustomerCheckInvoices = recordPath([
  ["사업 내용", "고객 자료", "상품 매입"],
  ["대조", "새 거래처", "자료 두 장"],
  ["추가 확인", "남은 질문", "시각 기록"],
]);

export const PURPOSE: ShortExplainerSpec = {
  id: "hanul-customer-check-invoices", tag: "거래 목적", question: "청구서에서 무엇을 확인할 수 있을까?",
  scenes: [
    {
      label: "사업 내용", title: "거래 목적을 먼저 적는다",
      subtitle: "고객이 밝힌 사업과 예상 거래를 연결한다",
      diagram: drawHanulCustomerCheckInvoices(1, ["예상 거래", "사업 내용", "상품 판매", "지급 목적", "매입 대금"]),
      takeaway: "한울무역은 **매입 대금**을 지급한다고 설명했다.",
      narration: "고객 자료에 적은 사업 내용과 상대방, 거래 지역을 확인한다. 이 정보를 나중에 실제 거래와 비교한다.",
      mentions: ["매입 대금"],
    },
    {
      label: "대조", title: "지급 기록과 청구서를 나란히 놓는다",
      subtitle: "같은 업체의 같은 대금을 가리키는지 확인한다",
      diagram: drawHanulCustomerCheckInvoices(2, ["자료가 있는 곳", "거래처", "세 곳", "맞는 청구서", "두 장"]),
      takeaway: "**거래처** 한 곳의 지급 근거가 아직 확인되지 않았다.",
      narration: "같은 이름이 있는지에 더해 청구 금액과 지급 시기도 본다. 두 거래는 설명과 맞고 한 거래는 자료가 모자란다.",
      mentions: ["거래처"],
    },
    {
      label: "추가 확인", title: "한 장이 나중에 도착했다",
      subtitle: "추가 자료를 받은 뒤 필요한 검토를 이어간다",
      diagram: drawHanulCustomerCheckInvoices(3, ["자료의 시점", "거래 시점", "두 장", "다음 날", "한 장 추가"]),
      takeaway: "**다음 날** 도착한 자료는 그때부터 판단에 쓴다.",
      narration: "추가 청구서를 받은 날짜와 확인한 사람이 남아 있으면, 거래 직후 경보가 울린 이유와 다음 날에 할 수 있었던 판단을 구별할 수 있다.",
      mentions: ["다음 날"],
    },
  ],
};

const drawHanulCustomerCheckRefresh = recordPath([
  ["변경", "기존 자료", "변경 발견"],
  ["권한", "옛 위임장", "다시 대조"],
  ["기록", "검증 결과", "새 판 저장"],
]);

export const RECONCILE: ShortExplainerSpec = {
  id: "hanul-customer-check-refresh", tag: "다시 확인", question: "대표자가 바뀌면 기존 자료 중 무엇을 다시 볼까?",
  scenes: [
    {
      label: "변경", title: "회사 이름은 그대로다",
      subtitle: "기존 대표와 새 등기 자료가 다르다",
      diagram: drawHanulCustomerCheckRefresh(1, ["대표자 확인", "기존 기록", "이전 대표", "새 등기", "새 대표"]),
      takeaway: "**새 등기**를 근거로 변경을 기록한다.",
      narration: "정기 점검일이 오기 전에도 정보가 달라졌다는 단서가 생길 수 있다. 그때 확인할 대상을 다시 정한다.",
      mentions: ["새 등기"],
    },
    {
      label: "권한", title: "종전 위임장이 유효한지 확인한다",
      subtitle: "바뀐 사실이 어떤 권한에 미치는지 살핀다",
      diagram: drawHanulCustomerCheckRefresh(2, ["확인할 자료", "대리인 신원", "확인", "위임 범위", "재검토"]),
      takeaway: "대리인의 신원과 **위임 범위**를 따로 확인한다.",
      narration: "대표가 바뀌었다는 이유만으로 대리권을 단정하지 않는다. 현재 어떤 근거로 어느 범위의 일을 맡겼는지 확인한다.",
      mentions: ["위임 범위"],
    },
    {
      label: "기록", title: "이전 자료와 새 자료를 함께 남긴다",
      subtitle: "적용 시점과 확인한 사람을 적는다",
      diagram: drawHanulCustomerCheckRefresh(3, ["기록의 시점", "그때의 거래", "이전 판", "이후의 거래", "새 판"]),
      takeaway: "**새 판**이 생겨도 지난 거래의 판단 근거를 보존한다.",
      narration: "무엇이 바뀌었는지와 언제부터 적용했는지를 기록한다. 필요한 범위에서 이전 판단을 재현할 수 있도록 관리한다.",
      mentions: ["새 판"],
    },
  ],
};
