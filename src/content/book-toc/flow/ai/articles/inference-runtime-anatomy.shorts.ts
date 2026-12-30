import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 글 머리 큰 그림: ai/inference-runtime-anatomy (2권 1부 4장 "실행 준비" 칸의 확대, 원점 (222, 25)).
// 장면 1 process-anatomy, 장면 2 loading, 장면 3 memory-plan, 장면 4 startup-procedure, 장면 5 warmup, 장면 6 backend.
// 주인공은 요청을 받을 "런타임"(분홍 원, C0·R0)이고, 70B FP16·TP 8·80 GB 숫자는 모두 본문의 설명용 가정 값이다.
const ZOOM = { path: ["2권 추론", "서버 한 대", "실행 준비"], origin: { x: 222, y: 25 } } as const;

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, label, role, x: C[col], y: R[row], tone });
const REQ = (role: string): ShortNode => N("req", "런타임", role, 0, 0, "accent");
const API = N("api", "API 서버", "토큰화·전송", 1, 0);
const CORE = (tone: ShortNode["tone"] = "base"): ShortNode => N("core", "EngineCore", "워커를 지휘", 1, 1, tone);
const CKPT = N("ckpt", "체크포인트", "140 GB", 0, 1);
const GPU = (role = "가중치 17.5 GB"): ShortNode => N("gpu", "GPU 한 장", role, 0, 2);
const PEAK = N("peak", "실행 최고치", "4.5+1 GB", 0, 3);
const KV = N("kv", "KV 몫", "72 중 49 GB", 1, 3, "store");
const GRAPH = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => N("graph", "CUDA 그래프", role, 1, 2, tone);
const BACKEND = N("backend", "백엔드", "커널 고르기", 0, 1, "accent");

