import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 층 흐름(4권 1부 2장, devops-watch). 부 층에서 이 장이 차지한 칸의 확대다: zoom.origin이 그 칸 가운데(222, 99)다.
 * 장면 i ↔ 본문 절: observability-oncall, expiry-certs-secrets-backup, aiops-incident-automation, ai-security-operations (맨 앞 장면은 도입, target null).
 * 숫자는 해당 절 글에 있는 값이다. position 표는 .ops-logs/flow_cloud_devops-watch_contract.md와 manifest에 같은 값으로 있다.
 */
const ZOOM = { path: ["운영과 자격", "배포의 길", "감시와 대비"], origin: { x: 222, y: 99 } } as const;
const REQ = (role: string): ShortNode => ({ id: "req", label: "변경 하나", role, x: C[0], y: R[0], tone: "accent" });
const S1 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s1", label: "관측과 온콜", role: "보고 깨우기", x: C[1], y: R[0], tone });
const S2 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s2", label: "만료 대비", role: "날짜를 감시", x: C[1], y: R[1], tone });
const S3 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s3", label: "AI 장애 대응", role: "맡길 범위", x: C[0], y: R[1], tone });
const S4 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s4", label: "AI 보안 운영", role: "판정 세 갈래", x: C[0], y: R[2], tone });

export const CLOUD_CHAPTER_DEVOPS_WATCH_FLOW_SHORT: ShortExplainerSpec = {
  id: "cl-devops-watch",
  tag: "4권 1부 2장",
  question: "나간 변경을 어떻게 지킬까?",
  scenes: [
    {
      label: "출발",
      title: "배포가 끝난 뒤에도 변경은 살아 있다",
      subtitle: "장의 흐름: 보고 대비한다",
      diagram: {
        nodes: [REQ("운영 중"), S1(), S2(), S3(), S4()],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**변경 하나**는 나간 뒤에도 지켜봐야 한다",
      narration: "운영 중인 변경 하나 앞에 네 가지 대비가 있다. 관측과 온콜, 만료 대비, AI 장애 대응, AI 보안 운영을 차례로 본다.",
      mentions: ["변경 하나", "관측과 온콜", "만료 대비", "AI 장애 대응", "AI 보안 운영"],
    },
    {
      label: "감시",
      title: "감시가 같이 죽으면 바깥에서 깨운다",
      subtitle: "관측과 온콜",
      diagram: {
        nodes: [REQ("라벨 추가"), S1("accent"), S2(), S3(), S4()],
        edges: [{ from: "req", to: "s1" }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s1"],
      },
      takeaway: "**관측과 온콜**은 감시가 기대는 곳부터 본다",
      narration: "관측과 온콜의 가정 사례에서 user_id 라벨 추가는 시계열을 180만 줄로 늘려 저장소를 죽인다. 안쪽 알림이 끊기면 바깥 감시자가 5분 뒤 사람을 부른다.",
      mentions: ["관측과 온콜", "라벨 추가"],
    },
    {
      label: "만료",
      title: "바꾼 것이 없어도 날짜가 되면 멈춘다",
      subtitle: "인증서·비밀·백업",
      diagram: {
        nodes: [REQ("47일 인증서"), S1(), S2("accent"), S3(), S4()],
        edges: [{ from: "s1", to: "s2" }],
        pulses: [{ from: "s1", to: "s2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s2"],
      },
      takeaway: "**만료 대비**는 파일이 아니라 서빙 결과를 잰다",
      narration: "만료 대비의 가정 사례에서 47일 인증서는 31일째 갱신된다. 다시 읽기가 빠지면 파일은 새것인데 서버는 옛것을 내보내고, 바깥 측정이 33일째에 경고한다.",
      mentions: ["만료 대비", "47일 인증서"],
    },
    {
      label: "자동화",
      title: "알림 한 건에서 AI가 맡을 칸을 정한다",
      subtitle: "AI 장애 대응 자동화",
      diagram: {
        nodes: [REQ("알림 20건"), S1(), S2(), S3("accent"), S4()],
        edges: [{ from: "s2", to: "s3" }],
        pulses: [{ from: "s2", to: "s3", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s3"],
      },
      takeaway: "**AI 장애 대응**은 마지막 클릭을 사람에게 남긴다",
      narration: "AI 장애 대응의 가정 사례에서 알림 20건에 80%가 맞는 요약을 붙이면 네 번은 헛짚는다. 주인 찾기는 코드가, 원인 좁히기는 AI가, 되돌리기 어려운 조치는 사람이 맡는다.",
      mentions: ["AI 장애 대응", "알림 20건"],
    },
    {
      label: "보안",
      title: "확인 못 한 보안 알림은 보류로 보낸다",
      subtitle: "AI 보안 운영",
      diagram: {
        nodes: [REQ("1,000건"), S1(), S2(), S3(), S4("accent")],
        edges: [{ from: "s3", to: "s4" }],
        pulses: [{ from: "s3", to: "s4", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s4"],
      },
      takeaway: "**AI 보안 운영**은 0건과 확인 못 함을 가른다",
      narration: "AI 보안 운영의 가정 사례에서 하루 1,000건은 즉시 확인 10건, 보류 40건, 자동 확인 950건으로 나뉜다. 로그 수집이 끊겨 나온 0건은 닫지 않고 보류한다.",
      mentions: ["AI 보안 운영", "1,000건"],
    },
  ],
};
