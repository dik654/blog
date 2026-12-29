import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../../../../../content/book-toc/flow/isms-aml/record-path.ts";

const drawOneWithdrawalRead = recordPath([
  ["합계", "세 요청", "세 개"],
  ["선택", "요청 번호", "첫째 건"],
  ["비교", "실행 내역", "주소 일치"],
]);

export const READ_REQUEST: ShortExplainerSpec = {
  id: "one-withdrawal-read", tag: "요청 한 건", question: "같은 한 개라는 말로 출금이 정해질까?",
  scenes: [
    {
      label: "합계", title: "세 건의 수량을 더했다",
      subtitle: "받는 곳은 아직 표시하지 않았다",
      diagram: drawOneWithdrawalRead(1, ["수량 합계", "요청 건수", "세 건", "총수량", "세 개"]),
      takeaway: "**총수량**을 봐도 받는 곳은 알 수 없다.",
      narration: "세 건이 각각 한 개씩이다. 첫째와 둘째가 받을 곳이 서로 바뀌어도 합계는 같다.",
      mentions: ["총수량"],
    },
    {
      label: "선택", title: "첫째 건을 따로 꺼냈다",
      subtitle: "수량과 받을 주소를 한 줄로 읽는다",
      diagram: drawOneWithdrawalRead(2, ["요청 기록", "수량", "한 개", "주소", "주소 가"]),
      takeaway: "**주소 가**가 첫째 건의 목적지다.",
      narration: "사용자가 확인한 내용과 실제 실행할 내용을 같은 번호로 찾는다. 네트워크와 자산 종류까지 구분해야 한다.",
      mentions: ["주소 가"],
    },
    {
      label: "비교", title: "첫 번째 거래의 받을 곳이 맞다",
      subtitle: "이제 승인 절차를 확인한다",
      diagram: drawOneWithdrawalRead(3, ["첫째 건", "고객 확인", "주소 가", "전송 기록", "주소 가"]),
      takeaway: "두 기록의 **주소 일치**를 확인했다.",
      narration: "첫째 건에서 고객이 확인한 주소로 보냈다. 누가 승인했고 어떤 조건으로 서명을 허용했는지는 따로 확인한다.",
      mentions: ["주소 일치"],
    },
  ],
};

const drawOneWithdrawalSign = recordPath([
  ["화면", "고객 요청", "승인 내용"],
  ["검사", "두 기록", "주소 다름"],
  ["중단", "다른 주소", "서명 거절"],
]);

export const CHECK_SIGNING: ShortExplainerSpec = {
  id: "one-withdrawal-sign", tag: "서명 전", question: "0.3 BTC가 같아도 언제 멈춰야 할까?",
  scenes: [
    {
      label: "화면", title: "민지의 출금 0.3 BTC를 살핀다",
      subtitle: "앞의 세 건과 별개의 예다",
      diagram: drawOneWithdrawalSign(1, ["화면의 값", "보낼 금액", "0.3 BTC", "받을 곳", "주소 나"]),
      takeaway: "**승인 내용**에 받을 주소까지 적어 둔다.",
      narration: "민지는 주소 나로 0.3 BTC를 보내려 한다. 업무 담당자는 이 요청과 한도를 검토한다. 시험을 위해 서명 장치에 전달할 주소만 바꿔 본다.",
      mentions: ["승인 내용"],
    },
    {
      label: "검사", title: "승인한 주소와 다른 값이 도착했다",
      subtitle: "두 기록에서 수량은 그대로다",
      diagram: drawOneWithdrawalSign(2, ["받을 주소", "승인 내용", "주소 나", "서명 대상", "주소 다"]),
      takeaway: "**주소 다**는 민지가 확인한 값과 다르다.",
      narration: "승인한 거래와 서명할 거래를 같은 형식으로 읽는다. 주소 한 곳이 달라진 것만으로도 멈춰야 한다.",
      mentions: ["주소 다"],
    },
    {
      label: "중단", title: "서명하지 않고 이유를 남긴다",
      subtitle: "고객 확인부터 다시 거쳐야 한다",
      diagram: drawOneWithdrawalSign(3, ["시험 결과", "서명 횟수", "영 회", "차이", "받을 주소"]),
      takeaway: "**서명 거절**이 이 시험에서 기대하는 결과다.",
      narration: "서명 장치를 쓸 권한이 있어도 다른 주소로 보낼 권한은 없다. 승인자와 서명 담당자가 다르게 받은 내용을 기록한다.",
      mentions: ["서명 거절"],
    },
  ],
};

