import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 권 층(1권 공통 원리와 서버 한 대) 흐름. 책 층 1권 장면(C1·R0)의 확대다.
 * 본문 대응: 목차 원장 1권의 두 부(cloud-common → cloud-linux-server)와 부 요약.
 */
const ZOOM = { path: ["Cloud", "서버 한 대"], origin: { x: 222, y: 25 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone });
const P1 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "p1", label: "경계 여섯", role: "책임에서 복구", x: C[1], y: R[0], tone });
const P2 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "p2", label: "Linux 서버", role: "자원 하나로", x: C[1], y: R[1], tone });

export const CLOUD_VOLUME_SERVER_FLOW_SHORT: ShortExplainerSpec = {
  id: "cl-vol-server",
  tag: "1권 서버 한 대",
  question: "요청은 어디서 막힐까?",
  scenes: [
    {
      label: "출발",
      title: "서버는 켜져 있는데 결제가 안 끝난다",
      subtitle: "1권의 흐름: 경계에서 커널까지",
      diagram: {
        nodes: [REQ("결제가 멈춤"), P1(), P2()],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**요청 하나**가 어느 경계에서 멈췄는지부터 가른다",
      narration: "(가정) 점심 주문이 몰렸을 때 실행 자원은 모두 정상인데 사용자의 결제 요청 하나가 끝나지 않는다. 화면의 초록불만으로는 원인을 알 수 없다.",
      mentions: ["요청 하나", "결제"],
    },
    {
      label: "1부",
      title: "책임·권한·망·실행·저장·복구를 붙인다",
      subtitle: "다음 층에서 확대: 1부의 두 장",
      diagram: {
        nodes: [REQ("경계를 지남"), P1("accent"), P2()],
        edges: [{ from: "req", to: "p1" }],
        pulses: [{ from: "req", to: "p1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["p1"],
      },
      takeaway: "**경계 여섯**을 붙여 누가 무엇을 맡는지 가른다",
      narration: "요청 하나에 경계 여섯, 곧 책임·권한·망·실행·저장·복구를 차례로 붙인다. 공급자 이름을 대기 전에 어느 경계가 막혔는지 물을 수 있게 된다.",
      mentions: ["요청 하나", "경계 여섯"],
    },
    {
      label: "2부",
      title: "서버 안에서는 커널이 자원을 나눈다",
      subtitle: "다음 층에서 확대: 2부의 두 장",
      diagram: {
        nodes: [REQ("서버 안으로"), P1(), P2("accent")],
        edges: [{ from: "p1", to: "p2" }],
        pulses: [{ from: "p1", to: "p2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["p2"],
      },
      takeaway: "**Linux 서버**에서는 증상을 자원 하나로 좁힌다",
      narration: "같은 요청이 Linux 서버 안에 들어오면 프로세스가 CPU·메모리·파일·연결을 쓴다. 커널이 나누는 방식을 먼저 쌓아야 느림이나 죽음을 한 자원으로 좁힐 수 있다.",
      mentions: ["Linux 서버", "요청"],
    },
  ],
};
