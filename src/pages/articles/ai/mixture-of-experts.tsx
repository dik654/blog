import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ExplainedFormula from "@/components/ui/explained-formula";
import VizFrame from "@/components/viz/VizFrame";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./mixture-of-experts/codeRefs";
import { mixtureOfExpertsTree } from "./mixture-of-experts/fileTree";
import { LlmArchitectureLocator, LlmArchitectureMapReturn } from "./shared/LlmArchitectureLocator";
import DispatchCombineViz from "./mixture-of-experts/viz/DispatchCombineViz";
import CapacityOverflowViz from "./mixture-of-experts/viz/CapacityOverflowViz";
import ParamLedgerViz from "./mixture-of-experts/viz/ParamLedgerViz";
import { ROUTING_HEAD_SHORT, LOAD_HEAD_SHORT, COST_HEAD_SHORT, EVOLUTION_HEAD_SHORT } from "./mixture-of-experts/viz/sectionHeads.shorts";

const experts = [
  { label: "E₁", topic: "공통 표현", load: 7, selected: true },
  { label: "E₂", topic: "수식 패턴", load: 2, selected: false },
  { label: "E₃", topic: "코드 패턴", load: 5, selected: true },
  { label: "E₄", topic: "대화 패턴", load: 2, selected: false },
];

