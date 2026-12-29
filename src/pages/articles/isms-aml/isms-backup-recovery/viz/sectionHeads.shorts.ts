import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../../../../../content/book-toc/flow/isms-aml/record-path.ts";

const drawPayrollRestoreReceipt = recordPath([
  ["확인 대기", "결과 빈칸", "재전송 보류"],
  ["조회", "요청 번호", "외부 접수증"],
  ["대조", "지급 한 건", "중복 영 건"],
]);

export const RECONCILE: ShortExplainerSpec = {
  id: "payroll-restore-receipt", tag: "지급 대조", question: "지급 결과가 비어 있으면 다시 보내도 될까?",
  scenes: [
    {
      label: "확인 대기", title: "복원한 원장에 지급 결과가 없다",
      subtitle: "지급 요청은 이미 나갔을 수 있다",
      diagram: drawPayrollRestoreReceipt(1, ["원장 한 줄", "요청 번호", "P17", "지급 결과", "확인 전"]),
      takeaway: "**확인 전**에는 같은 요청을 다시 보내지 않는다.",
      narration: "복구 지점 이후에 처리한 건은 원장에 결과가 없을 수 있다. 응답이 보이지 않는다는 사실만으로 전송이 실패했다고 판단할 수 없다.",
      mentions: ["확인 전"],
    },
    {
      label: "조회", title: "같은 요청 번호로 접수 기록을 조회한다",
      subtitle: "외부 정산 시스템을 흉내 낸 훈련이다",
      diagram: drawPayrollRestoreReceipt(2, ["요청 번호 P17", "외부 접수증", "지급 완료", "추가 전송", "영 건"]),
      takeaway: "접수증에서 **지급 완료**를 확인해 다시 보내지 않는다.",
      narration: "모의 정산 시스템에서 같은 요청 번호로 처리 상태를 조회한다. 결과가 불분명하면 담당자가 확인할 때까지 보류한다.",
      mentions: ["지급 완료"],
    },
    {
      label: "대조", title: "원장과 접수증을 다시 맞춘다",
      subtitle: "금액과 처리 횟수를 함께 확인한다",
      diagram: drawPayrollRestoreReceipt(3, ["최종 대조", "원장과 외부", "금액 일치", "중복 지급", "영 건"]),
      takeaway: "**금액 일치**와 **중복 지급** 영 건을 확인하고 근거를 남긴다.",
      narration: "정산 기관의 응답을 원장에 반영하고 대조 기록을 보관한다. 같은 작업을 다시 했을 때도 지급 횟수와 금액이 바뀌지 않아야 한다.",
      mentions: ["금액 일치", "중복 지급"],
    },
  ],
};

const drawPayrollBackupPending = recordPath([
  ["사본", "11시 50분", "기록 확인"],
  ["요청", "11시 56분", "P17 접수"],
  ["대조", "외부 내역", "한 건씩 확인"],
]);

export const FIRST_LOOK: ShortExplainerSpec = {
  id: "payroll-backup-pending", tag: "복구 지점", question: "원장에서 찾을 수 없는 지급 요청은 언제 들어왔을까?",
  scenes: [
    {
      label: "사본", title: "복원한 원장은 11시 50분에 멈춰 있다",
      subtitle: "그 시점까지의 기록을 대조했다",
      diagram: drawPayrollBackupPending(1, ["복구 기준", "원장 시각", "11시 50분", "장애 시각", "정오"]),
      takeaway: "**원장 시각**과 장애 시각 사이에 처리한 일이 남아 있을 수 있다.",
      narration: "급여를 지급하는 날 정오에 서비스가 멈췄다. 사본을 복원한 뒤 최신 기록을 찾아보니 오전 열한 시 오십 분이었다.",
      mentions: ["원장 시각"],
    },
    {
      label: "요청", title: "6분 뒤 들어온 요청 P17을 찾아보자",
      subtitle: "이 요청이 들어오고 4분 뒤 업무가 멈췄다",
      diagram: drawPayrollBackupPending(2, ["기록 대조", "복원한 원장", "결과 없음", "요청 기록", "P17 접수"]),
      takeaway: "**P17 접수** 기록을 찾아 외부 처리 결과와 대조할 차례다.",
      narration: "요청 기록을 따로 보관한 덕분에 열한 시 오십육 분에 들어온 건을 찾았다. 원장에 결과가 없으므로 P17에 해당하는 정산 기록부터 확인한다.",
      mentions: ["P17 접수"],
    },
    {
      label: "대조", title: "내려받은 사본 밖의 기록까지 확인한다",
      subtitle: "정오 이전에 보낸 요청을 찾는다",
      diagram: drawPayrollBackupPending(3, ["원장 밖의 기록", "요청 번호", "P17", "확인할 곳", "정산 기관"]),
      takeaway: "같은 **요청 번호**로 **정산 기관**의 접수 내역을 조회한다.",
      narration: "훈련용 정산 시스템에서 처리 결과를 조회한다. 확인할 수 없는 거래는 보류하고, 다른 거래를 처리할 수 있을지도 따로 점검한다.",
      mentions: ["요청 번호", "정산 기관"],
    },
  ],
};
