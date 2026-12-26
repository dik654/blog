import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/serving-benchmark-methodology의 절 머리 흐름 그림. 절 안의 기존 그림이 절 전체를 보이지 않는 절에만 둔다
 * (protocol과 load는 기존 그림을 절 머리로 올렸다). 구체물은 글 머리 그림과 같은 요청 하나다.
 * 숫자는 모두 해당 절 본문의 설명용 가정이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const Q = (role: string): ShortNode => N("req", "요청 하나", role, C[0], R[0], "accent");

/* problem */
const server = N("srv", "같은 서버", "모델·GPU 동일", C[1], R[0]);
const sent = N("sent", "길이·속도", "어떻게 보냈나", C[0], R[1]);
const warm = N("warm", "준비 시간", "표본에 넣었나", C[1], R[1]);
const queue = N("queue", "늘는 대기열", "그 구간도 셌나", C[0], R[2]);
const unknown = N("res", "결과", "아직 모름", C[1], R[2], "muted");

export const SBM_PROBLEM: ShortExplainerSpec = {
  id: "sbm-problem",
  tag: "1절 측정 조건",
  question: "왜 숫자가 다를까?",
  scenes: [
    {
      label: "같은 구성",
      title: "모델과 GPU가 같아도 숫자는 안 정해진다",
      subtitle: "이름만 적으면 모자란다",
      diagram: { nodes: [Q("서버로 보냄"), server, unknown], edges: [{ from: "req", to: "srv" }], pulses: [{ from: "req", to: "srv", kind: "request" }] },
      takeaway: "**같은 서버**만으로는 성능이 정해지지 않는다",
      narration: "요청 하나를 같은 서버에 보낸다. 모델과 GPU 이름이 같아도 어떤 조건으로 재느냐에 따라 숫자가 달라진다.",
      mentions: ["요청 하나", "같은 서버"],
    },
    {
      label: "세 조건",
      title: "보낸 방식과 센 구간이 갈린다",
      subtitle: "길이·속도, 준비, 대기열",
      diagram: { nodes: [Q("서버로 보냄"), server, sent, warm, unknown], edges: [{ from: "req", to: "srv" }, { from: "req", to: "sent" }], pulses: [{ from: "req", to: "sent", kind: "request" }], highlight: ["sent", "warm"] },
      takeaway: "**길이·속도**와 **준비 시간**부터 정해야 한다",
      narration: "길이·속도는 얼마나 긴 요청을 얼마나 빠르게 보냈는지다. 준비 시간은 첫 요청의 준비를 표본에 넣었는지를 묻는다.",
      mentions: ["길이·속도", "준비 시간"],
    },
    {
      label: "결과",
      title: "처리량도 꼬리 지연도 달라진다",
      subtitle: "그래서 조건을 먼저 고정한다",
      diagram: { nodes: [Q("조건에 묶임"), server, sent, warm, queue, N("res", "결과", "처리량·꼬리 지연", C[1], R[2], "accent")], edges: [{ from: "req", to: "sent" }, { from: "sent", to: "queue" }, { from: "queue", to: "res" }], pulses: [{ from: "queue", to: "res", kind: "payload" }], highlight: ["queue", "res"] },
      takeaway: "**늘는 대기열**까지 셌는지도 **결과**를 바꾼다",
      narration: "늘는 대기열의 구간까지 셌는지에 따라서도 결과는 달라진다. 그래서 이 글은 조건을 먼저 고정하고 낮은 도착률부터 잰다.",
      mentions: ["늘는 대기열", "결과"],
    },
  ],
};

/* taxonomy */
const micro = N("micro", "커널 하나", "1.8 ms", C[1], R[1]);
const macro = N("macro", "엔진 전체", "1,000개 일괄", C[1], R[2]);
const e2e = N("e2e", "종단 간", "TTFT·ITL", C[0], R[2]);
const fixed = N("syn", "고정 입력", "1,024·128", C[0], R[3], "muted");
const real = N("rep", "실제 분포", "200~8,000", C[1], R[3], "accent");
const scopeEdges = [{ from: "micro", to: "macro" }, { from: "macro", to: "e2e" }];

