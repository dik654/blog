import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * kubernetes-sre-slo-burn-rate-upgrades의 절 머리 흐름 그림. 절 안의 기존 그림이 절 전체를 보이지 않는 절에만 둔다
 * (overview·black-box·names·symptom-cause·boundary·review-questions). 숫자는 모두 해당 절 글에 있는 값이다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const E = (from: string, to: string): ShortEdge => ({ from, to });
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });
const data = (from: string, to: string) => ({ from, to, kind: "payload" as const });

/* 1절 overview */
const O_DNS = N("dns", "CoreDNS", "OOMKill 반복", C[0], R[0], "warn");
const O_USER = N("user", "고객", "오류 페이지", C[1], R[0]);
const O_Q = N("q", "DNS 질의", "이름당 10번", C[0], R[1]);
const O_MON = N("mon", "monitoring", "함께 멈춤", C[0], R[2], "warn");
const O_CALL = N("call", "당직자", "호출 늦음", C[1], R[2]);
export const SRE_OVERVIEW: ShortExplainerSpec = {
  id: "k8s-sre-ov",
  tag: "1절 DNS 장애",
  question: "왜 늦게 깨웠나?",
  scenes: [
    {
      label: "장애",
      title: "DNS가 멎어 고객이 한 시간 넘게 막혔다",
      subtitle: "Zalando 2019-01-07",
      diagram: { nodes: [O_DNS, O_USER, O_Q], edges: [E("q", "dns"), E("dns", "user")], pulses: [ask("q", "dns")] },
      takeaway: "**CoreDNS**가 죽고 되살아나기를 반복했다",
      narration: "늘어난 DNS 질의에 CoreDNS Pod들이 동시에 OOMKill되고 다시 떠도 또 죽었다. 고객은 한 시간 넘게 오류 페이지를 봤다.",
      mentions: ["DNS 질의", "CoreDNS", "고객"],
    },
    {
      label: "감시",
      title: "감시가 cluster 안에 있어 함께 멈췄다",
      subtitle: "호출 지연",
      diagram: { nodes: [O_DNS, O_USER, O_Q, O_MON, O_CALL], edges: [E("q", "dns"), E("dns", "user"), E("q", "mon"), E("mon", "call")], highlight: ["mon"] },
      takeaway: "**monitoring**이 함께 멈춰 **당직자** 호출이 늦었다",
      narration: "cluster 안에서 cluster를 감시하던 monitoring이 함께 멈췄고, 당직자를 부르는 일까지 늦어졌다.",
      mentions: ["monitoring", "당직자"],
    },
    {
      label: "답",
      title: "약속한 실패량이 닳는 속도로 깨운다",
      subtitle: "이 글의 답",
      diagram: {
        nodes: [O_DNS, O_USER, O_Q, O_MON, O_CALL, N("slo", "SLO", "실패 비율 약속", C[0], R[3], "accent"), N("burn", "burn rate", "닳는 속도", C[1], R[3], "accent")],
        edges: [E("q", "dns"), E("dns", "user"), E("mon", "call"), E("slo", "burn")],
        pulses: [ask("slo", "burn")],
        highlight: ["slo", "burn"],
      },
      takeaway: "**SLO**를 약속하고 **burn rate**로 깨울지 정한다",
      narration: "사용자가 겪는 실패 비율을 SLO로 약속하고, 허용한 실패량이 평소의 몇 배로 닳는지를 burn rate로 잰다.",
      mentions: ["SLO", "burn rate"],
    },
  ],
};

