// 장면 1 overview, 장면 2 zone-flow-policy, 장면 3 detect-enforce-observe, 장면 4 infra-release
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../record-path.ts";

const drawPayrollPathCheck = recordPath([
  ["조회 요청", "급여 화면", "조회 한 건"],
  ["연결 규칙", "출발과 목적지", "통과 여부"],
  ["처리 기록", "통과한 요청", "조회 거절"],
  ["변경 시험", "같은 요청", "두 버전 대조"],
], {
  path: ["1권 운영 기록", "3장 자료 경로", "구간 확인"], origin: { x: 222, y: 25 },
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "payroll-path-check", tag: "구간 확인", question: "연결을 허용했는데 급여를 못 본 이유는?",
  scenes: [
    {
      label: "조회 요청", title: "조회 한 건을 따라간다",
      subtitle: "본인 급여를 열 때의 경로다",
      diagram: drawPayrollPathCheck(1, ["정상 경로", "화면", "API에 요청", "API", "DB에 질의"]),
      takeaway: "급여 **화면**에서 자료를 읽어 올 때 두 구간을 지난다.",
      narration: "급여 화면에서 조회를 누르면 API가 요청을 받는다. 이 서비스가 데이터베이스에 값을 요청할 때는 별도의 연결을 쓴다.",
      mentions: ["화면"],
    },
    {
      label: "연결 규칙", title: "두 구간에 다른 규칙을 쓴다",
      subtitle: "예시에서 허용한 포트 번호다",
      diagram: drawPayrollPathCheck(2, ["규칙 두 줄", "화면 → API", "443", "API → DB", "5432"]),
      takeaway: "**443**으로 들어온 요청과 **5432**로 나간 질의를 구별한다.",
      narration: "화면에서 API로 갈 때는 443번 포트로 연결한다. 데이터베이스의 5432번 포트에는 정해진 API 서비스만 연결할 수 있다.",
      mentions: ["443", "5432"],
    },
    {
      label: "처리 기록", title: "다른 직원의 급여를 요청했다",
      subtitle: "본인 것만 볼 수 있는 계정이다",
      diagram: drawPayrollPathCheck(3, ["같은 요청의 결과", "방화벽", "통과", "급여 서비스", "403 거절"]),
      takeaway: "방화벽을 통과해도 급여 서비스에서 **403 거절**이 나올 수 있다.",
      narration: "접속은 허용됐지만 이 계정은 다른 직원의 급여를 볼 수 없다. 급여 서비스가 요청을 거절하고 급여 자료를 읽지 않았는지 확인한다.",
      mentions: ["403 거절"],
    },
    {
      label: "변경 시험", title: "규칙을 바꿔도 결과가 같을까?",
      subtitle: "변경 전후에 같은 두 건을 보낸다",
      diagram: drawPayrollPathCheck(4, ["기대하는 결과", "본인 급여", "두 번 다 허용", "타인 급여", "두 번 다 거절"]),
      takeaway: "**본인 급여**를 계속 볼 수 있고 **타인 급여**는 한 번도 읽히지 않아야 한다.",
      narration: "기존 규칙과 바꿀 규칙을 같은 조건에서 시험한다. 새 규칙이 모든 요청을 거절하면 타인 급여를 보호해도 정상 업무가 멈춘다.",
      mentions: ["본인 급여", "타인 급여"],
    },
  ],
};
