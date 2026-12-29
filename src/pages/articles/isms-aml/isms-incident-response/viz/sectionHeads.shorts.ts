import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../../../../../content/book-toc/flow/isms-aml/record-path.ts";

const drawPayrollIncidentEvidence = recordPath([
  ["시각 대조", "경보 한 건", "원본 기록"],
  ["업무 대조", "내보낸 자료", "승인 범위"],
  ["담당자", "확인과 추정", "조사 기록"],
]);

export const INCIDENT_SCOPE: ShortExplainerSpec = {
  id: "payroll-incident-evidence", tag: "조사 범위", question: "경보를 받은 뒤 어떤 순서로 확인할까?",
  scenes: [
    {
      label: "시각 대조", title: "경보 시각에서 원본을 찾는다",
      subtitle: "같은 표준시로 맞춘 뒤 비교한다",
      diagram: drawPayrollIncidentEvidence(1, ["두 시각", "마지막 정상", "확인 필요", "첫 경보", "02시 10분"]),
      takeaway: "**첫 경보** 시각과 일이 처음 발생한 시각은 다를 수 있다.",
      narration: "경보를 만든 규칙과 원본 자료를 찾는다. 시계가 어긋나 있지는 않은지 확인하고 정상으로 확인한 마지막 시점을 표시한다.",
      mentions: ["첫 경보"],
    },
    {
      label: "업무 대조", title: "승인된 범위와 처리된 범위를 맞춘다",
      subtitle: "한 계정에서 파일을 내보낸 경우다",
      diagram: drawPayrollIncidentEvidence(2, ["확인할 기록", "업무 요청", "허용한 자료", "서비스 이력", "보낸 자료"]),
      takeaway: "**허용한 자료**와 **보낸 자료**를 대조해 영향을 확인한다.",
      narration: "승인한 내보내기 요청이 있었는지 확인한다. 실제로 전송한 범위와 비교하고, 아직 전송 중이라면 필요한 제한을 즉시 적용한다.",
      mentions: ["허용한 자료", "보낸 자료"],
    },
    {
      label: "담당자", title: "조사할 일을 담당자에게 넘긴다",
      subtitle: "사건 번호 하나에 근거를 모은다",
      diagram: drawPayrollIncidentEvidence(3, ["조사 기록", "확인한 일", "시각과 자료", "남은 질문", "원인과 범위"]),
      takeaway: "**남은 질문**을 적고 누가 언제까지 확인할지 정한다.",
      narration: "원본으로 확인한 사실과 추정한 원인을 나눈다. 영향을 받는 업무와 시급성을 기준으로 대응 책임자와 다음 확인 시점을 정한다.",
      mentions: ["남은 질문"],
    },
  ],
};

const drawPayrollIncidentAcceptance = recordPath([
  ["수정", "원인 확인", "경로 정리"],
  ["계정", "세션 목록", "한 건 유효"],
  ["승인", "네 조건", "제한 유지"],
]);

export const ACCEPTANCE: ShortExplainerSpec = {
  id: "payroll-incident-acceptance", tag: "복귀 판단", question: "서비스가 응답하면 복구가 끝났을까?",
  scenes: [
    {
      label: "수정", title: "원인을 고치고 처리 결과를 확인한다",
      subtitle: "수정한 버전에 같은 시험을 적용했다",
      diagram: drawPayrollIncidentAcceptance(1, ["첫 두 결과", "문제 경로", "제거 확인", "업무 시험", "통과"]),
      takeaway: "**업무 시험**을 통과했어도 계정과 감시 체계를 더 확인해야 한다.",
      narration: "원인이 된 경로를 고치고 확인된 버전으로 업무 시험을 마쳤다. 아직 네 조건 중 두 가지를 확인한 상태다.",
      mentions: ["업무 시험"],
    },
    {
      label: "계정", title: "갱신용 토큰이 하나 남아 있다",
      subtitle: "비밀번호를 변경한 뒤의 기록이다",
      diagram: drawPayrollIncidentAcceptance(2, ["접근 수단", "비밀번호", "변경 완료", "갱신용 토큰", "한 건 유효"]),
      takeaway: "**갱신용 토큰**이 남아 계정 정리가 끝나지 않았다.",
      narration: "세션과 발급한 인증 정보의 이력을 대조해 보니 아직 쓸 수 있는 갱신 수단이 하나 남았다. 계정 정리는 실패로 기록한다.",
      mentions: ["갱신용 토큰"],
    },
    {
      label: "승인", title: "세 조건을 통과해도 복귀는 보류한다",
      subtitle: "네 조건이 모두 맞아야 한다",
      diagram: drawPayrollIncidentAcceptance(3, ["복구 판단", "재발 감시", "준비 완료", "최종 결정", "제한 유지"]),
      takeaway: "**재발 감시**가 준비돼도 계정 정리가 끝날 때까지 **제한 유지**가 필요하다.",
      narration: "원인 제거와 서비스 점검, 재발 감시까지 세 항목을 통과했다. 남은 토큰의 사용을 중지하고 다시 확인할 때까지 적용 범위를 넓히지 않는다.",
      mentions: ["재발 감시", "제한 유지"],
    },
  ],
};

