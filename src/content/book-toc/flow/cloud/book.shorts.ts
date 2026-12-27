import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 책 층(Cloud 책 전체) 흐름. 요청 하나(속이 빈 분홍 원)가 네 권을 차례로 지나간다.
 * 본문 대응: 책 목차 원장(src/content/book-toc/cloud.ts)의 네 권 순서(server → network → kubernetes → operate)와 권마다의 질문.
 * 무대 틀: 권 상자는 C1·R0, C1·R1, C0·R1, C0·R2 순서이고, 권 층 그림의 zoom.origin이 각 상자 가운데다.
 */
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone });
const V1 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "v1", label: "서버 한 대", role: "막힌 곳 찾기", x: C[1], y: R[0], tone });
const V2 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "v2", label: "여러 대의 망", role: "길·분배", x: C[1], y: R[1], tone });
const V3 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "v3", label: "Kubernetes", role: "Pod가 받음", x: C[0], y: R[1], tone });
const V4 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "v4", label: "운영과 자격", role: "바꾸고 지킴", x: C[0], y: R[2], tone });

export const CLOUD_BOOK_FLOW_SHORT: ShortExplainerSpec = {
  id: "cl-book",
  tag: "Cloud 책 전체",
  question: "요청 하나는 어디를 지날까?",
  scenes: [
    {
      label: "출발",
      title: "timeout 난 요청 하나를 따라간다",
      subtitle: "큰 흐름: 네 권을 한 요청으로",
      diagram: {
        nodes: [REQ("5초 뒤 timeout"), V1(), V2(), V3(), V4()],
        highlight: ["req"],
      },
      takeaway: "**요청 하나**가 멈춘 곳을 찾으며 범위를 넓힌다",
      narration: "(가정) 서버는 실행 중인데 브라우저의 요청 하나가 5초 뒤 timeout으로 끝난다. 어디서 멈췄는지 찾으려면 그 요청이 지나는 곳을 차례로 알아야 한다.",
      mentions: ["요청 하나", "timeout"],
    },
    {
      label: "1권",
      title: "먼저 서버 한 대 안에서 막힌 곳을 본다",
      subtitle: "다음 층에서 확대: 1권의 두 부",
      diagram: {
        nodes: [REQ("서버에 닿음"), V1("accent"), V2(), V3(), V4()],
        edges: [{ from: "req", to: "v1" }],
        pulses: [{ from: "req", to: "v1", kind: "request" }],
        highlight: ["v1"],
      },
      takeaway: "**서버 한 대**에서는 증상을 자원 하나로 좁힌다",
      narration: "1권은 책임·권한·망 같은 경계를 요청 하나에 붙여 본 뒤 Linux 서버 한 대로 들어간다. 느린 요청을 CPU·메모리·디스크 가운데 어느 자원이 붙잡는지 좁히는 것이 여기서 할 일이다.",
      mentions: ["서버 한 대", "요청 하나"],
    },
    {
      label: "2권",
      title: "서버가 여러 대면 길을 만들고 나눠 받는다",
      subtitle: "다음 층에서 확대: 2권의 한 부",
      diagram: {
        nodes: [REQ("여러 대를 거침"), V1(), V2("accent"), V3(), V4()],
        edges: [{ from: "v1", to: "v2" }],
        pulses: [{ from: "v1", to: "v2", kind: "request" }],
        highlight: ["v2"],
      },
      takeaway: "**여러 대의 망**은 서로를 찾고 막고 나눠 받는다",
      narration: "2권에서 같은 요청은 여러 대의 망을 건넌다. 스위치와 라우터가 길을 정하고, 방화벽이 통과를 가르며, 부하 분산 장치가 받을 서버를 고른다.",
      mentions: ["여러 대의 망", "요청"],
    },
    {
      label: "3권",
      title: "받는 쪽이 Pod가 되어 저장되고 배치된다",
      subtitle: "다음 층에서 확대: 3권의 한 부",
      diagram: {
        nodes: [REQ("Pod로 향함"), V1(), V2(), V3("accent"), V4()],
        edges: [{ from: "v2", to: "v3" }],
        pulses: [{ from: "v2", to: "v3", kind: "request" }],
        highlight: ["v3"],
      },
      takeaway: "**Kubernetes**에서는 원하는 상태를 적으면 Pod가 생긴다",
      narration: "3권의 Kubernetes에서는 요청을 받을 Pod가 API에 저장되고, Node에 배치된 뒤 준비를 마쳐야 요청을 받는다. 그 과정과 교체까지를 따라간다.",
      mentions: ["Kubernetes", "Pod", "요청"],
    },
    {
      label: "4권",
      title: "바꾼 코드가 사용자에게 가고 지켜본다",
      subtitle: "다음 층에서 확대: 4권의 두 부",
      diagram: {
        nodes: [REQ("바뀐 코드가 받음"), V1(), V2(), V3(), V4("accent")],
        edges: [{ from: "v3", to: "v4" }],
        pulses: [{ from: "v3", to: "v4", kind: "request" }],
        highlight: ["v4"],
      },
      takeaway: "**운영과 자격**은 바꾸는 길과 지켜보는 일을 다룬다",
      narration: "요청을 받는 코드는 계속 바뀐다. 4권 운영과 자격은 그 변경이 사용자에게 닿기까지를 내보내고 지켜본 다음, 시험 범위로 빈칸을 확인한다.",
      mentions: ["운영과 자격", "요청"],
    },
  ],
};
