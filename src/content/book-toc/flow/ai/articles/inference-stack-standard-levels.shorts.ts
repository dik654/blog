// 장면 1 overview, 장면 2 three-levels, 장면 3 engine-vs-stack, 장면 4 hit-rate,
// 장면 5 version-pinning, 장면 6 boundary
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/inference-stack-standard-levels(13장의 곁가지). 장 흐름(chapter:operate-serving)의
 * "운영 계약" 칸(C1·R0, 요청을 받아 복제본으로 보내는 자리)에서 갈라지는 글이다.
 * 글 전체를 지나가는 것은 클러스터 A에서 B로 옮기는 추론 서비스 하나다. 숫자는 글의 값이다.
 */
const ZOOM = { path: ["2권 추론", "서빙 운영", "운영 계약"], origin: { x: 222, y: 25 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const SVC = (role: string) => N("svc", "추론 서비스", role, C[0], R[0], "accent");
const POOL = (role: string, tone: ShortNode["tone"] = "store") => N("pool", "풀 선언", role, C[0], R[1], tone);
const PICK = (role: string, tone: ShortNode["tone"] = "base") => N("pick", "파드 선택기", role, C[0], R[2], tone);
const OPS = (role: string, tone: ShortNode["tone"] = "warn") => N("ops", "운영 선언", role, C[1], R[1], tone);
const ENG = (role: string, tone: ShortNode["tone"] = "base") => N("eng", "엔진", role, C[1], R[2], tone);
const EXTRA = (id: string, label: string, role: string, x: number, tone: ShortNode["tone"] = "base") => N(id, label, role, x, R[3], tone);

function diagram(nodes: ShortNode[], from: string, to: string, highlight: string[]): ShortDiagram {
  return { nodes, edges: [{ from, to }], pulses: [{ from, to, kind: "payload" }], highlight, zoom: ZOOM };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-stack-levels",
  tag: "13장 곁가지",
  question: "옮기면 무엇이 남나?",
  scenes: [
    {
      label: "갈라짐",
      title: "서비스를 클러스터 A에서 B로 옮긴다",
      subtitle: "운영 계약에서 갈라짐",
      diagram: diagram([SVC("A에서 B로"), POOL("그대로 감")], "svc", "pool", ["svc", "pool"]),
      takeaway: "**추론 서비스**를 옮길 때 **풀 선언**은 그대로 간다",
      narration: "요청을 받아 복제본으로 보내던 자리에서 갈라진다. 추론 서비스를 클러스터 A에서 B로 옮긴다고 하면, 파드 집합을 적은 풀 선언은 그대로 가져갈 수 있다.",
      mentions: ["추론 서비스", "풀 선언"],
    },
    {
      label: "세 수준",
      title: "아래 둘은 옮겨지고 위층은 새로 짠다",
      subtitle: "2절 · 표준의 세 수준",
      diagram: diagram([SVC("A에서 B로"), POOL("옮겨짐"), PICK("옮겨짐"), OPS("새로 짬")], "pool", "pick", ["pick", "ops"]),
      takeaway: "**파드 선택기**는 옮겨지고 **운영 선언**은 다시 짠다",
      narration: "요청마다 파드를 고르는 파드 선택기는 두 곳에서 공통이다. 무엇을 얼마나 띄울지 적는 운영 선언과 인증·용량 확보는 공급자마다 다르다.",
      mentions: ["파드 선택기", "운영 선언"],
    },
    {
      label: "엔진",
      title: "보낼 곳과 토큰 만들기는 다른 결정이다",
      subtitle: "3절 · 스택과 엔진",
      diagram: diagram([SVC("A에서 B로"), POOL("옮겨짐"), PICK("보낼 곳 결정"), OPS("새로 짬"), ENG("토큰 생성", "accent")], "pick", "eng", ["eng"]),
      takeaway: "**엔진**은 선택기와 따로 고른다",
      narration: "파드 선택기는 엔진이 내보내는 지표만 읽고 보낼 곳을 정한다. 파드 안에서 토큰을 만드는 것은 엔진이라 vLLM이나 SGLang을 따로 고를 수 있다.",
      mentions: ["파드 선택기", "엔진"],
    },
    {
      label: "적중률",
      title: "어디로 보내느냐가 다시 계산할 양을 정한다",
      subtitle: "4절 · 캐시를 보고 보내기",
      diagram: diagram([SVC("A에서 B로"), POOL("옮겨짐"), PICK("캐시를 봄", "accent"), OPS("새로 짬"), ENG("토큰 생성"), EXTRA("work", "다시 계산", "87.5→20%", C[0], "accent")], "pick", "work", ["work"]),
      takeaway: "**다시 계산**할 몫이 87.5→20%로 준다",
      narration: "복제본 여덟에 같은 앞부분을 쓰는 요청이 다섯인 구성이라면, 파드 선택기가 캐시를 보고 모을 때 다시 계산할 몫이 87.5퍼센트에서 20퍼센트로 준다. 어림값이다.",
      mentions: ["파드 선택기", "다시 계산", "87.5→20%"],
    },
    {
      label: "버전",
      title: "검증된 것은 버전 하나가 아니라 조합이다",
      subtitle: "5절 · 버전 핀",
      diagram: diagram([SVC("A에서 B로"), POOL("옮겨짐"), PICK("캐시를 봄"), OPS("새로 짬"), ENG("버전 고정"), EXTRA("combo", "검증 조합", "통째로 핀", C[1], "store")], "eng", "combo", ["combo"]),
      takeaway: "**검증 조합**을 통째로 핀한다",
      narration: "릴리스가 확인한 것은 구성 요소 각각이 아니라 함께 돌려 본 묶음이라고 이 글은 가정한다. 옮긴 곳에서도 검증 조합을 그대로 핀하고, 엔진만 따로 올리지 않는다.",
      mentions: ["검증 조합", "엔진"],
    },
    {
      label: "경계",
      title: "표준은 클러스터 하나 안에서 끝난다",
      subtitle: "6절 · 아직 없는 것",
      diagram: diagram([SVC("B에 올라감"), POOL("한 클러스터"), PICK("캐시를 봄"), OPS("새로 짬"), ENG("버전 고정"), EXTRA("link", "리전 연결", "직접 만듦", C[1], "warn")], "eng", "link", ["link"]),
      takeaway: "**리전 연결**은 옮긴 뒤에도 직접 만든다",
      narration: "풀 선언은 클러스터 하나 안의 자원이다. 다른 클러스터의 풀을 가리키는 리전 연결에는 아직 공개 표준이 없어서 추론 서비스를 운영하는 쪽이 만든다.",
      mentions: ["풀 선언", "리전 연결", "추론 서비스"],
    },
  ],
};
