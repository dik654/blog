import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../../../../../content/book-toc/flow/isms-aml/record-path.ts";

const drawPayrollUploadCheck = recordPath([
  ["같은 파일", "급여 표본", "두 환경"],
  ["결과 대조", "기존과 후보", "오차단 확인"],
  ["복구 확인", "이전 규칙", "재시험"],
]);

export const UPLOAD_REVIEW: ShortExplainerSpec = {
  id: "payroll-upload-check", tag: "규칙 변경", question: "새 규칙을 적용하자 정상 업로드가 막혔다면?",
  scenes: [
    {
      label: "같은 파일", title: "허용한 파일을 두 곳에 보낸다",
      subtitle: "작은 시험 환경에서 먼저 비교한다",
      diagram: drawPayrollUploadCheck(1, ["고정할 조건", "업로드 계정", "담당자", "파일 내용", "같은 표본"]),
      takeaway: "**같은 표본**을 올려야 규칙 변경이 결과에 미친 영향을 추적할 수 있다.",
      narration: "실제 급여를 쓰지 않고 정상 형식의 시험 자료를 준비한다. 계정과 요청은 고정하고 웹 방화벽 규칙만 바꾼다.",
      mentions: ["같은 표본"],
    },
    {
      label: "결과 대조", title: "새 규칙에서만 업로드를 거절했다",
      subtitle: "두 요청의 판정 기록을 꺼낸다",
      diagram: drawPayrollUploadCheck(2, ["판정 차이", "기존 규칙", "허용", "새 규칙", "차단"]),
      takeaway: "**새 규칙**이 정상 요청을 막은 지점을 찾고 적용 확대를 멈춘다.",
      narration: "새 규칙을 적용한 뒤에만 업로드가 막혔다. 두 요청의 식별자와 적용된 규칙 번호로 차단 지점을 찾는다.",
      mentions: ["새 규칙"],
    },
    {
      label: "복구 확인", title: "이전 규칙으로 돌린 뒤 다시 본다",
      subtitle: "정상 업로드와 권한 없는 요청을 시험한다",
      diagram: drawPayrollUploadCheck(3, ["복구 뒤 확인", "정상 파일", "등록 한 건", "권한 없음", "등록 영 건"]),
      takeaway: "복구 뒤 **정상 파일**이 한 번만 등록되고 권한 없는 업로드는 거절돼야 한다.",
      narration: "규칙을 복구하고 기존 요청의 처리 기록을 확인한다. 이미 등록된 파일이 있으면 다시 등록하지 않는다. 허용한 업로드와 금지한 업로드를 분리해 검사한다.",
      mentions: ["정상 파일"],
    },
  ],
};

const drawPayrollPathTrace = recordPath([
  ["접속", "직원 A", "급여 화면"],
  ["조회", "직원 B 자료", "권한 확인"],
  ["결과", "응답 이력", "자료 전송"],
]);

export const FIRST_LOOK: ShortExplainerSpec = {
  id: "payroll-path-trace", tag: "구간별 기록", question: "방화벽과 급여 서비스의 기록이 다른 이유는?",
  scenes: [
    {
      label: "접속", title: "첫 기록에는 연결을 허용했다고 적혀 있다",
      subtitle: "방화벽은 통신 규칙을 확인했다",
      diagram: drawPayrollPathTrace(1, ["방화벽 기록", "목적지", "급여 화면", "연결", "허용"]),
      takeaway: "직원 A가 **급여 화면**을 열었다.",
      narration: "직원 에이가 급여 화면에 접속했다. 방화벽의 허용 기록은 해당 경로로 통신할 수 있었다는 뜻이다. 누구의 명세서를 요청했는지는 아직 확인하지 않았다.",
      mentions: ["급여 화면"],
    },
    {
      label: "조회", title: "두 번째 기록에는 조회를 거절했다고 적혀 있다",
      subtitle: "직원 A에게는 자기 급여만 보인다",
      diagram: drawPayrollPathTrace(2, ["서비스 기록", "다른 직원", "B의 급여", "응답", "403 거절"]),
      takeaway: "**B의 급여**를 요청한 기록은 남지만 명세서는 보내지 않는다.",
      narration: "방화벽을 지났어도 서비스에서 직원 비의 명세서를 볼 권한을 확인한다. 이 요청은 거절하고 두 기록을 맞춰 어떤 일이 있었는지 살펴본다.",
      mentions: ["B의 급여"],
    },
    {
      label: "결과", title: "직원 B의 급여가 실제로 나갔을까?",
      subtitle: "거절 뒤에는 원장을 조회할 이유가 없다",
      diagram: drawPayrollPathTrace(3, ["조회가 끝난 뒤", "급여 조회", "질의 영 건", "급여 자료", "전송 영 건"]),
      takeaway: "원장의 **질의 영 건**과 서비스의 **전송 영 건**을 각각 확인한다.",
      narration: "열람을 거절하고도 자료를 읽거나 전송한 흔적이 있는지 살핀다. 같은 요청 번호로 남은 서비스 기록과 원장 기록을 대조한다.",
      mentions: ["질의 영 건", "전송 영 건"],
    },
  ],
};
