import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * cloud/kubernetes-concept-map의 절 머리 흐름 그림.
 * 기존 Viz가 없는 5~9절의 h2 바로 아래에 둔다. 값은 모두 본문에 있는 것이다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });
const E = (from: string, to: string): ShortEdge => ({ from, to });

// 5절: 읽는 순서
const POD = (role: string, tone: Tone = "base") => N("pod", "Pod 하나", role, 0, 0, tone);
const BACK = (role: string, tone: Tone = "base") => N("back", "이 지도", role, 1, 0, tone);
const BRANCH = (role: string, tone: Tone = "base") => N("branch", "막힌 글", role, 1, 1, tone);
const DEEP = (role: string, tone: Tone = "base") => N("deep", "Linux 글", role, 0, 1, tone);

export const MAP_READING_ORDER: ShortExplainerSpec = {
  id: "k8smap-order",
  tag: "읽는 순서",
  question: "어느 글부터 열까?",
  scenes: [
    {
      label: "한 번",
      title: "Pod 하나를 끝까지 따라가고 돌아온다",
      subtitle: "처음에는 전체 길",
      diagram: { nodes: [POD("끝까지 추적", "accent"), BACK("돌아올 곳")], edges: [E("pod", "back")], pulses: [ask("pod", "back")], marks: [{ x: 144, y: 120, text: "첫 번째 읽기", tone: "muted", anchor: "middle" }], highlight: ["pod"] },
      takeaway: "**Pod 하나**의 길을 본 뒤 **이 지도**로 돌아온다",
      narration: "처음에는 checkout Pod 하나의 요청 경로를 끝까지 따라가고, 이 지도로 돌아온다.",
      mentions: ["Pod 하나", "이 지도"],
    },
    {
      label: "갈래",
      title: "실패 지점에 맞는 글만 연다",
      subtitle: "전부 읽지 않는다",
      diagram: { nodes: [POD("객체가 없다면"), BACK("증거로 고름"), BRANCH("Controller", "accent")], edges: [E("pod", "back"), E("back", "branch")], pulses: [ask("back", "branch")], highlight: ["branch"] },
      takeaway: "**막힌 글**은 마지막 성공 증거가 고른다",
      narration: "Pod 객체가 없으면 막힌 글은 Controller다. nodeName이 없으면 배치와 requests를 연다.",
      mentions: ["막힌 글", "Controller"],
    },
    {
      label: "아래",
      title: "Linux는 더 내려갈 때 꺼낸다",
      subtitle: "선수 과목이 아니다",
      diagram: { nodes: [POD("OOMKill이면"), BACK("증거로 고름"), BRANCH("자원 글"), DEEP("cgroup", "accent")], edges: [E("pod", "back"), E("back", "branch"), E("branch", "deep")], pulses: [ask("branch", "deep")], highlight: ["deep"] },
      takeaway: "**Linux 글**은 제한이 실제로 걸리는 모습을 볼 때만 연다",
      narration: "OOMKill처럼 Node가 제한을 거는 과정을 봐야 하면 Linux 글의 cgroup과 메모리로 내려간다.",
      mentions: ["Linux 글", "cgroup"],
    },
  ],
};

// 6절: 공개 장애 색인
const CASE = (role: string, tone: Tone = "base") => N("case", "장애 6건", role, 0, 0, tone);
const SIGN = (role: string, tone: Tone = "base") => N("sign", "겉 증상", role, 1, 0, tone);
const IDEA = (role: string, tone: Tone = "base") => N("idea", "빈 개념", role, 1, 1, tone);
const POST = (role: string, tone: Tone = "base") => N("post", "담당 글", role, 0, 1, tone);