/* 2절 black-box */
const L_U = N("u", "사용자", "겪는 모습", C[0], R[0], "muted");
const L_M = N("m", "재기", "성공률·지연", C[1], R[0], "accent");
const L_P = N("p", "약속", "어디까지 허용", C[1], R[1]);
const L_W = N("w", "깨우기", "깨질 속도면", C[1], R[2]);
const L_C = N("c", "바꾸기", "배포·업그레이드", C[0], R[2]);
const L_L = N("l", "배우기", "사고 기록", C[0], R[1]);
export const SRE_LOOP: ShortExplainerSpec = {
  id: "k8s-sre-loop",
  tag: "2절 운영 고리",
  question: "운영은 어떻게 돌까?",
  scenes: [
    {
      label: "재고 약속",
      title: "먼저 재고, 어디까지 나빠도 되는지 약속한다",
      subtitle: "첫 두 칸",
      diagram: { nodes: [L_U, L_M, L_P], edges: [E("u", "m"), E("m", "p")], pulses: [data("m", "p")] },
      takeaway: "**재기** 다음이 **약속**이다",
      narration: "서비스가 사용자에게 어떻게 보이는지 재기부터 하고, 그 숫자가 어디까지 나빠져도 되는지 약속을 정한다.",
      mentions: ["재기", "약속"],
    },
    {
      label: "깨움",
      title: "약속이 깨질 속도가 되면 사람을 부른다",
      subtitle: "셋째 칸",
      diagram: { nodes: [L_U, L_M, L_P, L_W], edges: [E("u", "m"), E("m", "p"), E("p", "w")], pulses: [ask("p", "w")], highlight: ["w"] },
      takeaway: "**깨우기**의 기준은 약속이 깨지는 속도다",
      narration: "약속이 깨질 속도가 되면 깨우기로 넘어간다.",
      mentions: ["깨우기", "약속"],
    },
    {
      label: "바꿈·배움",
      title: "지켜지면 바꾸고, 깨지면 적는다",
      subtitle: "남은 두 칸",
      diagram: {
        nodes: [L_U, L_M, L_P, L_W, L_C, L_L],
        edges: [E("u", "m"), E("m", "p"), E("p", "w"), E("w", "c"), E("c", "l")],
        pulses: [ask("w", "c")],
        highlight: ["c", "l"],
      },
      takeaway: "**배우기**의 기록이 다음 고리에 들어간다",
      narration: "약속이 지켜지는 동안에는 바꾸기를 집행하고, 약속을 깬 사고 뒤에는 배우기로 이유를 적어 다음 고리에 반영한다.",
      mentions: ["바꾸기", "배우기", "약속"],
    },
    {
      label: "두 층",
      title: "깨우는 곳과 읽는 곳이 다르다",
      subtitle: "Kubernetes의 두 층",
      diagram: {
        nodes: [L_U, N("m", "재기", "요청 성공·지연", C[1], R[0], "accent"), L_P, L_W, L_C, L_L, N("under", "원인 층", "Pod·노드 지표", C[0], R[3], "muted")],
        edges: [E("u", "m"), E("m", "p"), E("p", "w"), E("w", "c"), E("c", "l")],
        highlight: ["m", "under"],
      },
      takeaway: "깨우는 기준은 사용자 층의 **재기**, **원인 층**은 읽는 자료",
      narration: "사용자가 보는 층의 성공률과 지연으로 깨우고, Pod 재시작 수나 CPU throttling 같은 원인 층은 깨어난 뒤에 읽는다.",
      mentions: ["원인 층"],
    },
  ],
};