const drawPayrollReviewRepeat = recordPath([
  ["원래 기록", "대량 반출", "경보 누락"],
  ["담당 지정", "규칙 검토", "기한과 담당"],
  ["시험 기록", "같은 표본", "전달 확인"],
]);

export const REVIEW: ShortExplainerSpec = {
  id: "payroll-review-repeat", tag: "후속 조치", question: "조치를 완료했다고 표시하려면?",
  scenes: [
    {
      label: "원래 기록", title: "처음에는 정상 업무로 분류했다",
      subtitle: "추가 기록에서 반출이 확인된 예다",
      diagram: drawPayrollReviewRepeat(1, ["두 판단", "처음", "정상 추정", "다시 조사", "추가 대응"]),
      takeaway: "**다시 조사**한 근거를 보존한다.",
      narration: "같은 계정이 계속 자료를 내보낸 사실을 나중에 알았다. 범위를 다시 열고 처음 분류한 근거와 원본 기록을 보관한다.",
      mentions: ["다시 조사"],
    },
    {
      label: "담당 지정", title: "검토할 조건을 구체적으로 정한다",
      subtitle: "언제 누구에게 알려야 할까?",
      diagram: drawPayrollReviewRepeat(2, ["후속 작업", "담당자", "탐지 담당", "완료 조건", "당직자 수신"]),
      takeaway: "담당자와 기한을 정하고 **완료 조건**을 시험으로 남긴다.",
      narration: "왜 정상으로 판단했는지 살핀 뒤 판정 규칙과 대응 절차를 고친다. 이번 시험에서는 당직자가 알림을 받기까지 확인한다.",
      mentions: ["완료 조건"],
    },
    {
      label: "시험 기록", title: "기존 절차와 새 절차에 같은 자료를 쓴다",
      subtitle: "모의 자료로 전파 여부를 확인한다",
      diagram: drawPayrollReviewRepeat(3, ["수신 결과", "기존 절차", "전달 누락", "새 절차", "수신 확인"]),
      takeaway: "**수신 확인** 기록을 근거로 개선 결과를 판정한다.",
      narration: "시험용 기록을 다시 적용하고 탐지와 전달 시간을 비교한다. 전달에 성공했어도 권한을 제한했는지, 자료 반출이 멈췄는지를 따로 확인한다.",
      mentions: ["수신 확인"],
    },
  ],
};

const drawPayrollAlertFacts = recordPath([
  ["관측", "02시 10분", "요청 증가"],
  ["조사", "업무 승인", "실제 전송"],
  ["인계", "조사 기록", "대응 책임자"],
]);

export const FIRST_LOOK: ShortExplainerSpec = {
  id: "payroll-alert-facts", tag: "경보 판독", question: "한 줄짜리 경보에서 무엇을 더 확인해야 할까?",
  scenes: [
    {
      label: "관측", title: "평소보다 많은 내려받기 요청이 들어왔다",
      subtitle: "이 시각은 경보가 울린 때다",
      diagram: drawPayrollAlertFacts(1, ["경보 한 건", "관측한 일", "요청 증가", "전송량", "확인 전"]),
      takeaway: "**요청 증가**와 실제 전송량을 구분한다.",
      narration: "급여 파일을 요청한 횟수가 늘었다. 그 요청이 모두 처리됐는지, 어떤 파일이 나갔는지 알려면 처리 기록을 따로 확인해야 한다.",
      mentions: ["요청 증가"],
    },
    {
      label: "조사", title: "승인받은 범위와 전송한 파일을 비교한다",
      subtitle: "야간 정산이 예약됐을 수도 있다",
      diagram: drawPayrollAlertFacts(2, ["두 기록", "작업 요청서", "허용한 범위", "전송 내역", "처리한 범위"]),
      takeaway: "**허용한 범위** 밖으로 전송한 자료가 있는지 살핀다.",
      narration: "예약한 작업과 실제로 내보낸 자료를 비교한다. 승인 없이 자료가 계속 나가는 상황을 발견하면 피해를 멈추는 조치부터 한다.",
      mentions: ["허용한 범위"],
    },
    {
      label: "인계", title: "추가 확인이 필요한 일을 넘긴다",
      subtitle: "확인한 내용과 남은 질문을 나란히 둔다",
      diagram: drawPayrollAlertFacts(3, ["인계할 내용", "확인한 일", "경보 시각", "남은 질문", "실제 피해"]),
      takeaway: "**경보 시각**에서 출발해 **실제 피해**를 확인할 담당자를 정한다.",
      narration: "한 장의 기록에 확인한 사실을 적는다. 영향받은 사람과 자료의 범위를 조사할 사람을 정하고 다음 보고 시점을 공유한다.",
      mentions: ["경보 시각", "실제 피해"],
    },
  ],
};
