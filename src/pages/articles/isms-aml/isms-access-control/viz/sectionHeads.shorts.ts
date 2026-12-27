import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../../../../../content/book-toc/flow/isms-aml/record-path.ts";

const drawIrEffective = recordPath([
  ["권한 모으기", "두 경로", "두 작업"],
  ["조건 적용", "승인 내용", "읽기만"],
  ["금지 확인", "내보내기", "조회만 허용"],
]);

export const PERMISSION_STEPS: ShortExplainerSpec = {
  id: "ir-effective", tag: "실제 권한", question: "직접 받은 권한까지 더하면 어떤 작업을 할 수 있을까?",
  scenes: [
    {
      label: "권한 모으기", title: "두 곳에서 받은 권한을 모은다",
      subtitle: "같은 권한은 한 번만 센다",
      diagram: drawIrEffective(1, ["앨리스가 받은 권한", "개인에게", "조회", "상담원 역할", "조회와 반출"]),
      takeaway: "개인과 역할에 **조회**가 겹친다. 가능한 작업은 두 가지다.",
      narration: "앨리스에게 직접 허용한 일은 조회다. 상담원 역할에는 조회와 자료 내보내기가 있다. 둘을 합치면 조회와 내보내기가 남는다.",
      mentions: ["조회"],
    },
    {
      label: "조건 적용", title: "이번에 승인한 일을 남긴다",
      subtitle: "배송 문의를 확인하는 시간이다",
      diagram: drawIrEffective(2, ["승인 요청서와 대조", "주소 조회", "승인함", "명단 반출", "승인 안 함"]),
      takeaway: "이번 요청에서 **주소 조회**만 조건을 충족한다.",
      narration: "작업 요청서에는 주문의 배송 주소를 확인할 수 있다고 적혀 있다. 자료를 밖으로 내보내는 작업은 이번 승인 범위에 들지 않는다.",
      mentions: ["주소 조회"],
    },
    {
      label: "금지 확인", title: "따로 금지한 일이 있는지 확인한다",
      subtitle: "금지 규칙을 적용하고 남은 권한",
      diagram: drawIrEffective(3, ["최종 결정", "주소 보기", "허용", "명단 받기", "금지"]),
      takeaway: "지금 서비스가 허용하는 작업은 **주소 보기** 하나다.",
      narration: "자료 내보내기는 별도 금지 규칙에도 걸린다. 앞 단계에서 이미 빠진 작업을 한 번 더 제외해도 남은 조회 권한은 그대로다. 이 순서를 식으로 확인해 보자.",
      mentions: ["주소 보기"],
    },
  ],
};

const drawIrApproval = recordPath([
  ["신청", "작업 요청", "범위 지정"],
  ["승인", "역할 구분", "별도 확인"],
  ["종료", "작업 완료", "권한 회수"],
]);

export const APPROVAL_ROLES: ShortExplainerSpec = {
  id: "ir-approval", tag: "직무 분리", question: "권한을 달라고 한 사람이 직접 승인해도 될까?",
  scenes: [
    {
      label: "신청", title: "필요한 작업과 시간을 적는다",
      subtitle: "이번에는 배송 주소 정정이 필요하다",
      diagram: drawIrApproval(1, ["상담원의 요청", "가능한 일", "조회", "추가 요청", "주소 수정"]),
      takeaway: "**주소 수정**은 새로 신청할 일이다.",
      narration: "주소를 읽은 뒤에 고객이 오타를 고쳐 달라고 했다. 상담원은 정정할 주문과 수정할 항목, 작업에 필요한 시간을 적어 변경 권한을 신청한다.",
      mentions: ["주소 수정"],
    },
    {
      label: "승인", title: "다른 사람이 요청을 검토한다",
      subtitle: "승인 권한까지 함께 주지 않는다",
      diagram: drawIrApproval(2, ["두 사람의 역할", "상담원", "변경 신청", "관리자", "근거 검토"]),
      takeaway: "**관리자**가 수정 사유와 범위를 확인한다.",
      narration: "권한을 요청한 사람이 자기 신청을 승인할 수 있다면 승인 절차가 제 역할을 하기 어렵다. 이 예에서는 관리자가 근거와 범위를 살펴 신청을 승인하거나 거절한다.",
      mentions: ["관리자"],
    },
    {
      label: "종료", title: "작업을 마치면 임시 권한을 거둔다",
      subtitle: "원래 역할로 돌아갔는지 본다",
      diagram: drawIrApproval(3, ["정정을 마친 다음", "조회 권한", "유지", "수정 권한", "회수"]),
      takeaway: "**수정 권한**을 거둔 뒤에도 조회는 가능하다.",
      narration: "승인한 한 건의 작업을 마치고 수정할 권한을 거둔다. 요청서와 처리 내역을 맞춰 보고 추가 권한이 실제로 남지 않았는지 확인한다.",
      mentions: ["수정 권한"],
    },
  ],
};
