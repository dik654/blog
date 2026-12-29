import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../../../../../content/book-toc/flow/isms-aml/record-path.ts";

const drawHanulCaseHandoffBaseline = recordPath([
  ["이전 기록", "고객 자료", "국내 매입"],
  ["변화", "새 출금", "세 곳 지급"],
  ["질문", "청구서 두 장", "근거 확인"],
]);

export const FIRST_LOOK: ShortExplainerSpec = {
  id: "hanul-case-handoff-baseline", tag: "거래 비교", question: "세 곳에 보낸다는 설명이 왜 눈에 띄었을까?",
  scenes: [
    {
      label: "이전 기록", title: "국내 거래가 많았던 회사다",
      subtitle: "회사에서 밝힌 목적을 먼저 읽는다",
      diagram: drawHanulCaseHandoffBaseline(1, ["고객이 밝힌 용도", "급여", "국내 지급", "매입", "국내 업체"]),
      takeaway: "**국내 업체**에 대금을 보낸다는 기록이 남아 있다.",
      narration: "회사에서 설명한 거래 목적과 담당자가 확인한 자료를 함께 살핀다. 당시 설명이 지금도 맞는지는 거래 기록과 대조해야 한다.",
      mentions: ["국내 업체"],
    },
    {
      label: "변화", title: "해외 업체가 새로 등장했다",
      subtitle: "받는 곳과 청구서의 업체명을 비교한다",
      diagram: drawHanulCaseHandoffBaseline(2, ["변한 항목", "지난달", "한 곳", "이번 달", "세 곳"]),
      takeaway: "받는 곳이 **세 곳**으로 늘어난 이유를 찾는다.",
      narration: "회사의 매입처가 늘었다는 설명을 들었다. 사업이 바뀌었을 수 있으므로 숫자 외에 청구서와 상대방 자료도 필요하다.",
      mentions: ["세 곳"],
    },
    {
      label: "질문", title: "한 곳의 자료가 모자란다",
      subtitle: "확인한 부분과 남은 질문을 구분한다",
      diagram: drawHanulCaseHandoffBaseline(3, ["대조 결과", "확인한 곳", "두 곳", "추가 확인", "한 곳"]),
      takeaway: "**추가 확인**이 필요한 거래의 번호를 남긴다.",
      narration: "세 곳 중 두 곳의 대금을 확인했다. 한 곳은 어떤 자료를 더 찾아야 하는지 질문을 정리하고 담당자를 지정한다.",
      mentions: ["추가 확인"],
    },
  ],
};

const drawHanulCaseHandoffRoles = recordPath([
  ["창구", "고객 설명", "접수 내역"],
  ["검토", "거래 내역", "비교 결과"],
  ["책임", "자료와 질문", "결정과 이유"],
]);

export const HANDOFF: ShortExplainerSpec = {
  id: "hanul-case-handoff-roles", tag: "업무 분담", question: "창구와 검토 담당자는 무엇을 주고받을까?",
  scenes: [
    {
      label: "창구", title: "창구는 제출된 자료를 기록한다",
      subtitle: "설명과 확인한 서류를 따로 적는다",
      diagram: drawHanulCaseHandoffRoles(1, ["접수 내역", "들은 내용", "매입처 추가", "받은 자료", "청구서 두 장"]),
      takeaway: "**들은 내용**을 확인한 사실과 구분한다.",
      narration: "새 매입처가 생겼다고 들었다. 새 업체와의 관계를 입증하는 자료 중 무엇을 확인했는지도 구별해 적는다.",
      mentions: ["들은 내용"],
    },
    {
      label: "검토", title: "검토 담당자는 차이를 설명한다",
      subtitle: "당시의 고객 자료에 원거래를 연결한다",
      diagram: drawHanulCaseHandoffRoles(2, ["확인한 차이", "고객 자료", "국내 거래", "실제 거래", "해외 거래"]),
      takeaway: "**실제 거래**와 다른 부분을 원래 기록에서 찾는다.",
      narration: "접수한 거래 번호를 따라가서 거래 당시 보관한 정보를 읽는다. 예상한 범위와 다른 점이 무엇인지 정리한다.",
      mentions: ["실제 거래"],
    },
    {
      label: "책임", title: "보고 책임자는 근거를 살핀다",
      subtitle: "의심거래보고가 필요한 사유를 검토한다",
      diagram: drawHanulCaseHandoffRoles(3, ["역할 구분", "검토 담당", "기록 정리", "보고 책임자", "보고 판단"]),
      takeaway: "**보고 책임자**가 결론에 이른 이유를 기록한다.",
      narration: "담당자는 관련 자료와 설명, 설명에 어긋나는 점을 검토한다. 누가 언제 어떤 근거로 결정을 내렸는지 권한이 있는 사람만 볼 수 있게 남긴다.",
      mentions: ["보고 책임자"],
    },
  ],
};

