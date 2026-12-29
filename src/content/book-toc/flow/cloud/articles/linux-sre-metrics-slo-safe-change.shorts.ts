// 장면 1 overview, 2 black-box, 3 small-case, 4 symptom-cause, 5 names, 6 change-path,
// 장면 7 staged-rollout, 8 config-drift, 9 source, 10 toil, 11 boundary, 12 review-questions
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/linux-sre-metrics-slo-safe-change. 장 흐름의 "안전한 변경" 칸(C1·R3)을 확대한 그림이다.
 * 주인공은 장 그림과 같은 요청 하나(C0·R0, 분홍 원)이고, 오른쪽 가운데 노드 타이머가 문 없는 둘째 경로다.
 * 숫자(60%, 43.2분, 98.5%, 94%, 1%·10%·50%, 06:00·60분, 50%, 14.4)는 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_linux-kernel-basics_contract.md
 */
const ZOOM = { path: ["Cloud", "커널", "안전한 변경"], origin: { x: 222, y: 247 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "요청 하나", role, C[0], R[0], tone);
const SLO = (role: string, tone: Tone = "base") => N("slo", "SLO 99.9%", role, C[1], R[0], tone);
const SIG = (role: string, tone: Tone = "base") => N("sig", "증상 지표", role, C[0], R[1], tone);
const CAUSE = (role: string, tone: Tone = "base") => N("cause", "원인 지표", role, C[1], R[1], tone);
const PIPE = (role: string, tone: Tone = "base") => N("pipe", "파이프라인", role, C[0], R[2], tone);
const TIMER = (role: string, tone: Tone = "base") => N("timer", "노드 타이머", role, C[1], R[2], tone);
const TOIL = (role: string, tone: Tone = "base") => N("toil", "반복 작업", role, C[0], R[3], tone);
const DRIFT = (role: string, tone: Tone = "base") => N("drift", "drift", role, C[1], R[3], tone);

const WATCH: readonly ShortEdge[] = [
  { from: "req", to: "slo" },
  { from: "req", to: "sig" },
  { from: "sig", to: "cause" },
];
const LABOR: ShortEdge = { from: "toil", to: "pipe" };
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-sre-change",
  tag: "SRE 운영",
  question: "서버는 왜 함께 죽었나?",
  scenes: [
    {
      label: "06:00",
      title: "한 시간 안에 노드 60% 이상이 끊겼다",
      subtitle: "1절 · 사건",
      diagram: {
        nodes: [REQ("갈 곳 잃음", "warn"), SIG("성공이 끊김"), TIMER("06:00 설치", "warn")],
        edges: [{ from: "req", to: "sig" }],
        pulses: [ask("req", "sig")],
        zoom: ZOOM,
        highlight: ["timer"],
      },
      takeaway: "**노드 타이머**로 여러 지역이 한 시간 안에 바뀌었다.",
      narration: "2023년 3월 8일, Datadog 노드의 60% 이상이 06:00부터 한 시간 안에 네트워크를 잃었다. 요청 하나가 갈 곳을 잃게 만든 방아쇠는 패치였지만, 동시에 적용한 것은 노드 타이머였다.",
      mentions: ["노드 타이머", "요청 하나"],
    },
    {
      label: "세 고리",
      title: "관측하고, 바꾸고, 손일을 줄인다",
      subtitle: "2절 · 운영 지도",
      diagram: {
        nodes: [REQ("서버로 온다"), SIG("관측 고리", "accent"), PIPE("변경 고리", "accent"), TIMER("06:00 설치"), TOIL("노동 고리", "accent")],
        edges: [{ from: "req", to: "sig" }, LABOR],
        pulses: [ask("toil", "pipe")],
        zoom: ZOOM,
        highlight: ["pipe", "toil"],
      },
      takeaway: "**반복 작업**을 없앤 자동화도 **파이프라인**을 거친다",
      narration: "서버 운영은 증상 지표를 보는 관측 고리, 파이프라인으로 모으는 변경 고리, 반복 작업을 세는 노동 고리로 나뉜다. 자동화는 노동 고리에서 나와 변경 고리로 들어간다.",
      mentions: ["증상 지표", "파이프라인", "반복 작업"],
    },
    {
      label: "예산",
      title: "99.9%가 남긴 실패의 몫은 43.2분",
      subtitle: "3절 · 작은 사례(가정)",
      diagram: {
        nodes: [REQ("1%가 장애로"), SLO("43.2분", "accent"), SIG("오류 1.5%"), PIPE("변경 고리"), TIMER("06:00 설치"), TOIL("노동 고리")],
        edges: [{ from: "req", to: "slo" }, { from: "req", to: "sig" }],
        pulses: [ask("req", "slo")],
        zoom: ZOOM,
        highlight: ["slo"],
      },
      takeaway: "**SLO 99.9%**의 예산 중 40분 장애가 **1.39%**를 썼다",
      narration: "(가정) 30일 SLO 99.9%는 43.2분의 실패를 허용한다. 노드 하나의 장애로 증상 지표가 오류 1.5%를 40분 보이면 소진율은 15이고 예산 1.39%가 나간다.",
      mentions: ["SLO 99.9%", "43.2분", "증상 지표"],
    },
    {
      label: "호출",
      title: "94%는 원인, 98.5%는 증상",
      subtitle: "4절 · 증상과 원인",
      diagram: {
        nodes: [REQ("실패를 겪음"), SLO("43.2분"), SIG("98.5% 증상", "warn"), CAUSE("디스크 94%", "accent"), PIPE("변경 고리"), TIMER("06:00 설치"), TOIL("노동 고리")],
        edges: [...WATCH],
        pulses: [ask("sig", "cause")],
        zoom: ZOOM,
        highlight: ["sig", "cause"],
      },
      takeaway: "호출은 **증상 지표**에, **원인 지표**는 '왜'를 찾는 곳에",
      narration: "디스크 94%는 실패 전의 원인 지표라, 포화 전에 조치할 여유가 있으면 ticket이면 된다. 증상 지표가 98.5%여도 이 수치의 1h/5m 호출은 안 울리고 6h/30m은 원래 켜져 있어, 원인 지표는 사람이 열어 본다.",
      mentions: ["증상 지표", "원인 지표", "98.5%"],
    },
    {
      label: "이름",
      title: "SLI, canary, drift, toil",
      subtitle: "5절 · 이름",
      diagram: {
        nodes: [REQ("성공·실패"), SLO("소진율"), SIG("SLI", "accent"), CAUSE("대시보드"), PIPE("canary", "accent"), TIMER("06:00 설치"), TOIL("toil", "accent"), DRIFT("상태 어긋남", "accent")],
        edges: [...WATCH, LABOR],
        zoom: ZOOM,
        highlight: ["sig", "drift"],
      },
      takeaway: "잰 값은 **SLI**, 먼저 바뀐 일부는 **canary**다",
      narration: "증상 지표로 잰 값이 SLI이고 목표가 SLO 99.9%다. 파이프라인에서 먼저 바뀐 일부는 canary, 적어 둔 상태와 어긋난 것은 drift, 손으로 되풀이하는 일은 toil이다.",
      mentions: ["SLI", "SLO 99.9%", "canary", "drift", "toil"],
    },
    {
      label: "두 경로",
      title: "둘째 경로에는 문도 대조군도 없었다",
      subtitle: "6절 · Datadog",
      diagram: {
        nodes: [REQ("다섯 지역"), SLO("소진율"), SIG("06:31 가시"), CAUSE("networkd"), PIPE("1주~1달", "store"), TIMER("문 없음", "warn"), TOIL("toil"), DRIFT("상태 어긋남")],
        edges: [{ from: "req", to: "sig" }],
        zoom: ZOOM,
        highlight: ["pipe", "timer"],
      },
      takeaway: "**노드 타이머**가 **파이프라인**의 절차를 우회했다",
      narration: "파이프라인은 단계 사이를 일주일에서 한 달 재웠다. 노드 타이머는 그 절차를 모른 채 06:00~07:00에 전 지역의 패키지를 바꿨고, 06:31에는 사용자에게도 보였다.",
      mentions: ["파이프라인", "노드 타이머", "06:31"],
    },
    {
      label: "넓히기",
      title: "1%에서 시작하면 문에서 멈춘다",
      subtitle: "7절 · 점진 배포(가정)",
      diagram: {
        nodes: [REQ("canary 대조"), SLO("소진율"), SIG("양쪽 비교"), CAUSE("재시작·PSI"), PIPE("1→10→50%", "accent"), TIMER("문 없음"), TOIL("toil"), DRIFT("상태 어긋남")],
        edges: [{ from: "req", to: "sig" }, { from: "sig", to: "cause" }],
        pulses: [ask("req", "sig")],
        zoom: ZOOM,
        highlight: ["pipe"],
      },
      takeaway: "**파이프라인**은 차이가 없을 때만 다음 비율로 넓힌다",
      narration: "(가정) 1,000대에 파이프라인이 1%, 10%, 50% 순으로 넣는다. canary와 대조군의 증상 지표와 원인 지표를 견줘, 벌어지면 되돌리고 멈춘다.",
      mentions: ["파이프라인", "canary", "증상 지표", "원인 지표"],
    },
    {
      label: "표류",
      title: "적어 둔 상태와 실제를 맞춰 본다",
      subtitle: "8절 · drift",
      diagram: {
        nodes: [REQ("canary 대조"), SLO("소진율"), SIG("양쪽 비교"), CAUSE("재시작·PSI"), PIPE("원하는 상태", "store"), TIMER("몰래 바꿈", "warn"), TOIL("toil"), DRIFT("건수로 센다", "accent")],
        edges: [{ from: "timer", to: "drift" }],
        pulses: [ask("timer", "drift")],
        zoom: ZOOM,
        highlight: ["drift"],
      },
      takeaway: "**drift**는 원하는 상태를 적어 둬야 셀 수 있다",
      narration: "파이프라인에 원하는 상태를 코드로 적어 두면, 노드 타이머나 SSH가 바꾼 곳이 drift로 잡힌다. 적지 않은 값은 비교할 수 없다.",
      mentions: ["파이프라인", "원하는 상태", "노드 타이머", "drift"],
    },
    {
      label: "원문",
      title: "세 줄이 06:00부터 60분 창을 만든다",
      subtitle: "9절 · 타이머 원문",
      diagram: {
        nodes: [REQ("canary 대조"), SLO("소진율"), SIG("양쪽 비교"), CAUSE("재시작·PSI"), PIPE("원하는 상태"), TIMER("06:00+60분", "warn"), TOIL("toil"), DRIFT("건수로 센다")],
        edges: [{ from: "timer", to: "drift" }],
        zoom: ZOOM,
        highlight: ["timer"],
      },
      takeaway: "**노드 타이머**의 무작위 지연은 한 시간 안에서만 흩는다",
      narration: "apt 노드 타이머는 06:00에 최대 60분을 더한다. 서버끼리는 흩어지지만 지역 사이의 시간 창은 같아서, 시각 자체를 다르게 둬야 묶음이 나뉜다.",
      mentions: ["노드 타이머", "06:00", "60분"],
    },
    {
      label: "손일",
      title: "패치를 없앤 자동화도 변경이다",
      subtitle: "10절 · toil",
      diagram: {
        nodes: [REQ("canary 대조"), SLO("소진율"), SIG("양쪽 비교"), CAUSE("재시작·PSI"), PIPE("문을 거침", "accent"), TIMER("06:00+60분"), TOIL("50% 아래", "accent"), DRIFT("건수로 센다")],
        edges: [LABOR],
        pulses: [ask("toil", "pipe")],
        zoom: ZOOM,
        highlight: ["toil", "pipe"],
      },
      takeaway: "**반복 작업**의 자동화는 **파이프라인** 안에 넣는다",
      narration: "Google SRE는 반복 작업 같은 toil을 각자 시간의 50% 아래로 묶는다. 그것을 없앤 자동화도 파이프라인의 문을 거쳐야 한다.",
      mentions: ["반복 작업", "50%", "파이프라인"],
    },
    {
      label: "한계",
      title: "경보·경로·시간의 기준과 빈틈",
      subtitle: "11절 · 남는 판단",
      diagram: {
        nodes: [REQ("적으면 튐", "warn"), SLO("소진율"), SIG("호출"), CAUSE("ticket"), PIPE("한 경로", "accent"), TIMER("끄거나 옮김"), TOIL("50% 아래"), DRIFT("적은 것만", "warn")],
        edges: [...WATCH, LABOR],
        zoom: ZOOM,
        highlight: ["pipe", "drift"],
      },
      takeaway: "**drift** 감지는 적어 둔 상태만 비교한다",
      narration: "여유 없는 임박한 원인이 아니면 호출은 증상 지표에 걸고, 변경은 파이프라인 한 경로로 모은다. 다만 요청 하나의 실패에도 튀는 저트래픽 서비스가 있고, drift 감지는 적지 않은 값을 놓친다.",
      mentions: ["증상 지표", "파이프라인", "요청 하나", "drift"],
    },
    {
      label: "예상",
      title: "숫자를 바꾸면 결과가 어떻게 될까?",
      subtitle: "12절 · 직접 풀기",
      diagram: {
        nodes: [REQ("5% 끊김?", "warn"), SLO("99.95%면?", "accent"), SIG("14.4 넘나?"), CAUSE("대시보드"), PIPE("첫 비율 5%"), TIMER("dnf 설정은?", "accent"), TOIL("toil"), DRIFT("상태 어긋남")],
        edges: [...WATCH],
        zoom: ZOOM,
        highlight: ["slo", "timer"],
      },
      takeaway: "**SLO 99.9%**를 99.95%로 올리면 예산부터 다시 센다",
      narration: "SLO 99.9%를 99.95%로 올리고, 점진 배포를 5%에서 시작하고, RHEL의 dnf 설정을 그대로 두었다고 해 보자. 요청 하나하나의 결과를 숫자로 예상한다.",
      mentions: ["SLO 99.9%", "99.95%", "5%", "dnf", "요청 하나"],
    },
  ],
};
