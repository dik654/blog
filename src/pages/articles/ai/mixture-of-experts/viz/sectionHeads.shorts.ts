import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 4개(overview를 뺀 본문 절 전부, overview는 DenseVsMoeViz가 h2 바로 아래에 있다).
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 → …)에 상자를 하나씩 더해 가는 형식이다. 장면 하나가 앞 장면에 상자 2개를 더한다.
 * 값은 모두 본문에 있는 것이다: logit 1.6·0.4·1.2·−2.0, softmax 0.50·0.15·0.34·0.01, 선택 E₁·E₃과 다시 정규화한 0.60·0.40,
 * 토큰 8개·Top-2의 assignment 16개와 균등 목표 4, 최대 load 7(1.75배), m=128·k=2·n=8의 buffer 40·load 46·overflow 6,
 * shared 10B·expert당 2B·n=16·k=2의 dense 12B·총 42B·활성 14B, payload 약 64 MiB, 2017·2020·2021·2024·2026 계보.
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
] as const;

type Item = readonly [label: string, role: string, tone?: ShortNode["tone"]];
/** [상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[], splitBatches = false): Omit<ShortExplainerSpec, "id"> {
  let before = 0;
  return {
    tag,
    question,
    scenes: beats.map(([use, label, title, subtitle, takeaway, narration]) => {
      const nodes: ShortNode[] = items.slice(0, use).map(([l, role, tone], i) => ({
        id: `n${i}`,
        label: l,
        role,
        x: SLOTS[i].x,
        y: SLOTS[i].y,
        tone: tone ?? (i === use - 1 ? "accent" : "base"),
      }));
      const diagram: ShortDiagram = {
        nodes,
        edges: nodes.slice(1)
          .map((_, i) => ({ from: "n" + i, to: "n" + (i + 1) }))
          .filter((edge) => !splitBatches || edge.to !== "n4"),
        pulses: splitBatches && use === 5
          ? [{ from: "n2", to: "n3", kind: "payload" }]
          : [{ from: "n" + (use - 2), to: "n" + (use - 1), kind: "payload" }],
        highlight: nodes.slice(before).map((n) => n.id),
      };
      before = use;
      const text = norm(takeaway + narration);
      return {
        label,
        title,
        subtitle,
        diagram,
        takeaway,
        narration,
        mentions: nodes.slice(use > 2 ? use - 2 : 0).map((n) => n.label).filter((l) => text.includes(norm(l))),
      };
    }),
  };
}

export const ROUTING_HEAD_SHORT: ShortExplainerSpec = { id: "moe-head-routing", ...head("router와 Top-k", "token 하나가 갈 expert 둘은 어떻게 정해질까?", [
  ["token x", "hidden vector"],
  ["logit", "점수 넷"],
  ["softmax", "합이 1"],
  ["Top-2", "E₁과 E₃"],
  ["다시 나눔", "0.60·0.40"],
  ["buffer", "expert별로 모음"],
], [
  [3, "softmax", "점수 넷이 softmax로 합이 1인 선호가 된다", "2절 · logit과 softmax", "**softmax**는 선호의 상대 크기만 남긴다", "router는 token state x에 작은 linear projection을 적용해 expert 수만큼 logit을 만든다. 본문 예에서는 expert 넷에 1.6, 0.4, 1.2, −2.0이 나오고, softmax를 거치면 0.50, 0.15, 0.34, 0.01로 expert 선호를 합이 1인 값으로 읽을 수 있다."],
  [5, "Top-2", "계산할 expert는 Top-2가 정하고 둘만 다시 나눈다", "2절 · 선택", "계산 경로를 정하는 것은 **Top-2**다", "실제로 계산할 expert를 정하는 것은 Top-2이고 E₁과 E₃이 뽑힌다. 선택한 둘의 score만 합이 1이 되도록 다시 나누면 0.60과 0.40이다. softmax만 하고 모두 계산하면 sparse하지 않다."],
  [6, "모으기", "같은 expert로 갈 token을 buffer에 모아 계산한다", "2절 · dispatch와 combine", "고른 둘의 출력을 **0.60·0.40**으로 합친다", "같은 expert를 고른 token은 buffer로 모아 한 번에 계산하고, 결과는 원래 token 자리로 되돌려 0.60과 0.40의 비중으로 합친다."],
]) };

export const LOAD_HEAD_SHORT: ShortExplainerSpec = { id: "moe-head-load", ...head("load와 capacity", "고르는 점수와 감당하는 load는 어떻게 함께 맞을까?", [
  ["token 8개", "Top-2씩 고름"],
  ["assignment", "8×2=16개"],
  ["균등 목표", "expert당 4"],
  ["최대 load", "7, 1.75배", "warn"],
  ["토큰 128개", "상한 40"],
  ["overflow", "46−40=6", "warn"],
], [
  [3, "균등 목표", "assignment 16개를 expert 넷이 나누면 4개씩이다", "3절 · assignment", "**균등 목표**는 assignment를 expert 수로 나눈 값이다", "batch의 token이 8개이고 token마다 expert 2개를 고르면 assignment는 16개다. expert 4개가 똑같이 나누면 하나당 4개가 균등 목표다."],
  [5, "상한", "토큰 수와 전문가 수를 바꾸면 상한도 다시 계산한다", "3절 · 쏠림과 capacity", "가장 붐비는 expert가 **step 전체**를 늦춘다", "실제 최대 load가 7이면 기준의 1.75배이고, 평균 계산량이 같아도 가장 느린 expert가 step을 끌 수 있다. 이번에는 토큰 128개를 각각 전문가 8개 중 2개에 보낸다. 평균 배정 32건에 1.25를 곱하면 상한은 40건이다."],
  [6, "overflow", "buffer 상한을 넘은 만큼이 overflow다", "3절 · overflow", "상한 40에 load 46이 오면 **6개**가 넘친다", "load가 46인 expert는 상한 40을 넘어 overflow 6개가 생긴다. 이를 drop할지 reroute할지 buffer를 키울지는 quality와 memory를 함께 보고 정한다."],
], true) };

export const COST_HEAD_SHORT: ShortExplainerSpec = { id: "moe-head-cost", ...head("총량과 활성량", "저장하는 양과 token이 지나는 양은 어떻게 갈릴까?", [
  ["dense", "10+2=12B"],
  ["총 용량", "10+32=42B"],
  ["활성 경로", "10+4=14B"],
  ["통신", "왕복 payload"],
  ["64 MiB", "payload 하한"],
  ["router", "expert 수만큼"],
], [
  [3, "활성 경로", "총 용량은 42B이고 token이 지나는 길은 14B다", "4절 · 저장과 계산", "n을 키워도 **활성 경로**는 k개만큼만 는다", "shared 10B, expert당 2B이면 dense는 12B다. expert를 16개로 늘려 모두 저장하면 총 용량은 42B이고, token 하나가 고른 2개만 지나는 활성 경로는 14B다. dense 대비 총 용량은 3.5배지만 token별 expert 계산은 2배에 그친다."],
  [5, "통신", "token을 보내고 받는 통신 비용이 따로 남는다", "4절 · 통신", "**통신**은 token 수·k·hidden width에 따라 커진다", "token을 expert가 있는 장치로 보내고 되돌리는 통신 비용이 따로 남는다. token 2048개, k=2, hidden width 4096, BF16이면 dispatch와 gather의 payload 항만 약 64 MiB이고, 실제 wire traffic과 시간은 이보다 크다."],
  [6, "router", "router는 모든 expert의 점수를 계산한다", "4절 · 네 장부", "활성 parameter 한 숫자로는 **네 장부**를 못 센다", "router는 모든 expert의 score를 계산하므로 expert 수와 함께 늘어난다. 그래서 memory, FFN 계산, 통신, router를 네 장부로 따로 세어야 하고 active parameter 한 숫자로는 부족하다."],
]) };

export const EVOLUTION_HEAD_SHORT: ShortExplainerSpec = { id: "moe-head-evolution", ...head("MoE의 계보", "expert 설계는 무엇을 다시 배분하며 발전했을까?", [
  ["Sparse gate", "2017 Top-k"],
  ["GShard", "2020 자동 분할"],
  ["Switch", "2021 Top-1"],
  ["DeepSeekMoE", "2024 세분·공통"],
  ["LatentMoE", "2026 폭 압축"],
], [
  [3, "Switch", "sparse gate에서 GShard를 거쳐 Switch의 Top-1까지 왔다", "5절 · 2017부터 2021까지", "초기에는 **조건부 계산**을 cluster에서 돌리는 일이 과제였다", "2017년 Sparsely-Gated MoE는 학습 가능한 sparse gate와 expert parallelism을 보였고, 2020년 GShard는 Transformer MoE와 자동 sharding을 다뤘다. 2021년 Switch는 token을 Top-1 expert로 보내 경로를 단순화했다. Top-1이 모든 환경에서 낫다는 뜻은 아니다."],
  [4, "DeepSeekMoE", "expert를 잘게 나누고 공통 expert를 따로 둔다", "5절 · 2024", "**세분**과 공통 expert로 중복을 줄인다", "2024년 DeepSeekMoE는 routed expert를 더 잘게 나눠 조합 수를 늘리고, 모든 token이 쓰는 shared expert를 따로 두었다. 공통 지식이 여러 routed expert에 반복되는 문제를 줄이려는 설계였다."],
  [5, "LatentMoE", "expert 내부 폭까지 압축한다", "5절 · 2026", "**LatentMoE**는 폭 방향의 비용을 다시 나눴다", "2026년 Kimi K3의 LatentMoE는 expert가 받는 표현을 작은 latent dimension으로 내려 expert 내부 폭까지 줄였다. 새 모델이 이전보다 무조건 낫다는 순위표가 아니라 quality, specialization, 통신 사이에서 예산을 다르게 나눈 설계다."],
]) };
