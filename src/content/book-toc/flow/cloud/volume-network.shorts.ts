import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 권 층(2권 여러 대를 잇는 망) 흐름. 책 층 2권 장면(C1·R1)의 확대다.
 * 본문 대응: 목차 원장 2권의 한 부(cloud-netops-part). 부가 하나라 도입과 정리 장면을 앞뒤에 둔다.
 */
const ZOOM = { path: ["Cloud", "여러 대의 망"], origin: { x: 222, y: 99 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone });
const P1 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "p1", label: "길과 운영", role: "망을 잇고 본다", x: C[1], y: R[0], tone });

export const CLOUD_VOLUME_NETWORK_FLOW_SHORT: ShortExplainerSpec = {
  id: "cl-vol-network",
  tag: "2권 여러 대의 망",
  question: "요청은 망을 어떻게 건널까?",
  scenes: [
    {
      label: "출발",
      title: "선은 꽂았는데 옆 서버에 닿지 않는다",
      subtitle: "2권의 흐름: 길에서 고장까지",
      diagram: {
        nodes: [REQ("닿지 않음"), P1(), { id: "dst", label: "옆 서버", role: "아직 못 닿음", x: C[1], y: R[1], tone: "muted" }],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**요청 하나**가 건널 길이 먼저 있어야 한다",
      narration: "새 서버를 스위치에 꽂고 주소를 넣었는데도 요청 하나가 옆 서버에 닿지 않을 수 있다. 여러 대를 쓰려면 서로를 찾는 길부터 만들어야 한다.",
      mentions: ["요청 하나", "닿지 않"],
    },
    {
      label: "1부",
      title: "길을 만들고 서버를 올려 고장을 좁힌다",
      subtitle: "다음 층에서 확대: 1부의 두 장",
      diagram: {
        nodes: [REQ("망을 건넘"), P1("accent"), { id: "dst", label: "옆 서버", role: "길 끝의 상대", x: C[1], y: R[1], tone: "muted" }],
        edges: [{ from: "req", to: "p1" }],
        pulses: [{ from: "req", to: "p1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["p1"],
      },
      takeaway: "**길과 운영**은 스위치에서 고장 좁히기까지다",
      narration: "길과 운영에서는 요청이 스위치, 라우터, 방화벽, 부하 분산 장치를 지난다. 그 뒤에 서버를 올려 지켜보다가 끊긴 칸을 좁힌다.",
      mentions: ["길과 운영", "요청"],
    },
    {
      label: "정리",
      title: "처음 실패한 칸에서 멈추면 원인이 좁아진다",
      subtitle: "2권에서 가져갈 순서",
      diagram: {
        nodes: [REQ("길을 되짚음"), P1("accent"), { id: "dst", label: "옆 서버", role: "첫 실패 확인", x: C[1], y: R[1], tone: "store" }],
        edges: [{ from: "req", to: "p1" }],
        pulses: [{ from: "req", to: "p1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["p1", "dst"],
      },
      takeaway: "**길과 운영**을 아래 칸부터 차례로 확인한다",
      narration: "연결이 끊기면 선, 주소, 정책, 이름의 순서로 아래 칸부터 본다. 요청 하나가 처음 막힌 칸을 찾으면 그 위의 실패는 대부분 따라온 증상이다. 길과 운영을 함께 읽는 까닭이 여기에 있다.",
      mentions: ["길과 운영", "요청 하나"],
    },
  ],
};
