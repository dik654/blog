import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { trace } from "./trace.ts";

export const RECORDS_BOOK = {
  id: "review-isms-aml", tag: "정보보호와 AML", question: "누가 결정했는지 알 수 있을까?",
  scenes: trace("출금 요청", "오전 9시", {
    title: "출금을 승인한 사람은 누구일까?", subtitle: "오전 9시부터 4분 동안 생긴 일",
    compare: ["같은 출금 건", "고객 접수", "오전 9시", "직원 승인", "오전 9시 4분"],
    takeaway: "**출금 요청** 한 건에 직원의 판단과 고객의 거래가 함께 남는다.",
    narration: "고객이 보낸 요청을 4분 뒤에 직원이 승인했다. 권한이 있는 직원이었는지와 왜 그 거래를 승인했는지는 서로 다른 기록을 봐야 알 수 있다.",
    mentions: ["출금 요청"],
  }, [
    {
      target: "service-records", node: ["운영 기록", "출금 한 건", "승인 계정"],
      title: "누가 그때 승인할 수 있었을까?", subtitle: "근무 기록과 권한 이력을 맞춘다",
      compare: ["승인한 시각에", "인사 기록", "재직 중", "업무 권한", "승인 가능"],
      takeaway: "**승인 계정**에 그 시각 어떤 권한이 있었는지 본다.",
      narration: "어제의 승인 건을 오늘의 권한표만 보고 판단하면 중간에 바뀐 내용을 놓칠 수 있다. 승인한 시점으로 돌아가 그때 누가 무슨 일을 맡았는지 찾는다.",
      mentions: ["승인 계정"],
    },
    {
      target: "transaction-review", node: ["거래 검토", "승인 계정", "판단 근거"],
      title: "왜 이 거래를 승인했을까?", subtitle: "고객의 설명과 거래 사실을 대조한다",
      compare: ["어떤 기록을 보나", "고객", "거래 목적", "직원", "검토 기록"],
      takeaway: "다른 담당자가 같은 거래를 검토할 수 있게 **판단 근거**를 남긴다.",
      narration: "승인 버튼을 누른 직원의 이름은 찾았다. 이제 어떤 거래 자료를 확인했는지, 그 자료로 설명되지 않은 점은 무엇인지 검토 기록에서 찾는다.",
      mentions: ["판단 근거"],
    },
  ]),
} satisfies ShortExplainerSpec;
