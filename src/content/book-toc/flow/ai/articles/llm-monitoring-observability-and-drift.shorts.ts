import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 장면 1 problem, 장면 2 monitoring-layers, 장면 3 drift-taxonomy, 장면 4 trace-tree, 장면 5 token-latency-breakdown,
// 장면 6 gpu-queue-monitoring, 장면 7 error-sampling-debugging
/**
 * 글 머리 큰 그림: ai/llm-monitoring-observability-and-drift (4권 13장 13.3).
 * 질문 하나: 느려진 요청의 원인을 어디서 찾을까?
 * 구체물: 요청 하나(글의 1,680ms 요청, 마지막 generation 900ms). 장 그림과 같은 분홍 원·C0·R0이다.
 * 장 그림의 칸 "운영 관측"(C0·R1)을 확대한 것이라 zoom.origin이 그 칸 가운데(66, 99)다.
 */
const ZOOM = { path: ["4권 만들기", "호출 운영", "운영 관측"], origin: { x: 66, y: 173 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string): ShortNode => N("req", "요청 하나", role, C[0], R[0], "accent");
const D = (d: ShortDiagram): ShortDiagram => ({ ...d, zoom: ZOOM });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-llm-monitor",
  tag: "13.3 운영 관측",
  question: "어디서 느려졌을까?",
  scenes: [
    {
      label: "네 구간",
      title: "1,680ms 중 마지막 생성이 900ms다",
      subtitle: "80·220·480·900ms",
      diagram: D({
        nodes: [REQ("1,680ms"), N("span", "앞 세 구간", "80·220·480ms", C[0], R[1]), N("last", "마지막 생성", "900ms", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "span" }, { from: "span", to: "last" }],
        pulses: [{ from: "span", to: "last", kind: "request" }],
        highlight: ["span", "last"],
      }),
      takeaway: "**마지막 생성**이 전체의 절반보다 길다",
      narration: "요청 하나에서 앞 세 구간은 검색 80ms, 첫 생성 220ms, 도구 480ms다. 마지막 생성 900ms까지 합하면 1,680ms다. 가장 긴 마지막 생성부터 조사한다.",
      mentions: ["요청 하나", "앞 세 구간", "마지막 생성"],
    },
    {
      label: "네 층",
      title: "같은 느림도 층마다 원인이 다르다",
      subtitle: "model·system·input·output",
      diagram: D({
        nodes: [REQ("p95 증가"), N("sys", "system 층", "GPU·queue", C[0], R[1], "accent"), N("in", "input 층", "prompt 길이", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "sys" }, { from: "req", to: "in" }],
        highlight: ["sys", "in"],
      }),
      takeaway: "**system 층**과 **input 층**은 고치는 법이 다르다",
      narration: "요청 하나가 느려진 증상은 같아도 system 층은 GPU와 queue를, input 층은 prompt 길이 분포를 본다. model과 output 층은 답의 품질과 분포를 맡는다.",
      mentions: ["system 층", "input 층", "요청 하나"],
    },
    {
      label: "drift",
      title: "입력, 관계, 결과 중 무엇이 변했나",
      subtitle: "data·concept·performance",
      diagram: D({
        nodes: [REQ("시간이 지남"), N("data", "data drift", "P(X) 변화", C[0], R[1]), N("con", "concept drift", "P(y|X) 변화", C[1], R[1], "accent"), N("perf", "성능 저하", "지표 하락", C[0], R[2], "warn")],
        edges: [{ from: "req", to: "data" }, { from: "req", to: "con" }, { from: "data", to: "perf" }],
        highlight: ["data", "con", "perf"],
      }),
      takeaway: "**data drift**가 있어도 **성능 저하**는 아닐 수 있다",
      narration: "요청 분포가 바뀌면 data drift, 같은 질문에 맞는 답이 바뀌면 concept drift다. 측정 지표가 떨어지는 성능 저하는 따로 재야 한다.",
      mentions: ["data drift", "concept drift", "성능 저하"],
    },
    {
      label: "trace",
      title: "한 요청은 겹겹의 span tree로 남는다",
      subtitle: "trace id와 parent id",
      diagram: D({
        nodes: [REQ("trace id"), N("root", "request span", "전체 구간", C[0], R[1], "store"), N("kid", "자식 span", "검색·생성·도구", C[0], R[2], "accent")],
        edges: [{ from: "req", to: "root" }, { from: "root", to: "kid" }],
        pulses: [{ from: "root", to: "kid", kind: "request" }],
        highlight: ["root", "kid"],
      }),
      takeaway: "**자식 span**이 있어야 원인 구간이 보인다",
      narration: "요청 하나를 request span으로 감싸고 검색, 생성, 도구 호출을 자식 span으로 매단다. 같은 trace id를 함께 쓰므로 어디에 시간을 썼는지 좁혀진다.",
      mentions: ["request span", "자식 span", "요청 하나"],
    },
    {
      label: "토큰·시간",
      title: "96 token을 0.9초에 만들어 약 107/s다",
      subtitle: "model 시계와 앱 시계",
      diagram: D({
        nodes: [REQ("96 token"), N("root", "request span", "전체 구간", C[0], R[1], "store"), N("kid", "자식 span", "검색·생성·도구", C[0], R[2]), N("tps", "token 처리율", "107 token/s", C[1], R[2], "accent")],
        edges: [{ from: "req", to: "root" }, { from: "root", to: "kid" }, { from: "kid", to: "tps" }],
        highlight: ["tps"],
      }),
      takeaway: "**token 처리율**은 생성 구간 시간으로 나눈다",
      narration: "output token 96개를 0.9초에 만들면 token 처리율은 약 107 token/s다. TTFT와 queue를 어느 시계에 넣느냐에 따라 같은 요청도 다른 숫자가 나온다.",
      mentions: ["token 처리율"],
    },
    {
      label: "자원·대기",
      title: "활용률이 낮아도 메모리는 찰 수 있다",
      subtitle: "depth와 time을 함께 본다",
      diagram: D({
        nodes: [REQ("generation 중"), N("gpu", "GPU 신호", "활용률·메모리", C[1], R[0], "accent"), N("q", "queue 신호", "수와 시간", C[1], R[1], "accent"), N("root", "request span", "전체 구간", C[0], R[1], "store")],
        edges: [{ from: "req", to: "gpu" }, { from: "req", to: "root" }, { from: "root", to: "q" }],
        highlight: ["gpu", "q"],
      }),
      takeaway: "**queue 신호**는 대기 수와 대기 시간 둘이다",
      narration: "GPU 신호는 연산 시간 비율과 점유 메모리를 잰다. queue 신호는 기다리는 수와 기다린 시간이며, 수가 늘어도 처리도 빨라지면 시간은 그대로일 수 있다.",
      mentions: ["GPU 신호", "queue 신호"],
    },
    {
      label: "표본·분류",
      title: "드문 실패는 5% 표본에 대부분 안 걸린다",
      subtitle: "실패 0.1%, 2,000건",
      diagram: D({
        nodes: [REQ("2,000건 중"), N("root", "request span", "전체 구간", C[0], R[1], "store"), N("smp", "표본 저장", "5%만 전체", C[1], R[1], "warn"), N("cls", "실패 분류", "원인 범주", C[1], R[2], "accent")],
        edges: [{ from: "req", to: "root" }, { from: "root", to: "smp" }, { from: "smp", to: "cls" }],
        highlight: ["smp", "cls"],
      }),
      takeaway: "**표본 저장**만으론 놓치니 실패는 강제 저장",
      narration: "request span을 5%만 표본 저장하면 0.1% 실패를 2,000건에서 못 볼 확률이 약 90%다. 실패 분류로 좁힌 뒤 error는 100% 저장해 열어 본다.",
      mentions: ["표본 저장", "실패 분류", "request span"],
    },
  ],
};
