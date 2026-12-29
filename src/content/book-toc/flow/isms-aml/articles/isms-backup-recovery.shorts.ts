// 장면 1 overview, 장면 2 bia-rpo-rto, 장면 3 backup-restore, 장면 4 recovery-release
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../record-path.ts";

const drawPayrollRestoreExercise = recordPath([
  ["장애", "정오에 중단", "마지막 사본"],
  ["목표 대조", "자료 공백", "중단 시간"],
  ["복원", "급여 내역", "명세서 대조"],
  ["재개", "중복 확인", "업무 승인"],
], {
  path: ["1권 운영 기록", "4장 복구", "복구 시험"], origin: { x: 222, y: 99 },
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "payroll-restore-exercise", tag: "복구 시험", question: "정오에 멈춘 급여 업무를 언제 다시 열 수 있을까?",
  scenes: [
    {
      label: "장애", title: "급여 데이터베이스가 정오에 멈췄다",
      subtitle: "11시 50분까지의 기록으로 복원할 수 있다",
      diagram: drawPayrollRestoreExercise(1, ["장애 시각", "복구 지점", "11시 50분", "업무 중단", "12시 정각"]),
      takeaway: "**복구 지점**부터 업무가 멈춘 시각까지 십 분이 비어 있다.",
      narration: "정오에 장애가 발생했다. 실제로 복원해 확인한 마지막 기록은 열한 시 오십 분이다. 그 뒤 십 분 동안 들어온 내역은 따로 찾아 대조해야 한다.",
      mentions: ["복구 지점"],
    },
    {
      label: "목표 대조", title: "두 목표를 각각 비교한다",
      subtitle: "자료의 공백과 업무 중단 시간을 구분한다",
      diagram: drawPayrollRestoreExercise(2, ["이번 훈련", "공백 목표 5분", "결과 10분", "중단 목표 60분", "결과 80분"]),
      takeaway: "목표보다 자료의 공백은 오 분, **중단 시간**은 이십 분 길었다.",
      narration: "담당자가 업무 재개를 승인한 때는 오후 한 시 이십 분이다. 업무가 멈춘 뒤 팔십 분이 지났다. 이번에는 자료를 잃을 수 있는 시간과 복구에 걸리는 시간 모두 목표를 넘겼다.",
      mentions: ["중단 시간"],
    },
    {
      label: "복원", title: "원장에 적힌 명세서가 열릴까?",
      subtitle: "같은 급여 건의 자료를 격리된 환경에서 대조한다",
      diagram: drawPayrollRestoreExercise(3, ["같은 급여 건", "원장 기록", "명세서 7판", "복원한 파일", "명세서 8판"]),
      takeaway: "원장이 가리킨 **명세서 7판**을 찾을 때까지 전환을 멈춘다.",
      narration: "원장에는 일곱 번째 판이 적혀 있는데 여덟 번째 판만 열리면 금액이 달라질 수 있다. 검증할 수 있는 자료 한 묶음을 다시 고른다.",
      mentions: ["명세서 7판"],
    },
    {
      label: "재개", title: "업무를 재개해도 될까?",
      subtitle: "외부 정산 결과까지 확인한다",
      diagram: drawPayrollRestoreExercise(4, ["지급 한 건", "외부 확인", "이미 접수", "처리 방법", "재전송 안 함"]),
      takeaway: "**이미 접수**된 지급은 다시 보내지 않고 결과를 맞춘다.",
      narration: "모의 정산 기록을 조회해 이미 접수된 건은 재전송하지 않는다. 권한과 금액을 확인하고 담당자의 승인을 받아 일부 업무부터 연다. 목표를 넘긴 원인도 남긴다.",
      mentions: ["이미 접수"],
    },
  ],
};
