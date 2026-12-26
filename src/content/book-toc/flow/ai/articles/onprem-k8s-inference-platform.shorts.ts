// 장면 1 overview, 장면 2 control-plane, 장면 3 service-abstraction-gap, 장면 4 two-level-scheduling,
// 장면 5 group-replica, 장면 6 fixed-pool, 장면 7 platform-gate
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/onprem-k8s-inference-platform(13장의 곁가지). 장 흐름(chapter:operate-serving)의
 * "장애 흡수" 칸(C0·R2)에서 갈라지는 글이다. 글 전체를 지나가는 것은 자체 클러스터에 들어온 요청 하나다.
 */
const ZOOM = { path: ["2권 추론", "서빙 운영", "장애 흡수"], origin: { x: 66, y: 153 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: ShortNode["tone"] = "accent") => N("req", "요청 하나", role, C[0], R[0], tone);
const GW = (role: string, tone: ShortNode["tone"] = "base") => N("gw", "게이트웨이", role, C[1], R[0], tone);
const PICK = (role: string, tone: ShortNode["tone"] = "base") => N("pick", "선택기", role, C[1], R[1], tone);
const SVR = (role: string, tone: ShortNode["tone"] = "base") => N("svr", "모델 서버", role, C[1], R[2], tone);
const POOL = (role: string, tone: ShortNode["tone"] = "store") => N("pool", "GPU 풀", role, C[0], R[2], tone);

function diagram(nodes: ShortNode[], from: string, to: string, highlight: string[]): ShortDiagram {
  return { nodes, edges: [{ from, to }], pulses: [{ from, to, kind: "request" }], highlight, zoom: ZOOM };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-onprem",
  tag: "13장 곁가지",
  question: "직접 돌리면 무엇을?",
  scenes: [
    {
      label: "갈라짐",
      title: "모델을 직접 돌리면 일의 주인이 바뀐다",
      subtitle: "장애 흡수에서 갈라짐",
      diagram: diagram([REQ("클러스터 도착"), GW("이름·키·한도"), PICK("새 주인?")], "req", "gw", ["req"]),
      takeaway: "**요청 하나**의 뒷일을 누가 맡을지 다시 정한다",
      narration: "장애를 흡수하는 자리에서 갈라진다. 외부 제공자를 쓸 때는 게이트웨이가 맡던 일을, 클러스터를 직접 돌리면 새 주인에게 나눠야 한다. 요청 하나를 따라가며 본다.",
      mentions: ["요청 하나", "게이트웨이"],
    },
    {
      label: "담당자",
      title: "게이트웨이의 일을 새 담당자에게 나눈다",
      subtitle: "2절 · 앞단과 클러스터",
      diagram: diagram([REQ("클러스터 도착"), GW("키·한도 남김", "accent"), PICK("복제본 고르기")], "gw", "pick", ["gw", "pick"]),
      takeaway: "키·한도는 **게이트웨이**, 복제본은 **선택기** 몫이다",
      narration: "주인을 정하지 않은 항목은 조용히 사라진다. 키와 한도는 앞단 게이트웨이에 남기고, 어느 복제본으로 보낼지는 클러스터 안의 선택기에 맡긴다.",
      mentions: ["게이트웨이", "선택기"],
    },
    {
      label: "상태",
      title: "기본 Service는 바쁜 서버를 모른다",
      subtitle: "3절 · 지표 읽기",
      diagram: diagram([REQ("클러스터 도착"), GW("앞단"), PICK("대기열·캐시 읽기", "accent"), SVR("상태 지표")], "svr", "pick", ["svr", "pick"]),
      takeaway: "**선택기**는 **모델 서버**의 지표를 읽고 고른다",
      narration: "요청마다 비용이 수십 배 달라 연결 수만 고르게 나눠서는 부족하다. 선택기가 모델 서버의 대기열과 캐시 값을 읽어 고른다.",
      mentions: ["선택기", "모델 서버"],
    },
    {
      label: "두 층",
      title: "서버는 고른 뒤에도 실행마다 다시 고른다",
      subtitle: "4절 · 선택기와 엔진",
      diagram: diagram([REQ("300→200"), GW("앞단"), PICK("1번 결정"), SVR("200번 결정", "accent")], "pick", "svr", ["svr"]),
      takeaway: "**선택기**는 1번, **모델 서버**는 200번 넘게 고른다",
      narration: "선택기가 서버를 한 번 정하면, 모델 서버 안의 scheduler는 출력 token마다 batch를 다시 정한다. 필요한 KV 장부가 서버 안에 있어서다.",
      mentions: ["선택기", "모델 서버"],
    },
    {
      label: "묶음",
      title: "큰 모델은 Pod 묶음이 복제본 하나다",
      subtitle: "5절 · 함께 뜨고 함께 죽는다",
      diagram: diagram([REQ("복제본 필요"), GW("앞단"), PICK("그룹 단위"), SVR("Pod 4개 묶음", "accent"), N("sw", "그룹 배치", "같은 스위치", C[0], R[1], "store")], "sw", "svr", ["svr", "sw"]),
      takeaway: "**모델 서버** 하나가 죽으면 **그룹 배치** 전체를 다시 만든다",
      narration: "여러 노드에 걸친 모델 서버는 Pod 묶음이다. 반쪽만 살면 가속기만 잡으므로 그룹 배치로 함께 띄우고 함께 다시 만든다.",
      mentions: ["모델 서버", "그룹 배치"],
    },
    {
      label: "총량",
      title: "GPU가 고정이면 늘리기는 뺏기다",
      subtitle: "6절 · 고정 풀 나누기",
      diagram: diagram([REQ("부하 증가"), GW("앞단"), PICK("그룹 단위"), SVR("A 늘리기"), POOL("12장 고정", "warn")], "svr", "pool", ["pool"]),
      takeaway: "고정 **GPU 풀**에서는 누가 내줄지가 정책이다",
      narration: "예로 가속기 12장을 세 모델이 쓰면 한 모델을 늘리는 일은 다른 모델을 줄이는 일이다. GPU 풀에서 누가 밀릴지는 정책으로 정한다.",
      mentions: ["GPU 풀"],
    },
    {
      label: "결정",
      title: "옮기기 전에 네 가지를 답할 수 있어야 한다",
      subtitle: "7절 · 점검",
      diagram: diagram([REQ("옮길까"), GW("일의 주인", "accent"), PICK("선택 지표"), SVR("복제본 모양"), POOL("내줄 순서")], "gw", "pick", ["gw", "pick", "svr", "pool"]),
      takeaway: "일의 주인·지표·모양·순서에 답하면 옮긴다",
      narration: "게이트웨이 일의 주인, 선택기가 보는 지표, 모델 서버의 모양, GPU 풀에서 내줄 순서를 모두 답해야 옮길 준비가 된다.",
      mentions: ["게이트웨이", "선택기", "모델 서버", "GPU 풀"],
    },
  ],
};
