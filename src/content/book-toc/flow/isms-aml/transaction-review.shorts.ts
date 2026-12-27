import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { trace } from "./trace.ts";

export const TRANSACTION_VOLUME = {
  id: "review-transaction-review", tag: "2권 거래 검토", question: "출금 경보가 뜨면 무엇을 볼까?",
  scenes: trace("경보 한 건", "출금 3건", {
    title: "이번 달에는 세 번 출금했다", subtitle: "횟수가 늘어난 사정을 먼저 묻는다",
    compare: ["월말의 출금", "지난달", "1건", "이번 달", "3건"],
    takeaway: "**경보 한 건**에서 거래 횟수가 달라진 이유를 찾는다.",
    narration: "한 고객이 평소 한 번 하던 출금을 이번 달에는 세 번 했다. 횟수만 보면 이유를 알 수 없다. 누구와 무엇을 위해 거래했는지 살펴볼 차례다.",
    mentions: ["경보 한 건"],
  }, [
    {
      target: "customer-trace", node: ["거래 맥락", "횟수 변화", "확인한 사실"],
      title: "거래처가 늘었다는 설명을 들었다", subtitle: "설명과 기록이 맞는 범위를 구분한다",
      compare: ["확인한 두 자료", "고객 설명", "거래처 세 곳", "거래 기록", "수취인 세 명"],
      takeaway: "고객의 설명과 따로 **확인한 사실**을 나눠 적는다.",
      narration: "출금 세 건의 수취인은 모두 다르다. 세 사람이 실제 거래처인지, 거래 목적이 맞는지는 다음 자료에서 확인해야 한다.",
      mentions: ["확인한 사실"],
    },
    {
      target: "asset-trace", node: ["자산 보호", "확인한 사실", "보관 내역"],
      title: "세 건이 장부에 어떻게 남았을까?", subtitle: "한 건에 한 개씩 출금한 예다",
      compare: ["출금 처리 전후", "처리 전", "10개", "처리 후", "7개"],
      takeaway: "**보관 내역**에 남은 수량을 출금 기록과 맞춰 본다.",
      narration: "수수료나 다른 거래가 없다고 하자. 열 개를 맡았다가 한 개씩 세 번 돌려줬다면 일곱 개가 남는다. 장부와 실제 보관 수량이 모두 일곱 개인지 확인한다.",
      mentions: ["보관 내역"],
    },
  ], { path: ["2권 거래 검토"], origin: { x: 222, y: 99 } }),
} satisfies ShortExplainerSpec;
