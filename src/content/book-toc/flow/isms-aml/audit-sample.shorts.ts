import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { trace } from "./trace.ts";

export const AUDIT_CHAPTER = {
  id: "review-audit-sample", tag: "1장 심사", question: "회수한 권한을 어떻게 확인할까?",
  scenes: trace("퇴사 처리", "어제 오후 6시", {
    title: "어제 퇴사한 직원 한 명을 고른다", subtitle: "인사팀과 자료실의 기록을 잇는다",
    compare: ["한 사람의 기록", "퇴사일", "어제", "계정 상태", "확인 전"],
    takeaway: "**퇴사 처리** 한 건으로 관리 절차가 실제로 작동했는지 확인한다.",
    narration: "계정의 사용을 중지했다고 담당자가 적었다. 이 문장을 확인하려면 어느 시스템의 어떤 계정을 몇 시에 중지했다는 뜻인지부터 알아야 한다.",
    mentions: ["퇴사 처리"],
  }, [
    {
      target: "isms-aml/isms-overview", node: ["심사 범위", "퇴사 한 건", "담당 시스템"],
      title: "어디까지 심사할까?", subtitle: "서비스의 자료와 담당자를 찾는다",
      compare: ["자료를 어디서 찾나", "인사팀", "퇴사 알림", "자료실", "권한 회수"],
      takeaway: "어떤 시스템이 결정을 내렸는지 알아야 **심사 범위**를 정할 수 있다.",
      narration: "인사팀이 퇴사 사실을 알리고 자료실 관리자가 권한을 거둔다. 한쪽의 처리 결과를 다른 쪽에서 확인하기까지의 과정도 함께 살펴본다.",
      mentions: ["심사 범위"],
    },
    {
      target: "isms-aml/isms-audit-checklist", node: ["표본 선택", "담당 시스템", "회수한 권한"],
      title: "표본으로 어디까지 알 수 있을까?", subtitle: "대상 전체에서 표본을 고른다",
      compare: ["한 건이 보여 주는 범위", "이 계정", "회수 확인", "다른 계정", "별도 점검"],
      takeaway: "**표본 선택** 방식에 따라 놓치기 쉬운 경우가 달라진다.",
      narration: "이 계정의 권한이 사라진 것은 확인했다. 같은 부서의 일반 계정만 골랐다면 관리자 계정이 어떻게 처리됐는지는 여전히 모른다.",
      mentions: ["표본 선택"],
    },
    {
      target: "isms-aml/isms-practical-guide", node: ["원본 대조", "회수한 권한", "원본 기록"],
      title: "요청한 일과 실제로 한 일을 잇는다", subtitle: "다음 담당자도 찾을 수 있는 기록을 쓴다",
      compare: ["무엇으로 다시 볼까", "작업 요청", "회수 예정", "변경 이력", "회수 완료"],
      takeaway: "**원본 기록**에서 처리한 계정과 시각을 다시 찾을 수 있어야 한다.",
      narration: "회수 요청서에 적힌 번호를 계정의 변경 이력과 대조한다. 두 기록의 대상과 처리 시각을 남기면 심사 때 같은 경로를 다시 따라갈 수 있다.",
      mentions: ["원본 기록"],
    },
  ], { path: ["1권 운영 기록", "1부 계정", "1장 심사"], origin: { x: 222, y: 25 } }),
} satisfies ShortExplainerSpec;
