import type { ShortEdge, ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 7개: black-box, case, picture, names, source, comparison, limits.
 * overview·need·mechanism 절은 SyncWaitViz·QueueRulesViz·TraceJoinViz가 맡는다.
 * 숫자(100건, 60건, 40건, 5건, 20~25%, 30~35%, 2026년 10월 7일)는 본문 값이고, 100건 사례는 본문의 (가정)이다.
 */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const E = (from: string, to: string): ShortEdge => ({ from, to });
const send = (from: string, to: string, delay = 0) => ({ from, to, kind: "payload" as const, delay });

// ── 2. 네 구간 ────────────────────────────────────────────────
const B_REQ = N("req", "사용자 요청", "요청 하나", 0, 0, "accent");
const B_APP = N("app", "실행 환경", "Apps·AKS 등", 1, 0);
const B_CACHE = N("cache", "Redis 캐시", "먼저 확인", 0, 1, "store");
const B_DATA = N("data", "자료·벡터", "Cosmos·PG", 1, 1, "store");
const B_QUEUE = N("queue", "메시지 전달", "Bus·Event Grid", 0, 2);
const B_FN = N("fn", "Functions", "사건에 반응", 1, 2);
const B_SEC = N("sec", "비밀·설정", "Key Vault 등", 0, 3, "store");
const B_OBS = N("obs", "추적·로그", "OpenTelemetry", 1, 3, "accent");
const B_EDGES = [E("req", "app"), E("app", "cache"), E("app", "data"), E("data", "queue"), E("queue", "fn")];

export const AZ200_BLACK_SHORT: ShortExplainerSpec = {
  id: "az200-black",
  tag: "AI-200 · 네 구간",
  question: "요청은 어디를 지날까?",
  scenes: [
    {
      label: "실행·자료",
      title: "실행 환경에 들어와 자료를 찾는다",
      subtitle: "App Service·Container Apps·AKS",
      diagram: { nodes: [B_REQ, B_APP, B_CACHE, B_DATA], edges: B_EDGES.slice(0, 3), pulses: [send("app", "cache"), send("app", "data", 0.4)], highlight: ["cache", "data"] },
      takeaway: "**자료·벡터** 조회 앞에서 **Redis 캐시**를 확인한다",
      narration: "사용자 요청은 App Service, Container Apps, AKS 같은 실행 환경에 들어온다. 애플리케이션은 Cosmos DB나 PostgreSQL에서 자료·벡터를 찾고 Redis 캐시를 확인한다.",
      mentions: ["사용자 요청", "실행 환경", "자료·벡터", "Redis 캐시"],
    },
    {
      label: "넘김",
      title: "오래 걸리는 일은 메시지로 넘긴다",
      subtitle: "Service Bus·Event Grid·Functions",
      diagram: { nodes: [B_REQ, B_APP, B_CACHE, B_DATA, B_QUEUE, B_FN], edges: B_EDGES, pulses: [send("data", "queue"), send("queue", "fn", 0.5)], highlight: ["queue", "fn"] },
      takeaway: "**메시지 전달**로 넘기고 **Functions**가 반응한다",
      narration: "오래 걸리는 일은 Service Bus나 Event Grid 같은 메시지 전달로 넘긴다. Functions는 사건에 반응한다.",
      mentions: ["메시지 전달", "Functions", "사건에 반응"],
    },
    {
      label: "운영",
      title: "비밀은 나누고 실패는 추적한다",
      subtitle: "설정과 관측",
      diagram: { nodes: [B_REQ, B_APP, B_CACHE, B_DATA, B_QUEUE, B_FN, B_SEC, B_OBS], edges: B_EDGES, highlight: ["sec", "obs"] },
      takeaway: "**비밀·설정**과 **추적·로그**가 운영을 받친다",
      narration: "Key Vault와 App Configuration은 비밀·설정을 나눠 관리한다. 추적·로그와 지표는 어느 경계에서 늦거나 실패했는지 보여 준다.",
      mentions: ["비밀·설정", "추적·로그"],
    },
  ],
};

// ── 3. 분당 100건 ─────────────────────────────────────────────
const K_REQ = N("req", "전체 요청", "분당 100건", 0, 0, "accent");
const K_CACHE = N("cache", "캐시 적중", "60건", 0, 1, "store");
const K_MISS = N("miss", "벡터 검색", "40건", 1, 1, "store");
const K_QUEUE = N("queue", "큐로 분리", "갱신 5건", 1, 2);
const K_LOG = N("log", "실행 기록", "네 가지를 확인", 0, 3, "accent");
const K_EDGES = [E("req", "cache"), E("req", "miss"), E("miss", "queue")];

export const AZ200_CASE_SHORT: ShortExplainerSpec = {
  id: "az200-case",
  tag: "AI-200 · 가정한 100건",
  question: "100건은 어디로 갈까?",
  scenes: [
    {
      label: "갈래",
      title: "60건은 캐시, 40건은 벡터 검색",
      subtitle: "100 = 60 + 40",
      diagram: { nodes: [K_REQ, K_CACHE, K_MISS], edges: K_EDGES.slice(0, 2), pulses: [send("req", "cache"), send("req", "miss", 0.4)], highlight: ["cache", "miss"] },
      takeaway: "**60건**은 바로 찾고 **40건**은 검색한다",
      narration: "가정한 문서 검색 API의 전체 요청은 분당 100건이다. Redis에서 캐시 적중이 되는 것은 60건이고, 나머지 40건은 벡터 검색으로 간다.",
      mentions: ["전체 요청", "분당 100건", "캐시 적중", "60건", "40건", "벡터 검색"],
    },
    {
      label: "갱신",
      title: "40건 가운데 갱신 5건은 따로 뺀다",
      subtitle: "응답 경로와 분리",
      diagram: { nodes: [K_REQ, K_CACHE, K_MISS, K_QUEUE], edges: K_EDGES, pulses: [send("miss", "queue")], highlight: ["queue"] },
      takeaway: "**갱신 5건**은 **큐로 분리**한다",
      narration: "벡터 검색 40건 가운데 문서 갱신 5건은 큐로 분리해 응답 경로에서 뺀다. 갱신 5건은 40건에 더해지는 수가 아니다.",
      mentions: ["벡터 검색", "40건", "갱신 5건", "큐로 분리"],
    },
    {
      label: "확인",
      title: "60건이 맞았다고 성공은 아니다",
      subtitle: "같은 실행 기록",
      diagram: {
        nodes: [K_REQ, K_CACHE, K_MISS, K_QUEUE, K_LOG],
        edges: [...K_EDGES, E("cache", "log")],
        highlight: ["log"],
      },
      takeaway: "**실행 기록** 하나에서 **네 가지를 확인**한다",
      narration: "같은 실행 기록에서 네 가지를 확인한다. 벡터 검색의 지연, 큐의 재시도와 실패 보관, 전체 추적 연결, 비밀 노출 여부다.",
      mentions: ["실행 기록", "네 가지를 확인", "벡터 검색"],
    },
  ],
};

// ── 4. 고르기 ─────────────────────────────────────────────────
const P_KEEP = N("keep", "보관해야", "응답과 분리", 0, 0, "accent");
const P_Q = N("q", "메시지 큐", "작업 보관", 1, 0);
const P_MANY = N("many", "여러 구독자", "필터·재시도", 0, 1, "accent");
const P_EV = N("ev", "이벤트 전달", "사건을 알림", 1, 1);
const P_SHORT = N("short", "짧은 계산", "사건에 반응", 0, 2, "accent");
const P_FN = N("fn", "Functions", "후보", 1, 2);
const P_COND = N("cond", "벡터 조건", "비용·연결·지연", 0, 3, "accent");
const P_DB = N("db", "저장소 셋", "Cosmos·PG·Redis", 1, 3, "store");

export const AZ200_PICK_SHORT: ShortExplainerSpec = {
  id: "az200-pick",
  tag: "AI-200 · 고르는 신호",
  question: "어느 칸이 막혔나?",
  scenes: [
    {
      label: "보관·알림",
      title: "보관할 일과 알릴 사건은 길이 다르다",
      subtitle: "메시지 큐와 이벤트 전달",
      diagram: { nodes: [P_KEEP, P_Q, P_MANY, P_EV], edges: [E("keep", "q"), E("many", "ev")], pulses: [send("many", "ev")], highlight: ["ev"] },
      takeaway: "**여러 구독자**에게 알리면 **이벤트 전달**",
      narration: "HTTP 요청을 오래 붙잡지 않으면서 작업을 보관해야 하면 메시지 큐를 본다. 여러 구독자에게 사건을 알리고 필터·재시도까지 하려면 이벤트 전달이다.",
      mentions: ["보관해야", "메시지 큐", "여러 구독자", "필터·재시도", "이벤트 전달"],
    },
    {
      label: "반응",
      title: "짧은 계산은 사건에 반응시킨다",
      subtitle: "Functions",
      diagram: { nodes: [P_KEEP, P_Q, P_MANY, P_EV, P_SHORT, P_FN], edges: [E("keep", "q"), E("many", "ev"), E("short", "fn")], pulses: [send("short", "fn")], highlight: ["fn"] },
      takeaway: "**짧은 계산**에는 **Functions**가 **후보**다",
      narration: "사건에 반응해 짧은 계산을 할 때는 Functions가 후보가 된다.",
      mentions: ["짧은 계산", "Functions", "후보"],
    },
    {
      label: "벡터",
      title: "벡터 검색은 조건을 적고 고른다",
      subtitle: "제품명보다 조건",
      diagram: { nodes: [P_KEEP, P_Q, P_MANY, P_EV, P_SHORT, P_FN, P_COND, P_DB], edges: [E("keep", "q"), E("many", "ev"), E("short", "fn"), E("cond", "db")], pulses: [send("cond", "db")], highlight: ["cond", "db"] },
      takeaway: "**벡터 조건**을 먼저 적고 **저장소 셋**의 역할을 좁힌다",
      narration: "벡터 조건은 기존 거래 자료, 질의, 일관성, 인덱스, 비용·연결·지연이다. 이 조건으로 저장소 셋의 역할을 좁힌다.",
      mentions: ["벡터 조건", "비용·연결·지연", "저장소 셋"],
    },
  ],
};

// ── 6. 자격 이름과 영역 ───────────────────────────────────────
const M_CERT = N("cert", "AI-200", "AI 개발 자격", 0, 0, "accent");
const M_BOX = N("box", "컨테이너", "20~25%", 0, 1);
const M_DATA = N("data", "데이터 서비스", "30~35%", 1, 1);
const M_LINK = N("link", "서비스 연결", "20~25%", 0, 2);
const M_SEC = N("sec", "보안·관측", "20~25%", 1, 2);
const M_S1 = N("s1", "ACR·AKS 등", "PostgreSQL 등", 0, 3, "store");
const M_S2 = N("s2", "Bus·Grid 등", "Vault·KQL 등", 1, 3, "store");

export const AZ200_NAMES_SHORT: ShortExplainerSpec = {
  id: "az200-names",
  tag: "AI-200 · 영역",
  question: "네 영역은 얼마씩일까?",
  scenes: [
    {
      label: "실행·자료",
      title: "데이터 영역의 비중이 가장 크다",
      subtitle: "2026년 10월 7일 기준",
      diagram: { nodes: [M_CERT, M_BOX, M_DATA], edges: [E("cert", "box")], highlight: ["data"] },
      takeaway: "**데이터 서비스**가 **30~35%**로 가장 크다",
      narration: "자격 이름은 Azure AI Cloud Developer Associate, 시험은 AI-200이다. 컨테이너 영역은 20~25%, 데이터 서비스를 쓴 AI 솔루션은 30~35%다.",
      mentions: ["AI-200", "컨테이너", "20~25%", "데이터 서비스", "30~35%"],
    },
    {
      label: "연결·운영",
      title: "나머지 두 영역은 비중이 같다",
      subtitle: "연결과 보안·관측",
      diagram: { nodes: [M_CERT, M_BOX, M_DATA, M_LINK, M_SEC], edges: [E("cert", "box"), E("box", "link")], highlight: ["link", "sec"] },
      takeaway: "**서비스 연결**과 **보안·관측**은 각각 **20~25%**",
      narration: "Azure 서비스 연결은 20~25%, 보안·관측과 문제 해결도 20~25%다.",
      mentions: ["서비스 연결", "보안·관측", "20~25%"],
    },
    {
      label: "서비스",
      title: "영역마다 서비스 이름이 붙는다",
      subtitle: "실행·자료·연결·운영",
      diagram: { nodes: [M_CERT, M_BOX, M_DATA, M_LINK, M_SEC, M_S1, M_S2], edges: [E("cert", "box"), E("box", "link"), E("link", "s1"), E("sec", "s2")], highlight: ["s1", "s2"] },
      takeaway: "**ACR·AKS 등**부터 **Vault·KQL 등**까지 이름을 붙인다",
      narration: "컨테이너에는 ACR·AKS 등, 데이터에는 PostgreSQL 등이 속한다. 연결에는 Bus·Grid 등, 운영에는 Vault·KQL 등이 속한다.",
      mentions: ["ACR·AKS 등", "PostgreSQL 등", "Bus·Grid 등", "Vault·KQL 등", "컨테이너"],
    },
  ],
};

// ── 8. 가이드가 전제하는 경험 ─────────────────────────────────
const S_GUIDE = N("guide", "공식 가이드", "요구하는 경험", 0, 0, "accent");
const S_BASE = N("base", "Python·SDK", "Azure·외부 SDK", 1, 0);
const S_RUN = N("run", "컨테이너 앱", "관측·해결", 0, 1);
const S_MSG = N("msg", "메시징·이벤트", "비동기 처리", 1, 1);
const S_ONE = N("one", "모델 호출만", "범위에 모자람", 0, 2, "warn");
const S_COS = N("cos", "Cosmos DB", "RU·change feed", 1, 2, "store");
const S_PG = N("pg", "PostgreSQL", "pgvector·연결", 0, 3, "store");
const S_RD = N("rd", "Redis", "만료·무효화", 1, 3, "store");

export const AZ200_SOURCE_SHORT: ShortExplainerSpec = {
  id: "az200-source",
  tag: "AI-200 · 선수 경험",
  question: "가이드는 뭘 전제할까?",
  scenes: [
    {
      label: "경험",
      title: "만들고 돌려 본 경험을 요구한다",
      subtitle: "언어·실행·메시징",
      diagram: { nodes: [S_GUIDE, S_BASE, S_RUN, S_MSG, S_COS], edges: [E("guide", "base"), E("guide", "run")], highlight: ["guide"] },
      takeaway: "**공식 가이드**는 여러 **경험**을 함께 요구한다",
      narration: "공식 가이드는 Python·SDK, 컨테이너 앱, 관측·해결, 메시징·이벤트, 데이터 관리, 벡터 데이터베이스 경험을 요구한다.",
      mentions: ["공식 가이드", "경험", "Python·SDK", "컨테이너 앱", "관측·해결", "메시징·이벤트"],
    },
    {
      label: "부족",
      title: "모델 호출 튜토리얼 하나로는 모자란다",
      subtitle: "범위에 못 미침",
      diagram: { nodes: [S_GUIDE, S_BASE, S_RUN, S_MSG, S_COS, S_ONE], edges: [E("guide", "base"), E("guide", "run")], highlight: ["one"] },
      takeaway: "**모델 호출만**으로는 **범위에 모자람**",
      narration: "모델 호출만 다루는 튜토리얼 하나로는 범위에 모자람이 생긴다.",
      mentions: ["모델 호출만", "범위에 모자람"],
    },
    {
      label: "자료",
      title: "자료 저장소마다 구현 항목이 있다",
      subtitle: "Cosmos·PostgreSQL·Redis",
      diagram: { nodes: [S_GUIDE, S_BASE, S_RUN, S_MSG, S_COS, S_ONE, S_PG, S_RD], edges: [E("guide", "base"), E("guide", "run")], highlight: ["cos", "pg", "rd"] },
      takeaway: "**Cosmos DB**·**PostgreSQL**·**Redis**를 구현해 본다",
      narration: "Cosmos DB는 RU·change feed에 더해 인덱스와 일관성을, PostgreSQL은 스키마와 pgvector·연결 최적화를, Redis는 만료·무효화와 벡터 인덱스를 다룬다.",
      mentions: ["Cosmos DB", "RU·change feed", "PostgreSQL", "pgvector·연결", "Redis", "만료·무효화"],
    },
  ],
};

// ── 9. AZ-204와 비교 ──────────────────────────────────────────
const X_OLD = N("old", "AZ-204 자료", "폐지된 시험", 0, 0, "warn");
const X_NEW = N("new", "AI-200", "현행 시험", 1, 0, "accent");
const X_BASE = N("base", "기초 기술", "Functions 등", 0, 1, "store");
const X_AI = N("ai", "더 중심", "컨테이너·벡터", 1, 1, "accent");
const X_OUT = N("out", "산출물", "네 영역마다", 0, 2);
const X_REC = N("rec", "복구 기록", "실패를 되돌림", 1, 2);

export const AZ200_COMPARE_SHORT: ShortExplainerSpec = {
  id: "az200-compare",
  tag: "AI-200 · AZ-204 비교",
  question: "옛 강의로 충분할까?",
  scenes: [
    {
      label: "재사용",
      title: "배운 기술은 여전히 쓸 수 있다",
      subtitle: "Functions·App Service 등",
      diagram: { nodes: [X_OLD, X_BASE], edges: [E("old", "base")], highlight: ["base"] },
      takeaway: "**AZ-204 자료**는 **기초 기술**로 쓴다",
      narration: "AZ-204 자료의 Functions, App Service, Cosmos DB, Key Vault, 메시징은 기초 기술로 쓸 수 있다.",
      mentions: ["AZ-204 자료", "기초 기술"],
    },
    {
      label: "중심",
      title: "AI-200은 중심이 옮겨졌다",
      subtitle: "컨테이너·벡터·AI 자료",
      diagram: { nodes: [X_OLD, X_NEW, X_BASE, X_AI], edges: [E("old", "base"), E("new", "ai")], highlight: ["ai"] },
      takeaway: "**AI-200**은 **컨테이너·벡터**가 **더 중심**이다",
      narration: "AI-200은 컨테이너 운영, 벡터 검색, AI 자료 경로를 더 중심에 둔다. 컨테이너·벡터 쪽이 그 자리다.",
      mentions: ["AI-200", "더 중심", "컨테이너·벡터"],
    },
    {
      label: "확인",
      title: "영역마다 남긴 것이 있는지 본다",
      subtitle: "강의 완료와 준비 완료",
      diagram: { nodes: [X_OLD, X_NEW, X_BASE, X_AI, X_OUT, X_REC], edges: [E("old", "base"), E("new", "ai"), E("base", "out"), E("ai", "rec")], highlight: ["out", "rec"] },
      takeaway: "**산출물**과 **복구 기록**이 있어야 준비다",
      narration: "강의를 끝냈다고 준비가 끝난 것은 아니다. 네 영역마다 산출물과 실패 복구 기록이 있는지 확인한다.",
      mentions: ["네 영역마다", "산출물", "복구 기록"],
    },
  ],
};

// ── 10. 남길 기록 ─────────────────────────────────────────────
const L_CASE = N("case", "100건 사례", "가정한 요청", 0, 0);
const L_DEP = N("dep", "배포", "Apps 또는 AKS", 1, 0, "accent");
const L_WIRE = N("wire", "한 요청 연결", "캐시·큐·추적", 1, 1);
const L_FAIL = N("fail", "장애 주입", "권한·인덱스", 0, 1, "warn");
const L_DLQ = N("dlq", "죽은 편지", "처리 못 함", 0, 2, "warn");
const L_REC = N("rec", "복구 전후", "지연·로그", 1, 2, "accent");
const L_CHK = N("chk", "접수 직전", "변경일 확인", 0, 3, "store");
const L_COST = N("cost", "비용·삭제", "절차를 기록", 1, 3, "store");

export const AZ200_LIMITS_SHORT: ShortExplainerSpec = {
  id: "az200-limits",
  tag: "AI-200 · 남길 증거",
  question: "무엇을 남길까?",
  scenes: [
    {
      label: "배포",
      title: "100건 사례를 배포하고 연결한다",
      subtitle: "(가정) 분당 100건",
      diagram: { nodes: [L_CASE, L_DEP, L_WIRE], edges: [E("case", "dep"), E("dep", "wire")], pulses: [send("dep", "wire")], highlight: ["wire"] },
      takeaway: "**배포** 뒤 **한 요청 연결**을 만든다",
      narration: "Container Apps나 AKS에 배포하고 Redis 캐시, 벡터 검색, Service Bus, Key Vault, 추적을 한 요청 연결로 묶는다.",
      mentions: ["배포", "한 요청 연결"],
    },
    {
      label: "장애",
      title: "일부러 고장을 넣는다",
      subtitle: "권한·인덱스·메시지",
      diagram: { nodes: [L_CASE, L_DEP, L_WIRE, L_FAIL, L_DLQ], edges: [E("case", "dep"), E("dep", "wire"), E("wire", "fail"), E("fail", "dlq")], highlight: ["fail", "dlq"] },
      takeaway: "**장애 주입**은 권한, 인덱스, **죽은 편지**다",
      narration: "장애 주입은 비밀 권한 제거, 잘못된 인덱스, 죽은 편지 메시지 같은 것이다.",
      mentions: ["장애 주입", "죽은 편지"],
    },
    {
      label: "기록",
      title: "복구 전후를 나란히 남긴다",
      subtitle: "지연과 로그",
      diagram: { nodes: [L_CASE, L_DEP, L_WIRE, L_FAIL, L_DLQ, L_REC], edges: [E("case", "dep"), E("dep", "wire"), E("wire", "fail"), E("fail", "dlq"), E("dlq", "rec")], highlight: ["rec"] },
      takeaway: "**복구 전후**의 **지연·로그**를 남긴다",
      narration: "복구 전후의 지연·로그가 남길 기록이다.",
      mentions: ["복구 전후", "지연·로그"],
    },
    {
      label: "점검",
      title: "범위는 바뀔 수 있다",
      subtitle: "접수 전 확인",
      diagram: { nodes: [L_CASE, L_DEP, L_WIRE, L_FAIL, L_DLQ, L_REC, L_CHK, L_COST], edges: [E("case", "dep"), E("dep", "wire"), E("wire", "fail"), E("fail", "dlq"), E("dlq", "rec")], highlight: ["chk", "cost"] },
      takeaway: "**접수 직전** **변경일 확인**, 그리고 **비용·삭제** 기록",
      narration: "Preview 기능도 널리 쓰이면 나올 수 있다. 접수 직전 변경일 확인과 언어별 갱신 차이를 보고, 비용·삭제 절차를 기록한다.",
      mentions: ["접수 직전", "변경일 확인", "비용·삭제"],
    },
  ],
};
