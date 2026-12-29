// 장면 1 overview, 장면 2 data-password-boundary, 장면 3 key-lifecycle, 장면 4 release-gate
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../record-path.ts";

const drawPayrollRecordAccess = recordPath([
  ["업무 구분", "저장할 두 값", "사용 목적"],
  ["저장 방법", "사용 목적", "서로 다른 기록"],
  ["키 관리", "보호한 계좌", "키 버전"],
  ["복구 확인", "이전 사본", "열람 권한"],
], {
  path: ["1권 운영 기록", "3장 자료 경로", "저장 보호"], origin: { x: 66, y: 99 },
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "payroll-record-access", tag: "저장 보호", question: "급여를 보낼 때 다시 꺼낼 값은 무엇일까?",
  scenes: [
    {
      label: "업무 구분", title: "로그인하고 급여를 보낸다",
      subtitle: "한 직원의 두 값을 따라간다",
      diagram: drawPayrollRecordAccess(1, ["값을 쓰는 목적", "비밀번호", "로그인 확인", "계좌번호", "송금 대상"]),
      takeaway: "**비밀번호**는 맞는지 확인하고 **계좌번호**는 송금할 때 다시 읽는다.",
      narration: "직원이 로그인하고 급여 담당자가 송금할 계좌를 확인하는 경우를 생각해 보자. 두 값은 다시 사용할 때 필요한 결과가 다르다.",
      mentions: ["비밀번호", "계좌번호"],
    },
    {
      label: "저장 방법", title: "원문을 읽어야 할 때와 맞는지 볼 때",
      subtitle: "두 값을 서로 다르게 보관한다",
      diagram: drawPayrollRecordAccess(2, ["저장한 형태", "계좌번호", "암호문", "비밀번호", "검증용 해시"]),
      takeaway: "송금할 때 다시 읽을 계좌번호는 **암호문**으로 보관한다.",
      narration: "계좌번호는 필요한 때에 권한을 확인한 뒤 복원한다. 비밀번호는 검증용 해시와 설정을 보관하고 로그인할 때 입력한 값이 맞는지 확인한다.",
      mentions: ["암호문"],
    },
    {
      label: "키 관리", title: "무엇을 보호한 키인지 표시한다",
      subtitle: "자료용 키와 그 키를 보호하는 키를 나눈다",
      diagram: drawPayrollRecordAccess(3, ["키의 용도", "자료용 키", "계좌 보호", "관리용 키", "자료용 키 보호"]),
      takeaway: "**자료용 키**를 바꾸는지, 그 키를 보호하는 **관리용 키**를 바꾸는지 먼저 정한다.",
      narration: "계좌 자료를 암호화한 키도 따로 보호한다. 어느 키를 교체하는지에 따라 다시 저장해야 할 기록이 달라진다.",
      mentions: ["자료용 키", "관리용 키"],
    },
    {
      label: "복구 확인", title: "이전 사본에서 한 건을 복구한다",
      subtitle: "시험용 계좌로 권한을 확인한다",
      diagram: drawPayrollRecordAccess(4, ["두 가지 시험", "승인된 업무", "복구 성공", "열람 권한 없음", "읽기 거절"]),
      takeaway: "복구에 성공한 뒤에도 **열람 권한 없음**을 확인한 요청은 거절해야 한다.",
      narration: "백업한 파일을 열 수 있는지 본다. 이어서 승인된 업무만 필요한 기록을 읽을 수 있는지 확인한다. 두 결과를 같은 복구 훈련 기록에 남긴다.",
      mentions: ["열람 권한 없음"],
    },
  ],
};
