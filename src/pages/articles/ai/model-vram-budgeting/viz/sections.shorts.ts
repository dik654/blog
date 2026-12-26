import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리의 작은 흐름 그림. 숫자는 그 절 본문의 값이다. */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
type Edge = NonNullable<ShortDiagram["edges"]>[number];
const E = (from: string, to: string, extra: Partial<Edge> = {}): Edge => ({ from, to, ...extra });
/** 상자와 선으로 한 장면 그림을 만든다. 점은 마지막 선을 따라 움직인다. */
function D(nodes: ShortNode[], edges: Edge[], highlight: string[]): ShortDiagram {
  const last = edges.at(-1);
  return { nodes, edges, highlight, pulses: last ? [{ from: last.from, to: last.to, kind: "payload" }] : [] };
}

export const CHOICES_SHORT: ShortExplainerSpec = {
  id: "vram-choices",
  tag: "세 결정",
  question: "바닥은 누가 정하나?",
  scenes: (() => {
    const w = (role: string, tone: ShortNode["tone"] = "base") => N("w", "weight", role, C[0], R[0], tone);
    const card = N("card", "48GiB 카드", "GPU 한 장", C[1], R[1], "store");
    const kv = (role: string, tone: ShortNode["tone"] = "base") => N("kv", "KV 262K", role, C[0], R[2], tone);
    return [
      {
        label: "상주",
        title: "weight 전체가 한꺼번에 올라가 있어야 한다",
        subtitle: "Model residency",
        diagram: D([w("28.75 GiB", "accent"), card], [E("w", "card")], ["w"]),
        takeaway: "혼합 FP8 **weight**는 **48GiB 카드**에 올라간다",
        narration: "request path가 도는 동안 weight 전체가 GPU에 있어야 한다. 혼합 FP8의 28.75 GiB는 48GiB 카드에 올라가지만 BF16 51.75 GiB는 못 올라간다.",
        mentions: ["weight", "48GiB 카드"],
      },
      {
        label: "전체 길이",
        title: "최대 길이를 넣으면 KV가 크게 는다",
        subtitle: "Full context",
        diagram: D([w("28.75 GiB"), card, kv("4개면 64 GiB", "warn")], [E("w", "card"), E("kv", "card")], ["kv"]),
        takeaway: "**KV 262K**를 4개 쓰면 카드 용량을 넘는다",
        narration: "262K에서 KV 262K는 하나에 16 GiB다. 동시 request 4개면 64 GiB라 weight를 더하기도 전에 48GiB 카드를 넘는다.",
        mentions: ["KV 262K", "weight", "48GiB 카드"],
      },
      {
        label: "cache 줄이기",
        title: "KV dtype을 낮추면 그 항이 절반이 된다",
        subtitle: "Cache optimization",
        diagram: D([w("28.75 GiB"), card, kv("16 GiB"), N("fp8", "FP8 KV", "8 GiB", C[1], R[2], "accent")], [E("w", "card"), E("kv", "fp8", { label: "½" })], ["fp8"]),
        takeaway: "**FP8 KV**는 262K에서 **8 GiB**다",
        narration: "KV 262K의 dtype을 BF16에서 FP8로 낮추면 토큰당 64 KiB가 32 KiB가 되어, FP8 KV는 16 GiB 대신 8 GiB다. 품질은 따로 검증해야 한다.",
        mentions: ["KV 262K", "FP8 KV", "8 GiB"],
      },
    ];
  })(),
};