/* 5절 names */
const M_SLI = N("sli", "SLI", "성공 요청 비율", C[0], R[0], "accent");
const M_SLO = N("slo", "SLO", "30일 99.9%", C[1], R[0]);
const M_SLA = N("sla", "SLA", "어기면 위약금", C[1], R[1], "muted");
const M_BUD = N("bud", "error budget", "1 − SLO", C[0], R[1]);
const M_BR = N("br", "burn rate", "실패율 배수", C[0], R[2]);
export const SRE_NAMES: ShortExplainerSpec = {
  id: "k8s-sre-names",
  tag: "5절 이름",
  question: "숫자마다 이름은?",
  scenes: [
    {
      label: "SLI",
      title: "잰 값, 목표, 허용량에 이름이 붙는다",
      subtitle: "재기와 약속",
      diagram: { nodes: [M_SLI, M_SLO, M_BUD], edges: [E("sli", "slo"), E("sli", "bud")], pulses: [data("sli", "slo")] },
      takeaway: "**SLI**는 잰 값, **SLO**는 목표, **error budget**은 허용량",
      narration: "5xx가 아닌 요청 비율이 SLI, 그 목표 30일 99.9%가 SLO다. 1 − SLO만큼 허용하는 실패의 총량은 error budget이다.",
      mentions: ["SLI", "SLO", "error budget"],
    },
    {
      label: "SLA",
      title: "결과까지 적은 계약은 SLA다",
      subtitle: "계약",
      diagram: { nodes: [M_SLI, M_SLO, M_BUD, M_SLA], edges: [E("sli", "slo"), E("sli", "bud"), E("slo", "sla")], highlight: ["sla"] },
      takeaway: "운영팀이 매일 보는 것은 **SLA**가 아니라 **SLO**다",
      narration: "SLO를 어겼을 때의 환불·위약금까지 적은 계약이 SLA다. 운영팀이 날마다 보는 숫자는 SLO다.",
      mentions: ["SLA", "SLO"],
    },
    {
      label: "속도",
      title: "허용량이 닳는 배수는 burn rate다",
      subtitle: "budget과 속도",
      diagram: { nodes: [M_SLI, M_SLO, M_BUD, M_SLA, M_BR], edges: [E("sli", "slo"), E("slo", "sla"), E("sli", "bud"), E("bud", "br")], pulses: [data("bud", "br")], highlight: ["bud", "br"] },
      takeaway: "**error budget**은 총량, **burn rate**는 닳는 배수",
      narration: "창의 실패율을 1 − SLO로 나눈 값이 burn rate다. error budget이 몇 배 속도로 닳는지를 말해 준다.",
      mentions: ["error budget", "burn rate"],
    },
    {
      label: "재는 곳",
      title: "SLI는 사용자 가까운 앞단에서 잰다",
      subtitle: "Ingress·Gateway",
      diagram: {
        nodes: [M_SLI, M_SLO, M_SLA, M_BUD, M_BR, N("front", "앞단", "Ingress·Service", C[1], R[2], "accent")],
        edges: [E("sli", "slo"), E("slo", "sla"), E("sli", "bud"), E("bud", "br")],
        highlight: ["front"],
      },
      takeaway: "**SLI**는 **앞단**에서, Pod 안 지표는 함께 사라진다",
      narration: "Pod 안 지표는 Pod가 죽으면 같이 사라진다. 그래서 SLI는 Ingress·Gateway나 Service 앞단에서 잰다.",
      mentions: ["SLI", "앞단"],
    },
  ],
};

