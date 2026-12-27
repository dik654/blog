// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/azure-ai200-fast-study. 장 흐름의 "AI-200 개발" 칸(C0·R1)을 확대한 그림이다.
 * 주인공은 장 계약의 "변경 하나"(C0·R0)이고, 컨테이너 → 자료·캐시 → 큐 → trace가 같은 자리에 남은 채 절마다 바뀐다.
 * 숫자(3초, 40초, 100건, 60건, 40건, 5건, 20~25%, 30~35%)는 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_cert-azure_contract.md
 */
const ZOOM = { path: ["Cloud", "Azure 범위", "AI-200 개발"], origin: { x: 66, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "변경 하나", role, 0, 0, tone);
const APP = (role: string, tone: Tone = "base") => N("app", "컨테이너", role, 1, 0, tone);
const CACHE = (role: string, tone: Tone = "store") => N("cache", "캐시", role, 0, 1, tone);
const DATA = (role: string, tone: Tone = "store") => N("data", "자료 저장소", role, 1, 1, tone);
const QUEUE = (role: string, tone: Tone = "base") => N("queue", "작업 큐", role, 0, 2, tone);
const OPS = (role: string, tone: Tone = "base") => N("ops", "운영 기록", role, 1, 2, tone);
const LEFT = (label: string, role: string, tone: Tone = "base") => N("left", label, role, 0, 3, tone);
const RIGHT = (label: string, role: string, tone: Tone = "base") => N("right", label, role, 1, 3, tone);

const E_APP: ShortEdge = { from: "req", to: "app" };
const E_DATA: ShortEdge = { from: "app", to: "data" };
const E_CACHE: ShortEdge = { from: "app", to: "cache" };
const E_QUEUE: ShortEdge = { from: "data", to: "queue" };
const E_OPS: ShortEdge = { from: "queue", to: "ops" };
const PATH: readonly ShortEdge[] = [E_APP, E_CACHE, E_DATA, E_QUEUE];
const ALL: readonly ShortEdge[] = [...PATH, E_OPS];
const ask = (from: string, to: string, delay = 0) => ({ from, to, kind: "request" as const, delay });
const send = (from: string, to: string, delay = 0) => ({ from, to, kind: "payload" as const, delay });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "az200-head",
  tag: "Azure 범위 · AI-200",
  question: "답은 왔는데 왜 비었나?",
  scenes: [
    {
      label: "사건",
      title: "모델은 3초, 화면은 40초 동안 비었다",
      subtitle: "1절 · 요청 안에서 기다림",
      diagram: {
        nodes: [REQ("사건 고치기"), APP("40초 timeout", "warn"), N("model", "모델 API", "3초에 답", 1, 1)],
        edges: [E_APP, { from: "app", to: "model" }],
        pulses: [ask("req", "app"), send("app", "model", 0.5)],
        zoom: ZOOM,
        highlight: ["app"],
      },
      takeaway: "**변경 하나**는 **40초 timeout**을 고치는 일이다",
      narration: "이 글의 변경 하나는 가정한 사건 고치기다. 모델 API는 3초에 답했지만 컨테이너 안에서 검색 재시도와 후처리를 기다리다 40초 timeout이 났다.",
      mentions: ["변경 하나", "사건 고치기", "모델 API", "3초에 답", "컨테이너", "40초 timeout"],
    },
    {
      label: "네 구간",
      title: "요청이 지나는 곳이 넷으로 늘어난다",
      subtitle: "2절 · 실행·자료·큐·운영",
      diagram: {
        nodes: [REQ("요청 하나"), APP("실행 환경"), DATA("자료와 벡터", "accent"), QUEUE("느린 일", "accent")],
        edges: [E_APP, E_DATA, E_QUEUE],
        pulses: [send("app", "data"), send("data", "queue", 0.6)],
        zoom: ZOOM,
        highlight: ["data", "queue"],
      },
      takeaway: "**실행 환경**은 자료를 찾고 **느린 일**은 큐에 넘긴다",
      narration: "요청 하나는 실행 환경에 들어와 자료와 벡터를 찾는다. 오래 걸리는 느린 일은 작업 큐로 넘긴다.",
      mentions: ["요청 하나", "실행 환경", "자료와 벡터", "느린 일", "작업 큐"],
    },
    {
      label: "100건",
      title: "분당 100건이 세 갈래로 갈린다",
      subtitle: "3절 · 가정한 숫자",
      diagram: {
        nodes: [REQ("분당 100건"), APP("입구"), CACHE("60건", "accent"), DATA("벡터 40건", "accent"), QUEUE("갱신 5건", "accent")],
        edges: [...PATH],
        pulses: [send("app", "cache"), send("app", "data", 0.3), send("data", "queue", 0.8)],
        zoom: ZOOM,
        highlight: ["cache"],
      },
      takeaway: "**60건**은 캐시, **벡터 40건** 중 **갱신 5건**은 큐로",
      narration: "분당 100건 가운데 60건은 캐시가 바로 답한다. 벡터 40건은 자료 저장소로 가고 그중 갱신 5건은 작업 큐로 빠진다.",
      mentions: ["분당 100건", "60건", "캐시", "벡터 40건", "자료 저장소", "갱신 5건", "작업 큐"],
    },
    {
      label: "고르기",
      title: "어느 칸이 막혔는지로 서비스를 좁힌다",
      subtitle: "4절 · 보관과 알림",
      diagram: {
        nodes: [REQ("분당 100건"), APP("Functions 후보"), CACHE("60건"), DATA("벡터 40건"), QUEUE("작업 보관", "accent"), LEFT("이벤트 전달", "여러 구독자", "accent")],
        edges: [...PATH, { from: "queue", to: "left", dashed: true }],
        pulses: [send("data", "queue"), ask("queue", "left", 0.6)],
        zoom: ZOOM,
        highlight: ["queue", "left"],
      },
      takeaway: "**작업 보관**은 큐, **여러 구독자**는 **이벤트 전달**",
      narration: "작업 보관이 필요하면 작업 큐를 본다. 여러 구독자에게 사건을 알릴 때는 이벤트 전달이고, 짧은 계산은 Functions 후보다.",
      mentions: ["작업 보관", "작업 큐", "여러 구독자", "이벤트 전달", "Functions 후보"],
    },
    {
      label: "경계",
      title: "보관 규칙과 추적이 빠지면 서비스가 깨진다",
      subtitle: "5절 · 운영 경계",
      diagram: {
        nodes: [REQ("같은 요청"), APP("비밀을 분리"), CACHE("60건"), DATA("벡터 40건"), QUEUE("보관 규칙", "accent"), OPS("trace ID", "accent")],
        edges: [...ALL],
        pulses: [ask("queue", "ops")],
        zoom: ZOOM,
        highlight: ["queue", "ops"],
      },
      takeaway: "**보관 규칙**과 **trace ID**가 첫 실패를 잡는다",
      narration: "컨테이너에서는 비밀을 분리하고 작업 큐에는 보관 규칙을 둔다. 운영 기록을 trace ID로 이어야 같은 요청의 첫 실패가 보인다.",
      mentions: ["비밀을 분리", "작업 큐", "보관 규칙", "운영 기록", "trace ID", "같은 요청"],
    },
    {
      label: "이름",
      title: "AI-200의 네 영역이 칸에 붙는다",
      subtitle: "6절 · 2026년 10월 7일 기준",
      diagram: {
        nodes: [REQ("같은 요청"), APP("20~25%", "accent"), CACHE("Redis"), DATA("30~35%", "accent"), QUEUE("20~25%"), OPS("20~25%")],
        edges: [...ALL],
        marks: [{ x: 144, y: 244, text: "AI-200 · 실행·자료·연결·보안 관측", anchor: "middle" }],
        zoom: ZOOM,
        highlight: ["app", "data"],
      },
      takeaway: "**AI-200** 비중은 자료 영역이 **30~35%**로 가장 크다",
      narration: "시험 AI-200의 비중은 컨테이너 20~25%, 자료 저장소 30~35%, 작업 큐로 대표되는 연결 20~25%, 운영 기록의 보안 관측 20~25%다.",
      mentions: ["AI-200", "컨테이너", "20~25%", "자료 저장소", "30~35%", "작업 큐", "운영 기록", "보안 관측"],
    },
    {
      label: "진단",
      title: "입구부터 차례로 첫 실패를 찾는다",
      subtitle: "7절 · 확인 순서",
      diagram: {
        nodes: [REQ("같은 100건"), APP("revision 확인", "accent"), CACHE("miss 확인"), DATA("지연·비용"), QUEUE("메시지 ID"), OPS("trace ID", "accent")],
        edges: [...ALL],
        pulses: [ask("req", "app"), ask("app", "data", 0.4), ask("data", "queue", 0.8), ask("queue", "ops", 1.2)],
        zoom: ZOOM,
        highlight: ["app", "ops"],
      },
      takeaway: "**revision 확인**에서 시작해 **같은 100건**으로 다시 본다",
      narration: "revision 확인과 환경 설정부터 본다. miss 확인 뒤 지연·비용을 적고, 큐는 메시지 ID로 중복을 막는다. trace ID로 첫 실패를 찾아 고친 뒤 같은 100건을 보낸다.",
      mentions: ["revision 확인", "miss 확인", "지연·비용", "메시지 ID", "trace ID", "같은 100건"],
    },
    {
      label: "전제",
      title: "가이드는 만들어 본 경험을 전제한다",
      subtitle: "8절 · 공식 가이드",
      diagram: {
        nodes: [REQ("같은 100건"), APP("컨테이너 운영"), CACHE("만료·무효화"), DATA("RU·pgvector", "accent"), QUEUE("메시징·이벤트"), OPS("관측·해결"), LEFT("공식 가이드", "Python·SDK", "accent")],
        edges: [...ALL],
        zoom: ZOOM,
        highlight: ["left", "data"],
      },
      takeaway: "**공식 가이드**는 **Python·SDK**와 자료 경험을 전제한다",
      narration: "공식 가이드는 Python·SDK, 컨테이너 운영, 메시징·이벤트, 관측·해결 경험을 요구한다. 자료 쪽은 RU·pgvector와 캐시의 만료·무효화까지 들어간다.",
      mentions: ["공식 가이드", "Python·SDK", "컨테이너 운영", "메시징·이벤트", "관측·해결", "RU·pgvector", "캐시", "만료·무효화"],
    },
    {
      label: "비교",
      title: "AZ-204 강의는 일부만 겹친다",
      subtitle: "9절 · 폐지된 시험과 비교",
      diagram: {
        nodes: [REQ("같은 100건"), APP("더 중심", "accent"), CACHE("만료·무효화"), DATA("벡터 검색", "accent"), QUEUE("기초 재사용"), OPS("산출물 확인"), LEFT("AZ-204", "폐지", "warn")],
        edges: [...ALL],
        zoom: ZOOM,
        highlight: ["left", "data"],
      },
      takeaway: "**AZ-204**는 **기초 재사용**까지, 준비 끝은 아니다",
      narration: "AZ-204는 폐지됐고 배운 메시징 등은 기초 재사용에 그친다. AI-200은 컨테이너와 벡터 검색이 더 중심이라 영역마다 산출물 확인이 필요하다.",
      mentions: ["AZ-204", "기초 재사용", "컨테이너", "벡터 검색", "더 중심", "산출물 확인"],
      textOnly: ["AI-200"],
    },
    {
      label: "기록",
      title: "장애를 넣고 복구 전후를 남긴다",
      subtitle: "10절 · 남길 증거",
      diagram: {
        nodes: [REQ("분당 100건"), APP("배포"), CACHE("비밀 권한"), DATA("잘못된 인덱스", "warn"), QUEUE("죽은 편지", "warn"), OPS("지연·로그", "accent"), LEFT("복구 전후", "비교 기록", "accent"), RIGHT("접수 직전", "변경일 확인")],
        edges: [...ALL, { from: "queue", to: "left" }],
        pulses: [send("ops", "right")],
        zoom: ZOOM,
        highlight: ["left", "ops"],
      },
      takeaway: "**복구 전후**의 **지연·로그**가 남길 증거다",
      narration: "분당 100건을 배포하고 비밀 권한, 잘못된 인덱스, 죽은 편지 장애를 넣는다. 복구 전후의 지연·로그를 남기고 접수 직전 변경일 확인을 한다.",
      mentions: ["분당 100건", "배포", "비밀 권한", "잘못된 인덱스", "죽은 편지", "복구 전후", "지연·로그", "접수 직전", "변경일 확인"],
    },
  ],
};
