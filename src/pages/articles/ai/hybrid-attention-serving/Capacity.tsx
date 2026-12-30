import ShortExplainer from "@/components/viz/ShortExplainer";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import {
  CACHE_GROUP_SHORT,
  CAPACITY_FLOW_SHORT,
  CAPACITY_FORMULA_SHORT,
  LOG_TWO_LINES_SHORT,
} from "../llm-serving-capacity/viz/capacity.shorts";
import BudgetTimesShapeViz from "../llm-serving-capacity/viz/BudgetTimesShapeViz";
import PoolToRequestViz from "../llm-serving-capacity/viz/PoolToRequestViz";
import SlidingWindowAllocViz from "../llm-serving-capacity/viz/SlidingWindowAllocViz";

const CAPACITY_TERMS = [
  {
    symbol: "M_{pool}",
    name: "KV pool byte",
    description:
      "GPU memory에서 weight·runtime·여유분을 제외하고 KV block에 실제로 예약된 byte.",
  },
  {
    symbol: "B_{token}",
    name: "Dense token-equivalent byte",
    description:
      "동일 shape의 모든 KV layer가 token 하나를 보존할 때의 byte.",
  },
  {
    symbol: "N_{capacity}",
    name: "Cache token capacity",
    description:
      "Uniform full-attention 근사에서 KV pool에 들어가는 token 수.",
  },
  {
    symbol: "L_{request}",
    name: "요청당 예약 길이",
    description:
      "보수적 상한에서는 max_model_len이고, trace 기반 계산에서는 각 active request의 실제 길이다.",
  },
] as const;

const LOG_TERMS = [
  {
    symbol: "C_{direct}",
    name: "직접 검산한 concurrency",
    description:
      "표시된 cache token 수를 한 max-length request의 token 수로 나눈 값.",
  },
  {
    symbol: "C_{runtime}",
    name: "Runtime 보고 concurrency",
    description:
      "Engine이 cache group과 scheduler 규칙을 반영해 startup log에 표시한 값.",
  },
  {
    symbol: String.raw`\Delta_C`,
    name: "단위 불일치 residual",
    description:
      "두 concurrency 계산의 차이. 0이 아니면 표시 token의 의미를 더 확인해야 한다.",
  },
] as const;

const BUDGET = [
  ["Weights", "checkpoint, quantization scale과 metadata"],
  ["Model extras", "vision encoder, drafter, embedding·LM head"],
  ["Runtime", "CUDA graph, workspace, allocator fragmentation"],
  ["KV cache", "토큰당 KV byte × active token 수"],
  ["Headroom", "peak memory와 장애 복구를 위한 여유"],
] as const;

