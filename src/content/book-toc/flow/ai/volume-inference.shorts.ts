import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 권 층(2권 추론) 흐름. 책 층 2권 장면(C1·R1)의 확대다: zoom.origin이 그 상자 가운데(222, 99)이고 경로 맨 위가 "2권 추론"이다.
 * 본문 대응: 책 목차 원장 2권의 네 부(inference-one-server → inference-many-gpus → inference-build-cluster → inference-operate)와 부 요약.
 * 무대 틀: 요청 하나는 책 층과 같은 자리(C0·R0)와 같은 분홍 원 점이고, 부 상자는 책 층과 같은 굽는 길(C1·R0, C1·R1, C0·R1, C0·R2)에 놓는다.
 */
const ZOOM = { path: ["2권 추론"], origin: { x: 222, y: 99 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone });
const P1 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "p1", label: "서버 한 대", role: "띄우고 재 본다", x: C[1], y: R[0], tone });
const P2 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "p2", label: "GPU 여러 장", role: "나누고 잇는다", x: C[1], y: R[1], tone });
const P3 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "p3", label: "클러스터", role: "짓고 검수한다", x: C[0], y: R[1], tone });
const P4 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "p4", label: "운영", role: "부하·비용·장애", x: C[0], y: R[2], tone });

export const INFERENCE_VOLUME_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-inference-vol",
  tag: "2권 추론 인프라",
  question: "모델을 서버에서 돌리려면 어떤 준비가 필요할까?",
  scenes: [
    {
      label: "도착",
      title: "서버는 질문의 토큰 번호를 받아 답을 계산한다",
      subtitle: "권의 흐름: 서버 한 대에서 운영까지",
      diagram: { nodes: [REQ("토큰이 된 요청"), P1(), P2(), P3(), P4()], zoom: ZOOM, highlight: ["req"] },
      takeaway: "**요청 하나**로 서버의 지연과 메모리 사용량을 잰다",
      narration: "2권은 요청 하나에 담긴 질문을 서버 한 대에서 처리하는 데서 출발한다. 더 큰 모델을 돌리려면 GPU 여러 장을 어떻게 이을지, 어떤 장비가 필요할지 정해야 한다. 클러스터를 갖춘 뒤에는 운영 중인 서비스의 응답 시간과 비용을 잰다.",
      mentions: ["요청 하나", "서버 한 대", "운영"],
    },
    {
      label: "1부",
      title: "서버 한 대에서 먼저 띄우고 재 본다",
      subtitle: "다음 층에서 확대: 1부의 네 장",
      diagram: {
        nodes: [REQ("서버에 도착"), P1("accent"), P2(), P3(), P4()],
        edges: [{ from: "req", to: "p1" }],
        pulses: [{ from: "req", to: "p1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["p1"],
      },
      takeaway: "**서버 한 대**에서 숫자를 재고 그 이유로 들어간다",
      narration: "요청 하나가 도착한 서버 한 대를 먼저 띄워 지연과 메모리를 재 본다. 그 숫자가 왜 그렇게 나오는지는 서버 안쪽으로 들어가 확인한다.",
      mentions: ["서버 한 대", "요청 하나"],
    },
    {
      label: "2부",
      title: "한 장에 담기 어려운 모델은 여러 GPU에 나눈다",
      subtitle: "다음 층에서 확대: 2부의 네 장",
      diagram: {
        nodes: [REQ("나뉜 GPU로"), P1(), P2("accent"), P3(), P4()],
        edges: [{ from: "p1", to: "p2" }],
        pulses: [{ from: "p1", to: "p2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["p2"],
      },
      takeaway: "**GPU 여러 장**은 나누는 방법과 그 사이의 길이 문제다",
      narration: "요청 하나를 처리할 모델이 한 장에 들어가지 않으면 GPU 여러 장에 나누고, 서버 한 대로 모자라면 서버 사이도 연결한다. 모델을 나눌 때와 복제할 때 어떤 데이터가 오가는지 비교한다.",
      mentions: ["GPU 여러 장", "요청 하나"],
    },
    {
      label: "3부",
      title: "요청이 도착할 클러스터를 먼저 짓는다",
      subtitle: "다음 층에서 확대: 3부의 네 장",
      diagram: {
        nodes: [REQ("받을 곳이 필요"), P1(), P2(), P3("accent"), P4()],
        edges: [{ from: "p2", to: "p3" }],
        pulses: [{ from: "p2", to: "p3", kind: "request" }],
        zoom: ZOOM,
        highlight: ["p3"],
      },
      takeaway: "**클러스터**는 장비를 들이기 전 확인에서 검수까지 짓는다",
      narration: "여러 서버를 갖추려면 클러스터를 짓는 일이 먼저다. 장비를 들이기 전에 전력과 냉각을 확인하고, 요구사항에서 장비 목록을 만들고, 올린 뒤 검수한다.",
      mentions: ["클러스터"],
    },
    {
      label: "4부",
      title: "가동한 뒤에는 약속한 지연을 지키며 운영한다",
      subtitle: "다음 층에서 확대: 4부의 여섯 장",
      diagram: {
        nodes: [REQ("약속한 지연 안에"), P1(), P2(), P3(), P4("accent")],
        edges: [{ from: "p3", to: "p4" }],
        pulses: [{ from: "p3", to: "p4", kind: "request" }],
        zoom: ZOOM,
        highlight: ["p4"],
      },
      takeaway: "**운영**은 부하 시험·비용·라우팅·장애를 다룬다",
      narration: "클러스터가 가동된 뒤에는 부하 시험으로 약속한 지연을 재고 비용을 센다. 요청을 어디로 보낼지 정하고 장애를 흡수하며, 장비가 들어온 뒤의 시설도 운영한다.",
      mentions: ["운영", "요청"],
    },
  ],
};