const drawOneWithdrawalTrace = recordPath([
  ["서명", "확인한 요청", "서명 완료"],
  ["지연", "전송 요청", "결과 미상"],
  ["대조", "확정 기준", "한 번 차감"],
]);

export const TRACE_PAYMENT: ShortExplainerSpec = {
  id: "one-withdrawal-trace", tag: "전송 이후", question: "노드의 응답이 끊기면 어느 내역을 볼까?",
  scenes: [
    {
      label: "서명", title: "이번에는 주소까지 일치했다",
      subtitle: "전송 결과는 아직 알 수 없다",
      diagram: drawOneWithdrawalTrace(1, ["0.3 BTC 출금", "서명", "완료", "블록 포함", "미확인"]),
      takeaway: "**서명 완료**만으로 장부를 줄이지 않는다.",
      narration: "이번 예에서는 같은 출금에 필요한 승인을 다 받았다. 거래를 받아 줄 노드에 제출하고 응답을 기다린다.",
      mentions: ["서명 완료"],
    },
    {
      label: "지연", title: "기다리던 응답이 오지 않았다",
      subtitle: "같은 요청으로 거래를 새로 만들지 않는다",
      diagram: drawOneWithdrawalTrace(2, ["조회할 자료", "요청 번호", "한 건", "거래 기록", "확인 중"]),
      takeaway: "**결과 미상**인 동안 기존 거래를 조회한다.",
      narration: "응답이 늦어도 거래가 이미 전달됐을 수 있다. 출금 번호로 기존 거래를 찾아 네트워크의 기록을 확인한다.",
      mentions: ["결과 미상"],
    },
    {
      label: "대조", title: "기존 거래의 확정을 확인했다",
      subtitle: "재조회해도 장부에 같은 건을 또 쓰지 않는다",
      diagram: drawOneWithdrawalTrace(3, ["장부 반영", "첫 조회", "한 번 차감", "다시 조회", "추가 없음"]),
      takeaway: "**다시 조회**해도 차감 횟수는 늘지 않는다.",
      narration: "정해 둔 확정 기준을 충족한 거래 한 건을 찾았다. 장부에 남긴 처리 번호로 이미 반영한 출금인지 확인한다.",
      mentions: ["다시 조회"],
    },
  ],
};

const drawOneWithdrawalTest = recordPath([
  ["점검", "백업 자료", "복원 시험"],
  ["교체", "이전 권한", "사용 중지"],
  ["판단", "시험 기록", "재개 판단"],
]);

export const TEST_RECOVERY: ShortExplainerSpec = {
  id: "one-withdrawal-test", tag: "복구 시험", question: "백업이 있어도 지갑을 열지 못하는 경우는?",
  scenes: [
    {
      label: "점검", title: "복구용 자료를 실제 시험에 쓴다",
      subtitle: "서명 권한과 담당자 목록도 확인한다",
      diagram: drawOneWithdrawalTest(1, ["모의 환경", "백업", "보관 중", "복원", "시험 전"]),
      takeaway: "**백업**이 있다는 사실만으로는 복구 시간을 알 수 없다.",
      narration: "실제 고객의 출금과 분리한 시험 환경에서 키를 복구한다. 담당자와 기기, 정책 버전이 맞는지도 확인한다.",
      mentions: ["백업"],
    },
    {
      label: "교체", title: "예전 권한을 다시 쓸 수 있을까?",
      subtitle: "옛 승인과 새 승인을 따로 시험한다",
      diagram: drawOneWithdrawalTest(2, ["교체 후 시험", "옛 권한", "거절", "새 권한", "검사 진행"]),
      takeaway: "**옛 권한**으로 요청했을 때 처리를 거절해야 한다.",
      narration: "예전 승인자가 남아 있거나 옛 키로 계속 서명할 수 있다면 운영을 멈춘다. 새 권한으로도 모든 승인 조건을 빠짐없이 시험한다.",
      mentions: ["옛 권한"],
    },
    {
      label: "판단", title: "장부까지 맞춰 보고 재개를 정한다",
      subtitle: "승인하지 않은 처리가 한 건이라도 있으면 멈춘다",
      diagram: drawOneWithdrawalTest(3, ["대조 결과", "무단 처리", "영 건", "미확인 건", "영 건"]),
      takeaway: "**무단 처리**와 미확인 건을 각각 센다.",
      narration: "복구와 거절 시험에 통과하고 장부까지 맞아야 범위를 제한해 재개할 수 있다. 결함이 발견되면 다시 중단하고 확인한 절차로 돌아간다.",
      mentions: ["무단 처리"],
    },
  ],
};