export const MAP_INCIDENTS: ShortExplainerSpec = {
  id: "k8smap-incident",
  tag: "공개 장애",
  question: "증상이 같으면 원인도?",
  scenes: [
    {
      label: "증상",
      title: "겉으로는 비슷한 말로 보인다",
      subtitle: "공개 postmortem 여섯 건",
      diagram: { nodes: [CASE("원문 확인", "accent"), SIGN("자원 부족?", "warn")], edges: [E("case", "sign")], pulses: [ask("case", "sign")], marks: [{ x: 144, y: 120, text: "증상만 본 상태", tone: "muted", anchor: "middle" }], highlight: ["sign"] },
      takeaway: "**장애 6건**의 **겉 증상**만으로는 갈리지 않는다",
      narration: "장애 6건은 겉 증상만 보면 자원 부족이나 API server 느림처럼 보인다.",
      mentions: ["장애 6건", "겉 증상", "자원 부족"],
    },
    {
      label: "원인",
      title: "Pending의 원인이 IP 상한일 수 있다",
      subtitle: "loveholidays 사례",
      diagram: { nodes: [CASE("loveholidays"), SIGN("절반 Pending"), IDEA("256노드 상한", "accent")], edges: [E("case", "sign"), E("sign", "idea")], pulses: [ask("sign", "idea")], highlight: ["idea"] },
      takeaway: "**빈 개념**은 CPU가 아니라 Pod IP 범위였다",
      narration: "Pod 절반이 Pending이던 사례의 빈 개념은 노드당 /24 예약이 만든 256노드 상한이었다.",
      mentions: ["빈 개념", "256노드 상한", "Pending"],
    },
    {
      label: "글",
      title: "증상이 아니라 빈 개념으로 글을 고른다",
      subtitle: "표의 마지막 열",
      diagram: { nodes: [CASE("loveholidays"), SIGN("절반 Pending"), IDEA("256노드 상한"), POST("배치·용량", "accent")], edges: [E("case", "sign"), E("sign", "idea"), E("idea", "post")], pulses: [ask("idea", "post")], highlight: ["post"] },
      takeaway: "**담당 글**은 비어 있던 개념이 정한다",
      narration: "그래서 담당 글은 배치·용량 쪽이 된다. 나머지 다섯 건도 같은 방식으로 표에 놓았다.",
      mentions: ["담당 글", "배치·용량"],
    },
  ],
};

// 7절: 공개 질문과 CKA 비중
const ASK = (role: string, tone: Tone = "base") => N("ask", "공개 질문", role, 0, 0, tone);
const ANSWER = (role: string, tone: Tone = "base") => N("answer", "답하는 글", role, 1, 0, tone);
const CKA = (role: string, tone: Tone = "base") => N("cka", "CKA 비중", role, 0, 1, tone);
const LAB = (role: string, tone: Tone = "base") => N("lab", "실습 절", role, 1, 1, tone);

export const MAP_EXAM_INDEX: ShortExplainerSpec = {
  id: "k8smap-cka",
  tag: "질문과 시험",
  question: "빈 칸은 어디에 있나?",
  scenes: [
    {
      label: "질문",
      title: "공개된 질문을 답이 끝나는 글에 놓는다",
      subtitle: "커뮤니티 질문지",
      diagram: { nodes: [ASK("원문 그대로", "accent"), ANSWER("오른쪽 열")], edges: [E("ask", "answer")], pulses: [ask("ask", "answer")], marks: [{ x: 144, y: 120, text: "통계는 없음", tone: "muted", anchor: "middle" }], highlight: ["ask"] },
      takeaway: "**공개 질문**은 빈도를 말해 주지 않는다",
      narration: "공개 질문은 원문 그대로 옮기고 답하는 글을 붙였다. 출제 빈도 통계는 없다.",
      mentions: ["공개 질문", "답하는 글"],
    },
    {
      label: "비중",
      title: "시험 영역의 비중은 공식 숫자를 쓴다",
      subtitle: "v1.37 커리큘럼",
      diagram: { nodes: [ASK("원문 그대로"), ANSWER("오른쪽 열"), CKA("장애 30%", "accent")], edges: [E("ask", "answer"), E("cka", "answer")], pulses: [ask("cka", "answer")], highlight: ["cka"] },
      takeaway: "**CKA 비중**은 Troubleshooting 30%가 가장 크다",
      narration: "CKA 비중은 다섯 영역이고, 그 가운데 장애 30%, 곧 Troubleshooting이 가장 크다.",
      mentions: ["CKA 비중", "30%"],
    },
    {
      label: "실습",
      title: "2시간 실기는 다른 글의 실습 절이 맡는다",
      subtitle: "요청 경로와 CKA",
      diagram: { nodes: [ASK("원문 그대로"), ANSWER("오른쪽 열"), CKA("2시간 실기"), LAB("kubectl 연습", "accent")], edges: [E("ask", "answer"), E("cka", "answer"), E("cka", "lab")], pulses: [ask("cka", "lab")], highlight: ["lab"] },
      takeaway: "개념을 명령으로 바꾸는 일은 **실습 절**이 맡는다",
      narration: "2시간 실기에 대비한 kubectl 연습은 요청 경로 글의 실습 절에서 한다.",
      mentions: ["실습 절", "2시간 실기", "kubectl 연습"],
    },
  ],
};

// 8절: 범위
const MAP = (role: string, tone: Tone = "base") => N("map", "이 지도", role, 0, 0, tone);
const LINK = (role: string, tone: Tone = "base") => N("link", "연결된 글", role, 1, 0, tone);
const BASE = (role: string, tone: Tone = "base") => N("base", "기준 판", role, 0, 1, tone);
const OUT = (role: string, tone: Tone = "muted") => N("out", "범위 밖", role, 1, 1, tone);