export default function Capacity() {
  return (
    <section id="capacity" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        KV 캐시 크기만으로 사용자 수를 알 수 있을까?
      </h2>
      <ShortExplainer spec={CAPACITY_FLOW_SHORT} />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          <a href="/cs/ai/kv-cache-fundamentals">KV shape</a>와{" "}
          <a href="/cs/ai/hybrid-kv-cache-allocation">layer별 보존 길이</a>를
          계산했다면, 이제 한 replica의 남은 memory를 요청 수용량으로 바꿀 차례다. 아래 값은 모두 (가정)이다. 남은 KV 예산 80 GiB(가정), <code>max_model_len=65,536</code>(가정), BF16 cache에 K·V 별도 저장이라는 조건을 고정한 뒤 공개 config.json으로 token당 byte를 구한다.
        </p>
        <p>
          Gemma 4 31B는 sliding 50층(KV head 16·head_dim 256)과 global 10층(KV head 4·head_dim 512)이다. 따라서 <code>50×16×256×2×2 + 10×4×512×2×2 = 901,120 byte</code>, 곧 880 KiB가 나온다.
        </p>
        <p>
          Qwen3.6-27B는 full-attention 16층·KV head 4·head_dim 256이라 64 KiB이고, Muse Glimmer 30B는 52층·KV head 2·head_dim 128이라 52 KiB가 된다.
        </p>
        <p>
          그러면 <code>N=80 GiB÷B_token</code>이고 배수는 <code>N÷65,536</code>이다. Gemma는 95,325 token으로 1.45×, Qwen은 1,310,720 token으로 20.00×(attention KV만), Muse는 1,613,193 token으로 24.61×가 된다. 이 나눗셈을 칸으로 옮겨 놓으면 차이가 눈에 들어온다.
        </p>
      </div>
      <ShortExplainer spec={CAPACITY_FORMULA_SHORT} />
      <PoolToRequestViz />
      <BudgetTimesShapeViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          메모리 예산이 같으면 저장할 수 있는 토큰 수는 토큰당 바이트 수에 반비례한다. Muse가 토큰당 쓰는 52 KiB는 Qwen의 어텐션이 쓰는 64 KiB의 0.8125배다. 그래서 Muse에는 Qwen의 1,613,193÷1,310,720≈1.23배만큼 토큰을 담을 수 있다. 예산이 다르면 이 비율에 두 예산의 비율도 곱한다.
        </p>
        <p>
          총 capacity는 <code>남은 KV 예산 ÷ 토큰당 KV byte</code>이므로, weight 양자화·vision encoder·<a href="/cs/ai/cuda-graph-capture">CUDA graph</a>·workspace·TP 구성이 예산 쪽을 바꾼다. Qwen은 request당 고정 recurrent state가 따로 있으므로 앞에서 구한 20.00×은 attention KV만 센 값이다. 서버에서는 KV pool과 recurrent-state group에 예약된 byte를 로그에서 함께 읽어야 한다.
        </p>

        <h3 id="capacity-sliding" className="scroll-mt-20">
          창 밖의 기록을 회수하면 같은 용량에서 왜 9.5배의 차이가 날까?
        </h3>
      </div>
      <ShortExplainer spec={CACHE_GROUP_SHORT} />
      <SlidingWindowAllocViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          Gemma의 50개 local 층이 window 1,024 token만 보존하면 요청 하나(65,536 token)가 잡는 byte는 <code>50×16,384×1,024 + 10×8,192×65,536 = 6,207,569,920</code>, 곧 5.78 GiB다. 이때의 배수는 <code>80÷5.78≈13.84×</code>까지 올라간다.
        </p>
        <p>
          모든 층을 full로 잡으면 <code>880 KiB×65,536 = 55 GiB</code>라 <code>80÷55≈1.45×</code>에 머문다. 같은 80 GiB(가정)가 회수 여부에 따라 9.5배(13.84÷1.45) 다른 배수가 되는 셈이다. block 올림과 group padding은 뺀 값이다.
        </p>
        <p>
          어느 쪽이 되는지는 config가 아니라 엔진이 만든 cache group이 정한다. vLLM Hybrid KV Cache Manager 설계 문서는 sliding 층에 최근 window에 필요한 block만 배정한다고 설명하며, 설정으로 이 manager를 끄면 모든 attention 층에 같은 크기를 할당한다.
        </p>
        <p>
          자기 서버에서는 startup log의 hybrid manager 관련 경고, 생성된 cache group 수, context를 늘릴 때 allocated block 수의 기울기를 읽으면 어느 쪽인지 확인할 수 있다.
        </p>

        <h3>max_model_len을 줄이면 수용량은 몇 배로 늘까?</h3>
        <p>
          full 할당에서는 예산이 고정이므로 요청 하나의 <code>max_model_len</code>을 절반(32,768)으로 줄이면 배수가 정확히 두 배가 된다(1.45×→2.91×). 회수하는 경우에는 local 몫이 이미 context와 무관해서, 5.78 GiB가 3.28 GiB로 줄고 배수는 13.84×→24.38×, 곧 1.76배만 늘어난다.
        </p>
        <p>
          그래서 window를 줄여 <code>max_num_seqs</code>를 올리는 tuning은 할당 방식이 full일 때 효과가 크지만, 회수하는 엔진에서는 효과가 작다. 어느 쪽인지 모르는 채 올릴 일은 아니다.
        </p>
      </div>
      <TermBreakdown
        title="Memory 숫자를 운영 판단으로 바꾸는 세 단계"
        description="Pool·token capacity·admission은 서로 다른 단위이므로 한 줄의 concurrency 숫자로 합치지 않는다."
        items={[
          {
            term: "KV pool",
            description: "Weight·workspace·안전 여유를 제외하고 request state에 실제 예약한 GPU memory.",
            example: "(가정) 총 80 GiB에서 weight와 runtime peak를 뺀 나머지를 KV block pool로 잡는다.",
            boundary: "GPU free memory 전체와 같지 않으며, recurrent state나 encoder memory가 따로 있을 수 있다.",
          },
          {
            term: "Token capacity",
            description: "KV pool에 현재 cache layout 기준으로 몇 token의 state가 들어가는지 나타낸 수.",
            example: "(가정) 10 GiB를 256 KiB/token으로 나누면 단순 상한은 40,960 token이다.",
            boundary: "Block rounding·prefix sharing·hybrid grouping 전의 logical 상한일 수 있다.",
          },
          {
            term: "Admission limit",
            description: "실제 요청 길이·latency·preemption·headroom을 만족하도록 동시에 받을 요청 수를 제한한 운영값.",
            example: "p50 4k·p95 24k trace를 재생해 OOM 전에 latency SLO가 깨지는 지점을 찾는다.",
            boundary: "Maximum context를 token capacity로 나눈 값은 보수적 memory 상한이지 사용자 throughput이 아니다.",
          },
        ]}
      />
      <div className="space-y-5">
        <div id="paper-muse-config">
          <CitationBlock
            type="code"
            citeKey={1}
            source="Meta · Muse Glimmer 30B model card"
            href="https://huggingface.co/meta-models/Muse-Glimmer-30B"
          >
            <p><strong>문제:</strong> 작은 KV shape 후보의 공개 configuration을 확인한다.</p>
            <p><strong>핵심 아이디어:</strong> 52 layers·KV heads 2·head_dim 128·context 범위를 공개한다.</p>
            <p><strong>중요 가정:</strong> 확인한 공식 model-card revision이다.</p>
            <p><strong>근거 범위:</strong> 공개 architecture와 artifact 범위다.</p>
            <p><strong>일반화 금지:</strong> 특정 GPU에서의 concurrency나 latency 보장은 아니다.</p>
          </CitationBlock>
        </div>
        <div id="paper-gemma-config">
          <CitationBlock
            type="code"
            citeKey={2}
            source="Google DeepMind · Gemma 4 31B IT model card"
            href="https://huggingface.co/google/gemma-4-31B-it"
          >
            <p><strong>문제:</strong> Local·global layer별 KV shape를 구분한다.</p>
            <p><strong>핵심 아이디어:</strong> Layer pattern·KV heads·head dimensions를 공개한다.</p>
            <p><strong>중요 가정:</strong> 확인한 공식 model-card revision이다.</p>
            <p><strong>근거 범위:</strong> 공개 architecture·context 범위다.</p>
            <p><strong>일반화 금지:</strong> Runtime의 sliding block 회수나 capacity를 보장하지 않는다.</p>
          </CitationBlock>
        </div>
        <div id="paper-vllm-capacity">
          <CitationBlock
            type="code"
            citeKey={3}
            source="vLLM · Benchmarking CLI"
            href="https://github.com/vllm-project/vllm/blob/main/docs/benchmarking/cli.md"
          >
            <p><strong>문제:</strong> Serving capacity를 재현 가능한 request workload로 측정한다.</p>
            <p><strong>핵심 아이디어:</strong> Input distribution·request rate·latency를 고정하는 CLI를 제공한다.</p>
            <p><strong>중요 가정:</strong> Pinned vLLM·backend·model·workload다.</p>
            <p><strong>근거 범위:</strong> 해당 CLI가 정의한 실행·metric 범위다.</p>
            <p><strong>일반화 금지:</strong> Startup theoretical concurrency가 production admission이라는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
        <div id="paper-vllm-kvutils">
          <CitationBlock
            type="code"
            citeKey={4}
            source="vLLM · kv_cache_utils.py · scheduler.py (main)"
            href="https://github.com/vllm-project/vllm/blob/main/vllm/v1/core/kv_cache_utils.py"
          >
            <p><strong>문제:</strong> startup 로그의 token 수와 배수가 어디서 나오는지 확인한다.</p>
            <p><strong>핵심 아이디어:</strong> group별 block 요구량 합으로 배수를 구하고 token 수는 배수×max_model_len이다. <code>disable_hybrid_kv_cache_manager</code> 설명(<a href="https://github.com/vllm-project/vllm/blob/main/vllm/config/scheduler.py">scheduler.py</a>)은 켜면 모든 attention 층에 같은 크기를 할당한다고 적는다.</p>
            <p><strong>중요 가정:</strong> 열어 본 main 브랜치 소스다.</p>
            <p><strong>근거 범위:</strong> 해당 소스의 계산식이다.</p>
            <p><strong>일반화 금지:</strong> 다른 vLLM 버전의 로그 계산은 확인하지 못했다.</p>
          </CitationBlock>
        </div>
      </div>

      <ExplainedFormula
        question="고정된 KV pool에서 max context를 줄이면 왜 동시에 유지할 수 있는 요청 수가 늘어날까?"
        idea={
          <>
            Uniform full-attention에서는 token 하나의 cache 비용이 일정하다.
            KV pool byte를 토큰당 byte로 나누면 총 slot이 나오고, 그 slot을 요청
            하나가 예약하는 길이로 다시 나누면 동시에 유지할 수 있는 max-length
            sequence의 보수적 상한이 남는다.
          </>
        }
        formula={String.raw`\begin{aligned}
N_{capacity} &= \left\lfloor\frac{M_{pool}}{B_{token}}\right\rfloor \\
C_{max} &\le \left\lfloor\frac{N_{capacity}}{L_{request}}\right\rfloor
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}N_{capacity}&=\lfloor\frac{\underbrace{M_{pool}}_{\text{KV pool bytes}}}{\underbrace{B_{token}}_{\text{token byte}}}\rfloor\\[4pt]C_{max}&\le\lfloor\frac{\underbrace{N_{capacity}}_{\text{token slots}}}{\underbrace{L_{request}}_{\text{request 길이}}}\rfloor\end{aligned}`}
        operations={[
          {
            expression: String.raw`M_{pool}/B_{token}`,
            annotation: ["KV pool을 token 한 개의 비용으로 나눠", "보관 가능한 token slot을 계산"],
          },
          {
            expression: String.raw`N_{capacity}/L_{request}`,
            annotation: ["token slot을 request 하나의 길이로 나눠", "동시 request의 memory 상한을 계산"],
          },
          {
            expression: String.raw`\lfloor\cdot\rfloor`,
            annotation: ["부분 token·부분 request는 넣을 수 없어", "안전한 정수 아래값을 선택"],
          },
        ]}
        terms={CAPACITY_TERMS}
        assumptions={[
          "모든 layer가 같은 full-attention KV shape를 쓰는 단순 근사다. Hybrid layer는 앞 절의 layer별 memory 식으로 바꾼다.",
          "Prefix-cache sharing, block rounding, speculative branch, encoder token과 request별 길이 차이는 제외한다.",
          "max_num_seqs는 이 memory 상한 아래에서 scheduler가 허용할 요청 수를 제한할 뿐 KV pool을 늘리지 않는다.",
        ]}
        interpretation="M_pool과 B_token이 고정이면 L_request를 절반으로 줄이면 내림하기 전의 몫은 정확히 두 배가 되고, 내림한 정수 C_max는 두 배이거나 거기서 하나 더 늘 수 있다. 다만 실제 트래픽에서는 요청 길이가 서로 다르므로, 마지막 승인은 active request 길이의 합과 latency·preemption을 함께 보는 load test로 해야 한다."
        title="KV capacity와 동시성 상한"
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3 id="capacity-logs" className="scroll-mt-20">
          로그의 두 숫자가 같은 단위인지 직접 나눠 보기
        </h3>
        <p>
          검산은 로그의 token 수 N을 <code>max_model_len</code>으로 나눠 보고된 배수와 비교하는 일이다. 앞의 세 계산은 N을 byte에서 직접 구했으니 항상 맞는다. 문제는 실제 서버 로그가 맞지 않을 때다.
        </p>
        <p>
          (가정) 로그가 <code>N=100,000</code> token과 <code>5.00×</code>를 찍었다고 하자. <code>100,000÷65,536≈1.53</code>이므로 3.47×가 남는다. 이때는 <code>65,536×5.00=327,680</code> token-equivalent라는 환산 기준이 따로 있는지부터 의심한다. slot이 물리적으로 늘어난 것은 아니다.
        </p>
      </div>
      <ShortExplainer spec={LOG_TWO_LINES_SHORT} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          vLLM main의 <code>kv_cache_utils.py</code>에서는 cache group마다 요청 하나가 쓰는 block 수를 합해 배수를 먼저 구하고, token 수는 <code>int(배수×max_model_len)</code>로 만들어 두 줄을 함께 찍는다. 이 버전이라면 두 줄은 구조상 맞으므로, 어긋나는 서버를 만나면 그 서버가 쓰는 버전의 소스에서 두 줄이 어디서 계산되는지 열어 봐야 한다.
        </p>
        <p>
          그래서 운영 상한은 maximum-concurrency 한 줄로 확정하지 않는다. 실제 prompt 길이 분포를 넣고 active sequence를 늘리면서 GPU KV usage, preemption, 첫 토큰까지 걸린 시간(TTFT)과 inter-token latency를 함께 본다.
        </p>
        <p>
          <code>max_num_seqs</code>는 cache를 새로 만드는 옵션이 아니라 scheduler가 유지할 sequence의 상한일 뿐이다. cache가 허용하는 수보다 작게 잡으면 자원을 덜 쓰고, 훨씬 크게 잡아도 memory가 늘지는 않는다.
        </p>
      </div>

      <ExplainedFormula
        question="시작 로그의 ‘GPU KV cache size’로 ‘maximum concurrency’를 어떻게 확인할까?"
        idea={
          <>
            캐시가 담을 수 있는 토큰 수를 요청 한 건의 최대 길이인 max_model_len으로 나눈다.
            이 값이 엔진이 표시한 동시 요청 수와 가까우면 캐시 용량을 기준으로 한 추정과 잘 맞는다.
            차이가 크다면 서로 다른 종류의 층을 묶는 방식이나 패딩까지 계산에 넣었는지,
            토큰 수를 다른 단위에서 환산했는지 원래 로그와 캐시 설정을 살핀다.
          </>
        }
        formula={String.raw`\begin{aligned}
C_{direct} &= \frac{N_{log}}{L_{max}} \\
\Delta_C &= C_{runtime}-C_{direct}
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}C_{direct}&=\frac{\underbrace{N_{log}}_{\text{log의 cache tokens}}}{\underbrace{L_{max}}_{\text{max-length 한 요청}}}\\[4pt]\Delta_C&=\underbrace{C_{runtime}}_{\text{engine 보고값}}-\underbrace{C_{direct}}_{\text{직접 나눈 값}}\end{aligned}`} mobileFormula={String.raw`\begin{aligned}C_{direct}&=\frac{\underbrace{N_{log}}_{\substack{\text{로그에 찍힌}\\[2pt]\text{캐시 토큰 수}}}}{\underbrace{L_{max}}_{\substack{\text{최대 길이의}\\[2pt]\text{한 요청}}}}\\[4pt]\Delta_C&=\underbrace{C_{runtime}}_{\text{엔진의 보고값}}\\[5pt]&\quad{}-\underbrace{C_{direct}}_{\text{직접 나눈 값}}\end{aligned}`}
        operations={[
          {
            expression: String.raw`N_{log}/L_{max}`,
            annotation: ["표시된 token 수가", "max-length 요청 몇 개분인지 환산"],
          },
          {
            expression: String.raw`C_{runtime}-C_{direct}`,
            annotation: ["engine 보고값과 직접 계산의 차이로", "단위·grouping 불일치 신호를 생성"],
          },
        ]}
        terms={LOG_TERMS}
        assumptions={[
          "두 로그가 같은 engine process·model load·TP/PP·kv_cache_dtype·max_model_len에서 나온 값이어야 한다.",
          "Delta가 0에 가까운지는 표시 반올림 오차 범위에서 판단한다.",
          "Delta는 오류의 원인을 알려 주는 증명이 아니라 단위·grouping을 추가 조사하게 하는 consistency check다.",
        ]}
        interpretation="세 모델 계산은 byte에서 N을 직접 구했으므로 Δ_C가 0이다. (가정) 로그가 N=100,000 token과 5.00×를 찍었다면 Δ_C=5.00−1.53=3.47이다. 표시 token의 의미와 cache group을 소스·로그에서 확인해야 한다는 신호다."
        title="vLLM capacity log 검산"
      />

      <div
        data-viz="serving-memory-budget"
        className="not-prose my-12 rounded-xl border border-border/70 bg-card p-5 sm:p-7"
      >
        <p className="text-xs font-bold text-primary">
          Per-replica VRAM budget
        </p>
        <h3 className="mt-2 text-lg font-bold">
          총 KV 토큰 수를 구하려면 토큰당 저장 크기와 남은 메모리를 함께 잰다
        </h3>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {BUDGET.map(([label, detail], index) => (
            <article
              key={label}
              className="rounded-xl border bg-background p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <strong className="text-sm">{label}</strong>
                <span className="font-mono text-xs font-bold text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">
                {detail}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-6 rounded-xl border bg-muted/25 px-4 py-3 text-center font-mono text-xs font-bold sm:text-sm">
          N<sub>KV</sub> ≈ (VRAM − weights − extras − runtime − headroom) ÷ B
          <sub>token</sub>
        </div>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3 id="capacity-admission" className="scroll-mt-20">
          동시에 받을 수 있는 요청 수는 요청 길이의 분포에 따라 달라진다
        </h3>
        <p>
          모든 사용자에게 65,536 token을 예약하지는 않는다. 서비스 로그의 input·output token 길이 분포(p50·p95), multimodal token 수, prefix-cache hit rate를 workload trace로 만들고 동시에 active한 요청의 KV 합이 예산을 넘지 않도록 admission policy를 정하는 것이다.
        </p>
        <p>
          긴 context가 단순히 실행만 되는 것이 아니라 필요한 정보를 회수하는지도 따로 봐야 한다. 문서 앞·중간·끝에 질문 답을 숨긴 needle 질의와 실제 문서 질의를 함께 쓰면 된다.
        </p>
      </div>

      <div className="not-prose my-8 grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2">
        <div className="min-w-0 rounded-xl border border-border/70 bg-card p-5 [overflow-wrap:anywhere]">
          <p className="text-sm font-bold">직접 재 봐야 하는 것</p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7 text-muted-foreground">
            <li>고정할 조건: 모델·dtype·TP/PP·<code>max_model_len</code>·<code>gpu_memory_utilization</code>·vLLM 버전.</li>
            <li>읽을 줄: 두 startup 줄, hybrid manager 관련 경고, 생성된 KV cache group 수.</li>
            <li>부하: <code>vllm bench serve</code>로 입력 길이 분포와 request rate를 고정하고 active sequence를 늘리며 preemption 횟수·TTFT·ITL이 꺾이는 지점을 찾는다.</li>
          </ul>
        </div>
        <div className="min-w-0 rounded-xl border border-dashed border-amber-500/50 bg-amber-500/[0.04] p-5 [overflow-wrap:anywhere]">
          <p className="text-sm font-bold">확인하지 못한 것</p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7 text-muted-foreground">
            <li>이 글의 식이 실제 로그와 몇 %까지 맞는지는 확인하지 못했다. block 올림·group padding·CUDA graph 예약은 식에 넣지 않았다.</li>
            <li>Gemma 4의 <code>attention_k_eq_v</code>를 엔진이 cache layout에 반영하는지, Qwen의 recurrent state가 request당 몇 byte인지는 열어 보지 못했다.</li>
            <li>vLLM main 이외 버전에서 두 startup 줄을 어떻게 계산하는지는 확인하지 못했다.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
