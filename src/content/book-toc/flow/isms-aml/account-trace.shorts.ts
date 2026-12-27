import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { trace } from "./trace.ts";

export const ACCOUNT_PART = {
  id: "review-account-trace", tag: "1부 계정", question: "어느 기록부터 열어 볼까?",
  scenes: trace("퇴사자 명단", "이번 달 20명", {
    title: "퇴사한 스무 명 중 세 명을 골랐다", subtitle: "각 사람이 쓰던 계정을 추적한다",
    compare: ["이번 달 퇴사자", "전체", "20명", "표본", "3명"],
    takeaway: "**퇴사자 명단**에서 표본을 고른 이유를 남긴다.",
    narration: "특권을 가졌던 직원 한 명과 다른 부서의 두 명을 골랐다고 하자. 무엇을 보려고 골랐는지 적어야 다음 사람이 표본의 한계를 알 수 있다.",
    mentions: ["퇴사자 명단"],
  }, [
    {
      target: "audit-sample", node: ["심사 표본", "세 사람", "담당 계정"],
      title: "같은 사람의 기록을 잇는다", subtitle: "이름이 같은 두 사람을 구별해야 한다",
      compare: ["어떤 자료를 잇나", "퇴사 기록", "이름과 시각", "계정 기록", "사용자 번호"],
      takeaway: "**담당 계정**을 찾으려면 사람과 계정을 연결하는 값이 필요하다.",
      narration: "이름이 같은 직원이 둘이다. 인사 기록의 사번과 계정에 남은 사용자 번호를 대응시켜 누구의 기록인지 먼저 확인한다.",
      mentions: ["담당 계정"],
    },
    {
      target: "who-can-read", node: ["접근 확인", "담당 계정", "조회 가능성"],
      title: "새 로그인이 막혔다", subtitle: "기존에 열어 둔 화면은 어떻게 될까?",
      compare: ["두 상태가 다르다", "새 로그인", "차단", "자료 조회", "추가 확인"],
      takeaway: "기존 세션을 따로 살펴야 **조회 가능성**을 판단할 수 있다.",
      narration: "계정을 중지하자 새 로그인은 차단됐다. 이미 로그인한 사용자의 세션을 어떻게 처리하는지와 자료실에서 조회 권한을 언제 확인하는지도 찾아본다.",
      mentions: ["조회 가능성"],
    },
  ], { path: ["1권 운영 기록", "1부 계정"], origin: { x: 222, y: 25 } }),
} satisfies ShortExplainerSpec;