/* 7절 symptom-cause */
const S_PEND = N("pend", "Pod Pending", "자원 부족 Event", C[0], R[0], "warn");
const S_IP = N("ip", "IP 범위", "256노드 상한", C[1], R[0], "accent");
const S_LAT = N("lat", "지연 튐", "CPU는 낮음", C[0], R[1], "warn");
const S_CFS = N("cfs", "커널 CFS", "throttle 결함", C[1], R[1], "accent");
const S_WR = N("wr", "쓰기 타임아웃", "API server", C[0], R[2], "warn");
const S_HOOK = N("hook", "webhook", "호출 타임아웃", C[1], R[2], "accent");
export const SRE_SYMPTOM: ShortExplainerSpec = {
  id: "k8s-sre-cause",
  tag: "7절 증상과 원인",
  question: "원인은 어디 있었나?",
  scenes: [
    {
      label: "예상 밖",
      title: "증상이 가리킨 곳에 원인이 없었다",
      subtitle: "loveholidays·#67577",
      diagram: { nodes: [S_PEND, S_IP, S_LAT, S_CFS], edges: [E("pend", "ip"), E("lat", "cfs")], pulses: [ask("pend", "ip")] },
      takeaway: "**Pod Pending**은 **IP 범위**, **지연 튐**은 **커널 CFS**",
      narration: "자원 부족처럼 보인 Pod Pending은 IP 범위의 256노드 상한이었고, CPU가 낮은 컨테이너의 지연 튐은 커널 CFS 결함이었다.",
      mentions: ["Pod Pending", "IP 범위", "지연 튐", "커널 CFS"],
    },
    {
      label: "쓰기",
      title: "타임아웃은 webhook 호출에서 났다",
      subtitle: "Reddit 첫 층",
      diagram: { nodes: [S_PEND, S_IP, S_LAT, S_CFS, S_WR, S_HOOK], edges: [E("pend", "ip"), E("lat", "cfs"), E("wr", "hook")], pulses: [ask("wr", "hook")], highlight: ["wr", "hook"] },
      takeaway: "**webhook**을 지우자 타임아웃은 사라졌다",
      narration: "API server의 쓰기 타임아웃은 모든 리소스를 검사하던 webhook 호출에서 났다. 그러나 지운 뒤에도 cluster는 회복되지 않았다.",
      mentions: ["쓰기 타임아웃", "webhook"],
    },
    {
      label: "더 아래",
      title: "진짜 원인은 사라진 label에 있었다",
      subtitle: "Reddit 둘째 층",
      diagram: {
        nodes: [S_PEND, S_IP, S_LAT, S_CFS, S_WR, S_HOOK, N("label", "master label", "1.24에서 제거", C[1], R[3], "warn")],
        edges: [E("pend", "ip"), E("lat", "cfs"), E("wr", "hook"), E("hook", "label")],
        highlight: ["label"],
      },
      takeaway: "증상에서 두 층 아래에 **master label**이 있었다",
      narration: "진짜 원인은 1.24에서 제거된 master label이었다. 경보는 증상에 걸고 원인은 깨어난 뒤에 찾아 내려간다.",
      mentions: ["master label"],
    },
  ],
};

/* 12절 boundary */
const D_PAGE = N("page", "Page", "SLI burn rate", C[0], R[0], "accent");
const D_DASH = N("dash", "대시보드", "원인 지표", C[1], R[0]);
const D_TIC = N("tic", "Ticket", "느린 소진", C[0], R[1]);
const D_GATE = N("gate", "budget", "문턱 아래 멈춤", C[0], R[2]);
const D_UP = N("up", "업그레이드", "한 단계씩", C[1], R[2]);
const D_POST = N("post", "postmortem", "budget 단위", C[0], R[3]);
export const SRE_DECISION: ShortExplainerSpec = {
  id: "k8s-sre-adr",
  tag: "12절 결정 초안",
  question: "무엇으로 결정할까?",
  scenes: [
    {
      label: "경보",
      title: "사용자 영향으로 열고 원인으로 좁힌다",
      subtitle: "Page와 대시보드",
      diagram: { nodes: [D_PAGE, D_DASH, D_TIC], edges: [E("page", "dash"), E("page", "tic")], pulses: [ask("page", "dash")] },
      takeaway: "**Page**는 SLI에, 원인 지표는 **대시보드**에",
      narration: "Page는 Service·Ingress 앞의 SLI burn rate에 걸고, Pod 재시작 수나 CPU throttling은 대시보드와 Ticket에 둔다.",
      mentions: ["Page", "대시보드", "Ticket"],
    },
    {
      label: "변경",
      title: "남은 budget이 변경을 허가한다",
      subtitle: "배포와 업그레이드",
      diagram: { nodes: [D_PAGE, D_DASH, D_TIC, D_GATE, D_UP], edges: [E("page", "dash"), E("page", "tic"), E("tic", "gate"), E("gate", "up")], pulses: [ask("gate", "up")], highlight: ["gate", "up"] },
      takeaway: "**budget**이 남을 때 **업그레이드**를 한 단계씩",
      narration: "남은 budget이 문턱 아래면 기능 배포를 멈추고, 업그레이드는 API server부터 minor 한 단계씩 version skew 안에서 한다.",
      mentions: ["budget", "업그레이드"],
    },
    {
      label: "기록",
      title: "사고 뒤에는 같은 단위로 적는다",
      subtitle: "postmortem",
      diagram: { nodes: [D_PAGE, D_DASH, D_TIC, D_GATE, D_UP, D_POST], edges: [E("page", "dash"), E("page", "tic"), E("tic", "gate"), E("gate", "up"), E("gate", "post")], highlight: ["post"] },
      takeaway: "**postmortem**의 영향은 **budget** 단위로 적는다",
      narration: "기준에 맞는 사고는 postmortem으로 쓰고 영향을 budget 단위로 남긴다. 반복되는 손 작업은 toil로 보고 도구로 옮긴다.",
      mentions: ["postmortem", "budget"],
    },
    {
      label: "되돌림",
      title: "오탐이 늘거나 증거가 끊기면 뒤집는다",
      subtitle: "결정의 경계",
      diagram: {
        nodes: [D_PAGE, D_DASH, D_TIC, D_GATE, D_UP, D_POST, N("undo", "다시 실험", "임계값·창·SLI", C[1], R[3], "warn")],
        edges: [E("page", "dash"), E("page", "tic"), E("tic", "gate"), E("gate", "up"), E("gate", "post")],
        highlight: ["undo"],
      },
      takeaway: "아직 측정 전인 초안이라 **다시 실험**할 조건을 둔다",
      narration: "오탐이 단일 창보다 많거나 관측 지점이 사용자 경로를 대표하지 못하면 결정을 뒤집고 다시 실험한다.",
      mentions: ["다시 실험"],
    },
  ],
};

