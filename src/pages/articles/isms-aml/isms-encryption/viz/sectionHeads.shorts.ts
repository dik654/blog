import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../../../../../content/book-toc/flow/isms-aml/record-path.ts";

const drawPayrollDataChoice = recordPath([
  ["급여 지급", "계좌번호", "다시 읽기"],
  ["로그인", "비밀번호", "일치 여부"],
  ["기록 점검", "확인 결과", "민감 정보 제외"],
]);

export const PURPOSE: ShortExplainerSpec = {
  id: "payroll-data-choice", tag: "저장 기준", question: "저장할 때부터 원문이 다시 필요한지 묻는다",
  scenes: [
    {
      label: "급여 지급", title: "계좌번호는 은행에 보낼 값이다",
      subtitle: "이 예에서는 송금할 때 원문이 필요하다",
      diagram: drawPayrollDataChoice(1, ["필요한 기록", "저장할 때", "암호문", "읽을 때", "승인 내역"]),
      takeaway: "계좌번호를 읽을 때 **승인 내역**을 남긴다.",
      narration: "급여를 보낼 때 담당 업무가 맞는지 확인하고 필요한 때에만 계좌번호를 읽는다. 로그에는 계좌번호 원문을 남기지 않는다.",
      mentions: ["승인 내역"],
    },
    {
      label: "로그인", title: "로그인 결과는 일치 또는 불일치다",
      subtitle: "입력한 값이 맞는지 확인한다",
      diagram: drawPayrollDataChoice(2, ["로그인 예", "보관할 것", "검증용 해시", "돌려줄 것", "일치 여부"]),
      takeaway: "로그인에는 **일치 여부**만 필요하다.",
      narration: "저장한 비밀번호를 읽어 보여 줄 필요가 없다. 표준 라이브러리가 계정별 설정으로 입력값을 확인하고 결과만 돌려준다.",
      mentions: ["일치 여부"],
    },
    {
      label: "기록 점검", title: "어떤 내용을 접속 기록에 남길까?",
      subtitle: "업무 결과를 확인할 수 있는 범위만 남긴다",
      diagram: drawPayrollDataChoice(3, ["로그인 한 건", "남길 항목", "성공 여부", "제외할 항목", "입력한 값"]),
      takeaway: "로그인 기록에는 **성공 여부**를 남기고 **입력한 값**은 담지 않는다.",
      narration: "업무를 처리하는 데 필요한 정보와 나중에 확인할 기록은 구분한다. 로그인 결과를 확인할 때 비밀번호 원문을 볼 이유는 없다.",
      mentions: ["성공 여부", "입력한 값"],
    },
  ],
};

const drawPayrollRestoreCheck = recordPath([
  ["작업 표시", "변경 전후", "두 버전"],
  ["다시 시작", "마지막 완료", "남은 자료"],
  ["복구 연습", "예전 백업", "권한 확인"],
]);

export const RECOVERY: ShortExplainerSpec = {
  id: "payroll-restore-check", tag: "복구 시험", question: "키 교체가 중간에 멈추면 어느 기록부터 볼까?",
  scenes: [
    {
      label: "작업 표시", title: "자료마다 사용한 버전을 남긴다",
      subtitle: "정기 교체를 하는 중이다",
      diagram: drawPayrollRestoreCheck(1, ["저장할 때", "이전 자료", "1판", "새 자료", "2판"]),
      takeaway: "전환 중에 **새 자료**는 2판으로 쓴다.",
      narration: "기존 키를 계속 써도 되는 정기 교체를 가정했다. 새 자료에는 새 키를 쓴다. 옛 자료를 읽을 때에는 그 자료에 적힌 버전과 허용 여부를 확인한다.",
      mentions: ["새 자료"],
    },
    {
      label: "다시 시작", title: "끝낸 기록을 확인한 뒤 이어간다",
      subtitle: "이미 끝난 작업을 되풀이하지 않는다",
      diagram: drawPayrollRestoreCheck(2, ["처리 기록", "마지막 완료", "두 번째", "다음 확인", "세 번째"]),
      takeaway: "**마지막 완료** 기록과 저장한 자료의 버전을 대조한다.",
      narration: "세 건 중 두 건을 옮긴 뒤 작업이 멈췄다. 세 번째의 실제 버전부터 확인한다. 완료 기록을 쓰기 직전에 멈췄을 수도 있기 때문이다.",
      mentions: ["마지막 완료"],
    },
    {
      label: "복구 연습", title: "백업을 읽을 수 있는지 시험한다",
      subtitle: "필요한 이전 키가 있는지 살핀다",
      diagram: drawPayrollRestoreCheck(3, ["이전 사본", "복구 권한", "승인", "필요한 키", "사용 불가"]),
      takeaway: "**필요한 키**를 쓸 수 없다면 복구 시험에 실패한 것이다.",
      narration: "승인된 시험 환경에서 필요한 자료를 복구해 본다. 예전 버전이 더 필요한지 확인하기 전까지 키를 일괄 폐기하지 않는다. 이미 사용을 금지한 키는 복구한다는 이유로 다시 허용하지 않는다.",
      mentions: ["필요한 키"],
    },
  ],
};
