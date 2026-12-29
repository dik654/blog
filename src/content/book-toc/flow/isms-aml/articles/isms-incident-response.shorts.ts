// 장면 1 overview, 장면 2 triage-containment, 장면 3 evidence-recovery, 장면 4 incident-release
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../record-path.ts";

const drawPayrollIncidentScope = recordPath([
  ["경보", "새벽 2시 10분", "대량 내려받기"],
  ["범위 확인", "원본 기록", "영향 범위"],
  ["복구 판단", "원인 제거", "접근 수단 점검"],
  ["재시험", "같은 조건", "개선 확인"],
], {
  path: ["1권 운영 기록", "4장 복구", "사고 조사"], origin: { x: 222, y: 25 },
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "payroll-incident-scope", tag: "사고 조사", question: "새벽 2시 10분 경보에서 무엇을 알 수 있을까?",
  scenes: [
    {
      label: "경보", title: "급여 파일을 대량으로 내려받았다",
      subtitle: "경보 한 건만 도착한 상황이다",
      diagram: drawPayrollIncidentScope(1, ["현재 아는 사실", "감지한 일", "대량 요청", "업무 승인", "확인 전"]),
      takeaway: "**대량 요청**을 감지했다. 누가 어떤 이유로 요청했는지는 아직 모른다.",
      narration: "새벽 두 시 십 분에 평소보다 많은 자료를 내려받는다는 경보가 울렸다. 이 한 줄에서 알 수 있는 사실과 더 확인해야 할 내용을 나눈다.",
      mentions: ["대량 요청"],
    },
    {
      label: "범위 확인", title: "어디까지 자료가 전달됐을까?",
      subtitle: "요청 기록과 실제 처리 기록을 맞춘다",
      diagram: drawPayrollIncidentScope(2, ["비교할 대상", "요청 기록", "계정과 시각", "처리 기록", "보낸 자료"]),
      takeaway: "**처리 기록**을 확인해 실제로 영향을 받은 자료를 좁힌다.",
      narration: "요청한 계정과 처리한 시스템의 시각을 맞춘다. 실제로 내보낸 자료를 확인하고 담당자를 정한다. 반출이 계속되는 상황이면 확산을 막는 조치를 우선한다.",
      mentions: ["처리 기록"],
    },
    {
      label: "복구 판단", title: "프로그램을 고친 뒤에도 남은 것",
      subtitle: "이 예에서는 로그인 수단이 남았다",
      diagram: drawPayrollIncidentScope(3, ["복구 점검", "문제 경로", "수정 완료", "기존 토큰", "아직 유효"]),
      takeaway: "**기존 토큰**이 여전히 유효해 정상화를 보류한다.",
      narration: "프로그램을 고쳐도 이미 발행한 토큰이 그대로 작동할 수 있다. 세션을 갱신할 수 있는 수단까지 확인한 뒤에야 복구 여부를 판단할 수 있다.",
      mentions: ["기존 토큰"],
    },
    {
      label: "재시험", title: "같은 상황에서 조치 결과를 비교한다",
      subtitle: "조치와 검증을 다른 사람이 이어받을 수 있다",
      diagram: drawPayrollIncidentScope(4, ["완료 근거", "조치 내역", "토큰 취소", "다시 시험", "접근 거절"]),
      takeaway: "**다시 시험**한 결과까지 사고 기록에 남긴다.",
      narration: "담당자가 토큰을 취소한 뒤 승인된 시험 환경에서 이전 권한이 더는 작동하지 않는지 확인한다. 조치한 사실과 시험 결과를 같이 남긴다.",
      mentions: ["다시 시험"],
    },
  ],
};
