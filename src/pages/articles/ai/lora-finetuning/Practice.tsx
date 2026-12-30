import ShortExplainer from "@/components/viz/ShortExplainer";
import { LT_PRACTICE } from "./viz/release-flows.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import { CitationBlock } from "@/components/ui/citation";
import { Link } from "react-router-dom";
import ResumeTimelineViz from "./viz/ResumeTimelineViz";
import RequantizeGridViz from "./viz/RequantizeGridViz";

export default function Practice() {
  return (
    <section id="practice" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        배포 단위는 adapter 파일 하나가 아니다
      </h2>
      <div className="not-prose my-6"><ShortExplainer spec={LT_PRACTICE} /></div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          학습이 끝나면 작은 adapter checkpoint가 남는다. 그런데 이 파일만으로는 같은 모델을 되살릴 수 없다. Adapter는 정확한 base revision, tokenizer, target module 위에서만 뜻이 있기 때문이다.
        </p>
        <p>
          그래서 실제로 배포하는 단위는 base와 adapter를 함께 식별하고 load·merge와 task 평가를 통과한 serving artifact다. 이름이 비슷해도 base hash나 module shape가 다르면 말없이 넘어가지 말고 실패시켜야 한다.
        </p>
        <p>
          평가에서는 frozen base와 adapter를 켠 model을 같은 prompt, 같은 decoding으로 비교하고, 가능하면 full fine-tuning baseline도 넣는다. Target 성능과 더불어 general capability, format, safety, 긴 길이, seed variance까지 봐야 좋아진 것과 나빠진 것이 갈린다.
        </p>
      </div>
      <ProgressiveDetail
        title="재현 가능한 adapter manifest에는 무엇을 고정해야 할까?"
        preview="Base·tokenizer·adapter 구조·학습 데이터·배포 변환을 version이 붙은 artifact 하나로 묶어야 한다."
      >
        <p>
          Base revision과 hash, tokenizer, chat template, target module, rank, α, dropout, initialization, quantization config를 적는다. Data split과 training code revision도 같은 manifest에 잇는다.
        </p>
        <p>
          Merge 전후를 비교할 때는 logit maximum error와 relative error의 허용치를 먼저 정해 두고 task metric을 함께 확인한다. QLoRA라면 full-precision LoRA와도 비교해 quantized base에서 생긴 차이를 떼어 본다.
        </p>
      </ProgressiveDetail>
      <div id="checkpoint-resume" className="scroll-mt-24">
        <h3 className="mt-10 text-xl font-bold">
          전원이 꺼진 뒤 weight만 읽어서는 같은 학습을 이어 간 것이 아니다
        </h3>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            (가정) 2,000번째 갱신을 목표로 LoRA를 학습하다가 1,800번째 갱신 직후 worker가 죽었다. Adapter weight만 다시 읽었더니 loss는 계속 내려갔지만 learning rate가 처음 값으로 돌아갔고 이미 본 mini-batch를 다시 읽었다. 파일은 살아났는데 학습의 진행 상태는 돌아오지 않은 사건이다.
          </p>
          <p>
            이 차이를 보려면 저장하는 목적을 둘로 가른다. 추론용 adapter에는 base model 위에 얹을 작은 weight와 설정이 남고, 중단 복구용 checkpoint에는 다음 optimizer update를 같은 자리에서 계산하는 데 필요한 상태가 남는다. 두 묶음은 겹치기도 하지만 완료 조건은 다르다.
          </p>
        </div>
        <div className="not-prose my-8 max-w-full overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-y border-border bg-muted/30">
                <th className="px-3 py-3">복원할 것</th>
                <th className="px-3 py-3">1,800 step 사례에서 맡는 일</th>
                <th className="px-3 py-3">빠졌을 때 보이는 증상</th>
                <th className="px-3 py-3">확인할 증거</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                ["Model·adapter state", "1,800번째 갱신까지 배운 값", "loss가 과거 지점과 전혀 이어지지 않음", "tensor key·shape·digest"],
                ["Optimizer state", "momentum·moment 같은 누적량", "첫 갱신의 크기와 방향이 달라짐", "optimizer state file과 parameter group"],
                ["Scheduler state", "1,801번째 learning rate", "warmup이나 decay가 처음부터 다시 시작", "global step과 learning rate"],
                ["RNG state", "dropout·sampling의 다음 난수", "같은 seed를 다시 줘도 중간 지점 뒤가 달라짐", "Python·NumPy·framework·device RNG"],
                ["Data position", "다음에 읽을 batch·sampler 위치", "이미 본 sample을 반복하거나 일부를 건너뜀", "sampler epoch·cursor·worker topology"],
              ].map((row) => (
                <tr key={row[0]} className="align-top">
                  {row.map((cell) => <td key={cell} className="px-3 py-3 leading-6 text-muted-foreground">{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ResumeTimelineViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Transformers Trainer의 현재 공식 경로에서는 checkpoint 디렉터리를 지정해 학습을 재개한다. 호출이 성공한 것만으로는 부족해서, 재개 전 마지막 기록과 재개 후 첫 기록을 놓고 global step, learning rate, data position, checkpoint digest를 대조해야 한다.
          </p>
        </div>
        <pre className="not-prose my-6 max-w-full overflow-x-auto rounded-xl border border-border bg-muted/20 p-4 text-sm leading-6"><code>{`# Hugging Face Transformers Trainer의 현재 API
checkpoint = "out/checkpoint-1800"
trainer.train(resume_from_checkpoint=checkpoint)

# 별도 실행 기록에 남길 최소 판독값(예시)
receipt = {
    "checkpoint": checkpoint,
    "global_step_before": 1800,
    "global_step_after_first_update": 1801,
    "lr_before": 1.2e-5,
    "lr_after": 1.199e-5,
    "dataset_revision": "sha256:…",
    "sampler_cursor": 57600,
}`}</code></pre>
        <div className="not-prose my-6 grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-emerald-600/30 bg-emerald-500/5 p-4">
            <p className="text-xs font-bold uppercase tracking-wide">정상 판독 · 예시 출력</p>
            <pre className="mt-3 whitespace-pre-wrap rounded-lg bg-background p-3 text-xs leading-5"><code>{`step 1800 → 1801
lr 1.200e-05 → 1.199e-05
sampler cursor 57,600 → 57,632
checkpoint digest: match`}</code></pre>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">진행 좌표가 뒤로 가지 않고 이어지며 입력 revision도 같다. 이 증거가 있어야 “재개했다”고 말할 수 있다.</p>
          </div>
          <div className="rounded-xl border border-rose-600/30 bg-rose-500/5 p-4">
            <p className="text-xs font-bold uppercase tracking-wide">실패 판독 · 예시 출력</p>
            <pre className="mt-3 whitespace-pre-wrap rounded-lg bg-background p-3 text-xs leading-5"><code>{`step 1800 → 1
lr 1.200e-05 → 2.000e-04
sampler cursor 57,600 → 32
optimizer state: missing`}</code></pre>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">Weight는 읽었지만 optimizer run은 새로 시작했다. 이전 실행과 같은 run에 덮어 적지 말고 새 attempt로 기록한다.</p>
          </div>
        </div>
        <CitationBlock
          source="Hugging Face Transformers · Trainer features"
          citeKey={1}
          href="https://huggingface.co/docs/transformers/trainer_recipes#resume-training-from-a-checkpoint"
        >
          현재 문서는 resume 때 optimizer·scheduler·RNG state를 복원한다고 설명하면서, model만 저장한 checkpoint에는 optimizer와 scheduler가 없어 처음부터 다시 시작한다는 경계도 함께 밝힌다. JIT checkpoint는 불완전 저장 표식과 종료 유예 시간까지 따로 확인해야 한다.
        </CitationBlock>
        <CitationBlock
          source="Hugging Face PEFT · Checkpoint format"
          citeKey={2}
          href="https://huggingface.co/docs/peft/main/developer_guides/checkpoint"
        >
          PEFT의 adapter 저장물에는 adapter weight와 설정이 담기며 원본 base model이 따로 필요하다. 따라서 adapter가 load된다고 해서 optimizer step을 이어 갈 training checkpoint가 온전하다는 뜻은 아니다.
        </CitationBlock>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            학습을 끝낼 때 재개용 checkpoint를 그대로 production에 올리지는 않는다. Base revision, adapter와 tokenizer digest, chat template, data·code revision, held-out slice 결과, merge·quantization 경로를 새 후보 묶음으로 만들어 아래의 동치 검사와 task gate를 통과시킨다. 여기부터는 학습 복구가 아니라 배포 승격의 문제다.
          </p>
        </div>
      </div>
      <ExplainedFormula
        question="Unmerged LoRA를 base weight에 합쳐도 같은 linear output이 나오는 이유는 무엇일까?"
        idea={<>분배법칙을 쓰면 W와 sBA를 먼저 더해 새 weight 하나를 만들 수 있다. 같은 dtype에 dropout을 끈 deterministic inference라면 두 경로의 결과는 수치 오차 범위 안에서 일치해야 한다.</>}
        formula={String.raw`\begin{aligned}
Wx+sBAx&=(W+sBA)x\\
&=W'x\\
W'&=W+sBA
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}\underbrace{Wx+sBAx}_{\text{unmerged: 두 경로 합}}&=(\underbrace{W+sBA}_{\text{base+adapter delta}})x\\&=\underbrace{W'x}_{\text{merged: matmul 한 번}}\\W'&=W+sBA\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\underbrace{Wx+sBAx}_{\text{unmerged: 두 경로 합}}\\[8pt]=(\underbrace{W+sBA}_{\text{base+adapter delta}})x\\[9pt]=\underbrace{W'x}_{\text{merged: matmul 한 번}}\\[9pt]W'=W+sBA\end{gathered}`}
        operations={[
          { expression: String.raw`(W+sBA)x`, annotation: ["분배법칙으로 base weight와", "low-rank delta를 먼저 더해 둔다"] },
          { expression: String.raw`W'x`, annotation: ["합친 W′ 하나로 같은 linear output", "dropout이 꺼진 같은 dtype이면", "logit max error가 수치 오차 안이어야 함"] },
        ]}
        terms={[
          { symbol: "W", name: "base weight", description: "Adapter와 맞물리는 원본 linear weight." },
          { symbol: "sBA", name: "adapter delta", description: "학습된 low-rank update를 base shape로 펼친 값." },
          { symbol: "W'", name: "merged weight", description: "Base와 adapter를 합쳐 matmul 한 번으로 돌릴 수 있는 새 artifact." },
        ]}
        assumptions={["Inference에서 adapter dropout이 꺼져 있고 bias·dtype·operator가 같다.", "Base revision과 target module shape가 학습 때와 일치한다.", "Quantization·rounding·다른 누산이 끼면 bit 단위 일치가 아니라 허용치와 task metric으로 비교한다."]}
        interpretation="Unmerged output과 merged output의 logit 최대 오차를 먼저 확인하고 task metric과 latency를 비교한다. Adapter 여러 개를 동적으로 바꿔야 한다면 merge의 이득과 routing의 유연성을 맞바꾸게 된다."
      />
      <RequantizeGridViz />
      <ExplainedFormula
        question="QLoRA adapter를 merge하고 나면 ‘원래 4-bit base에 adapter만 더했다’고 볼 수 없는 이유는 무엇일까?"
        idea={<>Quantizer Q는 rounding과 clipping이 있는 비선형 연산이라 보통 덧셈을 보존하지 않는다. Dequantize한 base에 delta를 더해 다시 quantize하면 code·scale·오차가 새로 정해진 artifact가 된다.</>}
        formula={String.raw`\begin{aligned}
\widetilde W&=D(q_W,s_W)+sBA\\
Q(\widetilde W)&\ne q_W+Q(sBA)\\
&\text{(generally)}
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}\widetilde W&=\underbrace{D(q_W,s_W)}_{\text{4-bit base 복원}}+\underbrace{sBA}_{\text{학습된 delta}}\\\underbrace{Q(\widetilde W)}_{\text{다시 quantize}}&\ne \underbrace{q_W+Q(sBA)}_{\text{원래 code에 delta만 추가}}\\&\text{(generally)}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\widetilde W=\underbrace{D(q_W,s_W)}_{\text{4-bit base 복원}}+\underbrace{sBA}_{\text{학습된 delta}}\\[9pt]\underbrace{Q(\widetilde W)}_{\text{다시 quantize}}\ne \underbrace{q_W+Q(sBA)}_{\substack{\text{원래 code에}\\[2pt]\text{delta만 추가}}}\\[9pt]\text{(generally)}\end{gathered}`}
        operations={[
          { expression: String.raw`D(q_W,s_W)+sBA`, annotation: ["frozen 4-bit code를 dequantize해", "higher precision delta를 더한다"] },
          { expression: String.raw`q_W+Q(sBA)`, annotation: ["rounding·clipping은 덧셈을 보존하지 않아", "requantize하면 새 code·scale·오차를 가진", "별도의 artifact가 된다"] },
        ]}
        terms={[
          { symbol: "Q,D", name: "quantize · dequantize", description: "Real-valued weight와 low-bit code/metadata를 오가는 변환." },
          { symbol: "q_W,s_W", name: "base quantized artifact", description: "QLoRA 학습에 쓴 frozen code와 scale." },
          { symbol: "sBA", name: "learned delta", description: "Higher precision으로 학습한 adapter update." },
          { symbol: "W tilde", name: "merged real-valued weight", description: "Dequantize한 base에 adapter delta를 더한, 아직 다시 quantize하기 전의 weight." },
        ]}
        assumptions={["Requantization method·grouping·calibration·dtype·kernel을 새 artifact manifest에 적는다.", "Merged fp16/bf16과 merged-requantized의 품질을 각각 unmerged QLoRA와 비교한다.", "Scalar나 quantization cell에 따라 우연히 같은 값이 나와도 일반적인 선형성은 아니다."]}
        interpretation="Merge한 뒤 4-bit로 다시 저장하면 quantization error가 새로 생긴다. 그래서 unmerged 4-bit base+adapter, merged higher-precision, merged+requantized를 checksum과 benchmark를 따로 두어 승인한다."
      />
      <div className="not-prose my-8 rounded-xl border border-border bg-muted/20 p-5">
        <p className="text-sm font-semibold">여러 adapter를 동시에 서빙하려면</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Adapter를 합칠지, base는 한 번만 올리고 요청마다 adapter를 갈아 끼울지는 학습 산출물의 승격과는 다른 운영 문제다. Adapter의 적재·퇴거, 요청별 선택, batching과 GPU memory 관리는 전용 글에서 요청 하나를 끝까지 따라가며 설명한다.
        </p>
        <Link
          className="mt-3 inline-flex text-sm font-medium text-primary hover:underline"
          to="/cs/ai/multi-adapter-serving"
        >
          Multi-Adapter Serving으로 이어서 보기 →
        </Link>
      </div>
      <div id="standard-peft-lora" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">공식 구현 참고 · Hugging Face PEFT LoRA</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          PEFT 문서는 현재 LoraConfig의 rank, alpha, target_modules, dropout, bias, modules_to_save를 설명하고, initialization과 merge에 관한 구현 경계도 함께 적어 둔다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          특정 version의 default를 영원한 표준으로 여기지 않는다. 실제 설치한 version의 config, checkpoint format, target module mapping을 manifest에 고정해야 한다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://huggingface.co/docs/peft/main/package_reference/lora" target="_blank" rel="noreferrer">현재 LoraConfig와 구현 옵션 보기</a>
      </div>
    </section>
  );
}