export const MOE_SPLIT_SHORT: ShortExplainerSpec = {
  id: "vram-moe-split",
  tag: "MoE",
  question: "전체와 켜진 몫은?",
  scenes: (() => {
    const req = N("req", "token 하나", "router를 거침", C[0], R[0], "accent");
    const all = (role: string, tone: ShortNode["tone"] = "store") => N("all", "전체 expert", role, C[1], R[1], tone);
    const on = (role: string, tone: ShortNode["tone"] = "base") => N("on", "켜진 경로", role, C[1], R[2], tone);
    const run = (role: string, tone: ShortNode["tone"] = "base") => N("run", "요청 상태", role, C[0], R[2], tone);
    return [
      {
        label: "두 질문",
        title: "표기 하나에 두 질문이 겹쳐 있다",
        subtitle: "80B total · 3B active",
        diagram: D([req, all("80B 저장", "accent")], [E("req", "all")], ["all"]),
        takeaway: "**전체 expert**는 어디에 둘지를 묻는 값이다",
        narration: "80B total은 checkpoint의 전체 expert를 어떤 dtype으로 저장해 어느 device에 올릴지를 묻는 값이다.",
        mentions: ["전체 expert"],
      },
      {
        label: "켜진 몫",
        title: "token 하나는 일부 expert만 지난다",
        subtitle: "active parameter",
        diagram: D([req, all("80B 저장"), on("3B 계산", "accent")], [E("req", "all"), E("all", "on")], ["on"]),
        takeaway: "**켜진 경로**는 계산 크기의 힌트다",
        narration: "active 3B는 token 하나가 router를 거쳐 지나는 켜진 경로의 크기다. 그래도 전체 expert를 올려 둘 capacity는 줄지 않는다.",
        mentions: ["켜진 경로", "전체 expert", "token 하나"],
      },
      {
        label: "요청 상태",
        title: "길어지는 요청은 또 다른 몫을 만든다",
        subtitle: "KV와 workspace",
        diagram: D([req, all("80B 저장"), on("3B 계산"), run("KV·workspace", "warn")], [E("req", "all"), E("all", "on"), E("req", "run")], ["run"]),
        takeaway: "**요청 상태**는 expert 수와 별개로 는다",
        narration: "context가 길어지면 요청 상태인 KV·recurrent state·workspace가 함께 는다. 켜진 경로가 작다는 사실만으로는 이 몫이 보이지 않는다.",
        mentions: ["요청 상태", "켜진 경로"],
      },
    ];
  })(),
};

export const LOGS_SHORT: ShortExplainerSpec = {
  id: "vram-logs",
  tag: "기동 로그",
  question: "OOM 뒤 무엇을 보나?",
  scenes: (() => {
    const oom = N("oom", "OOM 발생", "마지막 오류", C[0], R[0], "warn");
    const id = (tone: ShortNode["tone"] = "base") => N("id", "모델 신원", "revision", C[1], R[1], tone);
    const geo = (tone: ShortNode["tone"] = "base") => N("geo", "모양 기록", "dtype·KV", C[1], R[2], tone);
    const rt = (tone: ShortNode["tone"] = "base") => N("rt", "실행 기록", "pool·peak", C[1], R[3], tone);
    const keep = N("keep", "원본 보관", "140줄+원본", C[0], R[3], "accent");
    return [
      {
        label: "오류만",
        title: "마지막 오류만 남으면 원인을 못 찾는다",
        subtitle: "upcast? fallback?",
        diagram: D([oom, N("q", "모름", "무엇이 잡았나", C[1], R[1], "muted")], [E("oom", "q", { dashed: true })], ["q"]),
        takeaway: "**OOM 발생** 뒤 마지막 줄만으로는 **모름**이 남는다",
        narration: "OOM 발생 뒤 model 이름과 마지막 오류만 있으면 dtype upcast나 KV pool이 얼마를 잡았는지는 모름으로 남는다.",
        mentions: ["OOM 발생", "모름"],
      },
      {
        label: "신원·모양",
        title: "무엇을 올렸는지부터 적어 둔다",
        subtitle: "첫째·둘째 기록",
        diagram: D([oom, id("accent"), geo("accent")], [E("oom", "id", { dashed: true }), E("id", "geo")], ["id", "geo"]),
        takeaway: "**모델 신원**과 **모양 기록**을 먼저 남긴다",
        narration: "모델 신원에는 model ID와 revision, 양자화 설정을 적고 모양 기록에는 dtype별 parameter 수와 KV 모양을 적는다.",
        mentions: ["모델 신원", "모양 기록"],
      },
      {
        label: "실행",
        title: "runtime이 잡은 공간과 peak를 적는다",
        subtitle: "셋째 기록",
        diagram: D([oom, id(), geo(), rt("accent")], [E("oom", "id", { dashed: true }), E("id", "geo"), E("geo", "rt")], ["rt"]),
        takeaway: "**실행 기록**의 peak와 논리 바닥을 견준다",
        narration: "실행 기록에는 KV pool, graph capture, fallback kernel, load 전후의 reserved와 peak를 적는다. 128K 논리 바닥과 warmup peak의 차이가 runtime overhead다.",
        mentions: ["실행 기록"],
      },
      {
        label: "보관",
        title: "요약과 원본을 함께 남기고 비밀은 지운다",
        subtitle: "넷째 기록",
        diagram: D([oom, id(), geo(), rt(), keep], [E("oom", "id", { dashed: true }), E("id", "geo"), E("geo", "rt"), E("rt", "keep")], ["keep"]),
        takeaway: "**원본 보관**은 지우기 규칙과 함께 정한다",
        narration: "첫 140줄 요약과 원본 stdout·stderr를 원본 보관하되 rotation·기한·secret 제거 규칙을 함께 정한다. token이나 prompt 비밀은 남기지 않는다.",
        mentions: ["원본 보관"],
      },
    ];
  })(),
};
