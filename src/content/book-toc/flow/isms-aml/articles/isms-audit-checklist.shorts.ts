// 장면 1 overview, 장면 2 scope-population-sample, 장면 3 trace-findings-remediation, 장면 4 audit-release
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../record-path.ts";

const drawIrSample = recordPath([
  ["전체 목록", "급여 업무", "7월 배포 200건"],
  ["표본 선택", "고를 기준", "20건 대조"],
  ["기록 연결", "확인할 단계", "16건 미확인"],
  ["재검사", "원인 파악", "새 기록 대조"],
], {
  path: ["1권 운영 기록", "1장 심사", "표본 선택"], origin: { x: 222, y: 99 },
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ir-sample", tag: "표본 선택", question: "표본 20건이 모두 정상이면 충분할까?",
  scenes: [
    {
      label: "전체 목록", title: "7월에 시스템을 몇 번 바꿨을까?",
      subtitle: "급여 서비스의 배포 이력과 심사 자료를 대조한 예",
      diagram: drawIrSample(1, ["7월 배포 기록", "전체 목록", "200건", "제출한 폴더", "10건"]),
      takeaway: "**전체 목록**이 있어야 제출한 10건이 어디서 나왔는지 알 수 있다.",
      narration: "담당자는 배포 승인서 열 장을 제출했다. 이 열 장이 전부인지 일부인지는 아직 모른다. 배포 시스템에서 같은 달의 이력을 다시 뽑아 보니 모두 이백 건이었다.",
      mentions: ["전체 목록"],
    },
    {
      label: "표본 선택", title: "어떤 건을 자세히 볼까?",
      subtitle: "무작위 추출에 위험이 큰 건과 예외 처리 건을 더했다",
      diagram: drawIrSample(2, ["직접 들여다본 범위", "선택", "20건", "나머지", "180건"]),
      takeaway: "**선택**한 20건이 모두 정상이어도 나머지 180건의 결과는 모른다.",
      narration: "일부는 무작위로 고르고 권한이 큰 배포와 예외 절차를 거친 건도 포함했다. 표본의 요청 번호로 승인과 실제 실행, 업무 결과를 연결한다.",
      mentions: ["선택"],
    },
    {
      label: "기록 연결", title: "전체 기록에 빈칸이 얼마나 있을까?",
      subtitle: "표본과 별도로 200건 모두의 기록을 연결했다",
      diagram: drawIrSample(3, ["요청부터 업무 결과까지", "연결 완료", "184건", "누락", "16건"]),
      takeaway: "**184건**은 과정을 다시 볼 수 있다. 누락된 16건은 따로 조사한다.",
      narration: "표본 스무 건을 자세히 살피는 일과 전체 이백 건에 필요한 기록이 있는지 세는 일은 다르다. 기록이 이어진 백여든네 건에도 잘못된 승인이 있을 수 있다.",
      mentions: ["184건"],
    },
    {
      label: "재검사", title: "한 사람의 권한이 남아 있다면",
      subtitle: "배포를 승인한 계정에서 퇴사자의 권한을 발견했다",
      diagram: drawIrSample(4, ["조치한 뒤의 확인", "처음 표본", "회수 확인", "새 퇴직자", "권한 대조"]),
      takeaway: "**처음 표본**과 새 퇴직자의 기록을 함께 봐야 같은 문제가 반복되는지 알 수 있다.",
      narration: "문제가 된 계정의 접근부터 막는다. 퇴사 통보가 빠진 기간을 찾아 같은 경로를 거친 다른 사람에게도 권한이 남았는지 살핀다. 고친 뒤 새로 생긴 기록으로 다시 시험한다.",
      mentions: ["처음 표본"],
    },
  ],
};
