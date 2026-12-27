// 장면 1 overview, 장면 2 crypto-auth, 장면 3 access-db, 장면 4 webapp-security, 장면 5 wallet-ops, 장면 6 audit-evidence
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../record-path.ts";

const drawIrWithdrawal = recordPath([
  ["출금 요청", "업무 범위", "담당자 지정"],
  ["본인 확인", "인증 수단", "복구도 확인"],
  ["원장 조회", "접근 승인", "기록 연결"],
  ["배포 이력", "코드 검토", "버전 대조"],
  ["지갑 승인", "서명 조건", "금액 대조"],
  ["전체 대조", "남은 권한", "2명 미회수"],
], {
  path: ["1권 운영 기록", "1장 심사", "원본 대조"], origin: { x: 66, y: 99 },
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ir-withdrawal", tag: "원본 대조", question: "출금 한 건을 심사한다면 어디부터 볼까?",
  scenes: [
    {
      label: "출금 요청", title: "출금 번호 하나를 고른다",
      subtitle: "고객의 요청을 처리하는 조직과 시스템을 찾는다",
      diagram: drawIrWithdrawal(1, ["업무를 나누는 기준", "고객", "출금 신청", "사업자", "승인과 처리"]),
      takeaway: "**출금 신청**이 누구의 손을 거쳐 원장에 남는지 그린다.",
      narration: "가상자산사업자에게 출금을 신청한 고객이 있다. 이 한 건을 골라 본인 확인을 맡은 팀부터 지갑을 운영하는 팀과 외부 수탁사까지 적는다. 각 단계의 책임자도 정한다.",
      mentions: ["출금 신청"],
    },
    {
      label: "본인 확인", title: "인증 수단을 잃어버렸다면",
      subtitle: "평소 로그인과 계정 복구에 쓰는 기록을 비교한다",
      diagram: drawIrWithdrawal(2, ["인증 절차 두 가지", "평소", "본인 확인", "기기 분실", "복구 기록"]),
      takeaway: "**복구 기록**에서도 승인자를 확인할 수 있어야 한다.",
      narration: "담당자가 인증 기기를 잃어버렸다고 해 보자. 정상 로그인에 여러 인증 수단을 요구해도 복구 요청 한 번으로 권한을 돌려준다면 문제가 생긴다. 본인 확인과 승인 기록을 다시 본다.",
      mentions: ["복구 기록"],
    },
    {
      label: "원장 조회", title: "원장은 누가 열어 봤을까?",
      subtitle: "운영자의 개인 계정으로 남은 내역을 대조한다",
      diagram: drawIrWithdrawal(3, ["같은 사람과 같은 기간", "접속 승인", "조회만 허용", "실행 로그", "조회 한 건"]),
      takeaway: "승인한 범위가 **조회만 허용**이라면 실제로 한 일도 조회였는지 본다.",
      narration: "운영자가 이 출금의 원장을 확인하려고 접근을 신청했다. 신청서에 적은 업무와 계정, 허용 시간, 실제로 조회한 대상을 하나씩 짝지어 본다.",
      mentions: ["조회만 허용"],
    },
    {
      label: "배포 이력", title: "검사를 통과한 버전이 맞을까?",
      subtitle: "승인한 파일과 운영 서버의 배포 기록을 비교한다",
      diagram: drawIrWithdrawal(4, ["버전 대조 예시", "승인", "버전 12", "운영 서버", "버전 12"]),
      takeaway: "**버전 12**의 빌드 기록과 배포 파일이 이어져야 한다.",
      narration: "출금 금액을 확인하는 기능을 수정했다. 시험에 통과한 버전과 출금 당시 실제로 쓰인 버전이 같은지 배포 기록과 파일의 요약값으로 확인한다.",
      mentions: ["버전 12"],
    },
    {
      label: "지갑 승인", title: "승인한 금액과 서명한 금액",
      subtitle: "출금 요청의 조건이 그대로 이어져야 한다",
      diagram: drawIrWithdrawal(5, ["서명 전에 대조한 예", "승인 금액", "10개", "서명 요청", "12개"]),
      takeaway: "승인한 **10개**와 다른 수량을 발견하면 서명 전에 멈춘다.",
      narration: "열 개를 보내기로 했는데 서명 요청에는 열두 개가 적혔다. 이때는 처리를 중단한다. 금액뿐 아니라 보낼 네트워크와 승인한 거래 내용도 일치해야 한다.",
      mentions: ["10개"],
    },
    {
      label: "전체 대조", title: "한 건에서 확인한 범위를 넓힌다",
      subtitle: "출금 업무를 떠난 직원의 권한을 전부 거뒀을까?",
      diagram: drawIrWithdrawal(6, ["같은 기간 퇴직자 52명", "회수 완료", "50명", "예외", "2명"]),
      takeaway: "권한을 거두지 못한 **2명**은 조치 후에 다시 확인한다.",
      narration: "한 건의 승인 기록이 온전해도 다른 담당자의 권한이 남았을 수 있다. 퇴직자 쉰두 명 전원을 대조하니 두 명의 접근 키가 남아 있었다. 사용을 막고 원인을 바로잡은 뒤 전체를 다시 대조한다.",
      mentions: ["2명"],
    },
  ],
};
