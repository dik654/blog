// 장면 1 overview, 장면 2 password-policy, 장면 3 account-lifecycle
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../record-path.ts";

const drawIrAccount = recordPath([
  ["사용자", "본인 확인", "계정 주인"],
  ["인증 수단", "기기 분실", "복구 확인"],
  ["계정 변경", "예전 역할", "권한 회수"],
], {
  path: ["1권 운영 기록", "2장 접근", "계정 확인"], origin: { x: 222, y: 25 },
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ir-account", tag: "계정 확인", question: "부서를 옮겼는데 예전 고객 명단이 보인다면?",
  scenes: [
    {
      label: "사용자", title: "로그인한 사람은 맞다",
      subtitle: "상담에서 교육으로 옮긴 직원의 계정을 살핀다",
      diagram: drawIrAccount(1, ["두 질문을 구별한다", "로그인", "성공", "고객 주소", "확인 전"]),
      takeaway: "**로그인**에 성공해도 고객 주소를 읽을 권한은 따로 확인한다.",
      narration: "어제까지 고객 상담을 맡았던 직원이 오늘은 교육팀으로 옮겼다. 같은 사람이라서 로그인이 되는 것은 자연스럽다. 그런데 어제 쓰던 고객 명단이 오늘도 열려야 할까?",
      mentions: ["로그인"],
    },
    {
      label: "인증 수단", title: "기기를 잃어버리면 어떻게 할까?",
      subtitle: "계정 복구 때도 본인을 확인한다",
      diagram: drawIrAccount(2, ["인증 수단을 바꾸는 날", "이전 기기", "등록 해제", "새 기기", "본인 확인"]),
      takeaway: "**새 기기**를 등록한 뒤 이전 기기에 남은 권한도 살핀다.",
      narration: "인증 수단을 잃어버린 사람은 계정을 복구할 수 있어야 한다. 누가 어떤 근거로 복구를 승인했는지 남긴다. 이전 기기의 등록과 사용 중인 세션을 정리한 뒤 당사자에게 알린다.",
      mentions: ["새 기기"],
    },
    {
      label: "계정 변경", title: "인사 기록과 권한을 맞춘다",
      subtitle: "이동한 날에 바뀐 업무를 확인한다",
      diagram: drawIrAccount(3, ["부서 이동 직후", "교육 자료", "조회 허용", "고객 주소", "조회 거절"]),
      takeaway: "**고객 주소**를 열 수 없다는 결과까지 확인한다.",
      narration: "교육팀 업무에 필요한 자료를 새로 열 수 있게 하고 이전에 쓰던 고객 명단은 닫는다. 계정 관리 시스템에서 바꾼 권한이 실제 업무 화면에도 적용됐는지 대조한다.",
      mentions: ["고객 주소"],
    },
  ],
};
