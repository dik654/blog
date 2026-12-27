import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { trace } from "./trace.ts";

export const CUSTOMER_PART = {
  id: "review-customer-trace", tag: "1부 고객", question: "경보를 누가 판단할까?",
  scenes: trace("거래 검토", "수취인 세 명", {
    title: "경보 한 건에 세 거래가 묶였다", subtitle: "검토할 범위와 담당자를 정한다",
    compare: ["대상과 담당자", "대상", "출금 세 건", "맡은 사람", "확인 전"],
    takeaway: "**거래 검토**는 어떤 사실을 누가 확인할지 정하면서 시작한다.",
    narration: "같은 고객의 세 건을 함께 볼 사람이 필요하다. 추가 자료를 요청할 사람과 최종 판단을 맡을 사람도 확인한다.",
    mentions: ["거래 검토"],
  }, [
    {
      target: "risk-priority", node: ["위험 평가", "출금 세 건", "검토 순서"],
      title: "무엇을 먼저 살펴볼까?", subtitle: "위험과 기존 대책을 나란히 놓는다",
      compare: ["같은 건의 두 질문", "노출", "어떤 위험인가", "대책", "무엇이 남나"],
      takeaway: "이미 확인한 내용과 남은 위험을 보고 **검토 순서**를 정한다.",
      narration: "담당자는 해당 서비스에서 어떤 위험을 예상했는지 살핀다. 이미 갖춘 대책이 어디까지 작동하는지 보고 여전히 모르는 사실부터 확인한다.",
      mentions: ["검토 순서"],
    },
    {
      target: "alert-review", node: ["경보 판단", "검토 순서", "검토 결과"],
      title: "알게 된 사실과 남은 의문을 구분한다", subtitle: "기록을 검토해 보고 여부를 판단한다",
      compare: ["검토 기록에 남길 것", "확인한 점", "거래의 목적", "남은 의문", "자금의 출처"],
      takeaway: "**검토 결과**에는 결론을 내린 근거도 들어간다.",
      narration: "담당자가 거래 자료에서 찾은 사실을 정리한다. 추가 확인이 필요한 점과 보고 여부를 어떻게 판단했는지 정해진 권한 안에서 기록한다.",
      mentions: ["검토 결과"],
    },
  ], { path: ["2권 거래 검토", "1부 고객"], origin: { x: 222, y: 25 } }),
} satisfies ShortExplainerSpec;