const drawHanulCaseHandoffRecords = recordPath([
  ["신호", "거래 차이", "경보 발생"],
  ["보고", "근거 검토", "보고 판단"],
  ["거래 조치", "별도 근거", "권한 확인"],
]);

export const DECISIONS: ShortExplainerSpec = {
  id: "hanul-case-handoff-records", tag: "보고와 조치", question: "경보가 울린 뒤 어떤 결정이 남았을까?",
  scenes: [
    {
      label: "신호", title: "경보 하나가 생겼다",
      subtitle: "경보가 가리키는 거래부터 찾는다",
      diagram: drawHanulCaseHandoffRecords(1, ["경보에 든 기록", "관찰한 값", "새 수취인", "출처", "거래 내역"]),
      takeaway: "**새 수취인**이 누구인지 자료를 찾아본다.",
      narration: "경보가 알려 준 사실은 수취인에 변화가 있었다는 점이다. 그 사실을 설명해 줄 거래 내역과 고객 정보를 모은다.",
      mentions: ["새 수취인"],
    },
    {
      label: "보고", title: "의심할 만한 근거를 확인한다",
      subtitle: "이유와 결론을 검토 기록으로 남긴다",
      diagram: drawHanulCaseHandoffRecords(2, ["검토 항목", "확인한 자료", "청구서", "남은 의문", "대금 차이"]),
      takeaway: "**대금 차이**를 설명할 자료가 있는지 검토한다.",
      narration: "설명과 맞는 증거와 맞지 않는 곳을 함께 본다. 보고할 근거가 있다면 정해진 절차를 따라 지체 없이 보고한다.",
      mentions: ["대금 차이"],
    },
    {
      label: "거래 조치", title: "거래를 보류할 권한은 어디에 있을까?",
      subtitle: "각 결정에 필요한 근거를 구분한다",
      diagram: drawHanulCaseHandoffRecords(3, ["결정의 구분", "보고", "보고 요건", "거래 보류", "별도 근거"]),
      takeaway: "**거래 보류**에 필요한 근거와 권한을 따로 확인한다.",
      narration: "보고가 이뤄졌더라도 거래 보류나 동결, 고객 관계에 관한 조치는 각각 어떤 근거로 누가 결정할 수 있는지 확인한다.",
      mentions: ["거래 보류"],
    },
  ],
};

const drawHanulCaseHandoffTrial = recordPath([
  ["분리", "시험 자료", "외부 차단"],
  ["확인", "경보 내역", "권한 점검"],
  ["복구", "이전 규칙", "기록 대조"],
]);

export const RECONCILE: ShortExplainerSpec = {
  id: "hanul-case-handoff-trial", tag: "변경 시험", question: "새 규칙을 시험할 때 무엇을 먼저 막을까?",
  scenes: [
    {
      label: "분리", title: "시험에서는 실제 전송을 막는다",
      subtitle: "같은 가상 거래에 규칙 두 개를 적용한다",
      diagram: drawHanulCaseHandoffTrial(1, ["시험 범위", "기존 규칙", "가상 자료", "새 규칙", "가상 자료"]),
      takeaway: "두 규칙에 같은 **가상 자료**를 쓴다.",
      narration: "기존 규칙과 새 규칙을 비교한다. 실제 보고나 실제 고객에게 보내는 알림은 모두 차단해 두고 응답만 모의한다.",
      mentions: ["가상 자료"],
    },
    {
      label: "확인", title: "담당자가 아닌 사람이 기록을 볼 수 있다",
      subtitle: "경보를 잘 찾더라도 기록을 지켜야 한다",
      diagram: drawHanulCaseHandoffTrial(2, ["새 규칙 시험 결과", "탐지", "통과", "접근 제한", "실패"]),
      takeaway: "**접근 제한**이 지켜지지 않아 새 규칙의 적용을 멈춘다.",
      narration: "신호를 잘 찾는지와 자료를 볼 권한이 있는지는 따로 시험한다. 모의 보고가 허가 없이 나가지 않는지도 확인한다.",
      mentions: ["접근 제한"],
    },
    {
      label: "복구", title: "이전 절차로 돌아갈 수 있을까?",
      subtitle: "복구 전후 처리 결과를 맞춘다",
      diagram: drawHanulCaseHandoffTrial(3, ["복구 시험", "누락", "영 건", "중복 제출", "영 건"]),
      takeaway: "**중복 제출**이 생기지 않았는지 접수 기록과 비교한다.",
      narration: "이전 절차를 복구한 뒤 같은 거래를 두 번 처리하거나 빠뜨리지 않았는지 확인한다. 실제로 이미 접수된 보고는 프로그램을 되돌려도 사라지지 않는다.",
      mentions: ["중복 제출"],
    },
  ],
};