const SPLIT: NonNullable<ShortDiagram["edges"]> = [{ from: "api", to: "core", label: "ZMQ" }];
const LOAD = [...SPLIT, { from: "core", to: "ckpt" }, { from: "ckpt", to: "gpu" }];
const PLAN = [...LOAD, { from: "gpu", to: "peak" }, { from: "peak", to: "kv" }];
const FIXED = [...PLAN, { from: "kv", to: "graph" }];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-runtime",
  tag: "4.1 실행 준비",
  question: "첫 요청 전에 뭘 준비할까?",
  scenes: [
    {
      label: "분리", title: "요청이 오기 전에 프로세스를 먼저 나눈다",
      subtitle: "API 서버와 EngineCore",
      diagram: { nodes: [REQ("요청 도착 전"), API, CORE("accent")], edges: SPLIT, highlight: ["api", "core"], zoom: ZOOM },
      takeaway: "**API 서버**와 **EngineCore**는 서로 다른 프로세스다",
      narration: "첫 요청이 오기 전에 런타임은 프로세스부터 나눈다. API 서버가 토큰화와 전송을 맡고, EngineCore는 스케줄러와 KV 상태를 쥔다. 둘은 ZMQ로 이어지고 EngineCore 아래에 GPU마다 워커가 하나씩 붙는다.",
      mentions: ["런타임", "API 서버", "EngineCore", "ZMQ"],
    },
    {
      label: "적재", title: "140 GB를 GPU 8장에 나누면 장당 17.5 GB다",
      subtitle: "70B FP16 · TP 8을 가정",
      diagram: {
        nodes: [REQ("요청 도착 전"), API, CORE(), CKPT, GPU()], edges: LOAD,
        pulses: [{ from: "ckpt", to: "gpu", kind: "payload" }], highlight: ["ckpt", "gpu"], zoom: ZOOM,
      },
      takeaway: "**GPU 한 장**에 남는 가중치는 **17.5 GB**다",
      narration: "체크포인트 140 GB를 여덟으로 고르게 나누면 GPU 한 장의 몫은 17.5 GB다. 파일을 rank별로 미리 나눠 둔 로컬 디스크에서 2 GB/s로 읽으면 8.75초, 공유 경로 하나를 지나면 140 GB를 읽는 70초가 하한이다.",
      mentions: ["체크포인트", "GPU 한 장", "17.5 GB"],
    },
    {
      label: "예산", title: "72 GB에서 빼고 남은 49 GB가 KV 몫이다",
      subtitle: "80 GB GPU, 사용 비율 0.9",
      diagram: {
        nodes: [REQ("요청 도착 전"), API, CORE(), CKPT, GPU(), PEAK, KV], edges: PLAN,
        pulses: [{ from: "gpu", to: "peak", kind: "payload" }, { from: "peak", to: "kv", kind: "payload" }],
        highlight: ["peak", "kv"], zoom: ZOOM,
      },
      takeaway: "예산 72 GB에서 빼고 남는 **KV 몫**은 49 GB다",
      narration: "80 GB에 0.9를 곱한 72 GB가 예산이다. 가중치 17.5 GB, 실행 최고치 4.5 GB, 그래프 1 GB를 빼면 KV 몫 49 GB가 남는다. token 하나에 40 KB라면 약 120만 token이 들어간다.",
      mentions: ["실행 최고치", "KV 몫"],
    },
    {
      label: "순서", title: "자리의 주소를 먼저 잡고 그래프를 기록한다",
      subtitle: "고정 KV pool의 준비 순서",
      diagram: {
        nodes: [REQ("요청 도착 전"), API, CORE(), CKPT, GPU(), PEAK, KV, GRAPH("주소 뒤 기록", "accent")], edges: FIXED,
        pulses: [{ from: "kv", to: "graph", kind: "request" }], highlight: ["graph"], zoom: ZOOM,
      },
      takeaway: "**KV 몫**의 주소가 정해진 뒤에 **CUDA 그래프**를 뜬다",
      narration: "가중치를 올리고 실행 최고치를 잰 다음 KV 몫을 잡는다. CUDA 그래프를 다시 재생하려면 주소가 그대로여야 하므로 그 뒤에 기록한다. 설명용 고정 pool의 순서이고, extensible KV 모드는 warmup 뒤에 cache 크기를 정한다.",
      mentions: ["CUDA 그래프", "KV 몫", "실행 최고치"],
    },
    {
      label: "예열", title: "처음 겪을 일을 미리 겪고 나서 ready를 낸다",
      subtitle: "warmup 뒤에 요청을 받는다",
      diagram: {
        nodes: [REQ("ready 뒤 처리"), API, CORE(), CKPT, GPU(), PEAK, KV, GRAPH("미리 실행")], edges: [{ from: "req", to: "api" }, ...FIXED],
        pulses: [{ from: "req", to: "api", kind: "request" }], highlight: ["graph"], zoom: ZOOM,
      },
      takeaway: "**런타임**이 미리 준비하면 **ready** 뒤 첫 요청의 부담이 줄어든다",
      narration: "선택한 shape를 가짜 입력으로 실행해 kernel 적재와 compile, CUDA 그래프 기록을 앞당긴다. 런타임이 이 준비를 마치고 ready를 알리면 첫 요청을 처리할 때 준비 비용이 줄어든다. 입력 길이와 대기열에 따른 지연 차이는 그대로 남는다.",
      mentions: ["CUDA 그래프", "ready", "런타임"],
    },
    {
      label: "백엔드", title: "같은 모델 코드가 GPU에 맞는 커널을 고른다",
      subtitle: "backend와 호환 층",
      diagram: {
        nodes: [REQ("ready 뒤 처리"), API, CORE(), BACKEND, GPU(), PEAK, KV, GRAPH("미리 실행")],
        edges: [{ from: "req", to: "api" }, ...SPLIT, { from: "core", to: "backend" }, { from: "backend", to: "gpu" }, { from: "gpu", to: "peak" }, { from: "peak", to: "kv" }, { from: "kv", to: "graph" }],
        pulses: [{ from: "backend", to: "gpu", kind: "request" }], highlight: ["backend"], zoom: ZOOM,
      },
      takeaway: "**백엔드**가 바뀌면 **KV 몫**도 다시 재야 한다",
      narration: "백엔드는 같은 모델 정의를 CUDA, ROCm, CPU 같은 하드웨어에서 돌리는 층이고, dtype과 head 크기에 맞는 커널을 고른다. 메모리 계획이 백엔드마다 다르니 한 곳에서 잰 KV 몫을 옮겨 적지 않는다.",
      mentions: ["백엔드", "KV 몫"],
    },
  ],
};
