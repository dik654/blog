import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * cloud/observability-oncall 글 머리 큰 그림. 장 흐름의 「관측과 온콜」 칸(C1·R0)을 확대한다.
 * 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 why-two, 장면 5 names, 장면 6 trace,
 * 장면 7 source, 장면 8 operations, 장면 9 limits. (prediction-questions 절은 장면 없이 절 머리 그림만 둔다)
 * 숫자는 모두 글에 있는 값이다. 계약: .ops-logs/flow_cloud_devops-watch_contract.md
 */
const ZOOM = { path: ["Cloud", "감시와 대비", "관측과 온콜"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "muted"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "muted") => N("req", "변경 하나", role, C[0], R[0], tone);
const STORE = (label: string, role: string, tone: Tone = "muted") => N("store", label, role, C[1], R[0], tone);
const CALL = (label: string, role: string, tone: Tone = "muted") => N("call", label, role, C[1], R[1], tone);
const MAN = (label: string, role: string, tone: Tone = "muted") => N("man", label, role, C[1], R[2], tone);
const WATCH = (label: string, role: string, tone: Tone = "muted") => N("watch", label, role, C[0], R[1], tone);
const IC = (label: string, role: string, tone: Tone = "muted") => N("ic", label, role, C[0], R[2], tone);
const BACK = (label: string, role: string, tone: Tone = "muted") => N("back", label, role, C[0], R[3], tone);
const RULE = (label: string, role: string, tone: Tone = "muted") => N("rule", label, role, C[1], R[3], tone);
const E = (from: string, to: string, dashed = false): ShortEdge => ({ from, to, dashed });
const PATH = [E("req", "store"), E("store", "call"), E("call", "man")];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-oncall",
  tag: "관측과 온콜",
  question: "감시가 같이 죽으면?",
  scenes: [
    {
      label: "장면",
      title: "고장 난 곳을 보는 눈도 함께 꺼졌다",
      subtitle: "2021년 1월 4일 Slack",
      diagram: { nodes: [REQ("운영 중"), STORE("감시 화면", "함께 꺼짐", "warn"), WATCH("바깥 감시", "먼저 울림")], edges: [E("req", "store"), E("req", "watch")], pulses: [{ from: "req", to: "store", kind: "request" }], zoom: ZOOM, highlight: ["store", "watch"] },
      takeaway: "**감시 화면**이 서비스와 **함께 꺼짐**",
      narration: "Slack에서는 운영 중인 서비스가 고장 났을 때 감시 화면도 함께 꺼짐을 겪었고, 바깥 감시가 먼저 울렸다.",
      mentions: ["감시 화면", "함께 꺼짐", "운영 중", "바깥 감시"],
    },
    {
      label: "길",
      title: "숫자가 걸러져 사람에게 닿는다",
      subtitle: "여섯 칸을 줄여 그린 길",
      diagram: { nodes: [REQ("운영 중"), STORE("저장소", "숫자 모음"), CALL("호출", "걸러서 깨움", "accent"), MAN("당번", "받는 사람", "accent")], edges: PATH, pulses: [{ from: "store", to: "call", kind: "payload" }, { from: "call", to: "man", kind: "request" }], zoom: ZOOM, highlight: ["call", "man"] },
      takeaway: "**저장소**에서 **당번**까지 한 칸이 죽으면 조용하다",
      narration: "저장소의 숫자를 규칙과 견줘 넘으면 호출이 걸러져 당번에게 간다. 중간이 죽으면 고요한 밤과 똑같이 보인다.",
      mentions: ["저장소", "호출", "당번"],
    },
    {
      label: "라벨",
      title: "라벨 하나가 줄을 곱으로 늘린다",
      subtitle: "(가정) 파드 30개, 사용자 36만 명",
      diagram: { nodes: [REQ("user_id 추가", "accent"), STORE("저장소", "180만 줄", "warn"), CALL("호출", "걸러서 깨움"), MAN("당번", "받는 사람")], edges: PATH, pulses: [{ from: "req", to: "store", kind: "payload" }], zoom: ZOOM, highlight: ["store"] },
      takeaway: "**9,000줄**이 **180만 줄**이 되어 한도를 넘는다",
      narration: "평소 9,000줄이던 저장소가 user_id 추가로 180만 줄, 약 8.1 GiB가 되어 (가정) 한도 8 GiB를 넘는다.",
      mentions: ["user_id 추가", "180만 줄", "저장소"],
      textOnly: ["9,000줄"],
    },
    {
      label: "바깥",
      title: "끊긴 신호를 바깥에서 센다",
      subtitle: "(가정) 1분 신호, 5분 무신호",
      diagram: { nodes: [REQ("user_id 추가"), STORE("저장소", "180만 줄", "warn"), CALL("호출", "걸러서 깨움"), MAN("당번", "받는 사람"), WATCH("바깥 감시자", "5분 무신호", "accent")], edges: [...PATH, E("store", "watch", true), E("watch", "call")], pulses: [{ from: "watch", to: "call", kind: "request" }], zoom: ZOOM, highlight: ["watch"] },
      takeaway: "**바깥 감시자**는 **5분 무신호**를 장애로 본다",
      narration: "저장소가 죽으면 알림도 끊긴다. 그래서 늘 울리는 신호를 바깥 감시자에게 보내고, 5분 무신호면 당번을 깨운다.",
      mentions: ["바깥 감시자", "5분 무신호", "저장소", "당번"],
    },
    {
      label: "이름",
      title: "칸마다 업계 이름이 있다",
      subtitle: "저장소·전달기·감시 신호·지휘자",
      diagram: { nodes: [REQ("user_id 추가"), STORE("Prometheus", "저장소", "accent"), CALL("Alertmanager", "전달기"), MAN("당번", "받는 사람"), WATCH("Watchdog", "항상 울림"), IC("IC", "지휘만 한다", "accent")], edges: [...PATH, E("store", "watch", true), E("watch", "call"), E("man", "ic")], pulses: [{ from: "man", to: "ic", kind: "request" }], zoom: ZOOM, highlight: ["store", "ic"] },
      takeaway: "**Prometheus**가 죽고 **Watchdog**이 끊긴다",
      narration: "저장소는 Prometheus, 전달기는 Alertmanager, 항상 울리는 신호는 Watchdog이다. 장애를 지휘하는 사람은 IC라고 부른다.",
      mentions: ["Prometheus", "Alertmanager", "Watchdog", "IC"],
    },
    {
      label: "그 밤",
      title: "23:10에 죽고 23:35에 되돌린다",
      subtitle: "(가정) 경보 35분, 지표 공백 40분",
      diagram: { nodes: [REQ("21:00 배포"), STORE("Prometheus", "23:10 재시작", "warn"), CALL("Alertmanager", "침묵"), MAN("당번", "23:20 응답"), WATCH("Watchdog", "23:15 호출"), IC("IC", "23:22 선언"), BACK("롤백", "23:35", "accent")], edges: [...PATH, E("store", "watch", true), E("watch", "call"), E("man", "ic"), E("ic", "back")], pulses: [{ from: "ic", to: "back", kind: "request" }], zoom: ZOOM, highlight: ["back"] },
      takeaway: "원인을 다 알기 전에 **롤백**부터 한다",
      narration: "23:15 호출, 23:20 응답, 23:22 선언을 거쳐 23:35에 21:00 배포를 롤백한다. 경보는 23:50에 풀린다.",
      mentions: ["23:15 호출", "23:20 응답", "23:22 선언", "21:00 배포", "롤백"],
    },
    {
      label: "원문",
      title: "도구가 정한 것과 팀이 잰 것",
      subtitle: "문서 두 줄과 운영 기록 두 줄",
      diagram: { nodes: [REQ("21:00 배포"), STORE("Prometheus", "23:10 재시작"), CALL("Alertmanager", "침묵"), MAN("당번", "23:20 응답"), WATCH("Watchdog", "23:15 호출"), IC("IC", "23:22 선언"), BACK("롤백", "23:35"), RULE("원문 네 줄", "라벨·기준선", "accent")], edges: [...PATH, E("store", "watch", true), E("watch", "call"), E("man", "ic"), E("ic", "back")], zoom: ZOOM, highlight: ["rule"] },
      takeaway: "**원문 네 줄**이 규칙과 숫자의 경계를 가른다",
      narration: "원문 네 줄 가운데 라벨과 감시자의 규칙은 도구 문서가 정하고, 경보를 세는 길이와 기준선은 팀이 재서 정한다.",
      mentions: ["원문 네 줄"],
    },
    {
      label: "매일",
      title: "죽기 전에 줄 수부터 본다",
      subtitle: "(예시) 22:00에 90만 줄, 4.1 GiB",
      diagram: { nodes: [REQ("21:00 배포"), STORE("Prometheus", "22:00 90만 줄", "warn"), CALL("Alertmanager", "추세 호출"), MAN("당번", "교대 점검"), WATCH("Watchdog", "바깥에 신호"), IC("IC", "장애 기록"), BACK("롤백", "되돌리기"), RULE("추세 경보", "약 1시간 전", "accent")], edges: [...PATH, E("store", "watch", true), E("watch", "call"), E("man", "ic"), E("ic", "back"), E("back", "rule")], pulses: [{ from: "back", to: "rule", kind: "payload" }], zoom: ZOOM, highlight: ["rule"] },
      takeaway: "**추세 경보**는 한도에 닿기 전에 부른다",
      narration: "22:00 90만 줄일 때 1시간 추세는 약 1시간 뒤 한도 도달을 알린다. 추세 경보가 있었다면 죽기 전에 호출이 갔다.",
      mentions: ["추세 경보", "22:00 90만 줄"],
    },
    {
      label: "사람",
      title: "호출이 없는 주에도 사람은 묶인다",
      subtitle: "응답 시한과 호출 빈도",
      diagram: { nodes: [REQ("21:00 배포"), STORE("Prometheus", "저장소"), CALL("Alertmanager", "전달기"), MAN("당번", "5분 응답", "warn"), WATCH("Watchdog", "바깥에 신호"), IC("IC", "장애 기록"), BACK("다음 날", "반차 규칙", "accent"), RULE("근로시간?", "묶인 정도", "accent")], edges: [...PATH, E("store", "watch", true), E("watch", "call"), E("man", "ic"), E("back", "rule")], zoom: ZOOM, highlight: ["back", "rule"] },
      takeaway: "**5분 응답**은 생활 반경을 정하고 **묶인 정도**를 만든다",
      narration: "5분 응답에 노트북을 들고 다니는 대기가 근로시간인지는 실제 묶인 정도로 따진다. 다음 날 규칙도 미리 정한다.",
      mentions: ["5분 응답", "근로시간", "묶인 정도", "다음 날"],
    },
  ],
};
