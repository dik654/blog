import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import LoopViz from "./viz/LoopViz";
import { TP_LOOP } from "./viz/sectionHeads.shorts";
import AccumulationClockViz from "./viz/AccumulationClockViz";
import AmpClipOrderViz from "./viz/AmpClipOrderViz";

export default function Loop() {
  return (
    <section id="loop" className="mb-16 scroll-mt-20" data-teach-level="2">
      <h2 className="mb-6 text-2xl font-bold">
        Batch 시계와 update 시계
      </h2>
      <div className="not-prose my-8">
        <ShortExplainer spec={TP_LOOP} />
      </div>
      <div className="not-prose my-8">
        <LoopViz />
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Training phase에서는 <code>model.train()</code> 뒤에 forward·loss·backward를 수행하고, 정해 둔 accumulation이 끝나면 optimizer를 update한다. Validation phase에서는{" "}
          <code>model.eval()</code>과 <code>torch.inference_mode()</code> 또는{" "}
          <code>no_grad()</code> 안에서 prediction과 metric만 계산한다.
        </p>
        <p>
          <code>eval()</code>은 Dropout·BatchNorm의 module behavior를 바꾸고,
          <code>inference_mode()</code>는 autograd 기록을 끈다. 그러니 한쪽이 다른 쪽을 대신하지 못한다.
        </p>
      </div>
      <div className="not-prose my-8">
        <AccumulationClockViz />
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Scheduler·logging·checkpoint 주기를 “step”으로 적는다면 그 step이 micro-batch iteration인지 optimizer update인지 반드시 밝혀야 한다. Gradient accumulation을 켜면 두 숫자가 벌어지고, resume 뒤 scheduler가 한 칸 밀리는 흔한 원인이 여기서 나온다.
        </p>
      </div>

      <ExplainedFormula
        question="Micro-batch를 A번 모을 때 실제 update가 보는 batch 크기는 얼마일까?"
        idea={
          <>
            Rank 하나가 micro-batch 크기 Bmicro를 A번 누적하고, W개의 data-parallel rank가 서로 다른 sample의 gradient를 평균내면, optimizer update 한 번에 반영되는 sample 수는 곱으로 늘어난다.
          </>
        }
        formula={String.raw`\begin{aligned}B_{\mathrm{effective}}&=B_{\mathrm{micro}}\times A\times W,\\\bar L&=\frac{1}{A}\sum_{r=1}^{A}L_r.\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}B_{\mathrm{effective}}&=\underbrace{B_{\mathrm{micro}}\times A\times W}_{\text{update당 sample 수}},\\\bar L&=\underbrace{\frac{1}{A}\sum_{r=1}^{A}L_r}_{\text{누적 loss 평균}}.\end{aligned}`}
        operations={[
          {
            expression: String.raw`B_{\mathrm{micro}}\times A\times W`,
            annotation: [
              "rank당 micro-batch × 누적 횟수 × rank 수",
              "B_micro=16, A=4, W=8이면 512 samples",
              "scheduler가 세는 step은 이 update 단위",
            ],
          },
          {
            expression: String.raw`\frac{1}{A}\sum_{r=1}^{A}L_r`,
            annotation: [
              "A개 micro-batch loss를 더해 A로 나눔",
              "각 loss를 A로 나눠 backward한 것과 같음",
              "마지막 미완성 누적은 실제 개수로 재정규화",
            ],
          },
        ]}
        terms={[
          {
            symbol: "B_micro",
            name: "per-rank micro-batch",
            description:
              "한 rank가 forward/backward 한 번에 처리하는 sample 수다.",
          },
          {
            symbol: "A",
            name: "accumulation steps",
            description:
              "Optimizer update 전에 gradient를 모으는 micro-batch 횟수다.",
          },
          {
            symbol: "W",
            name: "data-parallel world size",
            description:
              "서로 다른 data shard를 처리하고 gradient를 reduce하는 rank 수다.",
          },
          {
            symbol: "L̄",
            name: "normalized accumulated loss",
            description:
              "크기가 같은 micro-batch에서 각 loss를 A로 나눠 backward한 것과 같은 평균 objective다.",
          },
        ]}
        assumptions={[
          "각 rank와 micro-batch의 sample 수가 같고 DDP가 rank gradient를 평균낸다.",
          "마지막의 미완성 accumulation은 실제 sample count로 다시 정규화하거나, 명시적으로 drop한다.",
          "Token 수가 다른 sequence batch라면 sample 평균 대신 valid-token numerator·denominator를 누적해야 할 수 있다.",
        ]}
        interpretation="Bmicro=16, A=4, W=8이면 optimizer는 update 한 번마다 명목상 512 samples의 평균 gradient를 반영한다. Scheduler가 의도한 기준이 update라면 이때 한 번 움직인다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>AMP에서 clip의 대상은 scale을 걷어 낸 실제 gradient</h3>
        <p>
          현재 PyTorch API는{" "}
          <code>torch.amp.autocast(&quot;cuda&quot;, ...)</code>와
          <code>torch.amp.GradScaler(&quot;cuda&quot;, ...)</code>를 쓴다. Autocast는 연산별로 낮은 precision이나 FP32를 고를 뿐, model 전체를 무조건{" "}
          <code>half()</code>로 바꾸는 기능이 아니다. FP16의 작은 gradient가 0으로 사라지는 문제를 줄이려고 loss scaling을 쓸 수 있다.
        </p>
      </div>

      <div className="not-prose my-8">
        <AmpClipOrderViz />
      </div>

      <ExplainedFormula
        question="Loss scaling이 learning rate를 바꾸지 않으면서 작은 FP16 gradient를 어떻게 지킬까?"
        idea={
          <>
            Backward 전에 loss를 s배 하면 gradient도 s배가 된다. Optimizer가 쓰기 전에 s로 다시 나누면 원래 gradient가 돌아오고, overflow가 발견되면 update를 건너뛰며 scale을 줄일 수 있다.
          </>
        }
        formula={String.raw`\begin{aligned}g_{\mathrm{scaled}}&=\nabla_{\theta}(sL)=s\nabla_{\theta}L,\\g&=g_{\mathrm{scaled}}/s.\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}g_{\mathrm{scaled}}&=\underbrace{\nabla_{\theta}(sL)=s\nabla_{\theta}L}_{\text{s배 키운 gradient}},\\g&=\underbrace{g_{\mathrm{scaled}}/s}_{\text{원래 gradient 복원}}.\end{aligned}`}
        operations={[
          {
            expression: String.raw`\nabla_{\theta}(sL)=s\nabla_{\theta}L`,
            annotation: [
              "loss를 s배 하고 backward하면",
              "gradient도 정확히 s배",
              "FP16에서 0이 될 작은 값을 표현 범위 안으로",
            ],
          },
          {
            expression: String.raw`g_{\mathrm{scaled}}/s`,
            annotation: [
              "optimizer 전에 s로 나눠 원래 gradient 복원",
              "unscale 뒤에 clip해야 threshold가 유효",
              "overflow면 update 건너뛰고 s를 줄임",
            ],
          },
        ]}
        terms={[
          {
            symbol: "L",
            name: "unscaled loss",
            description: "원래 최적화하려는 batch objective다.",
          },
          {
            symbol: "s",
            name: "loss scale",
            description:
              "작은 gradient를 FP16 표현 범위 안으로 올리기 위한 동적 배율이다.",
          },
          {
            symbol: "g_scaled",
            name: "scaled gradient",
            description:
              "Backward 직후 parameter에 저장되는, scale이 적용된 gradient다.",
          },
          {
            symbol: "g",
            name: "unscaled gradient",
            description:
              "Clip·optimizer update 전에 복원해야 하는 실제 gradient다.",
          },
        ]}
        assumptions={[
          "Scale s는 해당 backward 전체에 같은 값으로 적용된다.",
          "Gradient norm 계산과 clipping은 scaler.unscale_ 뒤에 수행한다.",
          "BF16은 FP16보다 지수 범위가 넓지만, NaN·Inf와 validation parity 검사는 여전히 필요하다.",
        ]}
        interpretation="Scaled gradient를 그대로 clip하면 clip threshold의 뜻이 s에 따라 바뀌어 training dynamics가 의도와 달라진다."
      />

      <div
        id="docs-pytorch-amp"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">
          공식 문서 따라 읽기 · Automatic Mixed Precision
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          PyTorch 문서는 autocast를 forward와 loss 구간에 적용하고 backward는 context 밖에서 실행하라고 안내한다. FP16을 GradScaler와 함께 쓰는 일반 경로도 설명하지만, 모든 model이 FP16 범위와 호환된다고 보장하지는 않는다. Scale이 항상 1보다 크다는 보장도 없다.
        </p>
        <a
          className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
          href="https://docs.pytorch.org/docs/stable/amp.html"
          target="_blank"
          rel="noreferrer"
        >
          현재 AMP API와 op별 dtype 정책 보기
        </a>
      </div>
    </section>
  );
}
