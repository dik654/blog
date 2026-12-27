import type { ShortEdge, ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * cloud/expiry-certs-secrets-backup 글 머리 큰 그림. 장 흐름의 「만료 대비」 칸(C1·R1)을 확대한다.
 * 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 why-two, 장면 5 names, 장면 6 trace,
 * 장면 7 source, 장면 8 operations, 장면 9 limits. (prediction-questions 절은 장면 없이 절 머리 그림만 둔다)
 * 숫자는 모두 글에 있는 값이다. 계약: .ops-logs/flow_cloud_devops-watch_contract.md
 */
const ZOOM = { path: ["운영과 자격", "감시와 대비", "만료 대비"], origin: { x: 222, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "muted"): ShortNode => ({ id, label, role, x, y, tone });
const CERT = (role: string, tone: Tone = "muted") => N("cert", "47일 인증서", role, C[0], R[0], tone);
const LOGIN = (role: string, tone: Tone = "muted") => N("login", "로그인", role, C[0], R[1], tone);
const PARTS = (role: string, tone: Tone = "muted") => N("parts", "일곱 부품", role, C[0], R[1], tone);
const JOB = (role: string, tone: Tone = "muted") => N("job", "갱신 작업", role, C[1], R[0], tone);
const PROBE = (role: string, tone: Tone = "muted") => N("probe", "바깥 측정", role, C[0], R[1], tone);
const HOOK = (role: string, tone: Tone = "muted") => N("hook", "배포 훅", role, C[1], R[1], tone);
const WEB = (role: string, tone: Tone = "muted") => N("web", "웹 서버", role, C[1], R[1], tone);
const STD = (role: string, tone: Tone = "muted") => N("std", "표준 일정", role, C[0], R[2], tone);
const OWN = (role: string, tone: Tone = "muted") => N("own", "운영자 몫", role, C[1], R[2], tone);
const KEYS = (role: string, tone: Tone = "muted") => N("keys", "키와 백업", role, C[0], R[2], tone);
const SEP = (role: string, tone: Tone = "muted") => N("sep", "다른 계정", role, C[1], R[2], tone);
const CLK = (role: string, tone: Tone = "muted") => N("clk", "시계·번호 칸", role, C[0], R[2], tone);
const EOL = (role: string, tone: Tone = "muted") => N("eol", "지원 종료일", role, C[1], R[2], tone);

const E = (from: string, to: string): ShortEdge => ({ from, to });
const scene = (s: ShortScene): ShortScene => s;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "cl-a-expiry",
  tag: "만료 대비",
  question: "날짜가 되면 뭐가 멈출까?",
  scenes: [
    scene({
      label: "장애",
      title: "바꾼 것이 없는데 로그인이 멈춘다",
      subtitle: "2020년 2월 3일, 거의 3시간",
      diagram: { nodes: [CERT("만료", "accent"), LOGIN("멈춤", "warn")], edges: [E("cert", "login")], pulses: [{ from: "cert", to: "login", kind: "request" }], zoom: ZOOM, highlight: ["cert"] },
      takeaway: "**47일 인증서** 같은 부품이 **로그인**을 멈춘다",
      narration: "2020년 Teams의 로그인은 인증서 하나가 만료돼 멈췄다. 이 글은 수명이 47일인 47일 인증서 한 장을 따라간다.",
      mentions: ["로그인", "47일 인증서"],
    }),
    scene({
      label: "부품",
      title: "만료일을 품은 부품은 일곱 개다",
      subtitle: "원인은 만든 날 정해진다",
      diagram: { nodes: [CERT("날짜를 품음"), PARTS("인증서·백업 등", "accent")], edges: [E("cert", "parts")], pulses: [{ from: "cert", to: "parts", kind: "request" }], zoom: ZOOM, highlight: ["parts"] },
      takeaway: "**일곱 부품** 모두 만든 날 한계가 정해진다",
      narration: "인증서, 열쇠, 이름, 시계, 사본, 번호 칸, 보안 수정 기간까지 일곱 부품이 날짜에 묶여 있다.",
      mentions: ["일곱 부품"],
    }),
    scene({
      label: "주기",
      title: "60일 주기 갱신은 13일을 비운다",
      subtitle: "2/3 지점이면 31일째, 여유 16일",
      diagram: { nodes: [CERT("31일째 갱신"), JOB("60일 고정", "warn"), PARTS("인증서·백업 등")], edges: [E("job", "cert")], pulses: [{ from: "job", to: "cert", kind: "request" }], zoom: ZOOM, highlight: ["job"] },
      takeaway: "**갱신 작업**은 날짜가 아니라 비율로 돈다",
      narration: "(가정) 60일 고정 갱신 작업은 47일 인증서를 13일 동안 만료 상태로 둔다. 수명의 2/3인 31일째에 갱신하면 16일이 남는다.",
      mentions: ["갱신 작업", "47일 인증서", "60일 고정"],
    }),
    scene({
      label: "두 장치",
      title: "바꾸는 장치 옆에 재는 장치를 둔다",
      subtitle: "파일·체인·신뢰까지 네 갈래",
      diagram: { nodes: [CERT("31일째 갱신"), JOB("바꾸는 장치"), PROBE("일했나 잰다", "accent")], edges: [E("job", "cert"), E("probe", "cert")], pulses: [{ from: "probe", to: "cert", kind: "request" }], zoom: ZOOM, highlight: ["probe"] },
      takeaway: "**바깥 측정**이 **갱신 작업**의 결과를 확인한다",
      narration: "갱신 작업이 돌아도 새 파일이 서비스에 닿지 않을 수 있다. 그래서 바깥 측정을 따로 두고, 도메인 만료도 같은 식으로 감시한다.",
      mentions: ["바깥 측정", "갱신 작업"],
    }),
    scene({
      label: "이름",
      title: "마지막 칸의 이름이 배포 훅이다",
      subtitle: "ACME, ARI, probe",
      diagram: { nodes: [CERT("31일째 갱신"), JOB("ACME"), PROBE("probe"), HOOK("다시 읽게", "accent")], edges: [E("job", "cert"), E("probe", "cert"), E("job", "hook")], pulses: [{ from: "job", to: "hook", kind: "request" }], zoom: ZOOM, highlight: ["hook"] },
      takeaway: "**배포 훅**이 새 파일을 읽게 만든다",
      narration: "ACME 클라이언트가 갱신하고 배포 훅이 웹 서버에 새 파일을 읽으라고 알린다. 결과는 probe로 잰다.",
      mentions: ["배포 훅", "ACME", "probe"],
      textOnly: ["웹 서버"],
    }),
    scene({
      label: "추적",
      title: "파일은 47일, 서빙은 16일이었다",
      subtitle: "33일째 14일 경고선",
      diagram: { nodes: [CERT("31일째 갱신"), JOB("성공"), PROBE("33일째 경고", "accent"), WEB("옛것 16일", "warn")], edges: [E("job", "cert"), E("probe", "cert"), E("job", "web")], pulses: [{ from: "job", to: "web", kind: "request" }], zoom: ZOOM, highlight: ["web"] },
      takeaway: "**웹 서버**가 옛것을 내보내면 **바깥 측정**만 안다",
      narration: "(가정) 배포 훅이 빠진 웹 서버는 옛 인증서를 계속 내보낸다. 바깥 측정은 서빙 남은 기간이 14일에 닿는 33일째 경고를 낸다.",
      mentions: ["웹 서버", "바깥 측정", "33일째 경고"],
      textOnly: ["배포 훅"],
    }),
    scene({
      label: "원문",
      title: "표준이 정하는 값과 운영자 몫",
      subtitle: "2029년 47일, CISA 연 1회",
      diagram: { nodes: [CERT("31일째 갱신"), JOB("성공"), PROBE("33일째 경고"), WEB("옛것 16일"), STD("47일·10일", "accent"), OWN("경고선·빈도", "accent")], edges: [E("job", "cert"), E("probe", "cert"), E("job", "web")], zoom: ZOOM, highlight: ["std", "own"] },
      takeaway: "**표준 일정** 밖의 값은 **운영자 몫**이다",
      narration: "수명 47일과 재사용 10일은 표준 일정이 정한다. 경고선과 백업 시험의 빈도는 운영자 몫이다.",
      mentions: ["표준 일정", "운영자 몫"],
    }),
    scene({
      label: "현장",
      title: "키는 폐기하고 백업은 복원한다",
      subtitle: "GitLab 2017, 복원 약 18시간",
      diagram: { nodes: [CERT("31일째 갱신"), JOB("성공"), PROBE("33일째 경고"), WEB("옛것 16일"), KEYS("폐기·복원", "accent"), SEP("권한 분리", "accent")], edges: [E("job", "cert"), E("probe", "cert"), E("job", "web"), E("keys", "sep")], zoom: ZOOM, highlight: ["keys", "sep"] },
      takeaway: "**키와 백업**은 해 보고, 사본은 **다른 계정**에",
      narration: "키와 백업은 실제로 폐기하고 복원해 봐야 안다. 백업 사본은 운영 계정이 지울 수 없는 다른 계정에 둔다.",
      mentions: ["키와 백업", "다른 계정"],
    }),
    scene({
      label: "긴 시한",
      title: "시계와 번호 칸, 지원 종료도 터진다",
      subtitle: "윤초, 32비트 ID, CentOS 7",
      diagram: { nodes: [CERT("31일째 갱신"), JOB("성공"), PROBE("33일째 경고"), WEB("옛것 16일"), CLK("단조·비율", "accent"), EOL("다음 취약점", "accent")], edges: [E("job", "cert"), E("probe", "cert"), E("job", "web")], zoom: ZOOM, highlight: ["clk", "eol"] },
      takeaway: "**시계·번호 칸**과 **지원 종료일**도 같은 목록에",
      narration: "시계·번호 칸은 오래 숨었다가 터지고, 지원 종료일은 다음 취약점이 공개되는 날 문제가 된다.",
      mentions: ["시계·번호 칸", "지원 종료일"],
    }),
  ],
};
