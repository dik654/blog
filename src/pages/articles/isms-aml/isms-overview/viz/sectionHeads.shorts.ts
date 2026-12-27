import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../../../../../content/book-toc/flow/isms-aml/record-path.ts";

const drawIrRevoke = recordPath([
  ["회수 요청", "퇴사 알림", "계정 17번"],
  ["작업 이력", "처리 대기", "권한 삭제"],
  ["접속 기록", "시험 전", "접속 거절"],
]);

export const REVOKE_ACCESS: ShortExplainerSpec = {
  id: "ir-revoke", tag: "권한 회수", question: "어떤 기록이면 회수를 확인할 수 있을까?",
  scenes: [
    {
      label: "회수 요청", title: "오후 6시에 회수를 요청했다",
      subtitle: "자료실 계정 17번을 회수하는 예",
      diagram: drawIrRevoke(1, ["같은 사람인지 대조한다", "인사 기록", "직원 8번", "계정 기록", "계정 17번"]),
      takeaway: "**회수 요청**에 적힌 직원 번호로 계정 17번을 찾는다.",
      narration: "직원 번호와 계정 번호는 다를 수 있다. 연결표에서 직원 8번에게 발급한 자료실 계정이 17번이라는 사실부터 확인한다.",
      mentions: ["회수 요청"],
    },
    {
      label: "작업 이력", title: "오후 6시 2분에 권한을 지웠다",
      subtitle: "요청 번호로 작업을 다시 찾을 수 있다",
      diagram: drawIrRevoke(2, ["처리까지 2분", "요청한 시각", "오후 6시", "지운 시각", "오후 6시 2분"]),
      takeaway: "**작업 이력**에서 17번 계정의 권한을 지운 시각을 찾는다.",
      narration: "누가 언제 어떤 권한을 지웠는지 확인한다. 승인 기록과 변경 기록을 잇고 나면 처리 시간이 조직에서 정한 기한 안인지 판단할 수 있다.",
      mentions: ["작업 이력"],
    },
    {
      label: "접속 기록", title: "자료실이 같은 권한을 다시 확인했다",
      subtitle: "권한을 회수한 시험 계정으로 재현한 예",
      diagram: drawIrRevoke(3, ["같은 조건에서 권한만 바꿨다", "회수 전", "열람 허용", "회수 후", "열람 거절"]),
      takeaway: "**접속 기록**에서 열람을 거절한 이유까지 확인한다.",
      narration: "시험 도중 자료실 전체에 장애가 났다면 열리지 않는다는 사실만으로는 부족하다. 권한이 없어 요청을 거절했다는 기록과 정상 계정의 열람 결과를 함께 확인한다.",
      mentions: ["접속 기록"],
    },
  ],
};
