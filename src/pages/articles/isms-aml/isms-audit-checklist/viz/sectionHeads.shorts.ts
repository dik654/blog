import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../../../../../content/book-toc/flow/isms-aml/record-path.ts";

const drawIrList = recordPath([
  ["급여 서비스", "심사 기간", "7월 한 달"],
  ["배포 기록", "전체 목록", "200건"],
  ["승인서", "제출 폴더", "10건"],
]);

export const JULY_RECORDS: ShortExplainerSpec = {
  id: "ir-list", tag: "기록 대조", question: "제출한 승인서 열 장은 어디서 왔을까?",
  scenes: [
    {
      label: "급여 서비스", title: "기간과 대상을 먼저 맞춘다",
      subtitle: "급여를 계산하는 서비스의 변경 이력을 살핀다",
      diagram: drawIrList(1, ["어느 기록을 볼까?", "시작", "7월 1일", "종료", "7월 31일"]),
      takeaway: "**7월 한 달** 동안 급여 서비스에 적용한 변경을 모은다.",
      narration: "급여 서비스와 관련 시스템을 찾는다. 변경을 승인한 날과 실제로 배포한 날이 다를 수 있으니 배포 시각을 기준으로 기간을 정한다.",
      mentions: ["7월 한 달"],
    },
    {
      label: "배포 기록", title: "배포 시스템에서 다시 뽑는다",
      subtitle: "같은 조건으로 조회한 사람에게도 같은 목록이 나와야 한다",
      diagram: drawIrList(2, ["전체 목록을 확인한 예", "배포 번호", "200개", "중복", "0개"]),
      takeaway: "**배포 번호**로 중복을 확인하고 조회 조건과 건수를 기록한다.",
      narration: "7월에 실제로 배포한 번호를 세니 중복을 뺀 이백 개였다. 조회한 시각과 원본의 요약값도 남겨 나중에 같은 목록인지 확인한다.",
      mentions: ["배포 번호"],
    },
    {
      label: "승인서", title: "제출한 열 장을 전체 목록에 표시한다",
      subtitle: "어떤 절차를 거쳐 이 열 건을 골랐을까?",
      diagram: drawIrList(3, ["자료 두 묶음의 관계", "배포 기록", "200건", "승인서", "10건"]),
      takeaway: "**승인서**가 있는 10건만 보면 다른 처리 경로를 놓칠 수 있다.",
      narration: "열 건이 모두 같은 팀의 정기 배포라면 긴급 배포의 승인 절차는 아직 알 수 없다. 표본을 선택할 기준부터 정한다.",
      mentions: ["승인서"],
    },
  ],
};

const drawIrRetest = recordPath([
  ["발견", "퇴직자", "권한 남음"],
  ["영향 범위", "같은 경로", "명단 대조"],
  ["재검사", "수정 뒤", "독립 확인"],
]);

export const AUDIT_RECHECK: ShortExplainerSpec = {
  id: "ir-retest", tag: "보완 확인", question: "계정 하나를 막은 뒤 무엇을 다시 볼까?",
  scenes: [
    {
      label: "발견", title: "첫 조치는 접근을 막는 일이다",
      subtitle: "퇴사한 사람이 쓰던 계정에 승인 권한이 남았다",
      diagram: drawIrRetest(1, ["같은 직원의 두 기록", "인사 명단", "퇴사 처리", "승인 계정", "아직 유효"]),
      takeaway: "**승인 계정**의 접근을 막고 두 기록이 달라진 시점을 찾는다.",
      narration: "인사팀에서는 퇴사 처리를 끝냈다. 그런데 승인 계정은 여전히 쓸 수 있다. 즉시 권한을 거두고 변경 전 상태와 조치 시각을 함께 남긴다.",
      mentions: ["승인 계정"],
    },
    {
      label: "영향 범위", title: "같은 경로를 거친 사람을 찾는다",
      subtitle: "퇴사 통보를 처리하지 못한 기간을 가정한다",
      diagram: drawIrRetest(2, ["통보가 빠진 기간", "퇴사 명단", "전체 확인", "회수 기록", "차이 확인"]),
      takeaway: "**퇴사 명단**과 회수 기록을 맞춰 누락된 사람을 더 찾는다.",
      narration: "한 사람에게만 일어난 일인지 확인한다. 처리하지 못한 통보와 담당자가 예외를 둔 기록도 살펴 같은 원인이 닿은 사람을 찾는다.",
      mentions: ["퇴사 명단"],
    },
    {
      label: "재검사", title: "보완 후 새 기록으로 확인한다",
      subtitle: "같은 조건을 다시 시험하고 이후의 운영도 본다",
      diagram: drawIrRetest(3, ["담당자를 나누는 이유", "구현자", "절차 수정", "검증자", "재검사"]),
      takeaway: "**검증자**는 이전 사례와 수정 후에 생긴 기록을 모두 확인한다.",
      narration: "같은 조건을 다시 넣어 퇴사 통보가 전달되고 해당 계정이 막히는지 확인한다. 수정을 맡지 않은 사람이 이후 처리한 사례까지 점검한 뒤 남은 위험을 기록한다.",
      mentions: ["검증자"],
    },
  ],
};
