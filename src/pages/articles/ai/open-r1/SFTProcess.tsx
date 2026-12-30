import ExplainedFormula from "@/components/ui/explained-formula";
import SFTBoundaryViz from "./viz/SFTBoundaryViz";
import GlobalBatchViz from "./viz/GlobalBatchViz";

const decisions = [
  ["Checkpoint", "base · instruct · distilled 중 어느 policy에서 시작하는가"],
  ["Template", "role marker · reasoning block · assistant prefill은 무엇인가"],
  ["Termination", "chat template의 turn end와 trainer EOS가 일치하는가"],
  ["Sequence", "truncation · packing · loss mask가 trace 경계를 보존하는가"],
] as const;

export default function SFTProcess() {
  return (
    <section id="sft-process" data-teach-level="mechanism" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        SFT는 교사 모델이 생성한 풀이에서 토큰의 분포를 배운다
      </h2>

      <SFTBoundaryViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          Supervised fine-tuning은 problem과 검증된 solution trace를 sequence 하나로 만들고, 정답 token의 다음-token likelihood를 높이며, Distillation에서는 작은 model이 teacher의 답변 형식과 풀이 패턴을 빠르게 익힌다. Multi-stage recipe에서는 뒤이은 RL이 쓸모 있는 reward를 받을 cold-start policy를 만든다.
        </p>
        <p className="leading-8">
          그렇다고 SFT trace가 faithful한 내부 추론을 증명하지는 않는다. Final answer가 맞다는 verifier 판정이 중간 설명의 모든 문장이 옳다는 보증은 아니다. Student는 teacher가 자주 쓰는 표현·길이·형식의 shortcut까지 함께 배울 수 있다.
        </p>
        <p className="leading-8">
          응답에만 손실을 매기는 방법과 정답을 입력으로 쓰는 방법, 예시를 묶을 때 지킬 경계는
          <a href="/cs/ai/supervised-fine-tuning"> SFT 글</a>에서,
          교사 모델이 만든 문자열을 학생 모델의 토크나이저로 다시 변환하는
          원리는 <a href="/cs/ai/knowledge-distillation">지식 증류 글</a>에서 다룬다. 이 절은 그 두 원리를 Open-R1 reasoning trace에 적용할 때 chat template·EOS·길이 budget이 어떻게 재현 조건이 되는지에 집중한다.
        </p>
      </div>

      <ExplainedFormula
        question="Reasoning SFT는 completion 하나의 어느 token에서 무엇을 최소화할까?"
        idea={
          <>
            Teacher forcing으로 이전 정답 token을 context에 넣고, 다음 정답 token의 negative log-likelihood를 합한다. Prompt를 condition으로만 쓸 때는 prompt 위치의 loss mask를 0으로 둔다.
          </>
        }
        formula={String.raw`\begin{aligned}
Z&=\sum_{t=1}^{T}m_t\\
\mathcal L_{\mathrm{SFT}}&=-\frac1Z\sum_{t=1}^{T}m_t\log p_\theta(y_t\mid x,y_{<t})
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
Z&=\underbrace{\sum_{t=1}^{T}m_t}_{\text{학습할 token 수}}\\
\mathcal L_{\mathrm{SFT}}&=-\underbrace{\frac1Z}_{\text{token당 평균}}\sum_{t=1}^{T}\underbrace{m_t}_{\text{prompt면 0}}\underbrace{\log p_\theta(y_t\mid x,y_{<t})}_{\text{정답 prefix 뒤 정답 확률}}
\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}Z=\underbrace{\sum_{t=1}^{T}m_t}_{\text{학습할 token 수}}\\[9pt]\mathcal L_{\mathrm{SFT}}=-\underbrace{\frac1Z}_{\substack{\text{token당}\\[2pt]\text{평균}}}\sum_{t=1}^{T}\\[8pt]\underbrace{m_t}_{\substack{\text{prompt면}\\[2pt]\text{0}}}\underbrace{\log p_\theta(y_t\mid x,y_{<t})}_{\text{정답 prefix 뒤 정답 확률}}\end{gathered}`}
        operations={[
          { expression: String.raw`\sum_{t=1}^{T}m_t`, annotation: ["mask가 1인 assistant token만 센다", "prompt·padding 위치는 0"] },
          { expression: String.raw`\log p_\theta(y_t\mid x,y_{<t})`, annotation: ["teacher forcing: 이전 정답 token을", "context에 넣고 다음 정답 token에", "둔 확률의 log"] },
          { expression: String.raw`\begin{gathered}-\frac1Z\sum_{t=1}^{T}\\[8pt]m_t\log p_\theta(y_t\mid x,y_{<t})\end{gathered}`, annotation: ["reasoning trace·답·종료 token의 NLL을", "Z로 나눠 길이에 무관한 scale로"] },
        ]}
        terms={[
          {
            symbol: "x",
            name: "prompt",
            description:
              "Problem, system message, user turn을 포함한 condition이다.",
          },
          {
            symbol: "y_t",
            name: "target token",
            description:
              "Reasoning trace, final answer, 종료 token에 속한 t번째 정답 token이다.",
          },
          {
            symbol: "m_t",
            name: "loss mask",
            description:
              "학습할 assistant token이면 1, prompt·padding처럼 뺄 위치면 0이다.",
          },
          {
            symbol: "Z",
            name: "supervised token 수",
            description: "Mask가 1인 token 개수로 loss의 scale을 정규화한다.",
          },
          {
            symbol: "p_\\theta",
            name: "student policy",
            description:
              "이전 정답 prefix가 주어졌을 때 다음 token에 둔 확률이다.",
          },
        ]}
        assumptions={[
          "Completion-only loss를 예로 들었으므로 실제 trainer의 masking·packing 설정을 확인해야 한다.",
          "Teacher forcing loss가 낮아도 free-running generation에서 같은 trajectory가 나온다는 보장은 없다.",
        ]}
        interpretation="SFT는 verifier의 정답 함수를 직접 배우지 않고, 골라 둔 teacher trace를 token 단위로 흉내 낸다. 그래서 dataset selection과 loss mask가 곧 behavior 계약이 된다."
      />

      <div className="not-prose my-8 grid gap-4 sm:grid-cols-2">
        {decisions.map(([title, body]) => (
          <div key={title} className="min-w-0 border-t border-border/80 pt-4">
            <p className="text-sm font-bold text-foreground">{title}</p>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              {body}
            </p>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>처음부터 보상을 받을 수 있는지 살펴보고 예비 학습을 결정한다</h3>
        <p className="leading-8">
          R1-Zero의 특징은 SFT 없이 base model에 RL을 적용한 데 있다. 다만 초기 policy가 parser가 읽을 만한 답이나 code를 거의 만들지 못하면 reward는 대부분 0이다.
        </p>
        <p className="leading-8">
          이럴 때 작은 cold-start SFT는 “정답을 가르친다”기보다 verifier가 가려낼 수 있는 output 영역으로 policy를 옮기는 일이다. verifiable output을 이미 충분히 만드는 base model이라면 SFT 없이 RL이 일으키는 변화를 관찰하기도 한다.
        </p>

        <h3>YAML 설정값을 가져오기 전에 쓸 수 있는 토큰 수를 다시 계산한다</h3>
      </div>

      <GlobalBatchViz />

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-8">
          Open-R1 recipe는 특정 checkpoint와 GPU topology에서 돌린 예시다. GPU 수를 바꾸면 per-device batch와 gradient accumulation을 조정해 global batch를 유지한다.
        </p>
        <p className="leading-8">
          Max sequence length, packing, truncation을 적용한 뒤의 실제 supervised token 수도 기록한다. Reasoning trace는 길이 분포가 넓어서, sample 수가 같아도 update당 token budget은 크게 달라진다.
        </p>
      </div>

      <div
        id="standard-open-r1-sft"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">
          공식 구현 · Open-R1 SFT recipe
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          지금 공개 저장소에는 distilled reasoning trace를 쓰는 SFT 명령과 recipe가 있다. GPU 수가 달라지면 per-device batch나 gradient accumulation을 조정해 global batch를 유지하라고 안내한다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Tokenizer의 chat template과 EOS가 맞지 않으면 종료와 format을 배우는 것도 달라지므로, 예시 YAML의 숫자보다 실제 serialization을 먼저 본다. 여기서 확인되는 것은 지금 저장소의 동작이지, 모든 base model에 같은 learning rate와 epoch가 최적이라는 주장이 아니다.
        </p>
        <a
          className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
          href="https://github.com/huggingface/open-r1#training-models"
          target="_blank"
          rel="noreferrer"
        >
          공식 SFT 명령과 template 주의사항 보기
        </a>
      </div>
    </section>
  );
}
