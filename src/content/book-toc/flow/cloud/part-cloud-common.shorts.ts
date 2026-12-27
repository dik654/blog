import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 부 층(1권 1부 요청 하나가 지나는 경계) 흐름. 권 층 1부 장면(C1·R0)의 확대다.
 * 본문 대응: 목차 원장의 두 장(cloud-request-boundaries → cloud-run-store-recover).
 */
const ZOOM = { path: ["Cloud", "서버 한 대", "요청의 경계"], origin: { x: 222, y: 25 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone });
const C1 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "c1", label: "책임·권한·길", role: "들어올 수 있나", x: C[1], y: R[0], tone });
const C2 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "c2", label: "실행·저장·복구", role: "남고 돌아오나", x: C[1], y: R[1], tone });

export const CLOUD_PART_COMMON_FLOW_SHORT: ShortExplainerSpec = {
  id: "cl-part-common",
  tag: "1부 요청의 경계",
  question: "이 요청은 누가 책임질까?",
  scenes: [
    {
      label: "문제",
      title: "주문 요청 하나가 끝나지 않는다",
      subtitle: "1부의 흐름: 들어오고, 남는다",
      diagram: {
        nodes: [REQ("주문이 멈춤"), C1(), C2()],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**요청 하나**를 두 번에 나눠 따라간다",
      narration: "(가정) 주문 서비스에서 요청 하나가 멈췄다. 들어오는 데서 막혔는지, 들어온 뒤 처리하고 남기는 데서 막혔는지부터 가른다.",
      mentions: ["요청 하나", "주문"],
    },
    {
      label: "1장",
      title: "누가 맡고, 누가 되고, 어느 길로 오나",
      subtitle: "다음 층에서 확대: 1장의 네 글",
      diagram: {
        nodes: [REQ("허용돼야 통과"), C1("accent"), C2(), { id: "deny", label: "403", role: "권한 거부", x: C[0], y: R[1], tone: "warn" }],
        edges: [{ from: "req", to: "c1" }],
        pulses: [{ from: "req", to: "c1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c1", "deny"],
      },
      takeaway: "**책임·권한·길**을 확인해야 요청이 들어온다",
      narration: "책임·권한·길을 차례로 본다. (가정) 접근 정책이 막으면 403이 나고, 이름과 경로가 어긋나면 요청은 앱에 닿지도 못한다.",
      mentions: ["책임·권한·길", "요청", "403"],
    },
    {
      label: "2장",
      title: "어디서 돌고, 어디에 남고, 어떻게 되돌리나",
      subtitle: "다음 층에서 확대: 2장의 세 글",
      diagram: {
        nodes: [REQ("기록으로 남음"), C1(), C2("accent"), { id: "goal", label: "복구 목표", role: "15분 · 60분", x: C[0], y: R[1], tone: "store" }],
        edges: [{ from: "c1", to: "c2" }],
        pulses: [{ from: "c1", to: "c2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c2", "goal"],
      },
      takeaway: "**실행·저장·복구**로 처리 결과를 지킨다",
      narration: "들어온 요청은 실행 단위에서 돌고 주문 기록을 남긴다. 실행·저장·복구를 정할 때는 (가정) 데이터 손실 15분, 중단 60분 같은 목표를 숫자로 먼저 둔다.",
      mentions: ["실행·저장·복구", "요청", "15분", "60분"],
    },
  ],
};
