import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { trace } from "./trace.ts";

export const RECOVERY_CHAPTER = {
  id: "review-return-to-service", tag: "4장 복구", question: "어디까지 복구됐을까?",
  scenes: trace("주문 장애", "오전 9시 10분", {
    title: "주문을 받던 서비스가 멈췄다", subtitle: "마지막 백업 뒤 10분간 주문이 더 들어왔다",
    compare: ["기록 두 건의 간격", "백업 시각", "오전 9시", "장애 시각", "오전 9시 10분"],
    takeaway: "**주문 장애**가 발생한 시점과 마지막 백업 시점을 구별한다.",
    narration: "오전 9시 10분에 주문이 멈췄다. 오전 9시 백업으로 돌아가면 그사이에 들어온 주문은 어떻게 될까?",
    mentions: ["주문 장애"],
  }, [
    {
      target: "isms-aml/isms-incident-response", node: ["사고 조사", "장애 시각", "영향 범위"],
      title: "영향을 받은 업무를 좁힌다", subtitle: "복구 전에 필요한 기록을 남긴다",
      compare: ["어디까지 멈췄나", "주문 접수", "중단", "결제 기록", "확인 필요"],
      takeaway: "**영향 범위**를 좁혀야 무엇을 복구할지 정할 수 있다.",
      narration: "접수 화면이 멈춘 동안 결제까지 멈췄는지 알아야 한다. 주문과 결제의 마지막 정상 기록을 보존하고 서로 대응하는지 확인한다.",
      mentions: ["영향 범위"],
    },
    {
      target: "isms-aml/isms-backup-recovery", node: ["복구 시험", "영향 범위", "누락된 주문"],
      title: "결제 두 건에 대응할 주문이 없다", subtitle: "복구한 시점과 걸린 시간을 따로 잰다",
      compare: ["복구 뒤 확인한 결과", "주문 기록", "98건", "결제 기록", "100건"],
      takeaway: "**누락된 주문**을 찾으려면 복구한 결과를 다른 기록과 대조한다.",
      narration: "한 주문마다 결제 한 건이 있어야 하는 예다. 결제 100건 중 두 건의 주문을 찾지 못했다. 얼마 만에 서비스를 열었는지와 어디까지 자료를 되살렸는지를 나눠 본다.",
      mentions: ["누락된 주문"],
    },
  ], { path: ["1권 운영 기록", "2부 자료", "4장 복구"], origin: { x: 222, y: 99 } }),
} satisfies ShortExplainerSpec;