export const MAP_BOUNDARY: ShortExplainerSpec = {
  id: "k8smap-bound",
  tag: "지도의 범위",
  question: "지도는 어디까지인가?",
  scenes: [
    {
      label: "하는 일",
      title: "전체 길과 상세 설명의 위치를 보인다",
      subtitle: "계산은 연결된 글에",
      diagram: { nodes: [MAP("전체 경로", "accent"), LINK("계산·소스")], edges: [E("map", "link")], pulses: [ask("map", "link")], marks: [{ x: 144, y: 120, text: "Pod 하나의 길", tone: "muted", anchor: "middle" }], highlight: ["map"] },
      takeaway: "**이 지도**는 위치를 보이고 계산은 넘긴다",
      narration: "이 지도는 전체 경로를 보인다. 계산·소스·장애 사례는 연결된 글에서 이어진다.",
      mentions: ["이 지도", "연결된 글"],
    },
    {
      label: "기준",
      title: "숫자는 정해 둔 판의 소스를 따른다",
      subtitle: "바뀐 기본값은 표시",
      diagram: { nodes: [MAP("전체 경로"), LINK("계산·소스"), BASE("v1.37.1", "accent")], edges: [E("map", "link"), E("map", "base")], highlight: ["base"] },
      takeaway: "**기준 판**은 v1.37.1 소스와 2026-10-16 문서다",
      narration: "기준 판은 v1.37.1 소스와 2026-10-16에 취득한 문서다.",
      mentions: ["기준 판", "v1.37.1"],
    },
    {
      label: "밖",
      title: "다루지 않는 것을 먼저 밝힌다",
      subtitle: "RBAC·Helm 등",
      diagram: { nodes: [MAP("전체 경로"), LINK("계산·소스"), BASE("v1.37.1"), OUT("RBAC·Helm", "warn")], edges: [E("map", "link"), E("map", "base")], highlight: ["out"] },
      takeaway: "**범위 밖**의 세부는 이 지도로 답하지 않는다",
      narration: "RBAC·Helm, NetworkPolicy 세부, Gateway API, managed Kubernetes 차이는 범위 밖이다.",
      mentions: ["범위 밖", "RBAC·Helm"],
    },
  ],
};

// 9절: 되짚기
const LOST = (role: string, tone: Tone = "base") => N("lost", "Node 끊김", role, 0, 0, tone);
const PEND = (role: string, tone: Tone = "base") => N("pend", "Pending", role, 1, 0, tone);
const DNS = (role: string, tone: Tone = "base") => N("dns", "CoreDNS", role, 0, 1, tone);
const PROOF = (role: string, tone: Tone = "base") => N("proof", "내 답", role, 1, 1, tone);

export const MAP_REVIEW: ShortExplainerSpec = {
  id: "k8smap-review",
  tag: "되짚기",
  question: "덮고도 짚을 수 있나?",
  scenes: [
    {
      label: "시계",
      title: "6분 동안 Running으로 보이는 이유",
      subtitle: "첫 번째 질문",
      diagram: { nodes: [LOST("약 6분", "accent"), PROOF("두 구간은?")], marks: [{ x: 68, y: 112, text: "글을 덮고 답한다", tone: "muted", anchor: "middle" }], highlight: ["lost"] },
      takeaway: "**Node 끊김** 뒤의 시간을 두 구간으로 나눈다",
      narration: "Node 끊김 뒤 약 6분을 두 구간으로 나누고, 각 구간의 Condition과 Event를 답해 본다.",
      mentions: ["Node 끊김", "약 6분"],
    },
    {
      label: "Pending",
      title: "Insufficient cpu가 CPU 탓이 아닐 때",
      subtitle: "두 번째 질문",
      diagram: { nodes: [LOST("약 6분"), PEND("cpu 부족?", "accent"), PROOF("무엇을 더?")], highlight: ["pend"] },
      takeaway: "**Pending**의 Event만 믿지 않고 더 확인한다",
      narration: "Pending의 Event가 cpu 부족이라고 해도 어디까지 성공했고 무엇을 더 볼지 답해 본다.",
      mentions: ["Pending", "cpu 부족"],
    },
    {
      label: "DNS",
      title: "원인이 난 곳과 영향이 보인 곳",
      subtitle: "세 번째 질문",
      diagram: { nodes: [LOST("약 6분"), PEND("cpu 부족?"), DNS("OOMKilled", "warn"), PROOF("증거 둘은?", "accent")], edges: [E("dns", "proof")], pulses: [ask("dns", "proof")], highlight: ["dns"] },
      takeaway: "**CoreDNS**의 원인과 영향을 따로 증명한다",
      narration: "CoreDNS가 OOMKilled된 뒤의 이름 조회 실패는 원인과 영향을 나눠 증거를 댄다.",
      mentions: ["CoreDNS", "OOMKilled"],
    },
  ],
};
