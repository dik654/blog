import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 3개: overview, elbo, paper-aevb. marginalization은 MarginalAreaViz가 h2 바로 아래에서 절 전체를 보인다.
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 → …)에 상자를 하나씩 더해 가는 형식이다.
 * 값은 모두 본문에 있는 것이다: 사전 확률 .75와 .25, 조건부 .2와 .8, 몫 .15와 .20, p(x)=.35, 사후 .43과 .57(3/7과 4/7),
 * q(z=1|x)=.25일 때 G=.213, q=4/7일 때 G=0과 ELBO=log p(x)=−1.050. 논문 쪽은 CitationBlock의 문제·기여·전제·근거 범위·과장 금지.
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

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[]): Omit<ShortExplainerSpec, "id"> {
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
        edges: nodes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` })),
        pulses: [{ from: `n${use - 2}`, to: `n${use - 1}`, kind: "payload" }],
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

export const OVERVIEW_HEAD_SHORT: ShortExplainerSpec = { id: "lv-head-overview", ...head("숨은 원인", "기록에 없는 원인 z를 두면 어떤 분포가 생길까?", [
  ["숨은 원인 z", "기록에 없음"],
  ["사전 분포", "p(z)에서 뽑음"],
  ["디코더", "p(x|z)로 생성"],
  ["주변 분포", "p(x), z를 합함"],
  ["사후 분포", "p(z|x), 역추론"],
], [
  [3, "생성", "먼저 z를 뽑고 디코더가 x를 만든다", "1절 · 생성 순서", "**사전 분포**에서 z를 뽑고 **디코더**가 x의 분포를 만든다", "숨은 원인 z는 x를 만들었다고 가정하지만 dataset에는 기록되지 않은 변수다. 먼저 사전 분포 p(z)에서 z를 뽑고, 디코더가 그 z에서 x의 조건부 분포 p(x|z)를 만든다."],
  [4, "주변", "z를 모르는 x의 분포는 모든 z의 설명을 합한 것이다", "1절 · 주변 분포", "**주변 분포**는 가능한 모든 z의 설명을 합한 값이다", "z는 기록에 없으므로 x 자체의 분포는 가능한 모든 z의 설명을 합해야 얻는다. 이 주변 분포 p(x)는 고차원 연속 z에서는 적분이 어려울 수 있다."],
  [5, "사후", "이미 본 x에서 z를 거꾸로 묻는 분포가 하나 더 있다", "1절 · 사후 분포", "**사후 분포**는 디코더가 쉬워도 계산이 쉽다는 보장이 없다", "이미 본 x를 어떤 z가 설명했을지 역으로 묻는 분포가 사후 분포 p(z|x)이다. 디코더가 쉬워도 사후 분포가 계산하기 쉽다는 보장은 없다."],
]) };

export const ELBO_HEAD_SHORT: ShortExplainerSpec = { id: "lv-head-elbo", ...head("ELBO", "사후 분포를 계산할 수 없으면 무엇을 대신 올릴까?", [
  ["사후 분포", "p(z|x) 계산 어려움"],
  ["대신 쓰는 q", "q(z|x)는 계산 가능"],
  ["ELBO", "log p(x) 이하"],
  ["차이 G", "q와 사후의 KL"],
  ["q = 사후", "G=0이라 같아짐"],
], [
  [3, "발판", "계산 가능한 q(z|x)를 발판으로 두면 하한이 나온다", "3절 · 사후 분포의 대역과 Jensen 부등식", "사후 분포가 어려우면 **대신 쓰는 q**를 두고, 그로 만든 **ELBO**는 log p(x) 이하다", "사후 분포 p(z|x)를 계산할 수 없으면 계산 가능한 분포 q(z|x)로 대신하고, q는 적분을 기댓값으로 바꾸는 중요도 분포로 쓴다. 로그는 concave 함수라서 log를 기댓값 안으로 내리면 값이 작아질 뿐이다. 그 값이 ELBO이고 q가 무엇이든 log p(x) 이하다."],
  [4, "차이", "ELBO에 KL 하나를 더하면 정확히 log p(x)이다", "3절 · 정확한 차이", "ELBO와 log p(x)의 **차이 G**는 q와 사후 분포의 KL이다", "ELBO에 q와 true posterior의 KL인 G를 더하면 log p(x)가 정확히 나온다. 본문 예시에서 q(z=1|x)=.25이면 G=.213만큼 ELBO가 낮다."],
  [5, "같아짐", "q가 사후와 같을 때만 차이가 0이다", "3절 · 등호 조건", "**q = 사후**이면 G=0이라 ELBO=log p(x)이다", "KL은 0 이상이고 두 분포가 같을 때만 0이므로 q가 사후 분포와 같을 때만 ELBO가 log p(x)와 같다. q=4/7이면 ELBO=−1.050으로 같아지지만, q가 중요한 mode를 놓치면 bound가 느슨할 수 있다."],
]) };

export const PAPER_HEAD_SHORT: ShortExplainerSpec = { id: "lv-head-paper", ...head("원문 근거", "원문은 무엇을 풀었고 어디까지 보였을까?", [
  ["풀려는 문제", "사후가 계산 불가"],
  ["기여", "인코더와 추정기"],
  ["전제", "미분 가능한 족"],
  ["근거 범위", "ELBO 유도, 실험"],
  ["과장 금지", "자동 보장 아님", "warn"],
], [
  [3, "문제", "계산할 수 없는 사후 분포가 있는 모델을 학습한다", "4절 · 원문이 푼 문제와 기여", "원문의 **풀려는 문제**는 사후 분포를 직접 계산할 수 없는 모델의 학습이고 **기여**는 인코더와 추정기다", "Auto-Encoding Variational Bayes는 사후 분포를 직접 계산할 수 없는 latent model을 학습하는 문제를 다룬다. 원문이 제시한 기여는 amortized encoder와 reparameterization estimator이다."],
  [4, "범위", "전제는 미분 가능한 족이고 근거는 ELBO 유도와 실험이다", "4절 · 전제와 근거 범위", "**전제**와 **근거 범위**를 함께 읽어야 한다", "전제는 논문이 다루는 differentiable latent family와 estimator이다. 근거 범위는 ELBO 유도와 해당 실험(MNIST·Frey Face)이며, 이 범위 밖으로 넓혀 읽지 않는다."],
  [5, "과장", "분해 표현과 지각 품질은 자동으로 보장되지 않는다", "4절 · 과장 금지", "**과장 금지**: disentanglement·perceptual quality는 자동 보장이 아니다", "원문의 결과를 disentanglement나 perceptual quality의 자동 보장으로 읽으면 과장이다. ELBO 증가가 곧 그런 개선을 뜻하지는 않는다."],
]) };
