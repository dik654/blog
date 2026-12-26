import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림. ROOFLINE = #roofline, KERNEL = #kernel, RUNTIME = #runtime, MEASUREMENT = #measurement.
 * 숫자는 본문에 있는 설명용 가정·계산 예만 쓴다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const S = (label: string, title: string, subtitle: string, nodes: ShortNode[], from: string, to: string, highlight: string[], takeaway: string, narration: string, mentions: string[]): ShortScene => ({
  label,
  title,
  subtitle,
  diagram: { nodes, edges: [{ from, to }], pulses: [{ from, to, kind: "payload" }], highlight },
  takeaway,
  narration,
  mentions,
});

const W = (tone: Tone = "store"): ShortNode => N("w", "weight", "6.65GB 가정", 0, 0, tone);
const BW = (role: string, tone: Tone = "base"): ShortNode => N("bw", "HBM 통로", role, 1, 0, tone);

export const ROOFLINE_HEAD_SHORT: ShortExplainerSpec = {
  id: "moe-head-roofline",
  tag: "이동 시간",
  question: "옮기는 데만 얼마?",
  scenes: [
    S("옮길 양", "token step마다 6.65GB를 옮긴다", "TP8, rank당 가정",
      [W(), N("bw", "HBM 통로", "초당 옮김", 1, 2)], "w", "bw", ["w"],
      "**weight**를 **HBM 통로**로 옮긴다",
      "rank 하나가 token step 한 번에 읽는 weight를 6.65GB로 가정한다. 이만큼이 HBM 통로를 지나야 한다.", ["weight", "HBM 통로"]),
    S("나누기", "양을 대역폭으로 나눈다", "8TB/s와 그 60%",
      [W("muted"), BW("8 또는 4.8TB/s", "accent"), N("t1", "0.83ms", "8TB/s 하한", 0, 1, "accent"), N("t2", "1.39ms", "4.8TB/s 하한", 1, 1, "accent")], "bw", "t1", ["t1", "t2"],
      "HBM 항은 **0.83ms** 또는 **1.39ms**다",
      "6.65GB를 8TB/s로 나누면 0.83ms, 60%인 4.8TB/s로 나누면 1.39ms다. 둘 다 가정에서 나온 계산이다.", ["0.83ms", "1.39ms"]),
    S("남는 것", "나머지 시간은 따로 더해진다", "하한일 뿐이다",
      [N("t1", "0.83ms", "HBM 항만", 0, 1, "muted"), N("t2", "1.39ms", "HBM 항만", 1, 1, "muted"), N("rest", "다른 시간", "통신·launch", 0, 2, "warn"), N("real", "forward", "재야 안다", 1, 2, "store")], "rest", "real", ["rest"],
      "**다른 시간**이 더해져 **forward**가 된다",
      "collective, attention, routing, launch, sampling, synchronization 같은 다른 시간은 이 값에 없다. forward 전체는 재야 안다.", ["다른 시간", "forward"]),
  ],
};

const FW = (tone: Tone = "base"): ShortNode => N("fw", "forward", "직렬 구간", 0, 0, tone);

export const KERNEL_HEAD_SHORT: ShortExplainerSpec = {
  id: "moe-head-kernel",
  tag: "kernel 셋",
  question: "어느 대기를 줄이나?",
  scenes: [
    S("병렬성", "작은 GEMM은 SM이 논다", "1 · Split-K",
      [FW(), N("sk", "Split-K", "K축을 나눔", 0, 1, "accent")], "fw", "sk", ["sk"],
      "**Split-K**는 놀던 SM을 깨운다",
      "forward 안의 작은 GEMM은 출력 tile이 적어 SM이 논다. Split-K는 K축을 나눠 일하는 SM을 늘리고 reduction 비용을 낸다.", ["forward", "Split-K"]),
    S("겹치기", "누산 결과를 TMEM에 둔다", "2 · tcgen05",
      [FW("muted"), N("sk", "Split-K", "병렬성", 0, 1, "muted"), N("tm", "TMEM", "단계를 겹침", 0, 2, "accent")], "sk", "tm", ["tm"],
      "**TMEM**은 load·MMA·epilogue를 겹칠 여지를 준다",
      "TMEM에 누산 결과를 두면 load·MMA·epilogue를 겹칠 여지가 생긴다. barrier 설계는 직접 해야 한다.", ["TMEM"]),
    S("합치기", "양자화와 GEMM을 잇는다", "3 · PQ-GEMM",
      [FW("muted"), N("sk", "Split-K", "병렬성", 0, 1, "muted"), N("tm", "TMEM", "겹침", 0, 2, "muted"), N("pq", "PQ-GEMM", "HBM 왕복 감소", 0, 3, "accent"), N("m", "재서 판정", "전후 비교", 1, 3, "store")], "tm", "pq", ["pq", "m"],
      "**PQ-GEMM**의 이득은 **재서 판정**한다",
      "PQ-GEMM은 중간 activation의 HBM 왕복과 launch를 줄이려 한다. 빨라지는지는 같은 shape로 재서 판정한다.", ["PQ-GEMM", "재서 판정"]),
  ],
};

