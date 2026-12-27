import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 부 층(2권 1부 망에 붙여 운영하기) 흐름. 권 층 1부 장면(C1·R0)의 확대다.
 * 본문 대응: 목차 원장의 두 장(packet-finds-path → servers-into-operation).
 */
const ZOOM = { path: ["Cloud", "여러 대의 망", "망 운영"], origin: { x: 222, y: 25 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone });
const C1 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "c1", label: "길 찾기", role: "L2에서 분배까지", x: C[1], y: R[0], tone });
const C2 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "c2", label: "올리고 감시", role: "고장을 좁힘", x: C[1], y: R[1], tone });

export const CLOUD_PART_NETOPS_PART_FLOW_SHORT: ShortExplainerSpec = {
  id: "cl-part-netops",
  tag: "1부 망 운영",
  question: "끊긴 칸은 어디일까?",
  scenes: [
    {
      label: "문제",
      title: "\"인터넷이 안 돼요\" 한 줄이 온다",
      subtitle: "1부의 흐름: 길에서 운영으로",
      diagram: {
        nodes: [REQ("어딘가 끊김"), C1(), C2()],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**요청 하나**가 끊긴 칸은 아직 모른다",
      narration: "(가정) 아침에 \"인터넷이 안 돼요\"라는 말이 온다. 요청 하나는 케이블, 주소, 방화벽, 이름 해석 가운데 어디서든 끊길 수 있다.",
      mentions: ["요청 하나", "끊"],
    },
    {
      label: "1장",
      title: "스위치, 라우터, 방화벽, 분배 장치를 지난다",
      subtitle: "다음 층에서 확대: 1장의 다섯 글",
      diagram: {
        nodes: [REQ("패킷이 되어 이동"), C1("accent"), C2()],
        edges: [{ from: "req", to: "c1" }],
        pulses: [{ from: "req", to: "c1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c1"],
      },
      takeaway: "**길 찾기**는 아래층부터 위층으로 올라간다",
      narration: "요청은 패킷이 되어 길 찾기를 거친다. 스위치가 포트를 고르고 라우터가 다음 길을 정한 뒤, 방화벽과 부하 분산 장치가 통과와 도착지를 가른다.",
      mentions: ["길 찾기", "패킷", "요청"],
    },
    {
      label: "2장",
      title: "서버를 올리고 지켜보다 고장을 좁힌다",
      subtitle: "다음 층에서 확대: 2장의 네 글",
      diagram: {
        nodes: [REQ("받는 서버에 도착"), C1(), C2("accent")],
        edges: [{ from: "c1", to: "c2" }],
        pulses: [{ from: "c1", to: "c2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c2"],
      },
      takeaway: "**올리고 감시**해야 끊긴 칸을 빨리 찾는다",
      narration: "요청을 받을 서버는 디스크를 묶어 설치하고 자동화로 맞춘다. 올리고 감시한 기록이 있으면 고장이 났을 때 처음 실패한 칸부터 짚는다.",
      mentions: ["올리고 감시", "요청", "고장"],
    },
  ],
};
