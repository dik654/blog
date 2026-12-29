// 장면 1 overview, 장면 2 dataset-service, 장면 3 proof-settlement, 장면 4 payment-rail, 장면 5 release-gate
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

const req: ShortNode = { id: "req", label: "앱의 요청", role: "1 GiB 파일", x: C[0], y: R[0], tone: "accent" };
const bundle: ShortNode = { id: "bundle", label: "서비스 묶음", role: "제공자 2곳", x: C[1], y: R[0] };
const dataset: ShortNode = { id: "dataset", label: "dataset 기록", role: "누가 무엇을", x: C[1], y: R[1] };
const period: ShortNode = { id: "period", label: "period 판정", role: "보관 증명", x: C[0], y: R[1] };
const rail: ShortNode = { id: "rail", label: "payment rail", role: "지급 원장", x: C[0], y: R[2] };
const fetchBack: ShortNode = { id: "fetch", label: "다시 꺼내기", role: "CID 대조", x: C[1], y: R[2] };
const log: ShortNode = { id: "log", label: "이용 기록", role: "운영 완료", x: C[1], y: R[3], tone: "store" };

function diagram(nodes: ShortNode[], pairs: [string, string][], highlight: string[]): ShortDiagram {
  const edges = pairs.map(([from, to]) => ({ from, to }));
  return {
    zoom: { path: ["6권 파일 보관", "3부 자료 이용", "6장 자료 복원"], origin: { x: 66, y: 173 } },
    nodes, edges, highlight,
    pulses: edges.slice(-1).map((edge) => ({ ...edge, kind: "request" as const })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc115",
  tag: "서비스 묶음",
  question: "앱의 요청은 어디에 남을까?",
  scenes: [
    {
      label: "출발",
      title: "파일 하나를 맡기는 요청",
      subtitle: "앱의 요청 → 이용 기록",
      diagram: diagram([req, bundle, log], [["req", "bundle"], ["bundle", "log"]], ["req"]),
      takeaway: "**앱의 요청** 하나에도 여러 **이용 기록**이 남는다.",
      narration: "Alice가 1 GiB 파일을 맡기는 앱의 요청을 따라간다. 서비스 묶음이 저장과 증명과 지급을 나눠 맡고 이용 기록을 남긴다.",
      mentions: ["앱의 요청", "서비스 묶음", "이용 기록"],
    },
    {
      label: "등록",
      title: "받은 파일을 체인의 명세서에 적는다",
      subtitle: "누가 어떤 파일을 누구에게",
      diagram: diagram([req, bundle, dataset, log], [["req", "bundle"], ["bundle", "dataset"]], ["dataset"]),
      takeaway: "**dataset 기록**이 있어야 뒤의 일이 같은 주문을 가리킨다.",
      narration: "제공자가 바이트를 받은 뒤 dataset 기록이 누가 어떤 파일을 누구에게 맡겼는지 고정한다.",
      mentions: ["dataset 기록"],
    },
    {
      label: "판정",
      title: "정한 기간마다 보관을 판정한다",
      subtitle: "통과·실패·판정 전",
      diagram: diagram([req, bundle, dataset, period, log], [["req", "bundle"], ["bundle", "dataset"], ["dataset", "period"]], ["period"]),
      takeaway: "**period 판정**이 끝나지 않은 구간은 정산하지 않는다.",
      narration: "period 판정은 한 구간의 proof가 통과인지 실패인지, 아직 판정 전인지를 가른다.",
      mentions: ["period 판정"],
    },
    {
      label: "지급",
      title: "판정 결과만큼만 지급을 옮긴다",
      subtitle: "맡긴 돈과 지급한 위치",
      diagram: diagram([req, bundle, dataset, period, rail, log], [["req", "bundle"], ["bundle", "dataset"], ["dataset", "period"], ["period", "rail"]], ["rail"]),
      takeaway: "**payment rail**은 어디까지 지급했는지를 기억한다.",
      narration: "payment rail은 맡긴 잔액과 지급 속도를 갖고, 증명된 기간만큼 지급 위치를 옮긴다.",
      mentions: ["payment rail"],
    },
    {
      label: "완료",
      title: "다시 꺼내 본 뒤에 완료로 적는다",
      subtitle: "기록 대조 → 이용 기록",
      diagram: diagram([req, bundle, dataset, period, rail, fetchBack, log], [["req", "bundle"], ["bundle", "dataset"], ["dataset", "period"], ["period", "rail"], ["rail", "fetch"], ["fetch", "log"]], ["fetch", "log"]),
      takeaway: "**다시 꺼내기**까지 통과해야 **이용 기록**에 완료를 적는다.",
      narration: "네 가지 기록이 같은 주문을 가리키는지 맞춰 보고, 다시 꺼내기에서 CID를 대조한 뒤 이용 기록을 완료로 표시한다.",
      mentions: ["다시 꺼내기", "이용 기록"],
    },
  ],
};
