import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../../../../../content/book-toc/flow/isms-aml/record-path.ts";

const drawIrCredential = recordPath([
  ["현재 기록", "저장 방식", "버전 구분"],
  ["전환 시점", "인증 결과", "성공 후 변경"],
  ["남은 계정", "미접속자", "재설정 안내"],
]);

export const CREDENTIAL_CHANGE: ShortExplainerSpec = {
  id: "ir-credential", tag: "인증 수단", question: "예전 방식으로 저장한 비밀번호는 어떻게 바꿀까?",
  scenes: [
    {
      label: "현재 기록", title: "저장한 형식이 다르다",
      subtitle: "비밀번호 원문 없이도 적용한 설정을 알 수 있다",
      diagram: drawIrCredential(1, ["계정별 저장 이력", "자주 접속", "새 방식", "장기 미접속", "이전 방식"]),
      takeaway: "**이전 방식**이 남은 계정부터 골라낸다.",
      narration: "저장한 형식과 설정값, 버전을 보면 어떤 계정에 예전 방식이 남았는지 알 수 있다. 비밀번호 원문을 운영 기록에 남길 필요는 없다.",
      mentions: ["이전 방식"],
    },
    {
      label: "전환 시점", title: "로그인 성공을 확인한다",
      subtitle: "이전 설정에서 새 설정으로 넘어가는 시점",
      diagram: drawIrCredential(2, ["본인 확인 결과", "성공", "새로 저장", "실패", "저장값 유지"]),
      takeaway: "인증에 성공하면 새 설정으로 계산해 **새로 저장**한다.",
      narration: "정상 로그인을 확인한 뒤 새 설정으로 계산한 값과 버전을 함께 갱신한다. 입력이 틀렸을 때는 그 입력으로 저장값을 바꾸지 않는다.",
      mentions: ["새로 저장"],
    },
    {
      label: "남은 계정", title: "접속하지 않은 계정은 남는다",
      subtitle: "전환 기한과 복구 절차를 정한다",
      diagram: drawIrCredential(3, ["전환 기한 뒤", "접속한 계정", "갱신 확인", "남은 계정", "재설정 안내"]),
      takeaway: "**재설정 안내**를 보낸 뒤에도 본인 확인이 필요하다.",
      narration: "오랫동안 접속하지 않은 사람은 자동으로 전환되지 않는다. 이전 방식이 남은 계정을 세고 기한이 지나면 본인 확인을 거쳐 비밀번호를 다시 설정하게 한다.",
      mentions: ["재설정 안내"],
    },
  ],
};

const drawIrRelease = recordPath([
  ["수정 요청", "오류 기록", "수정안 확인"],
  ["검사", "같은 입력", "결과 대조"],
  ["배포", "승인한 파일", "운영본 확인"],
]);

export const RELEASE_RECORD: ShortExplainerSpec = {
  id: "ir-release", tag: "배포 대조", question: "수정한 코드가 출금 서버에도 들어갔을까?",
  scenes: [
    {
      label: "수정 요청", title: "문제를 기록한다",
      subtitle: "출금 한도를 바꾸는 화면을 예로 든다",
      diagram: drawIrRelease(1, ["변경 권한 예시", "승인자", "변경 가능", "조회자", "변경 거절"]),
      takeaway: "조회자에게는 **변경 거절**이 기대한 결과다.",
      narration: "먼저 누가 어떤 일을 할 수 있어야 하는지 정한다. 한도 조회만 허용한 계정이라면 한도를 바꿀 수 없어야 한다. 이 조건을 수정 요청에 남긴다.",
      mentions: ["변경 거절"],
    },
    {
      label: "검사", title: "같은 조건에서 다시 확인한다",
      subtitle: "허용할 요청과 거절할 요청을 모두 본다",
      diagram: drawIrRelease(2, ["시험 환경의 결과", "승인자", "변경 완료", "조회자", "거절 확인"]),
      takeaway: "**거절 확인**과 함께 정상 업무도 계속되는지 본다.",
      narration: "수정한 버전에 같은 역할과 같은 입력을 적용한다. 조회자에게서 변경을 막았는지 보고 승인자의 정상 처리도 확인한 뒤 결과를 그 버전에 연결한다.",
      mentions: ["거절 확인"],
    },
    {
      label: "배포", title: "운영본을 확인한다",
      subtitle: "파일이 다르면 시험 결과를 그대로 쓸 수 없다",
      diagram: drawIrRelease(3, ["변경 요청에 남길 버전", "이번 배포", "버전 12", "복구 대상", "버전 11"]),
      takeaway: "**버전 12**가 실제 서버에서 동작하는지 확인한다.",
      narration: "승인받은 빌드와 현재 동작하는 파일의 요약값을 대조한다. 문제가 생겼을 때 어느 버전으로 돌아갈지, 복구 뒤 무엇을 확인할지도 배포 내역에 적는다.",
      mentions: ["버전 12"],
    },
  ],
};