function DenseVsMoeViz() {
  return (
    <VizFrame
      eyebrow="핵심 메커니즘"
      title="같은 token을 모든 FFN에 보내지 않고, 선택한 expert에만 보낸다"
      description="MoE에서 expert는 대개 독립된 FFN branch다. Router는 token마다 점수를 계산하고, Top-k expert의 출력만 합친다."
      note="그림의 token 단위 routing은 Transformer MoE의 일반적인 형태다. Request 하나가 처음부터 끝까지 한 expert에 고정되는 구조로 읽으면 안 된다."
    >
      <div className="grid grid-cols-2 items-start gap-3 sm:gap-6">
        <section className="min-w-0">
          <div className="flex items-center justify-between gap-3 border-b border-border/70 pb-3">
            <p className="text-xs font-bold text-foreground sm:text-sm">Dense FFN</p>
            <span className="hidden text-xs text-muted-foreground sm:inline">항상 같은 경로</span>
          </div>
          <div className="mt-3 grid grid-cols-[minmax(0,1fr)_1rem_minmax(0,1.2fr)] items-center gap-1 sm:mt-5 sm:grid-cols-[minmax(0,1fr)_2rem_minmax(0,1.2fr)] sm:gap-3">
            <div className="rounded-lg border border-border bg-background p-2 text-center sm:p-4">
              <p className="text-[9px] text-muted-foreground sm:text-xs">token</p>
              <p className="mt-1 font-mono text-xs font-bold text-foreground sm:text-sm">x</p>
            </div>
            <span aria-hidden className="text-center text-muted-foreground">→</span>
            <div className="rounded-lg border border-primary/40 bg-primary/5 p-2 text-center sm:p-4">
              <p className="text-[9px] text-muted-foreground sm:text-xs">큰 FFN</p>
              <p className="mt-1 text-[10px] font-bold text-foreground sm:text-sm">항상 계산</p>
            </div>
          </div>
        </section>

        <section className="min-w-0">
          <div className="flex items-center justify-between gap-3 border-b border-border/70 pb-3">
            <p className="text-xs font-bold text-foreground sm:text-sm">Sparse MoE</p>
            <span className="hidden text-xs text-muted-foreground sm:inline">token마다 경로 선택</span>
          </div>
          <div className="mt-3 grid grid-cols-[0.75fr_1.25fr] items-center gap-2 sm:mt-5 sm:grid-cols-[0.8fr_1.1fr] sm:gap-4">
            <div className="space-y-3">
              <div className="rounded-lg border border-border bg-background p-2 text-center sm:p-3">
                <p className="font-mono text-xs font-bold text-foreground sm:text-sm">x</p>
              </div>
              <div className="rounded-lg border border-primary/40 bg-primary/5 p-2 text-center sm:p-3">
                <p className="text-[9px] font-bold text-primary sm:text-xs">router<br className="sm:hidden" /> Top-2</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1 sm:gap-3">
              {experts.map((expert) => (
                <div
                  key={expert.label}
                  className={
                    expert.selected
                      ? "rounded-lg border border-primary/50 bg-primary/5 p-1.5 sm:p-3"
                      : "rounded-lg border border-border/70 bg-background/70 p-1.5 text-foreground/45 sm:p-3"
                  }
                >
                  <p className="font-mono text-[9px] font-bold sm:text-xs">{expert.label}</p>
                  <p className="mt-1 hidden text-[11px] leading-4 sm:block">{expert.topic}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </VizFrame>
  );
}

function RouterExampleViz() {
  const rows = [
    { expert: "E₁", logit: "1.6", probability: "0.50", chosen: true },
    { expert: "E₂", logit: "0.4", probability: "0.15", chosen: false },
    { expert: "E₃", logit: "1.2", probability: "0.34", chosen: true },
    { expert: "E₄", logit: "−2.0", probability: "0.01", chosen: false },
  ];

  return (
    <VizFrame
      eyebrow="Routing trace"
      title="Router는 전체 점수를 만든 뒤, Top-k index와 mixture weight를 나눈다"
      description="아래 숫자는 계산 흐름을 보여 주기 위한 예다. 실제 구현은 Top-k 전후의 normalization 방식과 bias 사용 여부가 다를 수 있다."
      note="선택되지 않은 expert의 출력은 이 token에 대해 계산하지 않는다. 다만 router score 계산과 token dispatch 자체의 비용은 남는다."
    >
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="min-w-0 text-xs">
          <div className="grid grid-cols-[2.5rem_1fr_1fr_2.75rem] gap-2 border-b border-border px-1 pb-2 text-[11px] font-semibold text-muted-foreground sm:gap-4 sm:px-3 sm:text-xs">
            <span>expert</span>
            <span>logit</span>
            <span>softmax</span>
            <span>Top-2</span>
          </div>
          {rows.map((row) => (
            <div key={row.expert} className="grid grid-cols-[2.5rem_1fr_1fr_2.75rem] items-center gap-2 border-b border-border/60 px-1 py-3 last:border-0 sm:gap-4 sm:px-3">
              <span className="font-mono font-bold text-foreground">{row.expert}</span>
              <span className="font-mono text-foreground/75">{row.logit}</span>
              <span className="font-mono text-foreground/75">{row.probability}</span>
              <span className={row.chosen ? "font-bold text-primary" : "text-muted-foreground"}>
                {row.chosen ? "선택" : "제외"}
              </span>
            </div>
          ))}
        </div>
        <div className="space-y-4">
          <div className="rounded-lg border border-primary/40 bg-primary/5 p-4">
            <p className="text-xs font-bold text-primary">선택 집합 T₂(x)</p>
            <p className="mt-2 font-mono text-lg font-bold text-foreground">{"{E₁, E₃}"}</p>
          </div>
          <div className="rounded-lg border border-border bg-background p-4">
            <p className="text-xs text-muted-foreground">선택 후 다시 합이 1이 되도록 정규화한다면</p>
            <p className="mt-2 font-mono text-sm font-bold text-foreground">0.60·E₁(x) + 0.40·E₃(x)</p>
          </div>
        </div>
      </div>
    </VizFrame>
  );
}

function LoadBalanceViz() {
  return (
    <VizFrame
      eyebrow="Batch ledger"
      title="Expert가 놀거나 과열되는 문제는 평균이 아니라 token 분포에서 보인다"
      description="8개 token을 Top-2로 보내면 assignment는 16개다. Expert가 4개라면 균등 목표는 expert당 4개지만, 실제 router는 한두 expert에 몰릴 수 있다."
      note="균등 분배 자체가 목적 함수의 정답은 아니다. 의미 있는 specialization을 해치지 않으면서 장치별 work와 memory capacity를 넘지 않게 하는 것이 목표다."
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {Array.from({ length: 8 }, (_, index) => (
            <div key={index} className="rounded-lg border border-border bg-background px-2 py-3 text-center">
              <p className="text-[11px] text-muted-foreground">token</p>
              <p className="mt-1 font-mono text-xs font-bold text-foreground">t{index + 1}</p>
            </div>
          ))}
        </div>
        <div className="space-y-4">
          {experts.map((expert) => (
            <div key={expert.label} className="grid grid-cols-[2.5rem_1fr_2.5rem] items-center gap-3">
              <span className="font-mono text-xs font-bold text-foreground">{expert.label}</span>
              <div className="h-2 overflow-hidden rounded-sm bg-border/60">
                <div
                  className={expert.load > 4 ? "h-full bg-amber-500" : "h-full bg-primary"}
                  style={{ width: `${Math.min(100, (expert.load / 8) * 100)}%` }}
                />
              </div>
              <span className={expert.load > 4 ? "text-right font-mono text-xs font-bold text-amber-600" : "text-right font-mono text-xs text-muted-foreground"}>
                {expert.load}
              </span>
            </div>
          ))}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="border-t border-border pt-3">
              <p className="text-xs text-muted-foreground">균등 목표</p>
              <p className="mt-1 font-mono text-sm font-bold text-foreground">4 / expert</p>
            </div>
            <div className="border-t border-border pt-3">
              <p className="text-xs text-muted-foreground">최대 load</p>
              <p className="mt-1 font-mono text-sm font-bold text-amber-600">7 / expert</p>
            </div>
          </div>
        </div>
      </div>
    </VizFrame>
  );
}

function SystemCostViz() {
  const rows = [
    ["Model memory", "모든 expert weight", "total parameter에 가까움"],
    ["Token FFN compute", "선택한 k개 expert", "active expert에 가까움"],
    ["Router", "모든 expert score", "expert 수와 함께 증가"],
    ["Network", "dispatch + gather", "token·k·hidden size에 좌우"],
    ["Peak buffer", "가장 붐비는 expert", "평균이 아닌 imbalance에 좌우"],
  ];
  return (
    <VizFrame
      eyebrow="System cost"
      title="Active parameter 한 숫자로는 memory·FLOPs·network를 함께 설명할 수 없다"
      description="Sparse activation이 줄이는 것은 주로 token별 expert FFN 계산이다. 전체 expert weight를 저장하고 장치 사이로 token을 보내는 비용은 별도 장부로 남는다."
    >
      <div className="min-w-0 text-xs">
        <div className="hidden grid-cols-[0.8fr_1.2fr_1fr] gap-5 border-b border-border px-3 pb-3 font-semibold text-muted-foreground sm:grid">
          <span>비용 축</span>
          <span>실제 계산·보관</span>
          <span>먼저 볼 숫자</span>
        </div>
        {rows.map(([axis, operation, driver]) => (
          <div key={axis} className="grid gap-2 border-b border-border/60 py-4 last:border-0 sm:grid-cols-[0.8fr_1.2fr_1fr] sm:gap-5 sm:px-3">
            <p className="font-bold text-foreground">{axis}</p>
            <p className="text-foreground/75">{operation}</p>
            <p className="text-muted-foreground">{driver}</p>
          </div>
        ))}
      </div>
    </VizFrame>
  );
}

function EvolutionViz() {
  const stages = [
    { year: "2017", title: "Sparsely-Gated MoE", point: "학습 가능한 sparse gate와 expert parallelism" },
    { year: "2020", title: "GShard", point: "Transformer MoE와 자동 sharding" },
    { year: "2021", title: "Switch", point: "Top-1 routing으로 경로 단순화" },
    { year: "2024", title: "DeepSeekMoE", point: "fine-grained routed expert + shared expert" },
    { year: "2026", title: "Kimi K3", point: "LatentMoE로 expert 내부 폭까지 압축" },
  ];
  return (
    <VizFrame
      eyebrow="연구 계보"
      title="MoE의 발전은 expert 수만 늘린 것이 아니라 routing·specialization·system cost를 다시 배분한 과정이다"
      description="각 단계는 앞선 방식을 완전히 대체하는 단일 우열표가 아니다. 서로 다른 hardware·training stability·model quality 문제를 푼 설계다."
    >
      <ol className="grid gap-5 lg:grid-cols-5">
        {stages.map((stage, index) => (
          <li key={stage.title} className="min-w-0 border-t border-border pt-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold text-primary">{stage.year}</span>
              <span className="font-mono text-[11px] text-muted-foreground">0{index + 1}</span>
            </div>
            <p className="mt-3 text-sm font-bold leading-5 text-foreground">{stage.title}</p>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">{stage.point}</p>
          </li>
        ))}
      </ol>
    </VizFrame>
  );
}

function PaperNote({
  id,
  label,
  children,
  href,
}: {
  id: string;
  label: string;
  children: ReactNode;
  href: string;
}) {
  return (
    <div id={id} className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
      <p className="text-xs font-bold text-primary">핵심 논문 · {label}</p>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{children}</p>
      <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href={href} target="_blank" rel="noreferrer">
        원문의 방법과 실험 범위 보기
      </a>
    </div>
  );
}

export default function MixtureOfExpertsArticle() {
  const sidebar = useCodeSidebar();
  return (
    <>
      <LlmArchitectureLocator
        current="moe"
        question="토큰마다 필요한 FFN 전문가만 어떻게 활성화할까?"
        fixture="전문가 4개 중 상위 2개를 고르는 토큰 하나를 따라가며 라우터 점수 계산과 토큰 배정, 결과의 가중합을 구분한다."
        parentHref="/cs/ai/transformer-architecture#ffn-block"
        parentLabel="모든 토큰이 같은 경로를 지나는 밀집 FFN"
      />
      <section id="overview" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">MoE는 토큰마다 일부 전문가만 써서 모델 용량을 늘린다</h2>
        <DenseVsMoeViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Dense Transformer에서는 token마다 같은 feed-forward network(FFN)를 통과한다. 모델을 더 크게 만들려고 FFN 폭을 두 배로 늘리면 모든 token의 계산량도 함께 늘어난다.
          </p>
          <p className="text-lg leading-8">
            Mixture-of-Experts(MoE)는 이 결합을 느슨하게 만든다. FFN branch 여러 개를 <strong>expert</strong>로 두고, 작은 <strong>router</strong>가 token마다 일부 expert만 고른다. 저장할 parameter는 늘리면서 token별 계산 증가는 제한할 수 있다.
          </p>
          <p className="leading-8">
            여기서 “expert”라는 이름이 특정 분야를 사람처럼 이해한다는 뜻은 아니다. 학습 과정에서 서로 다른 token 분포를 더 자주 처리하게 된 parameter branch일 뿐이고, specialization은 이름만으로 보장되는 성질이 아니라 관측과 분석으로 확인할 대상이다. 또 routing이 일어나는 단위는 보통 request가 아니라 layer에 들어온 <strong>token state</strong>이며, 매번 다시 정해진다.
          </p>
          <p className="leading-8">
            MoE를 parameter 절약 기법으로만 보면 절반만 본 셈이다. Dense FFN과 무엇이 다른지에서 출발해 router 계산, Top-k weighted mixture, load balancing, capacity와 overflow, expert parallel communication을 차례로 계산한다.
          </p>
          <p className="leading-8">
            그 계산을 마치면 total parameter와 active parameter를 가를 수 있고, 두 값을 memory·FLOPs·latency의 동의어로 쓸 수 없는 이유도 확인된다.
          </p>
        </div>

        <ExplainedFormula
          question="한 token의 MoE 출력은 선택된 expert 결과를 어떻게 합치는가?"
          idea={<>Router가 expert별 score를 만든 뒤 상위 k개 index 집합만 남기고, 그 expert 출력에 mixture weight를 곱해 더한다. Dense FFN 하나를 조건부 weighted sum으로 바꾼 셈이다.</>}
          formula={String.raw`y(x)=\sum_{i\in T_k(x)} p_i(x)E_i(x)`}
          annotatedFormula={String.raw`\underbrace{y(x)}_{\text{residual로 갈 출력}}=\underbrace{\sum_{i\in T_k(x)}}_{\text{고른 k개만 합산}} \underbrace{p_i(x)}_{\text{expert 기여도}}\underbrace{E_i(x)}_{\text{expert FFN 출력}}`} mobileFormula={String.raw`\begin{gathered}\underbrace{y(x)}_{\text{residual로 갈 출력}}\\[8pt]=\underbrace{\sum_{i\in T_k(x)}}_{\substack{\text{고른 k개만}\\[2pt]\text{합산}}} \;\underbrace{p_i(x)}_{\substack{\text{expert}\\[2pt]\text{기여도}}}\;\underbrace{E_i(x)}_{\substack{\text{expert FFN}\\[2pt]\text{출력}}}\end{gathered}`}
          operations={[
            { expression: String.raw`\sum_{i\in T_k(x)}`, annotation: ["Router가 고른 상위 k개 index만 돌므로", "n=8, k=2면 expert FFN 2개만 계산", "나머지 6개는 이 token에서 건너뛴다"] },
            { expression: String.raw`p_i(x)E_i(x)`, annotation: ["선택된 expert 출력에 mixture weight를", "곱해 더하는 조건부 weighted sum", "Dense FFN 하나를 대신한다"] },
          ]}
          terms={[
            { symbol: "x", name: "token state", description: "현재 MoE layer에 들어온 한 token의 hidden vector다." },
            { symbol: "E_i", name: "i번째 expert", description: "대개 자신만의 parameter를 가진 FFN branch다." },
            { symbol: "T_k(x)", name: "Top-k 집합", description: "Router score가 큰 k개 expert index다." },
            { symbol: "p_i(x)", name: "mixture weight", description: "선택된 expert 출력의 기여도를 정하는 weight다." },
            { symbol: "y(x)", name: "MoE output", description: "선택한 expert 출력을 합친 뒤 residual stream으로 돌아갈 vector다." },
          ]}
          assumptions={[
            "각 expert 출력 shape이 같아서 element-wise weighted sum을 할 수 있다.",
            "식은 한 token을 나타낸다. 실제 구현은 batch의 token을 expert별 buffer로 모아 GEMM한다.",
            "Top-k 전후의 normalization, shared expert와 routing bias는 architecture마다 다르다.",
          ]}
          interpretation="k가 expert 전체 수 n보다 훨씬 작으면 expert FFN 계산은 sparse해진다. 그러나 router와 dispatch 비용, 모든 expert weight를 저장하는 memory까지 k/n으로 줄어드는 것은 아니다."
        />
        <CodeViewButton
          onClick={() =>
            sidebar.open("expert-combine", codeRefs["expert-combine"])
          }
        />

        <PaperNote id="paper-sparsely-gated-moe" label="Outrageously Large Neural Networks" href="https://arxiv.org/abs/1701.06538">
          이 논문이 풀려던 문제는 parameter capacity를 늘릴 때 모든 example의 compute가 함께 커지는 문제였다. 학습 가능한 noisy sparse gate로 일부 FFN subnetwork만 활성화하고, load-balancing loss와 expert parallelism을 함께 설계한 것이 핵심 기여다. LSTM 사이에 MoE layer를 둔 language modeling·translation 실험에서 큰 capacity를 보였지만, 오늘날 모든 Transformer MoE의 최적 router나 품질을 증명한 결과로 넓히면 안 된다.
        </PaperNote>

        <ContentBoundary article="mixture-of-experts" />
      </section>

      <section id="routing" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">라우터가 로짓을 계산하면 상위 k개 전문가가 토큰을 처리한다</h2>
        <ShortExplainer spec={ROUTING_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            Router는 token state <code>x</code>에 작은 linear projection을 적용해 expert 수만큼의 logit을 만든다. Softmax를 적용하면 expert 선호를 합이 1인 값으로 읽을 수 있지만, 실제 계산을 sparse하게 만드는 단계는 <strong>Top-k selection</strong>이다. Softmax만 하고 모든 expert를 계산하면 weighted mixture일 뿐 sparse conditional computation은 아니다.
          </p>
          <p className="leading-8">
            Top-k index 선택은 경계에서 불연속이라 gradient는 보통 선택된 경로를 통해 흐른다. 여기에 별도의 auxiliary loss나 bias update가 붙어 router의 장기적인 균형을 돕는다.
          </p>
          <p className="leading-8">
            그렇다고 “Top-1이 언제나 더 빠르다”거나 “Top-2가 언제나 더 정확하다”고 단정할 수는 없다. 같은 k라도 expert 행렬곱(GEMM) 크기, all-to-all 구현, token batch, capacity policy가 달라지면 system cost가 달라지기 때문이다.
          </p>
          <p className="leading-8">
            여기서 말하는 expert는 router가 골라야만 계산되는 <strong>routed expert</strong>다. 일부 MoE는 이와 별도로 router 선택과 무관하게 모든 token이 항상 통과하는 <strong>shared expert</strong>를 둔다. Shared expert의 출력은 top-k 합이 아니라 그대로 더해지며, routed expert를 더 잘게 나누고 shared expert를 분리하는 설계는{" "}
            <Link to="/cs/ai/mixture-of-experts#evolution">뒤의 진화 절</Link>에서 다룬다.
          </p>
        </div>

        <RouterExampleViz />

        <ExplainedFormula
          question="Router logit을 비교 가능한 weight와 실제 expert index로 어떻게 바꾸는가?"
          idea={<>Linear score를 softmax해 상대 크기를 유지한 probability를 만들고, 그중 가장 큰 k개를 선택한다. 일부 구현은 선택한 score만 다시 정규화하고, 다른 구현은 sigmoid score나 routing bias를 쓰므로 식과 config를 함께 봐야 한다.</>}
          formula={String.raw`\begin{aligned}
            z&=W_r x \\
            p_i&=\frac{e^{z_i}}{\sum_{j=1}^{n}e^{z_j}} \\
            T_k(x)&=\operatorname{TopK}(p,k)
          \end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}
            z&=\underbrace{W_r x}_{\text{expert별 logit n개}} \\
            p_i&=\frac{\overbrace{e^{z_i}}^{\text{expert i의 선호}}}{\underbrace{\sum_{j=1}^{n}e^{z_j}}_{\text{n개 선호 총합}}} \\
            T_k(x)&=\underbrace{\operatorname{TopK}(p,k)}_{\text{실제 계산할 expert}}
          \end{aligned}`}
          operations={[
            { expression: String.raw`W_r x`, annotation: ["token state x에 작은 projection을 적용해", "expert 수만큼 score를 만든다"] },
            { expression: String.raw`\frac{e^{z_i}}{\sum_{j=1}^{n}e^{z_j}}`, annotation: ["logit을 합이 1인 expert 선호로 바꾼다", "상대 크기는 유지되고 아직 sparse는 아님", "이대로 전부 계산하면 dense mixture"] },
            { expression: String.raw`\operatorname{TopK}(p,k)`, annotation: ["선호가 큰 k개 index만 남겨", "계산 경로를 sparse하게 만드는 단계", "경계에서 불연속이라 gradient는 선택 경로로"] },
          ]}
          terms={[
            { symbol: "W_r", name: "router projection", description: "Hidden dimension을 n개 expert logit으로 바꾸는 학습 parameter다." },
            { symbol: "z_i", name: "router logit", description: "i번째 expert에 대한 정규화 전 score다." },
            { symbol: "n", name: "routed expert 수", description: "Router가 후보로 비교하는 expert의 전체 개수다." },
            { symbol: "p_i", name: "routing weight", description: "전체 expert에 대한 softmax weight다." },
            { symbol: "k", name: "active expert 수", description: "한 token이 실제로 계산할 routed expert 개수다." },
          ]}
          assumptions={[
            "표준 softmax Top-k 예시이며 sigmoid routing·group-limited routing 등은 별도 규칙을 가진다.",
            "Numerical implementation은 max logit을 빼는 stable softmax를 쓴다.",
            "Shared expert가 있다면 router 선택과 무관하게 추가 계산될 수 있다.",
          ]}
          interpretation="Router는 ‘정답 expert’를 분류하는 supervised classifier가 아니다. Language-model loss와 balancing signal을 통해 end-to-end로 유용한 경로를 학습한다."
        />
        <CodeViewButton
          onClick={() => sidebar.open("router-topk", codeRefs["router-topk"])}
        />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h3>토큰을 전문가별로 모아 처리한 뒤 원래 순서로 돌려놓는다</h3>
        </div>

        <DispatchCombineViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            실제 accelerator에서는 token 하나마다 작은 FFN을 따로 호출하지 않는다. Top-k assignment를 expert별로 정렬해 연속 buffer를 만들고(dispatch) expert FFN을 큰 batched GEMM으로 실행한 뒤, 결과를 원 token position으로 되돌려 합친다(gather 또는 combine).
          </p>
          <p className="leading-8">
            여러 장치에 expert가 나뉘면 이 재배치가 all-to-all network communication이 된다.
          </p>
          <h3>토큰마다 전문가를 고를 때와 시퀀스마다 고를 때는 무엇이 달라질까?</h3>
          <p className="leading-8">
            한 문장의 앞 token과 뒤 token은 같은 layer에서도 서로 다른 expert를 선택할 수 있고, 같은 token이 layer마다 다른 expert로 이동하는 것도 가능하다. 그래서 “코드 질문이 코드 expert 하나로 간다”는 설명은 직관으로는 쓸 수 있어도 실제 routing contract가 되지는 못한다.
          </p>
        </div>
      </section>

      <section id="load-balancing" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">점수가 높은 전문가를 고르면서 각 전문가가 감당할 부하도 살핀다</h2>
        <ShortExplainer spec={LOAD_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            Router가 특정 expert만 계속 선택하면 그 expert의 token buffer와 장치가 병목이 되고, 거의 선택되지 않는 expert는 학습 신호를 받지 못한다. 이를 <strong>expert load imbalance</strong>라고 한다. Batch에 token이 <code>m</code>개이고 token마다 k개 expert를 고르면 assignment는 총 <code>mk</code>개이며, n개 expert의 균등 목표는 expert당 <code>mk/n</code>개다.
          </p>
          <p className="leading-8">
            다만 균등 목표가 모든 expert에게 같은 의미를 배우라고 요구하지는 않는다. batch별 분포는 specialization 때문에 흔들릴 수 있다. 운영에서 필요한 일은 slowest expert가 step 전체를 지연시키거나 buffer capacity를 넘지 않도록 분포를 관리하되, router가 language-model objective에 유용한 선택을 계속 하게 두는 것이다.
          </p>
        </div>

        <LoadBalanceViz />

        <ExplainedFormula
          question="Batch가 expert에 완전히 균등하게 배정된다면 expert 하나가 받을 assignment는 몇 개인가?"
          idea={<>전체 assignment 수 mk를 n개 expert가 나눈다. 이 값은 balancing의 기준선이지 실제 batch마다 반드시 강제해야 하는 정답은 아니다.</>}
          formula={String.raw`q=\frac{mk}{n},\qquad \rho_{\max}=\frac{\max_i c_i}{q}`}
          annotatedFormula={String.raw`\underbrace{q}_{\text{균등 load}}=\frac{\overbrace{mk}^{\text{전체 assignment}}}{\underbrace{n}_{\text{expert 수}}},\qquad \underbrace{\rho_{\max}}_{\text{peak 배율}}=\frac{\overbrace{\max_i c_i}^{\text{가장 붐빈 expert}}}{q}`} mobileFormula={String.raw`\begin{gathered}\underbrace{q}_{\text{균등 load}}=\frac{\overbrace{mk}^{\text{전체 assignment}}}{\underbrace{n}_{\text{expert 수}}},\\[10pt]\underbrace{\rho_{\max}}_{\text{peak 배율}}=\frac{\overbrace{\max_i c_i}^{\text{가장 붐빈 expert}}}{q}\end{gathered}`}
          operations={[
            { expression: String.raw`\frac{mk}{n}`, annotation: ["token마다 k개씩 만든 assignment를", "n개 expert가 똑같이 나눈 기준선", "m=8, k=2, n=4면 q=16/4=4"] },
            { expression: String.raw`\frac{\max_i c_i}{q}`, annotation: ["가장 붐빈 expert가 기준의 몇 배인지", "최대 load 7이면 7/4=1.75배", "이 expert가 step 전체를 늦춘다"] },
          ]}
          terms={[
            { symbol: "m", name: "token 수", description: "현재 routing batch에 들어온 유효 token 개수다." },
            { symbol: "k", name: "Top-k", description: "Token 하나가 만드는 routed assignment 수다." },
            { symbol: "n", name: "expert 수", description: "분배 대상 routed expert 개수다." },
            { symbol: "q", name: "균등 load", description: "모든 expert가 같은 수를 받는다면 expert당 assignment 수다." },
            { symbol: "c_i", name: "실제 expert load", description: "i번째 expert가 받은 assignment 수다." },
            { symbol: String.raw`\rho_{\max}`, name: "peak load ratio", description: "가장 붐비는 expert가 균등 기준의 몇 배인지 보여 준다." },
          ]}
          assumptions={[
            "Padding과 masked token을 제외한 실제 routed token을 m으로 센다.",
            "Shared expert는 모든 token을 처리하므로 routed load 계산에서 분리한다.",
            "장치별 처리 시간은 expert load 외에도 GEMM shape·network topology·overlap에 좌우된다.",
          ]}
          interpretation="예를 들어 m=8, k=2, n=4이면 q=4다. 최대 load가 7이라면 peak ratio는 1.75이고, 평균 compute가 같아도 가장 느린 expert가 step을 끌 수 있다."
        />

        <CapacityOverflowViz />

        <ExplainedFormula
          question="균등 load보다 여유를 둔 expert buffer가 넘치면 몇 개의 assignment를 따로 처리해야 할까?"
          idea={<>균등 기준 mk/n에 capacity factor φ를 곱해 expert당 buffer 상한을 정하고, 실제 load가 그 상한을 넘은 만큼을 overflow로 센다.</>}
          formula={String.raw`\begin{aligned}
            C&=\left\lceil\phi\frac{mk}{n}\right\rceil \\
            o_i&=\max(0,c_i-C)
          \end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}
            C&=\left\lceil\underbrace{\phi}_{\text{여유 배수}}\underbrace{\frac{mk}{n}}_{\text{균등 load}}\right\rceil \\
            o_i&=\underbrace{\max(0,c_i-C)}_{\text{buffer를 넘친 수}}
          \end{aligned}`}
          operations={[
            { expression: String.raw`\left\lceil\phi\frac{mk}{n}\right\rceil`, annotation: ["균등 load에 여유 배수를 곱해 buffer 상한", "m=128, k=2, n=8이면 균등 32", "φ=1.25면 C=40"] },
            { expression: String.raw`\max(0,c_i-C)`, annotation: ["상한 이하면 0, 넘으면 넘친 만큼", "load 46인 expert는 46-40=6개 overflow", "drop·reroute·buffer 확장 중 선택"] },
          ]}
          terms={[
            { symbol: "phi", name: "capacity factor", description: "균등 load보다 buffer를 얼마나 넉넉하게 잡을지 정하는 1 이상의 배수다." },
            { symbol: "C", name: "expert capacity", description: "한 expert buffer가 이번 batch에서 받을 수 있는 assignment 상한이다." },
            { symbol: "c_i", name: "actual load", description: "Router가 i번째 expert에 실제로 보낸 assignment 수다." },
            { symbol: "o_i", name: "overflow", description: "Capacity를 넘어 drop·reroute·추가 buffer 중 하나의 정책이 필요한 assignment 수다." },
          ]}
          assumptions={[
            "Capacity를 batch 전체 또는 expert-parallel group 중 어느 단위로 계산하는지 구현 계약에 명시한다.",
            "Drop과 reroute는 model quality와 routing semantics를 바꾸며, buffer 확장은 memory·padding cost를 늘린다.",
            "Capacity factor를 크게 잡아도 load imbalance와 all-to-all tail latency가 자동으로 사라지지는 않는다.",
          ]}
          interpretation="m=128, k=2, n=8이면 균등 load는 32다. φ=1.25라면 C=40이고 실제 load가 46인 expert에는 overflow 6개가 생긴다. 이 6개를 drop할지 다른 expert로 보낼지, buffer를 더 키울지는 quality와 memory를 함께 보고 정한다."
        />

        <ExplainedFormula
          question="Auxiliary load-balancing loss는 실제로 어떤 식이고, 왜 f_i·P_i를 곱한 합을 쓰는가?"
          idea={
            <>
              실제 배정 비율 f_i는 argmax로 만들어져 미분할 수 없다.
              대신 router의 soft 확률 P_i는 미분 가능하다. 이 둘을 곱해
              더하면, f_i가 큰(많이 몰린) expert의 P_i를 낮추는 방향으로
              gradient가 흐르게 만들 수 있다.
            </>
          }
          formula={String.raw`f_i=\frac{1}{T}\sum_{x}\mathbf{1}[\arg\max_j p_j(x)=i],\quad P_i=\frac{1}{T}\sum_x p_i(x),\quad L_{\rm aux}=\alpha N\sum_{i=1}^{N}f_iP_i`}
          annotatedFormula={String.raw`\begin{aligned}
f_i&=\underbrace{\frac{1}{T}\sum_x\mathbf{1}[\arg\max_j p_j(x)=i]}_{\text{실제로 expert i에 배정된 token 비율(hard, 미분 불가)}}\\
P_i&=\underbrace{\frac{1}{T}\sum_x p_i(x)}_{\text{router가 expert i에 준 평균 확률(soft, 미분 가능)}}\\
L_{\rm aux}&=\underbrace{\alpha N\sum_{i=1}^{N}f_iP_i}_{\text{두 값이 모두 uniform(1/N)일 때 최소화되는 결합 항}}
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}f_i\\[8pt]=\underbrace{\frac{1}{T}\sum_x\mathbf{1}[\arg\max_j p_j(x){=}i]}_{\substack{\text{실제로 expert i에 배정된}\\[2pt]\text{token 비율(hard, 미분 불가)}}}\\[10pt]P_i=\underbrace{\frac{1}{T}\sum_x p_i(x)}_{\substack{\text{router가 expert i에 준}\\[2pt]\text{평균 확률(soft, 미분 가능)}}}\\[10pt]L_{\rm aux}=\underbrace{\alpha N\sum_{i=1}^{N}f_iP_i}_{\substack{\text{두 값이 모두}\\[2pt]\text{uniform(1/N)일 때}\\[2pt]\text{최소화되는 결합 항}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\frac{1}{T}\sum_x\mathbf{1}[\cdot]`,
              annotation: ["batch 안에서 실제로 expert i를 고른", "token 비율을 셈"],
            },
            {
              expression: String.raw`\frac{1}{T}\sum_x p_i(x)`,
              annotation: ["router softmax 확률을 평균해", "expert i에 준 soft weight 계산"],
            },
            {
              expression: String.raw`\alpha N\sum_i f_iP_i`,
              annotation: ["hard 배정과 soft 확률을 곱해 더한 뒤", "language-model loss에 더할 벌점 생성"],
            },
          ]}
          terms={[
            { symbol: "T", name: "Batch token 수", description: "이번 batch에서 routing한 전체 token 개수다." },
            { symbol: "N", name: "Expert 수", description: "분배 대상 expert 개수다." },
            { symbol: String.raw`\alpha`, name: "Aux loss 강도", description: "Balancing 항을 얼마나 강하게 반영할지 정하는 hyperparameter다(Switch Transformer는 0.01을 쓴다)." },
          ]}
          assumptions={[
            "f_i는 미분 불가능하지만 P_i를 통해서만 gradient가 흐른다.",
            "N개 expert에 완전히 균등하면(f_i=P_i=1/N) Σf_iP_i=1/N이라 L_aux=α로 최소가 된다.",
          ]}
          interpretation="한 expert가 모든 token을 받으면 Σf_iP_i=1이 되어 L_aux=αN으로 균등 상태보다 N배 커진다 — 이 penalty가 router의 쏠림을 억제한다."
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h3>보조 손실과 라우팅 편향, 처리 용량은 각각 어디에 작용할까?</h3>
          <p className="leading-8">
            균형 항을 language-model loss에 더해 router gradient를 바꾸는 쪽이 auxiliary load-balancing loss다. 반면 auxiliary-loss-free 방식의 routing bias는 선택 score에 별도 bias를 더하고 실제 mixture weight에서는 제외하는 식으로 분배만 조정할 수 있다.
          </p>
          <p className="leading-8">
            Capacity factor는 expert buffer가 받을 수 있는 token 수를 미리 정한다. 넘친 assignment를 drop하거나 다른 expert로 보내는 overflow policy가 그 뒤를 잇는다.
          </p>
          <p className="leading-8">
            균형 항을 지나치게 키우면 token 내용보다 균등 분배를 우선해 specialization을 해칠 수 있다. 반대쪽으로 capacity를 너무 작게 잡으면 중요한 token 경로가 drop되고, 넉넉히 잡으면 memory와 padding waste가 늘어난다.
          </p>
          <p className="leading-8">
            이런 움직임은 router entropy 하나만 봐서는 드러나지 않는다. 실무에서는 expert별 token count, dropped-token rate, per-expert GEMM size, all-to-all time을 task quality와 함께 측정한다.
          </p>
          <p className="leading-8">
            Load balancing loss의 정확한 f_i·P_i 식, bias만으로 균형을 잡는 auxiliary-loss-free 갱신 규칙, 두 장치가 늦었을 때 생기는 expert collapse의 되먹임과 sparsity ratio는{" "}
            <Link to="/cs/ai/moe-routing-and-load-balancing#loss">MoE routing 글</Link>이 이어서 계산한다.
          </p>
        </div>

        <PaperNote id="paper-switch-transformer" label="Switch Transformers" href="https://arxiv.org/abs/2101.03961">
          Switch Transformer가 풀려던 문제는 MoE의 routing·communication·training instability가 실제 확장을 어렵게 만든다는 점이었다. Token을 Top-1 expert로 보내 경로를 단순화하고 capacity·load balancing·lower-precision training recipe를 함께 제시했다. T5 계열과 논문의 hardware·data 조건에서 얻은 pretraining speed·quality 결과이므로, Top-1이 모든 batch size와 serving runtime에서 Top-2보다 낫다는 일반 법칙은 아니다.
        </PaperNote>
      </section>

      <section id="system-cost" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">매개변수 수와 비용을 네 항목으로 나눠 비교한다</h2>
        <ShortExplainer spec={COST_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            Model card의 “전체 600B, 활성 40B” 같은 표기는 capacity와 token별 경로를 빠르게 비교하는 데 유용하다. 다만 GPU memory와 latency를 직접 알려 주지는 않는다.
          </p>
          <p className="leading-8">
            모든 expert weight를 동시에 올려야 한다면 weight memory는 total parameter에 가깝고 token별 expert FFN multiply-add는 active expert에 가깝다. 여기에 shared attention·embedding·router·normalization과 communication이 더해진다.
          </p>
          <p className="leading-8">
            특히 expert parallelism에서는 token state를 expert가 있는 장치로 보내고 다시 가져온다. Dense model에서 주로 tensor-parallel collective를 고민했다면 MoE에서 새로 등장하는 병목은 dispatch·all-to-all·combine의 message size와 장치별 imbalance다.
          </p>
          <p className="leading-8">
            그래서 active parameter가 작아도 작은 batch에서 expert GEMM이 조각나거나 network overlap이 실패하면 latency는 낮아지지 않을 수 있다.
          </p>
        </div>

        <SystemCostViz />

        <ExplainedFormula
          question="Expert 수 n과 Top-k k가 parameter 장부를 어떻게 갈라놓는가?"
          idea={<>모든 token이 공유하는 parameter와 expert 하나의 parameter를 분리하면, 전체 저장량에는 n개를 더하고 token별 활성 경로에는 k개만 더할 수 있다.</>}
          formula={String.raw`\begin{aligned}
            P_{\mathrm{total}}&\approx P_{\mathrm{shared}}+nP_e \\
            P_{\mathrm{active}}&\approx P_{\mathrm{shared}}+kP_e
          \end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}
            \underbrace{P_{\mathrm{total}}}_{\text{저장량}}&\approx \underbrace{P_{\mathrm{shared}}}_{\text{모든 token 공용}}+\underbrace{nP_e}_{\text{expert 전부}} \\
            \underbrace{P_{\mathrm{active}}}_{\text{token별 경로}}&\approx P_{\mathrm{shared}}+\underbrace{kP_e}_{\text{고른 k개만}}
          \end{aligned}`} mobileFormula={String.raw`\begin{gathered}\underbrace{P_{\mathrm{total}}}_{\text{저장량}}\approx \underbrace{P_{\mathrm{shared}}}_{\substack{\text{모든 token}\\[2pt]\text{공용}}}+\underbrace{nP_e}_{\substack{\text{expert}\\[2pt]\text{전부}}}\\[8pt]\underbrace{P_{\mathrm{active}}}_{\substack{\text{token별}\\[2pt]\text{경로}}}\approx P_{\mathrm{shared}}+\underbrace{kP_e}_{\substack{\text{고른}\\[2pt]\text{k개만}}}\end{gathered}`}
          operations={[
            { expression: String.raw`nP_e`, annotation: ["checkpoint는 routed expert n개를", "모두 저장해야 하므로 n배로 늘어난다", "weight memory는 이 장부에 가깝다"] },
            { expression: String.raw`kP_e`, annotation: ["token 하나는 k개 expert만 지나므로", "n을 키워도 k를 유지하면 경로는 비슷", "다만 active parameter ≠ 실제 FLOPs"] },
          ]}
          terms={[
            { symbol: "P_{\\mathrm{shared}}", name: "공유 parameter", description: "Attention·embedding·normalization·shared expert처럼 모든 token이 쓰는 parameter다." },
            { symbol: "P_e", name: "expert 하나의 parameter", description: "같은 폭을 가정한 routed expert FFN 하나의 parameter 수다." },
            { symbol: "n", name: "전체 expert 수", description: "Checkpoint가 저장하는 routed expert 개수다." },
            { symbol: "k", name: "활성 expert 수", description: "Token 하나가 해당 layer에서 선택하는 routed expert 개수다." },
          ]}
          assumptions={[
            "모든 routed expert가 같은 크기라는 근사다.",
            "Active parameter는 실제 FLOPs가 아니다. Operation 종류와 reuse, sequence length, quantization을 생략했다.",
            "Shared expert가 있다면 Pshared와 active path 양쪽에 포함해야 한다.",
          ]}
          interpretation="n을 늘리고 k를 유지하면 total capacity를 크게 늘리면서 token별 expert 경로는 비슷하게 유지할 수 있다. 대신 weight memory와 routing·communication complexity는 커진다."
        />

        <ParamLedgerViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            이 식이 <strong>dense model</strong>과 <strong>sparse model</strong>을 가르는 지점이다. Dense model은 n=k=1인 경우와 같아서 parameter와 token별 FLOP이 같은 배수로 움직이지만, sparse model은 n을 늘려 parameter만 키우고 k는 그대로 둘 수 있어 두 축이 갈라진다.
          </p>
          <p className="leading-8">
            Shared 10B, expert당 2B, n=16이면 dense(12B) 대비 parameter는 42B로 3.5배지만 k=2를 유지하는 한 token별 expert FLOP은 2배에 그친다.
          </p>
        </div>

        <ExplainedFormula
          question="Expert parallel 장치 사이로 최소한 어느 정도의 token payload가 이동하는가?"
          idea={<>Token m개를 k개 expert로 복제해 hidden vector를 보내고 결과를 다시 받는다면, routing metadata와 protocol overhead를 빼도 forward payload는 두 방향에서 생긴다.</>}
          formula={String.raw`B_{\mathrm{dispatch+gather}}\gtrsim 2mkdb`}
          annotatedFormula={String.raw`\underbrace{B_{\mathrm{dispatch+gather}}}_{\text{왕복 payload}}\gtrsim \underbrace{2}_{\text{보내고 받기}}\,\underbrace{mk}_{\text{복제된 token}}\,\underbrace{db}_{\text{vector 하나 byte}}`} mobileFormula={String.raw`\begin{gathered}\underbrace{B_{\mathrm{dispatch+gather}}}_{\text{왕복 payload}}\\[8pt]\gtrsim \underbrace{2}_{\substack{\text{보내고}\\[2pt]\text{받기}}}\,\underbrace{mk}_{\substack{\text{복제된}\\[2pt]\text{token}}}\,\underbrace{db}_{\substack{\text{vector 하나}\\[2pt]\text{byte}}}\end{gathered}`}
          operations={[
            { expression: String.raw`2mkdb`, annotation: ["token m개를 k개 expert로 복제해 보내고", "결과를 다시 받으니 두 방향 payload", "2·2048·2·4096·2 byte ≈ 64 MiB"] },
            { expression: String.raw`\gtrsim`, annotation: ["metadata·padding·protocol을 뺀 하한", "실제 wire traffic과 시간은 더 크다"] },
          ]}
          terms={[
            { symbol: "m", name: "routed token 수", description: "한 MoE layer의 현재 batch에서 이동하는 token 수다." },
            { symbol: "k", name: "expert fan-out", description: "Token당 destination expert 개수다." },
            { symbol: "d", name: "hidden width", description: "장치 사이로 전달하는 token vector의 component 수다." },
            { symbol: "b", name: "component byte", description: "BF16이면 보통 2 byte처럼 payload datatype의 byte 수다." },
            { symbol: "B", name: "payload lower estimate", description: "보내기와 되돌리기를 합친 최소 data 규모의 근사다." },
          ]}
          assumptions={[
            "모든 assignment가 원격 장치로 간다고 본 보수적인 구조식이며 local expert 비율은 생략했다.",
            "Index·padding·alignment·collective protocol overhead와 compression은 포함하지 않았다.",
            "실제 latency는 bandwidth만이 아니라 message 크기, topology, congestion과 compute overlap에 좌우된다.",
          ]}
          interpretation="m=2048, k=2, d=4096, b=2라면 payload 항만 약 64 MiB다. 이 값이 곧 wire traffic이나 시간은 아니지만, k와 hidden width가 network budget을 직접 키운다는 사실은 보여 준다."
        />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            위 식의 “보내고 다시 받는다”는 두 단계로 나뉜다. Token을 expert가 있는 장치로 보내는 쪽이 dispatch이고, expert 출력을 원래 token 위치로 되돌리는 쪽이{" "}
            <strong>combine</strong>이다. Combine은 dispatch의 역연산으로, 같은 index로 흩어졌던 조각을 그 index로 다시 모아 원래 순서로 되돌린 뒤 routing weight로 합친다.
          </p>
          <p className="leading-8">
            실제로 몇 byte가 어느 GPU link를 건너는지는{" "}
            <Link to="/cs/ai/expert-parallelism-moe-systems#all-to-all">expert parallelism 글</Link>이 계산한다.
          </p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h3>서비스에서는 오래 걸리는 요청과 데이터가 모이는 위치를 살핀다</h3>
          <p className="leading-8">
            Batch가 작으면 선택된 expert마다 token이 몇 개 없어 GEMM 효율이 떨어진다. 반대로 batch가 커지면 all-to-all payload와 hot expert queue가 커질 수 있다.
          </p>
          <p className="leading-8">
            이 trade-off를 다루는 system policy가 expert placement, replica, node-limited routing, communication–compute overlap이다. 그래서 model architecture 비교에서는 active parameter만으로 부족하다. 실제 batch·parallel layout에서 나온 expert load histogram과 collective time을 함께 공개하지 않으면 비교가 성립하지 않는다.
          </p>
        </div>

        <PaperNote id="paper-gshard" label="GShard" href="https://arxiv.org/abs/2006.16668">
          GShard의 핵심 문제는 수백 billion parameter의 conditional computation을 수천 accelerator에 표현하고 분할하는 일이었다. Sharding annotation과 compiler transformation을 도입하고 Transformer의 Top-2 MoE를 2,048 TPU에 배치해 multilingual translation을 평가했다. 논문의 기여는 model layer뿐 아니라 distributed compilation·sharding에 있으므로, 600B라는 규모만 떼어 MoE 품질의 보편적 우위를 주장하면 안 된다.
        </PaperNote>
      </section>

      <section id="evolution" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">전문가 사이의 중복을 줄이고 더 세밀하게 조합하는 방법</h2>
        <ShortExplainer spec={EVOLUTION_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            초기 sparse MoE가 conditional computation을 실제 cluster에서 작동시키는 데 집중했다면, GShard와 Switch는 Transformer·distributed routing의 복잡도를 다뤘다.
          </p>
          <p className="leading-8">
            DeepSeekMoE는 routed expert를 더 작은 단위로 나눠 조합 수를 늘렸고 모든 token이 쓰는 shared expert를 따로 두었다. 공통 지식이 여러 routed expert에 반복되는 문제를 줄이려는 설계였다.
          </p>
          <p className="leading-8">
            이 계보는 “새 모델이 이전 모델보다 무조건 낫다”는 순위표로 읽히기 쉽다. 그런데 Top-1·Top-2·shared expert·fine-grained expert가 하는 일은 quality, specialization, router stability, GEMM shape, network topology 사이에서 예산을 다르게 배분하는 것이다.
          </p>
          <p className="leading-8">
            동일한 total parameter만 맞추거나 active parameter만 맞춘 비교로는 어느 구성 요소가 이득을 만들었는지 분리하기 어렵다.
          </p>
        </div>

        <EvolutionViz />

        <PaperNote id="paper-deepseekmoe" label="DeepSeekMoE" href="https://arxiv.org/abs/2401.06066">
          DeepSeekMoE가 제기한 문제는 conventional Top-k expert가 서로 겹치는 지식을 반복해서 배울 수 있다는 점이다. Expert를 더 잘게 나눠 더 많은 조합을 만들고, 공통 지식을 담당하는 shared expert를 routed expert에서 분리한 것이 핵심이다. 2B·16B와 preliminary 145B 조건의 비교 결과는 이 설계의 가능성을 보여 주지만, expert specialization이 언제나 사람이 해석할 수 있는 domain으로 분리된다거나 모든 hardware에서 같은 efficiency를 얻는다는 뜻은 아니다.
        </PaperNote>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h3>Kimi K3의 LatentMoE는 전문가가 받는 입력의 차원을 줄인다</h3>
          <p className="leading-8">
            Kimi K3는 routed/shared expert 구분에 더해 expert가 받는 표현을 작은 latent dimension으로 내렸다가 다시 올리는 LatentMoE를 쓴다. 이는 MoE의 기본 정의가 아니라 K3가 width 방향의 비용을 다시 배분한 확장이다. KDA·Attention Residuals와 함께 어떤 계산을 줄이고 무엇을 추가했는지는 <Link to="/cs/ai/kimi-k3-architecture#axes">Kimi K3 아키텍처 글</Link>에서 이어서 다룬다.
          </p>
          <h3>모델 비교에 꼭 필요한 기록</h3>
          <p className="leading-8">
            전체·활성 parameter, routed/shared expert 수, Top-k, expert FFN shape, router normalization과 bias를 함께 기록한다. Capacity·overflow policy, auxiliary loss, expert-parallel topology, per-expert token histogram도 같은 장부에 남긴다.
          </p>
          <p className="leading-8">
            이 항목이 빠지면 “MoE라서 빠르다”는 말이 training compute인지 serving latency인지, weight memory인지 network cost인지 확인할 수 없다.
          </p>
        </div>
      </section>
      <LlmArchitectureMapReturn
        title="MoE는 token마다 Top-k expert만 계산하지만 모든 expert weight의 저장량과 dispatch·all-to-all 비용까지 같은 비율로 줄이지는 않는다."
        detail="다음 글은 router가 만든 선택이 특정 expert에 쏠릴 때 load-balancing loss·bias·capacity가 각각 어디에 개입하는지 계산한다."
        nextHref="/cs/ai/moe-routing-and-load-balancing"
        nextLabel="다음: MoE routing"
      />
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ transformers: mixtureOfExpertsTree }}
        projectMetas={{
          transformers: {
            id: "transformers",
            label: "HuggingFace transformers · Python",
            badgeClass: "bg-yellow-500/10 border-yellow-500 text-yellow-700",
          },
        }}
      />
    </>
  );
}
