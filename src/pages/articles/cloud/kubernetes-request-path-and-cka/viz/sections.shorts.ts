import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 절 머리 그림(#overview, #case, #mechanism, #source, #comparison, #limits, #practice-decision).
 * #picture는 FirstRedLightViz가 절 머리를 맡는다. 숫자와 조건은 모두 그 절(과 글의 다른 절)에 있는 값이다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const go = (from: string, to: string, extra: Partial<ShortEdge> = {}): ShortEdge => ({ from, to, ...extra });
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

/* #overview */
const ovWant = N("want", "Deployment", "3 desired", 0, 0, "accent");
const ovReady = N("ready", "준비된 Pod", "2 ready", 0, 1, "warn");
const ovIn = N("in", "들어오는 요청", "초당 90건", 1, 0);
const ovCap = N("cap", "받는 양", "초당 70건", 1, 1, "warn");

export const KRP_SYMPTOM_SHORT: ShortExplainerSpec = {
  id: "krp-symptom",
  tag: "1절 증상",
  question: "지연은 왜 두 배가 됐나?",
  scenes: [
    {
      label: "개수",
      title: "세 개를 원했는데 두 개만 준비됐다",
      subtitle: "3 desired, 2 ready(가정)",
      diagram: { nodes: [ovWant, ovReady], edges: [go("want", "ready")], highlight: ["ready"] },
      takeaway: "**준비된 Pod**는 2 ready, **Deployment**의 목표는 3 desired",
      narration: "(가정) Deployment를 3 desired로 바꿨는데 준비된 Pod는 2 ready다.",
      mentions: ["Deployment", "준비된 Pod", "3 desired", "2 ready"],
    },
    {
      label: "용량",
      title: "두 개가 받는 양은 90건에 못 미친다",
      subtitle: "Pod마다 35건(가정)",
      diagram: { nodes: [ovWant, ovReady, ovIn, ovCap], edges: [go("want", "ready"), go("in", "cap"), go("ready", "cap")], pulses: [ask("in", "cap")], highlight: ["in", "cap"] },
      takeaway: "**받는 양** 초당 70건에 **들어오는 요청**은 초당 90건",
      narration: "Pod 하나가 35건이라 받는 양은 초당 70건인데 들어오는 요청은 초당 90건이다.",
      mentions: ["받는 양", "들어오는 요청", "초당 70건", "초당 90건"],
    },
    {
      label: "지연",
      title: "남는 20건이 큐에 쌓여 지연이 늘었다",
      subtitle: "p95 900ms → 2.1초",
      diagram: {
        nodes: [ovWant, ovReady, ovIn, ovCap, N("queue", "큐", "초당 20건", 1, 2, "warn"), N("p95", "p95 지연", "2.1초", 0, 2, "warn")],
        edges: [go("want", "ready"), go("in", "cap"), go("ready", "cap"), go("cap", "queue"), go("queue", "p95")],
        highlight: ["queue", "p95"],
      },
      takeaway: "**큐**에 쌓인 요청이 **p95 지연**을 900ms에서 올렸다",
      narration: "남는 초당 20건이 큐에 쌓이면서 p95 지연이 900ms에서 2.1초가 됐다.",
      mentions: ["큐", "p95 지연", "초당 20건", "2.1초"],
    },
    {
      label: "추적",
      title: "빠진 셋째 Pod 하나를 순서대로 따라간다",
      subtitle: "마지막 초록불 다음",
      diagram: {
        nodes: [ovWant, ovReady, ovIn, ovCap, N("queue", "큐", "초당 20건", 1, 2), N("p95", "p95 지연", "2.1초", 0, 2), N("third", "셋째 Pod", "저장→배치→준비", 0, 3, "accent")],
        edges: [go("want", "ready"), go("in", "cap"), go("ready", "cap"), go("cap", "queue"), go("queue", "p95")],
        highlight: ["third"],
      },
      takeaway: "**셋째 Pod**가 저장, 배치, 준비의 어디서 멈췄는지 본다",
      narration: "상태 이름을 외우는 대신 셋째 Pod가 저장, 배치, 준비, 등록 가운데 어디까지 통과했는지 확인한다.",
      mentions: ["셋째 Pod"],
    },
  ],
};

/* #case */
const caOne = N("one", "Pod 하나", "초당 35건", 0, 0, "accent");
const caPlan = N("plan", "셋 다 Ready", "3×35=105", 0, 1);
const caReal = N("real", "Ready 둘", "2×35=70", 1, 1, "warn");

export const KRP_CASE_SHORT: ShortExplainerSpec = {
  id: "krp-case",
  tag: "2절 용량",
  question: "용량은 얼마나 비었나?",
  scenes: [
    {
      label: "계획",
      title: "셋이 모두 Ready면 초당 105건을 받는다",
      subtitle: "3×35(가정)",
      diagram: { nodes: [caOne, caPlan], edges: [go("one", "plan")], highlight: ["plan"] },
      takeaway: "**Pod 하나**가 35건이면 **셋 다 Ready**는 105건",
      narration: "(가정) Pod 하나의 측정값이 초당 35건이면 셋 다 Ready일 때 계획 용량은 3×35=105건이다.",
      mentions: ["Pod 하나", "셋 다 Ready", "3×35=105"],
    },
    {
      label: "현실",
      title: "둘만 Ready면 초당 70건이다",
      subtitle: "2×35",
      diagram: { nodes: [caOne, caPlan, caReal], edges: [go("one", "plan"), go("plan", "real")], highlight: ["real"] },
      takeaway: "**Ready 둘**의 용량은 2×35=70건이다",
      narration: "Ready 둘의 용량은 2×35=70건이다.",
      mentions: ["Ready 둘", "2×35=70"],
    },
    {
      label: "부족",
      title: "90건 가운데 20건은 큐나 거절로 밀린다",
      subtitle: "첫 점검일 뿐",
      diagram: {
        nodes: [caOne, caPlan, caReal, N("over", "남는 요청", "90−70=20", 1, 2, "warn"), N("lim", "가정의 한계", "대기열 모형 아님", 0, 2, "muted")],
        edges: [go("one", "plan"), go("plan", "real"), go("real", "over")],
        highlight: ["over", "lim"],
      },
      takeaway: "**남는 요청** 20건은 바로 처리되지 못한다",
      narration: "90−70=20건이 남는 요청이다. 고르게 나뉘고 셋이 같다는 가정의 한계가 있어 대기열 모형은 아니다.",
      mentions: ["남는 요청", "가정의 한계", "90−70=20"],
    },
  ],
};

/* #mechanism */
const meCtx = N("ctx", "context 고정", "namespace=shop", 0, 0, "accent");
const meCond = N("cond", "PodScheduled", "False·cpu 부족", 0, 1, "warn");
const meNode = N("node", "nodeName", "생겼는지 확인", 1, 1);
const meKube = N("kube", "kubelet", "CRI·CNI·CSI", 1, 2);
const meSlice = N("slice", "EndpointSlice", "주소 게시", 0, 2);
const meClient = N("client", "client 요청", "지연 안에 성공", 0, 3);
const ME_EDGES = [go("ctx", "cond"), go("cond", "node"), go("node", "kube"), go("kube", "slice"), go("slice", "client")];

export const KRP_TRACE_SHORT: ShortExplainerSpec = {
  id: "krp-trace",
  tag: "4절 추적",
  question: "Pending을 어떻게 좇나?",
  scenes: [
    {
      label: "읽기",
      title: "context를 고정하고 condition을 읽는다",
      subtitle: "첫 false 찾기",
      diagram: { nodes: [meCtx, meCond], edges: [ME_EDGES[0]], highlight: ["cond"] },
      takeaway: "**PodScheduled**가 False면 node를 고르기 전에 막혔다",
      narration: "context 고정 뒤 condition과 event를 읽는다. PodScheduled=False와 Insufficient cpu면 image나 network 문제가 아니다.",
      mentions: ["context 고정", "PodScheduled"],
    },
    {
      label: "배치",
      title: "request를 고친 뒤 node 이름을 확인한다",
      subtitle: "requests 합과 Allocatable",
      diagram: { nodes: [meCtx, meCond, meNode], edges: ME_EDGES.slice(0, 2), highlight: ["node"] },
      takeaway: "고친 뒤 새 Pod에 **nodeName**이 생기는지 본다",
      narration: "scheduler는 사용량이 아니라 requests 합을 Allocatable과 비교한다. 고친 뒤에는 새 Pod의 nodeName을 확인한다.",
      mentions: ["nodeName"],
    },
    {
      label: "준비",
      title: "node가 정해지면 kubelet이 만든다",
      subtitle: "sandbox·주소·volume",
      diagram: { nodes: [meCtx, meCond, meNode, meKube], edges: ME_EDGES.slice(0, 3), pulses: [ask("node", "kube")], highlight: ["kube"] },
      takeaway: "**kubelet**이 sandbox, 주소, volume을 준비한다",
      narration: "kubelet은 CRI·CNI·CSI를 거쳐 sandbox와 주소, volume을 준비한다.",
      mentions: ["kubelet", "CRI·CNI·CSI"],
    },
    {
      label: "성공",
      title: "client 요청이 성공해야 사건이 닫힌다",
      subtitle: "Ready 다음",
      diagram: { nodes: [meCtx, meCond, meNode, meKube, meSlice, meClient], edges: ME_EDGES, pulses: [ask("slice", "client")], highlight: ["slice", "client"] },
      takeaway: "**EndpointSlice** 게시 뒤 **client 요청**까지 확인한다",
      narration: "readiness가 통과해 EndpointSlice에 주소가 실리고 client 요청이 지연 안에 성공하면 끝난다.",
      mentions: ["EndpointSlice", "client 요청"],
    },
  ],
};

/* #source */
const soDoc = N("doc", "Components", "공식 문서", 0, 0, "accent");
const soApi = N("api", "API server", "HTTP API 중심", 1, 0);
const soSch = N("sch", "scheduler", "node 선택", 1, 1);
const soKub = N("kub", "kubelet", "container 유지", 1, 2);

export const KRP_SOURCE_SHORT: ShortExplainerSpec = {
  id: "krp-source",
  tag: "5절 공식 문서",
  question: "누가 어디까지 맡나?",
  scenes: [
    {
      label: "담당",
      title: "공식 문서가 전환마다 담당을 정해 준다",
      subtitle: "Components 문서",
      diagram: { nodes: [soDoc, soApi, soSch, soKub], edges: [go("doc", "api"), go("api", "sch", { dir: "none" }), go("sch", "kub", { dir: "none" })], highlight: ["api", "sch", "kub"] },
      takeaway: "**API server**, **scheduler**, **kubelet**의 책임이 다르다",
      narration: "Components 문서는 API server, scheduler, kubelet의 일을 따로 설명한다.",
      mentions: ["Components", "API server", "scheduler", "kubelet"],
    },
    {
      label: "경계",
      title: "배포판의 log 위치까지 같다고 보지 않는다",
      subtitle: "가정하지 않는 것",
      diagram: { nodes: [soDoc, soApi, soSch, soKub, N("dist", "배포판", "위치·log 다름", 0, 1, "warn")], edges: [go("doc", "api"), go("api", "sch", { dir: "none" }), go("sch", "kub", { dir: "none" }), go("doc", "dist", { dashed: true })], highlight: ["dist"] },
      takeaway: "**배포판**마다 process 위치와 log 경로는 다를 수 있다",
      narration: "담당은 문서에서 가져오되 배포판의 process 위치와 log 경로까지 같다고 가정하지 않는다.",
      mentions: ["배포판"],
    },
    {
      label: "건강",
      title: "component 건강과 workload 건강은 따로다",
      subtitle: "분리해 기록",
      diagram: { nodes: [soDoc, soApi, soSch, soKub, N("dist", "배포판", "위치·log 다름", 0, 1), N("work", "workload", "따로 실패", 0, 2, "warn")], edges: [go("doc", "api"), go("api", "sch", { dir: "none" }), go("sch", "kub", { dir: "none" }), go("doc", "dist", { dashed: true })], highlight: ["work"] },
      takeaway: "**API server**가 건강해도 **workload**는 실패할 수 있다",
      narration: "API server의 readiness가 통과해도 workload는 실패할 수 있고, control plane이 멈춰도 실행 중인 container가 곧바로 다 죽지는 않는다.",
      mentions: ["API server", "workload"],
    },
  ],
};

/* #comparison */
const cmpExam = N("exam", "CKA v1.37", "2시간 실기", 0, 0, "accent");
const cmpTro = N("tro", "Troubleshoot", "30%", 0, 1);
const cmpArc = N("arc", "Architecture", "25%", 1, 0);
const cmpNet = N("net", "Networking", "20%", 1, 1);
const cmpWork = N("work", "Workloads", "15%", 1, 2);
const cmpSto = N("sto", "Storage", "10%", 1, 3);

export const KRP_CKA_SHORT: ShortExplainerSpec = {
  id: "krp-cka",
  tag: "6절 CKA",
  question: "CKA는 무엇을 묻나?",
  scenes: [
    {
      label: "시험",
      title: "CKA는 v1.37에서 2시간 실기로 본다",
      subtitle: "확인일 2026-10-23",
      diagram: { nodes: [cmpExam, cmpTro], edges: [go("exam", "tro")], highlight: ["tro"] },
      takeaway: "**CKA v1.37**의 가장 큰 영역은 30% 문제 해결이다",
      narration: "2026-10-23 확인 기준 CKA v1.37은 2시간 실기이고 Troubleshoot 영역이 30%다.",
      mentions: ["CKA v1.37", "Troubleshoot", "30%"],
    },
    {
      label: "비중",
      title: "구조와 네트워크가 그다음으로 크다",
      subtitle: "25%와 20%",
      diagram: { nodes: [cmpExam, cmpTro, cmpArc, cmpNet], edges: [go("exam", "tro"), go("arc", "net", { dir: "none" })], highlight: ["arc", "net"] },
      takeaway: "**Architecture** 25%, **Networking** 20%가 뒤를 잇는다",
      narration: "Architecture 25%, Networking 20%로 두 영역이 뒤를 잇는다.",
      mentions: ["Architecture", "Networking"],
    },
    {
      label: "나머지",
      title: "워크로드 15%와 저장장치 10%가 남는다",
      subtitle: "15%와 10%",
      diagram: { nodes: [cmpExam, cmpTro, cmpArc, cmpNet, cmpWork, cmpSto], edges: [go("exam", "tro"), go("arc", "net", { dir: "none" }), go("net", "work", { dir: "none" }), go("work", "sto", { dir: "none" })], highlight: ["work", "sto"] },
      takeaway: "**Workloads** 15%, **Storage** 10%까지 다섯 영역이다",
      narration: "Workloads 15%와 Storage 10%까지 합쳐 다섯 영역이다.",
      mentions: ["Workloads", "Storage"],
    },
    {
      label: "연습",
      title: "비중을 고장 내고 고치는 시간으로 바꾼다",
      subtitle: "40시간 설명용 예산",
      diagram: {
        nodes: [N("exam", "40시간", "설명용 예산", 0, 0, "accent"), cmpTro, cmpArc, cmpNet, cmpWork, cmpSto, N("lab", "장애 lab", "증거를 남김", 0, 2, "accent")],
        edges: [go("tro", "lab"), go("arc", "net", { dir: "none" }), go("net", "work", { dir: "none" }), go("work", "sto", { dir: "none" })],
        highlight: ["lab"],
      },
      takeaway: "**40시간**은 합격 예측이 아니라 **장애 lab** 배분이다",
      narration: "40시간 예산을 영역별 장애 lab에 나누고 lab마다 증거를 남긴다.",
      mentions: ["40시간", "장애 lab"],
    },
  ],
};

/* #limits */
const liLab = N("lab", "시험 lab", "cluster 하나", 0, 0, "accent");
const liProd = N("prod", "production", "운영 경력", 0, 1);
const liRec = N("rec", "따로 남길 것", "증거·rollback", 1, 0);

export const KRP_LIMITS_SHORT: ShortExplainerSpec = {
  id: "krp-limits",
  tag: "7절 한계",
  question: "시험이 증명 못 하는 것은?",
  scenes: [
    {
      label: "시험",
      title: "시험에서 고친 것은 cluster 하나다",
      subtitle: "명령줄 검증",
      diagram: { nodes: [liLab, liProd], edges: [go("lab", "prod", { dashed: true, dir: "none" })], highlight: ["lab"] },
      takeaway: "**시험 lab**의 성공이 **production** 경력은 아니다",
      narration: "시험 lab은 명령줄 작업의 좋은 검증이지만 production 운영 경력을 자동으로 증명하지 않는다.",
      mentions: ["시험 lab", "production"],
    },
    {
      label: "빠진 것",
      title: "승인·용량·보안 사고는 시험 밖이다",
      subtitle: "따로 쌓을 경험",
      diagram: { nodes: [liLab, liProd, liRec, N("gap", "현장 절차", "승인·용량·보안", 1, 1, "warn")], edges: [go("lab", "prod", { dashed: true, dir: "none" }), go("lab", "rec"), go("prod", "gap")], highlight: ["gap", "rec"] },
      takeaway: "**현장 절차**는 빠지므로 **따로 남길 것**이 있다",
      narration: "change approval, 장기 capacity, 보안 incident 같은 현장 절차는 시험이 증명하지 않는다. 따로 남길 것은 변경 전 증거, rollback, 사용자 acceptance다.",
      mentions: ["현장 절차", "따로 남길 것"],
    },
    {
      label: "GPU",
      title: "GPU cluster는 검증이 한 단계 더 있다",
      subtitle: "별도 검증",
      diagram: { nodes: [liLab, liProd, liRec, N("gap", "현장 절차", "승인·용량·보안", 1, 1), N("gpu", "GPU cluster", "collective·RDMA", 1, 2, "accent")], edges: [go("lab", "prod", { dashed: true, dir: "none" }), go("lab", "rec"), go("prod", "gap"), go("gap", "gpu")], highlight: ["gpu"] },
      takeaway: "**GPU cluster**는 node software 뒤에도 검증이 남는다",
      narration: "GPU cluster는 device plugin이 준비돼도 collective·RDMA, topology 배치, gang scheduling을 따로 검증한다.",
      mentions: ["GPU cluster", "collective·RDMA"],
    },
  ],
};

/* #practice-decision */
const deIdea = N("idea", "첫 실패 순서", "proposed", 0, 0, "accent");
const deKit = N("kit", "최소 도구", "kubectl 등", 0, 1);
const deMeas = N("meas", "측정", "원인 도달 시간", 1, 1);

export const KRP_DECISION_SHORT: ShortExplainerSpec = {
  id: "krp-decision",
  tag: "8절 실험 기록",
  question: "이 순서를 언제 버리나?",
  scenes: [
    {
      label: "가설",
      title: "단계별 진단은 아직 제안 상태다",
      subtitle: "실측 결과 없음",
      diagram: { nodes: [deIdea, deKit], edges: [go("idea", "kit")], highlight: ["idea"] },
      takeaway: "**첫 실패 순서**는 proposed, 대상 환경 결과는 없다",
      narration: "첫 실패 순서는 proposed 상태다. 최소 도구는 kubectl, journalctl, crictl과 실제 client 요청이다.",
      mentions: ["첫 실패 순서", "proposed", "최소 도구"],
    },
    {
      label: "측정",
      title: "같은 고장을 넣고 세 가지를 비교한다",
      subtitle: "동일 장애 seed",
      diagram: { nodes: [deIdea, deKit, deMeas, N("undo", "되돌리기", "owner 하나씩", 1, 0)], edges: [go("idea", "kit"), go("kit", "meas"), go("idea", "undo")], highlight: ["meas", "undo"] },
      takeaway: "**측정**은 원인 도달 시간, **되돌리기**는 하나씩",
      narration: "측정 항목은 원인 도달 시간, 잘못 바꾼 객체 수, 복구 확인 시간이다. 되돌리기는 한 번에 owner 하나씩 한다.",
      mentions: ["측정", "되돌리기", "원인 도달 시간"],
    },
    {
      label: "뒤집기",
      title: "더 느리거나 증거를 못 보면 결정을 뒤집는다",
      subtitle: "뒤집는 조건",
      diagram: {
        nodes: [deIdea, deKit, deMeas, N("undo", "되돌리기", "owner 하나씩", 1, 0), N("flip", "뒤집는 조건", "느림·권한", 1, 2, "warn")],
        edges: [go("idea", "kit"), go("kit", "meas"), go("idea", "undo"), go("meas", "flip")],
        highlight: ["flip"],
      },
      takeaway: "**뒤집는 조건**이 오면 이 순서를 기본에서 내린다",
      narration: "반복 실험에서 더 느리거나, 권한 때문에 증거를 못 보거나, 관리형 cluster의 공식 경로가 더 정확하면 뒤집는 조건이 된다.",
      mentions: ["뒤집는 조건"],
    },
  ],
};