export const SBM_SCOPE: ShortExplainerSpec = {
  id: "sbm-scope",
  tag: "2절 범위와 입력",
  question: "어디까지 잴까?",
  scenes: [
    {
      label: "커널",
      title: "부품 하나만 떼어 잰다",
      subtitle: "microbenchmark",
      diagram: { nodes: [Q("한 걸음 계산"), micro], edges: [{ from: "req", to: "micro" }], pulses: [{ from: "req", to: "micro", kind: "request" }] },
      takeaway: "**커널 하나**의 시간으로는 병목만 가린다",
      narration: "요청 하나가 거치는 계산 중 커널 하나만 떼어 잰다. 예에서는 1.8 ms이고 scheduler와 network는 들어 있지 않다.",
      mentions: ["요청 하나", "커널 하나"],
    },
    {
      label: "엔진",
      title: "엔진 전체를 한 process에서 돌린다",
      subtitle: "macrobenchmark",
      diagram: { nodes: [Q("한꺼번에 투입"), micro, macro], edges: [scopeEdges[0]], highlight: ["macro"] },
      takeaway: "**엔진 전체**의 tokens/s는 상한에 가깝다",
      narration: "엔진 전체에 요청 1,000개를 한꺼번에 넣고 끝날 때까지의 tokens/s를 잰다. network와 도착 간격은 빠져 있다.",
      mentions: ["엔진 전체"],
    },
    {
      label: "종단 간",
      title: "클라이언트가 보고 받는 경로를 잰다",
      subtitle: "사용자에게 약속할 층",
      diagram: { nodes: [Q("HTTP로 보냄"), micro, macro, e2e], edges: scopeEdges, pulses: [{ from: "macro", to: "e2e", kind: "request" }], highlight: ["e2e"] },
      takeaway: "SLO는 **종단 간** 층에서 검증한다",
      narration: "종단 간 측정은 HTTP 요청부터 스트리밍 응답까지를 클라이언트 시각으로 잰다. TTFT·ITL이 여기서 나온다.",
      mentions: ["종단 간", "TTFT·ITL"],
    },
    {
      label: "입력",
      title: "넣는 입력의 분포도 따로 정한다",
      subtitle: "synthetic과 representative",
      diagram: { nodes: [Q("길이를 가짐"), micro, macro, e2e, fixed, real], edges: [...scopeEdges, { from: "e2e", to: "syn" }], highlight: ["syn", "rep"] },
      takeaway: "**고정 입력** 결과는 **실제 분포**를 대표하지 못한다",
      narration: "고정 입력은 1,024와 128로 길이가 같지만 운영의 실제 분포는 200에서 8,000 token까지 퍼질 수 있다. 분포가 다르면 직접 비교하지 않는다.",
      mentions: ["고정 입력", "실제 분포"],
    },
  ],
};

/* reproducibility */
const cond = N("cond", "실행 조건", "분포·seed", C[1], R[1]);
const sweep = N("sweep", "도착률 올림", "1,2,4…9.5", C[1], R[2]);
const pass = N("pass", "SLO 통과", "마지막 λ_max", C[0], R[2]);
const base = N("base", "기준 결과", "조건째 저장", C[0], R[3], "store");

export const SBM_REPRO: ShortExplainerSpec = {
  id: "sbm-repro",
  tag: "5절 기준 결과",
  question: "다시 나올 숫자인가?",
  scenes: [
    {
      label: "조건",
      title: "결과보다 조건을 먼저 적는다",
      subtitle: "층·도구·분포·seed·engine",
      diagram: { nodes: [Q("같은 순서"), cond], edges: [{ from: "req", to: "cond" }], pulses: [{ from: "req", to: "cond", kind: "request" }] },
      takeaway: "**실행 조건**이 없으면 noise를 못 가린다",
      narration: "요청 하나까지 같은 순서로 다시 만들 수 있게 실행 조건을 적는다. 모델과 GPU 이름만으로는 절반도 안 된다.",
      mentions: ["요청 하나", "실행 조건"],
    },
    {
      label: "올리기",
      title: "낮은 도착률부터 반복해서 잰다",
      subtitle: "점마다 평균과 표준편차",
      diagram: { nodes: [Q("같은 순서"), cond, sweep], edges: [{ from: "cond", to: "sweep" }], pulses: [{ from: "cond", to: "sweep", kind: "request" }], highlight: ["sweep"] },
      takeaway: "**도착률 올림** 한 점마다 R회 반복한다",
      narration: "도착률 올림은 1, 2, 4, 6, 8, 9, 9.5 req/s 같은 후보를 차례로 잰다. 점마다 분산이 붙어야 다음 점과 비교된다.",
      mentions: ["도착률 올림"],
    },
    {
      label: "경계",
      title: "약속을 지킨 마지막 도착률을 고른다",
      subtitle: "평균만 보지 않는다",
      diagram: { nodes: [Q("같은 순서"), cond, sweep, pass], edges: [{ from: "cond", to: "sweep" }, { from: "sweep", to: "pass" }], pulses: [{ from: "sweep", to: "pass", kind: "payload" }], highlight: ["pass"] },
      takeaway: "**SLO 통과**를 지킨 가장 큰 λ가 λ_max다",
      narration: "대기열이 안정되고 미리 정한 SLO 통과 기준을 만족한 점 가운데 가장 큰 도착률이 λ_max다.",
      mentions: ["SLO 통과", "λ_max"],
    },
    {
      label: "기준",
      title: "결과는 조건과 한 묶음으로 남긴다",
      subtitle: "이후 변경은 같은 조건으로",
      diagram: { nodes: [Q("같은 순서"), cond, sweep, pass, base], edges: [{ from: "cond", to: "sweep" }, { from: "sweep", to: "pass" }, { from: "pass", to: "base" }], pulses: [{ from: "pass", to: "base", kind: "payload" }], highlight: ["base"] },
      takeaway: "**기준 결과**가 있어야 12 % 상승을 판정한다",
      narration: "기준 결과는 조건째 저장한다. kernel이나 engine을 바꾼 뒤에는 같은 조건으로 다시 재어 차이를 분산에 견준다.",
      mentions: ["기준 결과"],
    },
  ],
};
