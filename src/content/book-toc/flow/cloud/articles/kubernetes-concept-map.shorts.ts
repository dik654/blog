// 장면 1 overview, 2 black-box, 3 map, 4 questions, 5 reading-order, 6 failure-index,
// 장면 7 interview-index, 8 boundary, 9 review-questions
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/kubernetes-concept-map. 장 흐름의 "개념 지도" 칸(C1·R0)을 확대한 그림이다.
 * 주인공은 장 흐름과 같은 "Pod 하나"(C0·R0)이고, 적어 둔 replicas 3이 기록·담당·증거를 거쳐 읽을 글까지 이어진다.
 * 숫자(replicas 2→3, 35·70·90·20 req/s, 약 6분, v1.37.1, CKA 30%)는 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_k8s-whole-path_contract.md
 */
const ZOOM = { path: ["Kubernetes", "전체 경로", "개념 지도"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "Pod 하나", role, 0, 0, tone);
const API = (role: string, tone: Tone = "store") => N("api", "API 기록", role, 1, 0, tone);
const ACTOR = (role: string, tone: Tone = "base") => N("actor", "담당 프로그램", role, 1, 1, tone);
const READY = (role: string, tone: Tone = "base") => N("ready", "Ready 2개", role, 0, 1, tone);
const GAP = (role: string, tone: Tone = "warn") => N("gap", "입력 90", role, 0, 2, tone);
const FAIL = (role: string, tone: Tone = "base") => N("fail", "첫 실패", role, 1, 2, tone);
const DETAIL = (role: string, tone: Tone = "base") => N("detail", "상세 글", role, 1, 3, tone);
const EVENT = (role: string, tone: Tone = "base") => N("event", "Event", role, 0, 3, tone);

const SAVE: ShortEdge = { from: "req", to: "api" };
const HAVE: ShortEdge = { from: "req", to: "ready" };
const SHORTFALL: ShortEdge = { from: "ready", to: "gap" };
const READ: ShortEdge = { from: "api", to: "actor" };
const WRITE: ShortEdge = { from: "actor", to: "ready" };
const STOP: ShortEdge = { from: "actor", to: "fail" };
const DOWN: ShortEdge = { from: "fail", to: "detail" };
const PROOF: ShortEdge = { from: "event", to: "detail" };
const ALL: readonly ShortEdge[] = [SAVE, HAVE, SHORTFALL, READ, WRITE, STOP, DOWN, PROOF];
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });
const data = (from: string, to: string) => ({ from, to, kind: "payload" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-k8s-map",
  tag: "개념 지도",
  question: "Pod는 어디서 멈췄나?",
  scenes: [
    {
      label: "전체 길",
      title: "replicas: 3은 먼저 기록으로만 남는다",
      subtitle: "1절 · 전체 길",
      diagram: {
        nodes: [REQ("replicas: 3"), API("원하는 상태")],
        edges: [SAVE],
        pulses: [data("req", "api")],
        marks: [{ x: 144, y: 120, text: "Pod 2개는 실행 중", tone: "muted", anchor: "middle" }],
        zoom: ZOOM,
        highlight: ["api"],
      },
      takeaway: "**Pod 하나**의 시작은 **API 기록** 한 줄이다",
      narration: "Pod 2개가 돌던 Deployment에 replicas: 3을 저장한다. 세 번째 Pod 하나는 아직 API 기록 속 목표일 뿐이다.",
      mentions: ["Pod 하나", "API 기록", "replicas: 3"],
    },
    {
      label: "용량",
      title: "Ready가 둘이면 20 req/s가 남는다",
      subtitle: "2절 · 아직 그대로인 용량",
      diagram: {
        nodes: [REQ("셋째는 준비 중"), API("replicas 3"), READY("70 req/s"), GAP("20 req/s 부족")],
        edges: [SAVE, HAVE, SHORTFALL],
        pulses: [data("ready", "gap")],
        zoom: ZOOM,
        highlight: ["ready", "gap"],
      },
      takeaway: "**Ready 2개**로는 **입력 90**을 다 받지 못한다",
      narration: "(가정) Pod당 35 req/s면 Ready 2개는 70 req/s다. 입력 90 가운데 20 req/s 부족이 남는다.",
      mentions: ["Ready 2개", "입력 90", "20 req/s 부족"],
    },
    {
      label: "첫 실패",
      title: "마지막 성공 다음의 첫 실패를 찾는다",
      subtitle: "3절 · 담당과 증거",
      diagram: {
        nodes: [REQ("셋째를 추적"), API("replicas 3"), ACTOR("읽고 다시 씀", "accent"), READY("70 req/s"), GAP("20 req/s 부족"), FAIL("성공 다음 칸", "warn")],
        edges: [SAVE, HAVE, SHORTFALL, READ, WRITE, STOP],
        pulses: [ask("api", "actor")],
        zoom: ZOOM,
        highlight: ["actor", "fail"],
      },
      takeaway: "**담당 프로그램**의 증거를 따라 **첫 실패**에 선다",
      narration: "controller, scheduler, kubelet 같은 담당 프로그램이 API 기록을 읽고 다시 쓴다. 성공 증거가 끊긴 곳이 첫 실패다.",
      mentions: ["담당 프로그램", "API 기록", "첫 실패"],
    },
    {
      label: "확대",
      title: "막힌 곳의 글만 열고 Event를 모은다",
      subtitle: "4절 · 필요한 만큼만",
      diagram: {
        nodes: [REQ("셋째를 추적"), API("replicas 3"), ACTOR("읽고 다시 씀"), READY("70 req/s"), GAP("20 req/s 부족"), FAIL("성공 다음 칸"), DETAIL("막힌 곳만", "accent"), EVENT("객체마다 다름", "accent")],
        edges: ALL,
        pulses: [ask("fail", "detail")],
        zoom: ZOOM,
        highlight: ["detail", "event"],
      },
      takeaway: "**상세 글**은 첫 실패가 고르고 **Event**가 뒷받침한다",
      narration: "상세 글은 막힌 곳만 연다. Event는 보존 기간이 짧아 장애 직후에 모으고, 붙는 객체도 제각각이다.",
      mentions: ["상세 글", "Event"],
    },
    {
      label: "순서",
      title: "전체를 한 번 본 뒤 갈라져 내려간다",
      subtitle: "5절 · 읽는 순서",
      diagram: {
        nodes: [REQ("끝까지 추적"), API("replicas 3"), ACTOR("nodeName 없음?"), READY("70 req/s"), GAP("20 req/s 부족"), FAIL("배치에서 멈춤"), DETAIL("배치·requests", "accent"), EVENT("Scheduling")],
        edges: ALL,
        pulses: [ask("fail", "detail")],
        zoom: ZOOM,
        highlight: ["detail"],
      },
      takeaway: "nodeName이 없으면 **배치·requests**부터 연다",
      narration: "Pod 하나를 끝까지 추적한 다음에는 실패 지점의 글만 연다. nodeName 없음이면 배치·requests 차례다.",
      mentions: ["Pod 하나", "배치·requests", "nodeName 없음"],
    },
    {
      label: "장애",
      title: "비슷한 증상도 빈 개념은 서로 달랐다",
      subtitle: "6절 · 공개 장애 여섯 건",
      diagram: {
        nodes: [REQ("절반 Pending"), API("replicas"), ACTOR("scheduler"), READY("용량 부족"), GAP("자원 탓?"), FAIL("IP 상한", "accent"), DETAIL("배치·용량"), EVENT("cpu 부족")],
        edges: ALL,
        zoom: ZOOM,
        highlight: ["fail"],
      },
      takeaway: "Event의 cpu 부족 뒤에 **IP 상한**이 있었다",
      narration: "공개 장애 여섯 건 가운데 loveholidays에서는 cpu 부족처럼 보인 Pending의 원인이 IP 상한이었다.",
      mentions: ["IP 상한", "cpu 부족"],
    },
    {
      label: "시험",
      title: "질문과 CKA 비중도 같은 길에 놓는다",
      subtitle: "7절 · 빈 칸 찾기",
      diagram: {
        nodes: [REQ("같은 길"), API("공개 질문"), ACTOR("답의 주인"), READY("CKA 영역"), GAP("장애 30%", "accent"), FAIL("빈 칸 확인"), DETAIL("답하는 글", "accent"), EVENT("항목이 얇음")],
        edges: ALL,
        zoom: ZOOM,
        highlight: ["gap", "detail"],
      },
      takeaway: "**장애 30%**가 CKA에서 가장 큰 영역이다",
      narration: "공개 질문과 CKA 영역을 답하는 글에 붙여 본다. 비중은 Troubleshooting, 곧 장애 30%가 가장 크다.",
      mentions: ["장애 30%", "답하는 글", "공개 질문"],
    },
    {
      label: "범위",
      title: "이 지도가 답하지 않는 것을 가른다",
      subtitle: "8절 · 하는 일의 끝",
      diagram: {
        nodes: [REQ("경로만 보임"), API("v1.37.1", "accent"), ACTOR("세부는 상세 글"), READY("계산은 연결"), GAP("RBAC 제외", "muted"), FAIL("조사 순서"), DETAIL("소스·사례"), EVENT("증거 위치")],
        edges: ALL,
        zoom: ZOOM,
        highlight: ["api", "gap"],
      },
      takeaway: "기준은 **v1.37.1**이고 **RBAC 제외**처럼 밖도 있다",
      narration: "기본값은 v1.37.1 기준이다. RBAC 제외처럼 다루지 않는 영역은 지도 밖에 둔다.",
      mentions: ["v1.37.1", "RBAC 제외"],
    },
    {
      label: "되짚기",
      title: "Node가 끊기면 6분을 어떻게 나눌까",
      subtitle: "9절 · 덮고 답하기",
      diagram: {
        nodes: [REQ("Running 표시"), API("마지막 상태"), ACTOR("Node 끊김", "warn"), READY("약 6분", "accent"), GAP("구간은 둘"), FAIL("어디서 멈춤?"), DETAIL("내 답은?"), EVENT("NotReady?")],
        edges: ALL,
        zoom: ZOOM,
        highlight: ["ready"],
      },
      takeaway: "**약 6분**을 두 구간으로 나눠 증거를 댄다",
      narration: "Node 끊김 뒤에도 약 6분 동안 Running으로 보일 수 있다. 두 구간의 Condition과 Event를 답해 본다.",
      mentions: ["Node 끊김", "약 6분"],
    },
  ],
};
