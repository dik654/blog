import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { trace } from "./trace.ts";

export const SERVICE_VOLUME = {
  id: "review-service-records", tag: "1권 운영 기록", question: "퇴사자의 권한은 사라졌을까?",
  scenes: trace("퇴사 기록", "어제 6시", {
    title: "마지막 근무가 어제 끝났다", subtitle: "고객 자료실의 권한도 사라졌을까?",
    compare: ["어제 오후 6시", "인사팀", "퇴사 처리", "자료실", "확인 전"],
    takeaway: "**퇴사 기록**에서 계정과 시각을 찾는다.",
    narration: "한 직원이 어제 오후 6시에 퇴사했다. 인사팀이 기록한 시각을 기준으로 고객 자료실과 내부 시스템의 기록을 찾아보자.",
    mentions: ["퇴사 기록"],
  }, [
    {
      target: "account-trace", node: ["계정 확인", "퇴사 시각", "회수 기록"],
      title: "다섯 분 사이에 무슨 일이 있었을까?", subtitle: "퇴사와 권한 회수 시각을 비교한다",
      compare: ["두 기록의 시간차", "퇴사", "오후 6시", "권한 회수", "오후 6시 5분"],
      takeaway: "**회수 기록**은 퇴사 처리보다 5분 늦다.",
      narration: "퇴사 직후에도 한동안 권한이 남아 있었다. 그사이에 실제로 조회가 있었는지 알려면 이 계정의 이용 기록도 확인해야 한다.",
      mentions: ["회수 기록"],
    },
    {
      target: "data-trace", node: ["자료 확인", "회수 기록", "자료의 경로"],
      title: "사본에도 같은 제한이 걸릴까?", subtitle: "저장한 곳과 복구한 곳을 함께 본다",
      compare: ["어디까지 볼까", "원본", "자료실", "사본", "복구 서버"],
      takeaway: "**자료의 경로**를 따라가면 복구한 사본도 점검할 수 있다.",
      narration: "기존 자료실에서 권한을 거둬도 사본에는 과거 설정이 남을 수 있다. 어떤 서버로 복구했고 누구에게 접근을 허용했는지 살펴본다.",
      mentions: ["자료의 경로"],
    },
  ], { path: ["1권 운영 기록"], origin: { x: 222, y: 25 } }),
} satisfies ShortExplainerSpec;
