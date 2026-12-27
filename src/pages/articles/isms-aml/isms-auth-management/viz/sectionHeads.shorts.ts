import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../../../../../content/book-toc/flow/isms-aml/record-path.ts";

const drawIrRecovery = recordPath([
  ["접수", "기기 분실", "본인 확인"],
  ["변경", "새 기기", "등록 승인"],
  ["마무리", "이전 접속", "종료 확인"],
]);

export const RECOVERY_CHECK: ShortExplainerSpec = {
  id: "ir-recovery", tag: "계정 복구", question: "휴대전화를 잃어버린 직원의 계정을 어떻게 복구할까?",
  scenes: [
    {
      label: "접수", title: "누구의 요청인지 확인한다",
      subtitle: "분실 신고를 접수했다",
      diagram: drawIrRecovery(1, ["복구 담당자", "사번", "계정 조회", "본인 확인", "절차 진행"]),
      takeaway: "**사번**을 알면 계정을 찾을 수 있다. 요청자 확인은 따로 남는다.",
      narration: "직원이 휴대전화를 잃어버려 업무 계정에 들어가지 못한다. 복구 담당자는 사번으로 계정을 찾고 사전에 정해 둔 복구 절차에 따라 신청자가 본인인지 확인한다.",
      mentions: ["사번"],
    },
    {
      label: "변경", title: "새로 쓸 기기를 등록한다",
      subtitle: "권한이 큰 계정은 두 사람이 확인한다",
      diagram: drawIrRecovery(2, ["관리자 계정의 복구 예시", "담당자", "본인 확인", "승인자", "교체 승인"]),
      takeaway: "**승인자**와 승인 시각을 복구 기록에 남긴다.",
      narration: "고객 자료를 다루는 관리자 계정이라서 담당자에 이어 승인자도 교체 근거를 살핀다. 등록용 링크는 짧은 시간 동안 한 번만 쓰게 한다.",
      mentions: ["승인자"],
    },
    {
      label: "마무리", title: "잃어버린 기기의 접속을 끊는다",
      subtitle: "새로 로그인한 사실만으로는 부족하다",
      diagram: drawIrRecovery(3, ["복구 전후의 접속 상태", "이전 기기", "접속 종료", "새 기기", "로그인 성공"]),
      takeaway: "**이전 기기**에서 열어 둔 접속도 끝났는지 확인한다.",
      narration: "이전 기기의 등록을 해제하고 남아 있는 세션과 갱신 토큰을 폐기한다. 평소에 쓰던 다른 연락처로 변경 사실을 알리고 처리 결과를 기록한다.",
      mentions: ["이전 기기"],
    },
  ],
};

const drawIrChange = recordPath([
  ["계정 구분", "사람과 기기", "사용자 계정"],
  ["변경 사유", "상태 확인", "유출 확인"],
  ["적용 기준", "문서 대조", "처리 기록"],
]);

export const CHANGE_TIMING: ShortExplainerSpec = {
  id: "ir-change", tag: "변경 시점", question: "누가 비밀번호를 바꾸도록 요청할까?",
  scenes: [
    {
      label: "계정 구분", title: "사용자의 비밀번호를 살핀다",
      subtitle: "먼저 누구의 계정인지 확인한다",
      diagram: drawIrChange(1, ["계정 두 종류", "사용자 계정", "직원이 이용", "서비스 계정", "프로그램용"]),
      takeaway: "직원이 직접 쓰는 **사용자 계정**을 예로 든다.",
      narration: "직원이 로그인할 때 쓰는 비밀번호와 프로그램이 다른 서비스에 접속하기 위해 쓰는 자격 증명은 관리하는 주체가 다르다. 먼저 직원 계정에 적용할 규칙을 살핀다.",
      mentions: ["사용자 계정"],
    },
    {
      label: "변경 사유", title: "기간이 지났을까, 유출이 확인됐을까?",
      subtitle: "미국 NIST의 사용자 비밀번호 지침",
      diagram: drawIrChange(2, ["변경을 요구하는 조건", "기간만 경과", "강제 금지", "유출 확인", "변경 요구"]),
      takeaway: "**유출 확인**은 달력에 적은 날짜가 지나가는 일과 다르다.",
      narration: "NIST의 지침은 일정한 기간이 지났다는 이유로 사용자에게 변경을 강제하는 것을 금지한다. 반면 인증 수단이 침해됐다는 근거가 있으면 변경을 요구해야 한다.",
      mentions: ["유출 확인"],
    },
    {
      label: "적용 기준", title: "회사에서 적용할 근거를 남긴다",
      subtitle: "점검일에 유효한 기준을 확인한다",
      diagram: drawIrChange(3, ["회사에서 살필 두 기록", "국내 규정", "적용 조항", "서비스 계약", "약정 조건"]),
      takeaway: "**국내 규정**과 계약에서 이 계정에 해당하는 항목을 찾는다.",
      narration: "한 나라의 기술 지침만 보고 모든 계정의 정책을 바꾸기는 어렵다. 국내에서 적용되는 법령과 계약을 확인하고 채택한 정책과 적용 날짜를 남긴다.",
      mentions: ["국내 규정"],
    },
  ],
};
