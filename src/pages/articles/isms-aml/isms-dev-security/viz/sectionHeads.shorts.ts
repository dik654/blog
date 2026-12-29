import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../../../../../content/book-toc/flow/isms-aml/record-path.ts";

const drawPayrollPermissionTest = recordPath([
  ["계정 고정", "일반 직원", "본인만 허용"],
  ["대상 변경", "다른 직원", "403 확인"],
  ["기록 확인", "응답과 기록", "노출 영 건"],
]);

export const ROLE_TEST: ShortExplainerSpec = {
  id: "payroll-permission-test", tag: "조회 시험", question: "화면에 거절이 떠도 무엇을 더 확인할까?",
  scenes: [
    {
      label: "계정 고정", title: "일반 직원 계정으로 본인 것을 연다",
      subtitle: "시험용 급여 자료 두 건을 준비한다",
      diagram: drawPayrollPermissionTest(1, ["계정의 범위", "본인 자료", "허용", "타인 자료", "거절"]),
      takeaway: "같은 계정으로 먼저 **본인 자료**를 열 수 있는지 본다.",
      narration: "정상 결과를 모르면 모든 요청을 거절하는 오류를 놓친다. 직원의 역할과 급여 자료의 소유자를 먼저 정한다.",
      mentions: ["본인 자료"],
    },
    {
      label: "대상 변경", title: "대상만 다른 직원으로 바꾼다",
      subtitle: "같은 권한으로 계속 시험한다",
      diagram: drawPayrollPermissionTest(2, ["금지한 요청", "상태 코드", "403", "응답 속 급여", "없음"]),
      takeaway: "**403** 응답과 함께 급여가 섞여 나오지 않았는지 확인한다.",
      narration: "거절하는 화면만 보고 끝내지 않는다. 응답에 실제 급여 자료가 없고 자료가 바뀌지도 않았는지 본다.",
      mentions: ["403"],
    },
    {
      label: "기록 확인", title: "접근을 거절한 이력은 남긴다",
      subtitle: "성공 기록은 없어야 한다",
      diagram: drawPayrollPermissionTest(3, ["두 기록의 차이", "조회 성공", "영 건", "거절 기록", "한 건"]),
      takeaway: "**조회 성공**과 **거절 기록**을 구별한다.",
      narration: "권한이 없어 거절된 요청을 정상 열람으로 기록하면 안 된다. 이 예에서는 보안 점검을 위해 거절한 사실을 별도로 남긴다.",
      mentions: ["조회 성공", "거절 기록"],
    },
  ],
};

const drawPayrollCanaryRollback = recordPath([
  ["점검", "기존 검사", "세 항목 통과"],
  ["관찰", "제한 배포", "권한 오류"],
  ["복구", "이전 버전", "다시 시험"],
]);

export const ROLLOUT_REVIEW: ShortExplainerSpec = {
  id: "payroll-canary-rollback", tag: "배포 판단", question: "오류율이 낮아도 되돌리는 이유는?",
  scenes: [
    {
      label: "점검", title: "세 가지 조건을 확인했다",
      subtitle: "기능, 보안, 파일 출처를 검사했다",
      diagram: drawPayrollCanaryRollback(1, ["적용 전", "통과", "세 항목", "남은 검사", "제한 배포"]),
      takeaway: "아직 **제한 배포**의 실제 결과를 모른다.",
      narration: "세 검사를 통과했다. 이제 전체에 적용하기 전에 일부 요청만 새 버전으로 보내어 같은 결과가 나오는지 본다.",
      mentions: ["제한 배포"],
    },
    {
      label: "관찰", title: "본인 것만 보여야 하는데 둘 다 보인다",
      subtitle: "오류가 적어도 권한 검사는 실패다",
      diagram: drawPayrollCanaryRollback(2, ["계정별 결과", "본인 급여", "200 허용", "타인 급여", "200 노출"]),
      takeaway: "**타인 급여**가 보이면 적용을 멈춘다.",
      narration: "두 요청에 모두 성공 응답이 오면 일반적인 오류율은 낮아 보일 수 있다. 두 번째 응답에 타인의 급여가 노출돼 권한 시험을 통과하지 못했다.",
      mentions: ["타인 급여"],
    },
    {
      label: "복구", title: "기존 버전과 맞는 설정을 복구한다",
      subtitle: "같은 두 요청으로 다시 확인한다",
      diagram: drawPayrollCanaryRollback(3, ["복구 뒤", "본인 급여", "200 허용", "타인 급여", "403 거절"]),
      takeaway: "**403 거절**을 확인하고 이미 일어난 노출은 따로 조사한다.",
      narration: "이전 실행 파일과 호환되는 데이터 구조와 설정을 확인한다. 복구한 뒤에도 이미 드러난 정보와 외부로 나간 처리는 별도로 확인한다.",
      mentions: ["403 거절"],
    },
  ],
};

const drawPayrollChangeTicket = recordPath([
  ["제보", "일반 직원", "타인 급여"],
  ["시험", "본인 허용", "타인 거절"],
  ["입증", "시험 기록", "수정 버전"],
]);

export const FIRST_LOOK: ShortExplainerSpec = {
  id: "payroll-change-ticket", tag: "변경 요청", question: "다른 직원의 급여가 보인다는 제보를 어떻게 시험으로 옮길까?",
  scenes: [
    {
      label: "제보", title: "허용 범위와 실제 화면을 대조한다",
      subtitle: "변경 요청에 두 조건을 적는다",
      diagram: drawPayrollChangeTicket(1, ["수정 전", "허용 범위", "본인 급여", "현재 화면", "타인도 보임"]),
      takeaway: "**타인도 보임**이라는 결과를 재현할 모의 계정을 준비한다.",
      narration: "급여 담당자가 아닌 일반 직원이라는 조건을 먼저 적는다. 이 사용자가 다른 직원의 급여를 봤다면 어떤 요청과 결과가 있었는지 시험용 자료로 재현한다.",
      mentions: ["타인도 보임"],
    },
    {
      label: "시험", title: "고친 뒤에도 자기 급여는 보여야 한다",
      subtitle: "같은 직원으로 두 요청을 보낸다",
      diagram: drawPayrollChangeTicket(2, ["수정 뒤", "본인 조회", "내역 표시", "타인 조회", "노출 영 건"]),
      takeaway: "**본인 조회**와 **타인 조회**를 모두 확인한다.",
      narration: "두 요청을 모두 막는 것으로는 수정이 끝나지 않는다. 자신의 명세서는 열리고 다른 직원의 명세서는 한 줄도 보이지 않아야 한다.",
      mentions: ["본인 조회", "타인 조회"],
    },
    {
      label: "입증", title: "어떤 버전으로 시험했는지 남긴다",
      subtitle: "검토자가 같은 조건으로 다시 확인할 수 있다",
      diagram: drawPayrollChangeTicket(3, ["변경 요청 한 건", "시험 결과", "두 요청 통과", "수정한 코드", "버전 기록"]),
      takeaway: "**두 요청 통과**를 확인한 버전을 기록하고 검토를 시작한다.",
      narration: "지금 시험한 버전을 기록하고 두 요청의 실제 결과를 붙인다. 그러면 검토자가 같은 조건에서 결과를 재현하고 검토한 파일과 비교할 수 있다.",
      mentions: ["두 요청 통과"],
    },
  ],
};
