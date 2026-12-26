import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 부 층(2권 2부 GPU 여러 장, 서버 여러 대) 흐름. 권 층 2부 장면(C1·R1)의 확대다: zoom.origin이 그 상자 가운데(222, 99)이고 경로가 "2권 추론 › GPU 여러 장"이다.
 * 본문 대응: 책 목차 원장 2부의 네 장(split-across-gpus → inside-server → device-memory-path → between-servers)과 장 요약.
 * 무대 틀: 요청 하나는 위 층과 같은 자리(C0·R0)이고, 장 상자는 1부 그림과 같은 굽는 길(C1·R0, C1·R1, C0·R1, C0·R2)에 놓는다.
 */
const ZOOM = { path: ["2권 추론", "GPU 여러 장"], origin: { x: 222, y: 99 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone });
const K1 = (tone: ShortNode["tone"] = "muted", role = "쪼개거나 복제"): ShortNode => ({ id: "c1", label: "나누기", role, x: C[1], y: R[0], tone });
const K2 = (tone: ShortNode["tone"] = "muted", role = "GPU끼리 경로"): ShortNode => ({ id: "c2", label: "서버 안의 길", role, x: C[1], y: R[1], tone });
const K3 = (tone: ShortNode["tone"] = "muted", role = "메모리 왕래"): ShortNode => ({ id: "c3", label: "장치의 길", role, x: C[0], y: R[1], tone });
const K4 = (tone: ShortNode["tone"] = "muted", role = "망과 그 조건"): ShortNode => ({ id: "c4", label: "서버 사이 길", role, x: C[0], y: R[2], tone });

export const INFERENCE_MANY_GPUS_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-many-gpus",
  tag: "2부 GPU 여러 장",
  question: "나눈 GPU를 무엇이 잇나?",
  scenes: [
    {
      label: "도착",
      title: "한 장에 안 들어가는 모델 앞에 요청이 선다",
      subtitle: "부의 흐름: 나누고 잇는다",
      diagram: { nodes: [REQ("나뉜 GPU로"), K1(), K2(), K3(), K4()], zoom: ZOOM, highlight: ["req"] },
      takeaway: "**요청 하나**가 나눈 GPU와 그 사이의 길을 지난다",
      narration: "모델이 GPU 한 장에 안 들어가거나 서버 한 대로 모자라면 요청 하나는 여러 GPU를 지나야 한다. 2부는 먼저 나누는 방법을 정하고, 서버 안의 길, 장치의 길, 서버 사이 길 순서로 그 통신을 따라간다.",
      mentions: ["요청 하나", "서버 안의 길", "장치의 길", "서버 사이 길"],
    },
    {
      label: "36장",
      title: "모델을 쪼갤지 복제할지 먼저 정한다",
      subtitle: "다음 층에서 확대: 36장의 본문 절 두 개",
      diagram: {
        nodes: [REQ("어느 GPU로 가나"), K1("accent"), K2(), K3(), K4()],
        edges: [{ from: "req", to: "c1" }],
        pulses: [{ from: "req", to: "c1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c1"],
      },
      takeaway: "**나누기**가 GPU 사이에 오갈 통신의 종류를 정한다",
      narration: "어느 축으로 나누느냐에 따라 GPU 사이에 오가는 것이 달라진다. 나누기 장은 네 가지 축이 보내는 양을 세고, 그 축들을 어느 GPU에 얹을지 고른다. 요청 하나가 지날 경로는 여기서 갈린다.",
      mentions: ["나누기", "요청 하나"],
    },
    {
      label: "37장",
      title: "한 서버 안에서 GPU끼리 데이터를 주고받는다",
      subtitle: "다음 층에서 확대: 37장의 본문 절 하나",
      diagram: {
        nodes: [REQ("GPU 사이를 건넘"), K1(), K2("accent"), K3(), K4()],
        edges: [{ from: "c1", to: "c2" }],
        pulses: [{ from: "c1", to: "c2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c2"],
      },
      takeaway: "**서버 안의 길**은 GPU 쌍마다 다를 수 있다",
      narration: "나눈 조각끼리 주고받는 데이터는 먼저 서버 안의 길을 지난다. 같은 서버라고 모든 GPU 쌍의 길이 같지는 않아서, 요청 하나의 한 단계가 가장 느린 쌍을 기다릴 수 있다.",
      mentions: ["서버 안의 길", "요청 하나"],
    },
    {
      label: "38장",
      title: "장치가 메모리와 데이터를 주고받는 길을 연다",
      subtitle: "다음 층에서 확대: 38장의 본문 절 일곱 개",
      diagram: {
        nodes: [REQ("메모리를 건넘"), K1(), K2(), K3("accent", "주소·DMA·RDMA"), K4()],
        edges: [{ from: "c2", to: "c3" }],
        pulses: [{ from: "c2", to: "c3", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c3"],
      },
      takeaway: "**장치의 길**은 주소에서 시작해 RDMA까지 이어진다",
      narration: "선로가 정해져도 데이터는 저절로 움직이지 않는다. 장치의 길 장은 메모리 주소 세 종류에서 출발해 PCIe 패킷과 DMA, IOMMU, RDMA 큐를 거치고, 느려진 길을 찾는 순서로 끝난다.",
      mentions: ["장치의 길", "RDMA"],
    },
    {
      label: "39장",
      title: "서버를 넘는 통신은 망이 맡는다",
      subtitle: "다음 층에서 확대: 39장의 본문 절 네 개",
      diagram: {
        nodes: [REQ("다른 서버로"), K1(), K2(), K3(), K4("accent")],
        edges: [{ from: "c3", to: "c4" }],
        pulses: [{ from: "c3", to: "c4", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c4"],
      },
      takeaway: "**서버 사이 길**에는 망이 지켜야 할 조건이 붙는다",
      narration: "한 서버로 모자라면 요청 하나의 계산이 서버를 넘는다. 서버 사이 길 장은 GPU 통신에 쓰는 망과 혼잡 제어, 여러 GPU가 함께 끝내는 통신의 측정을 다룬다.",
      mentions: ["서버 사이 길", "요청 하나"],
    },
  ],
};
