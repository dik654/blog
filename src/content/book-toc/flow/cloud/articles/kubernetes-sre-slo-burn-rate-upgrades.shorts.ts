// 장면 1 overview, 2 black-box, 3 small-case, 4 burn-rate, 5 names, 6 multiwindow, 7 symptom-cause,
// 장면 8 budget-policy, 9 upgrade-skew, 10 toil, 11 postmortem, 12 boundary, 13 review-questions
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/kubernetes-sre-slo-burn-rate-upgrades. 장 흐름의 "SLO와 경보" 칸(C0·R2)을 확대한 그림이다.
 * 주인공은 장 그림과 같은 Pod 하나(C0·R0)이고, 그 Pod가 처리하는 요청의 성공과 실패가 절을 지나며 budget·경보·변경 판단이 된다.
 * 숫자(99.9%, 43.2분, 259만, 25배, 14.4, 6분·5분, 256, 91.5·11.5%, 3단계, 183, 90,000·3.47%)는 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_k8s-run-and-change_contract.md
 */
const ZOOM = { path: ["Kubernetes", "Pod의 일생", "SLO와 경보"], origin: { x: 66, y: 173 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "Pod 하나", role, C[0], R[0], tone);
const SLI = (role: string, tone: Tone = "base") => N("sli", "SLI", role, C[1], R[0], tone);
const SLO = (role: string, tone: Tone = "base") => N("slo", "SLO 99.9%", role, C[0], R[1], tone);
const BUD = (role: string, tone: Tone = "base") => N("bud", "budget", role, C[1], R[1], tone);
const BURN = (role: string, tone: Tone = "base") => N("burn", "burn rate", role, C[0], R[2], tone);
const PAGE = (role: string, tone: Tone = "base") => N("page", "Page 경보", role, C[1], R[2], tone);
const CHG = (role: string, tone: Tone = "base") => N("chg", "변경", role, C[0], R[3], tone);
const POST = (role: string, tone: Tone = "base") => N("post", "postmortem", role, C[1], R[3], tone);

const E = (from: string, to: string): ShortEdge => ({ from, to });
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });
const MEASURE: readonly ShortEdge[] = [E("req", "sli"), E("slo", "bud")];
const ALERT: readonly ShortEdge[] = [...MEASURE, E("slo", "burn"), E("burn", "page")];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-k8s-sre",
  tag: "Kubernetes SRE",
  question: "언제 사람을 깨울까?",
  scenes: [
    {
      label: "DNS",
      title: "DNS가 죽고 감시까지 함께 멈췄다",
      subtitle: "1절 · 사건",
      diagram: {
        nodes: [REQ("이름 해석 실패", "warn"), N("mon", "monitoring", "함께 멈춤", C[1], R[0], "warn"), N("dns", "CoreDNS", "OOMKill 반복", C[0], R[1], "warn")],
        edges: [E("dns", "req"), { from: "req", to: "mon", dir: "none", dashed: true }],
        pulses: [ask("dns", "req")],
        zoom: ZOOM,
        highlight: ["mon"],
      },
      takeaway: "**monitoring**이 cluster 안에 있어 호출이 늦었다",
      narration: "CoreDNS가 죽자 Pod 하나하나의 이름 해석이 멎고, 같은 cluster 안의 monitoring도 함께 멈췄다.",
      mentions: ["monitoring", "CoreDNS", "Pod 하나"],
    },
    {
      label: "고리",
      title: "먼저 재고, 그다음 약속한다",
      subtitle: "2절 · 운영 고리",
      diagram: { nodes: [REQ("요청을 받음"), SLI("성공률·지연", "accent"), SLO("지켜야 할 값", "accent")], edges: [E("req", "sli")], pulses: [ask("req", "sli")], zoom: ZOOM, highlight: ["sli", "slo"] },
      takeaway: "**SLI**로 재고 **SLO 99.9%**를 약속한다",
      narration: "운영은 Pod 하나의 요청을 SLI로 재고 SLO 99.9%를 약속한 뒤, 깨우고 바꾸고 배우는 고리로 이어진다.",
      mentions: ["SLI", "SLO 99.9%", "Pod 하나"],
    },
    {
      label: "예산",
      title: "30일 99.9%는 43.2분의 실패를 허락한다",
      subtitle: "3절 · 작은 사례(가정)",
      diagram: { nodes: [REQ("초당 1,000건"), SLI("성공 비율"), SLO("30일 기준"), BUD("259만 개", "accent")], edges: [...MEASURE], pulses: [ask("slo", "bud")], zoom: ZOOM, highlight: ["bud"] },
      takeaway: "10분 장애 하나가 **budget**의 **3.47%**를 쓴다",
      narration: "(가정) 초당 1,000건 서비스의 30일 budget은 259만 개다. 15% 오류가 10분 이어지면 90,000개, 곧 3.47%가 나간다.",
      mentions: ["budget", "259만 개"],
    },
    {
      label: "속도",
      title: "1시간 2.5%는 허용 속도의 25배다",
      subtitle: "4절 · burn rate",
      diagram: { nodes: [REQ("2.5% 실패", "warn"), SLI("성공 비율"), SLO("0.1% 허용"), BUD("259만 개"), BURN("25배", "accent"), PAGE("14.4배 문턱", "accent")], edges: [...ALERT], pulses: [ask("burn", "page")], zoom: ZOOM, highlight: ["burn", "page"] },
      takeaway: "**burn rate** 25배는 **Page 경보** 문턱 14.4를 넘는다",
      narration: "실패율을 0.1%로 나눈 값이 burn rate다. 한 시간에 budget 2%를 쓰는 14.4배를 Page 경보 문턱으로 둔다.",
      mentions: ["burn rate", "Page 경보", "14.4배", "budget"],
    },
    {
      label: "이름",
      title: "SLI, SLO, budget, burn rate",
      subtitle: "5절 · 이름",
      diagram: { nodes: [REQ("성공·실패"), SLI("앞단에서 잼", "accent"), SLO("목표값", "accent"), BUD("1 − SLO"), BURN("실패율 배수"), PAGE("두 창 확인")], edges: [...ALERT], zoom: ZOOM, highlight: ["sli", "slo"] },
      takeaway: "**SLI**는 Pod 밖 앞단에서 잰다",
      narration: "SLI는 Pod 하나 안이 아니라 Ingress나 Service 앞단에서 잰다. Pod 안 지표는 Pod와 함께 사라진다.",
      mentions: ["SLI", "Pod 하나"],
    },
    {
      label: "두 창",
      title: "긴 창과 짧은 창이 함께 넘어야 울린다",
      subtitle: "6절 · multiwindow",
      diagram: {
        nodes: [REQ("15% 오류"), SLI("앞단에서 잼"), SLO("0.1% 허용"), BUD("259만 개"), BURN("문턱 14.4배"), PAGE("6분 뒤 울림", "warn"), N("lw", "긴 창", "1시간 1.5%", C[0], R[3], "accent"), N("sw", "짧은 창", "5분 15%", C[1], R[3], "accent")],
        edges: [...ALERT, E("lw", "page"), E("sw", "page")],
        zoom: ZOOM,
        highlight: ["lw", "sw"],
      },
      takeaway: "**긴 창**과 **짧은 창**이 모두 넘을 때 **Page 경보**",
      narration: "장애 시작 6분 뒤 긴 창의 오류율은 1.5%로 허용치의 15배다. 짧은 창은 15%다. 두 값 모두 1.44%를 넘어 Page 경보가 울린다. 오류가 멎고 5분 뒤에 경보가 꺼진다.",
      mentions: ["긴 창", "짧은 창", "Page 경보"],
    },
    {
      label: "증상",
      title: "깨우는 것은 증상, 원인은 그 뒤에 읽는다",
      subtitle: "7절 · 증상과 원인",
      diagram: {
        nodes: [REQ("지연·오류", "warn"), SLI("증상"), SLO("0.1% 허용"), BUD("259만 개"), BURN("증상의 속도"), PAGE("증상에만", "accent"), N("cause", "원인 지표", "대시보드·Ticket", C[0], R[3], "accent")],
        edges: [...ALERT, E("burn", "cause")],
        pulses: [ask("burn", "cause")],
        zoom: ZOOM,
        highlight: ["page", "cause"],
      },
      takeaway: "**Page 경보**는 증상에, **원인 지표**는 그 뒤에",
      narration: "Pod Pending의 원인이 256노드 IP 상한이었듯 원인은 예상 밖에 있다. Page 경보는 증상에 걸고 원인 지표는 깨어난 뒤 읽는다.",
      mentions: ["Page 경보", "원인 지표"],
    },
    {
      label: "정책",
      title: "남은 budget이 배포를 허락한다",
      subtitle: "8절 · 배포 정책(가정)",
      diagram: { nodes: [REQ("새 버전 대기"), SLI("성공 비율"), SLO("30일 기준"), BUD("11.5% 남음", "warn"), BURN("소비 속도"), PAGE("cluster 밖에서"), CHG("20%면 멈춤", "accent")], edges: [...ALERT, E("burn", "chg")], pulses: [ask("burn", "chg")], zoom: ZOOM, highlight: ["bud", "chg"] },
      takeaway: "**budget**이 문턱 20% 아래면 새 기능 **변경**을 멈춘다",
      narration: "(가정) 남은 budget이 91.5%면 배포하고 11.5%면 새 기능 변경을 멈춘다. budget을 세는 감시는 cluster 밖에 둔다.",
      mentions: ["budget", "변경", "11.5%"],
    },
    {
      label: "올림",
      title: "apiserver부터 한 단계씩 올린다",
      subtitle: "9절 · version skew",
      diagram: { nodes: [REQ("drain 뒤 교체"), SLI("성공 비율"), SLO("30일 기준"), BUD("남아야 진행"), BURN("소비 속도"), PAGE("cluster 밖에서"), CHG("한 minor씩", "accent")], edges: [...ALERT, E("burn", "chg")], pulses: [ask("chg", "burn")], zoom: ZOOM, highlight: ["chg"] },
      takeaway: "**변경**은 **apiserver**부터, kubelet은 3단계 여유",
      narration: "업그레이드라는 변경은 apiserver, controller, drain 뒤 kubelet, kube-proxy 순이다. kubelet은 minor 3단계까지 뒤처져도 된다.",
      mentions: ["변경", "drain"],
      // controller는 kube-controller-manager를 부르는 말이라 10절의 controller 상자와 다르다.
      textOnly: ["controller"],
    },
    {
      label: "손일",
      title: "반복하는 복구는 controller에 맡긴다",
      subtitle: "10절 · toil",
      diagram: { nodes: [REQ("재시작 183번", "warn"), SLI("STATUS Running"), SLO("30일 기준"), BUD("남아야 진행"), BURN("소비 속도"), PAGE("cluster 밖에서"), CHG("한 minor씩"), N("ctl", "controller", "목표로 복구", C[1], R[3], "accent")], edges: [...ALERT, E("chg", "ctl")], pulses: [ask("chg", "ctl")], zoom: ZOOM, highlight: ["ctl"] },
      takeaway: "손으로 반복하는 복구는 **controller**의 일이다",
      narration: "STATUS가 Running이어도 Pod 하나는 183번 재시작할 수 있었다. 반복하는 손일은 toil이니 controller가 대신한다.",
      mentions: ["controller", "Pod 하나", "183번"],
    },
    {
      label: "기록",
      title: "영향은 budget 단위로 적는다",
      subtitle: "11절 · postmortem",
      diagram: { nodes: [REQ("90,000건 실패"), SLI("성공 비율"), SLO("30일 기준"), BUD("3.47% 소비", "accent"), BURN("소비 속도"), PAGE("16분에 탐지"), CHG("재발 방지"), POST("시스템을 고침", "accent")], edges: [...ALERT, E("chg", "post")], pulses: [ask("chg", "post")], zoom: ZOOM, highlight: ["post", "bud"] },
      takeaway: "**postmortem**은 사람 대신 조건을 적는다",
      narration: "postmortem에는 budget의 3.47%를 썼다고 적는다. 10분에 시작한 장애를 16분에 탐지했으니 경보까지 6분이 걸렸다. 사람의 주의에만 기대지 않는 조치와 담당자, 기한도 남긴다.",
      mentions: ["postmortem", "budget", "3.47%"],
    },
    {
      label: "결정",
      title: "증상으로 열고 budget 안에서 바꾼다",
      subtitle: "12절 · 결정 초안",
      diagram: { nodes: [REQ("외부에서 점검"), SLI("Gateway 기록", "accent"), SLO("30일 99.9%"), BUD("배포 허가"), BURN("14.4·6·1"), PAGE("두 창 AND"), CHG("skew 안에서", "accent"), POST("budget 단위")], edges: [...ALERT, E("chg", "post")], zoom: ZOOM, highlight: ["sli", "chg"] },
      takeaway: "**SLI**로 알리고 **budget**과 skew 안에서 **변경**",
      narration: "SLI의 burn rate로 알리고 budget과 version skew 안에서 변경한다. 오탐이 늘면 임계값·창·측정 위치를 다시 실험한다.",
      mentions: ["SLI", "budget", "변경"],
    },
    {
      label: "예상",
      title: "숫자를 바꾸면 결과가 어떻게 될까?",
      subtitle: "13절 · 직접 풀기",
      diagram: { nodes: [REQ("3분이면?", "warn"), SLI("성공 비율"), SLO("99.95%면?", "accent"), BUD("몇 분일까?", "accent"), BURN("14.4 그대로?"), PAGE("울릴까?"), CHG("한 minor씩"), POST("budget 단위")], edges: [...ALERT], zoom: ZOOM, highlight: ["slo", "bud"] },
      takeaway: "**SLO 99.9%**를 바꾸면 **budget**부터 다시 센다",
      narration: "SLO 99.9%를 99.95%나 99%로 바꾸고 장애를 3분으로 줄이면 budget, 임계값, Page 경보가 어떻게 달라질까?",
      mentions: ["SLO 99.9%", "budget", "Page 경보"],
    },
  ],
};
