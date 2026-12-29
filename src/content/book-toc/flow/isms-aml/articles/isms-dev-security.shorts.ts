// 장면 1 overview, 장면 2 secure-development, 장면 3 build-deploy-gate, 장면 4 change-release
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../record-path.ts";

const drawPayrollReleaseReview = recordPath([
  ["수정 요청", "열람 오류", "기대 결과"],
  ["권한 검사", "두 계정", "통과와 거절"],
  ["파일 대조", "검사한 파일", "배포한 파일"],
  ["일부 적용", "실제 응답", "확대 판단"],
], {
  path: ["1권 운영 기록", "3장 자료 경로", "배포 점검"], origin: { x: 222, y: 99 },
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "payroll-release-review", tag: "배포 점검", question: "검토한 수정이 실제로 배포됐을까?",
  scenes: [
    {
      label: "수정 요청", title: "다른 직원의 급여가 보였다",
      subtitle: "조회 권한을 고치는 예다",
      diagram: drawPayrollReleaseReview(1, ["바꿀 결과", "수정 전", "타인 급여 노출", "수정 뒤", "403 거절"]),
      takeaway: "**수정 뒤**에 어떤 자료가 보이면 안 되는지부터 정한다.",
      narration: "한 직원이 다른 사람의 급여까지 볼 수 있었다. 이 결함을 고치는 작업에서 누구의 요청을 거절해야 하는지 적는다.",
      mentions: ["수정 뒤"],
    },
    {
      label: "권한 검사", title: "같은 직원이 두 번 요청한다",
      subtitle: "조회 대상만 바꿔 시험한다",
      diagram: drawPayrollReleaseReview(2, ["요청 두 건", "본인 급여", "열람 허용", "다른 직원", "열람 거절"]),
      takeaway: "**본인 급여**는 읽히고 **다른 직원**의 급여는 보이지 않아야 한다.",
      narration: "모든 요청을 막으면 안 된다. 본인 급여를 조회한 경우와 다른 직원의 급여를 요청한 경우를 한 쌍으로 둔다.",
      mentions: ["본인 급여", "다른 직원"],
    },
    {
      label: "파일 대조", title: "파일을 한 번 만들고 번호를 맞춘다",
      subtitle: "내용을 식별하는 값을 X로 줄여 썼다",
      diagram: drawPayrollReleaseReview(3, ["같은 파일인가", "시험 환경", "X", "배포 기록", "X"]),
      takeaway: "**배포 기록**에서 시험을 통과한 파일의 식별값을 찾는다.",
      narration: "코드가 같아도 환경마다 파일을 새로 만들면 다른 결과가 나올 수 있다. 시험한 파일 하나를 정하고 실제로 배포한 파일과 대조한다.",
      mentions: ["배포 기록"],
    },
    {
      label: "일부 적용", title: "거절해야 할 요청이 성공했다",
      subtitle: "일부에 적용한 단계에서 멈춘다",
      diagram: drawPayrollReleaseReview(4, ["타인 급여 요청", "기대 응답", "403", "실제 응답", "200"]),
      takeaway: "**실제 응답**이 다르면 적용 범위를 넓히지 않는다.",
      narration: "일부에만 배포했을 때 전체 오류율은 낮았다. 그래도 권한 없는 요청에 급여가 돌아왔다면 즉시 적용을 멈추고 기존 버전으로 돌린다.",
      mentions: ["실제 응답"],
    },
  ],
};