/* 13절 review-questions */
const Q_A = N("a", "SLO 99.95%", "budget은?", C[0], R[0], "accent");
const Q_B = N("b", "SLO 99%", "임계값은?", C[0], R[1], "accent");
const Q_C = N("c", "3분 장애", "Page가 울릴까?", C[0], R[2], "accent");
export const SRE_REVIEW: ShortExplainerSpec = {
  id: "k8s-sre-review",
  tag: "13절 직접 풀기",
  question: "숫자를 바꾸면?",
  scenes: [
    {
      label: "첫째",
      title: "목표를 올리면 budget은 얼마나 줄까?",
      subtitle: "답은 3절",
      diagram: { nodes: [Q_A, N("aq", "?", "분·요청 수", C[1], R[0], "muted"), Q_B, Q_C], edges: [E("a", "aq")], pulses: [ask("a", "aq")] },
      takeaway: "**SLO 99.95%**의 budget을 먼저 다시 센다",
      narration: "SLO 99.95%로 올리고 같은 10분짜리 15% 장애를 넣으면, 그 장애는 budget의 몇 %를 쓸까?",
      mentions: ["SLO 99.95%"],
    },
    {
      label: "둘째",
      title: "목표를 낮추면 문턱은 어디일까?",
      subtitle: "답은 4절",
      diagram: {
        nodes: [Q_A, N("aq", "?", "분·요청 수", C[1], R[0], "muted"), Q_B, N("bq", "14.4배", "왜 그대로?", C[1], R[1], "muted"), Q_C],
        edges: [E("a", "aq"), E("b", "bq")],
        highlight: ["b"],
      },
      takeaway: "**SLO 99%**에서는 실패율 문턱이 달라진다",
      narration: "SLO 99%인 서비스의 한 시간 창 Page 임계값은 실패율 몇 %이고, 14.4배는 왜 그대로일까?",
      mentions: ["SLO 99%", "14.4배"],
    },
    {
      label: "셋째",
      title: "장애가 3분 만에 끝났다면?",
      subtitle: "답은 6절",
      diagram: {
        nodes: [Q_A, N("aq", "?", "분·요청 수", C[1], R[0], "muted"), Q_B, N("bq", "14.4배", "왜 그대로?", C[1], R[1], "muted"), Q_C, N("cq", "1시간 창", "평균의 최댓값", C[1], R[2], "muted")],
        edges: [E("a", "aq"), E("b", "bq"), E("c", "cq")],
        highlight: ["c"],
      },
      takeaway: "**3분 장애**는 **1시간 창**의 평균으로 따진다",
      narration: "3분 장애였다면 1시간 창 평균의 최댓값이 문턱을 넘었을지부터 따져 보자.",
      mentions: ["3분 장애", "1시간 창"],
    },
  ],
};