const KN = (role: string, tone: Tone): ShortNode => N("kn", "kernel 몫", role, 0, 0, tone);
const RS = (role: string, tone: Tone): ShortNode => N("rs", "나머지 몫", role, 1, 0, tone);

export const RUNTIME_HEAD_SHORT: ShortExplainerSpec = {
  id: "moe-head-runtime",
  tag: "다음 병목",
  question: "빨라진 뒤엔?",
  scenes: [
    S("나누기", "forward를 두 몫으로 나눈다", "0.4와 0.6 (계산 예)",
      [KN("0.4", "accent"), N("rs", "나머지 몫", "0.6", 1, 2)], "kn", "rs", ["kn"],
      "가속은 **kernel 몫**에만 닿는다",
      "전체를 1로 놓고 가속할 kernel 몫이 0.4, 그대로인 나머지 몫이 0.6이라고 하자.", ["kernel 몫", "나머지 몫"]),
    S("가속", "4배 빨라도 전체는 1.43배", "0.6 + 0.1",
      [KN("0.4 → 0.1", "muted"), RS("0.6 그대로", "warn"), N("sp", "1.43배", "전체 speedup", 1, 1, "store")], "rs", "sp", ["sp", "rs"],
      "**나머지 몫**이 남아 **1.43배**에 그친다",
      "kernel 몫을 4배 빠르게 해도 나머지 몫 0.6이 남아 전체는 1.43배다. 이제 병목은 그쪽이다.", ["나머지 몫", "1.43배"]),
    S("손보기", "runtime에서 흔히 손보는 지점", "항목별 on/off 기록",
      [KN("0.1", "muted"), RS("다음 병목", "warn"), N("gr", "CUDA Graph", "launch 감소", 0, 2, "accent"), N("sy", "sync 제거", "CPU 왕복 감소", 1, 2, "accent")], "rs", "gr", ["gr", "sy"],
      "**CUDA Graph**와 **sync 제거**처럼 항목별로 잰다",
      "CUDA Graph, sync 제거, fusion 같은 patch를 하나씩 켜고 끄며 다시 잰다. patch 수는 성능 지표가 아니다.", ["CUDA Graph", "sync 제거"]),
  ],
};

export const MEASUREMENT_HEAD_SHORT: ShortExplainerSpec = {
  id: "moe-head-measure",
  tag: "수치 읽기",
  question: "같은 줄에 놓을까?",
  scenes: [
    S("세 단위", "µs, TB/s, tok/s는 층이 다르다", "관측 범위가 다르다",
      [N("us", "µs", "op 하나", 0, 0, "accent"), N("tb", "TB/s", "memory 통로", 0, 1, "accent")], "us", "tb", ["us", "tb"],
      "**µs**는 op 하나, **TB/s**는 통로 하나다",
      "µs는 kernel 하나의 시간이고 TB/s는 한 memory path의 전송률이다.", ["µs", "TB/s"]),
    S("처리량", "tok/s는 serving loop 전체다", "조건을 함께 적는다",
      [N("us", "µs", "op 하나", 0, 0, "muted"), N("tb", "TB/s", "memory 통로", 0, 1, "muted"), N("tk", "tok/s", "loop 전체", 0, 2, "store"), N("cond", "조건", "길이·품질", 1, 2, "warn")], "cond", "tk", ["tk", "cond"],
      "**tok/s**에는 **조건**을 붙인다",
      "tok/s는 serving loop 전체의 값이라 prompt와 output 길이, concurrency, 품질 설정을 조건으로 적는다.", ["tok/s", "조건"]),
    S("출처", "누가 어떻게 쟀는지 가른다", "재현·계산·보고",
      [N("tk", "tok/s", "loop 전체", 0, 2, "muted"), N("cond", "조건", "길이·품질", 1, 2, "muted"), N("src", "출처", "재현·계산·보고", 1, 3, "accent")], "cond", "src", ["src"],
      "**출처**를 섞으면 근거의 강도가 사라진다",
      "직접 재현한 값, 공식 문서로 계산한 값, 남이 보고한 값의 출처를 가른다. 6.65GB는 설명용 가정이다.", ["출처"]),
  ],
};
