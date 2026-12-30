import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LOGS_SHORT, MOE_SPLIT_SHORT } from "./viz/sections.shorts";
import BudgetPipelineViz from "./viz/BudgetPipelineViz";
import MoEResidencyViz from "./viz/MoEResidencyViz";
import HybridStateGrowthViz from "./viz/HybridStateGrowthViz";
import WeightVramViz from "./viz/WeightVramViz";
import MixedDtypeTensorViz from "./viz/MixedDtypeTensorViz";
import QuantizationVramTradeoff from "./QuantizationVramTradeoff";
import VramBudgetingComponents from "./VramBudgetingComponents";
import MultiGpuVramStrategies from "./MultiGpuVramStrategies";
import MoeVramServingTradeoff from "./MoeVramServingTradeoff";
import {
  InferenceRuntimeMapReturn,
  InferenceRuntimeSeriesLocator,
} from "../shared/InferenceRuntimeSeriesLocator";

const WEIGHT_TERMS = [
  { symbol: "N_d", name: "dtype별 parameter 수", description: "checkpoint 안에 dtype d로 저장된 tensor의 원소 수" },
  { symbol: "B_d", name: "원소당 byte", description: "BF16은 2, FP8·INT8은 1, packed INT4 payload는 0.5 byte다." },
  { symbol: "M_W", name: "Weight payload", description: "dtype별 tensor payload를 더한 값으로, load 전후에 가장 먼저 잡히는 memory 바닥이다." },
] as const;

const STATE_TERMS = [
  { symbol: "M_{KV}(T)", name: "Attention KV", description: "과거 token별 key·value를 보관하므로 context T에 비례해 는다." },
  { symbol: "M_R", name: "고정 request state", description: "DeltaNet·SSM·RNN처럼 token history 대신 request마다 고정 shape로 유지하는 state" },
  { symbol: "R", name: "동시 active request 수", description: "request마다 독립 state가 필요하므로 그 수만큼 반복해 센다." },
  { symbol: "M_{work}", name: "Runtime overhead", description: "CUDA graph, kernel temporary, activation, allocator padding·fragmentation을 합한 값" },
] as const;

export default function ModernArticle() {
  return (
    <article className="space-y-16">
      <InferenceRuntimeSeriesLocator current="budget" />
      <section id="overview" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h2>“27B니까 54GB”면 적재 판정이 끝날까?</h2>
        </div>
        <BudgetPipelineViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            모델별 VRAM을 가늠할 때는 <strong>parameter 수×저장 byte</strong>부터 곱해 본다. 이 값이 가중치의 대략적인 바닥이라서 1B는 BF16이면 약 2 GB, FP8이면 약 1 GB, packed INT4면 약 0.5 GB다. 하지만 KV cache·recurrent state·activation·<Link to="/cs/ai/cuda-graph-capture">CUDA graph</Link>·kernel workspace는 아직 하나도 들어 있지 않다.
          </p>
          <p className="leading-8">
            게다가 “FP8 모델”이라고 해서 모든 tensor가 1 byte인 것은 아니다. embedding·normalization·vision block이나 민감한 tensor는 BF16으로 남길 수 있고 scale tensor가 더 붙기도 한다. 그러니 이름에 적힌 dtype이 아니라 <strong>checkpoint index와 tensor dtype histogram</strong>을 읽어야 한다.
          </p>
          <p className="leading-8">
            parameter 수만 보고 결론을 낼 수 없으니 계산은 weight payload에서 출발한다. 여기에 request가 만드는 KV·고정 state를 더한 다음, runtime이 실제로 예약한 peak를 확인하고서야 GPU에 넣을지 정할 수 있다.
          </p>
        </div>
        <p className="font-semibold">그림의 네 장면을 따라가며 세 가지를 먼저 답해 보자.</p>
        <ol className="list-decimal space-y-2 pl-6"><li>27B 가중치를 모두 BF16으로 저장하면 payload만 약 54GB일까?</li><li>일부 tensor가 BF16이고 나머지가 FP8이면 dtype별 원소 수를 따로 세어야 할까?</li><li>가중치가 들어가더라도 context와 동시 요청 수가 늘면 VRAM이 모자랄 수 있을까?</li></ol>
        <p>세 물음의 답은 모두 <strong>“그렇다”</strong>이다. 그래서 가중치 바닥값에 요청별 상태와 실행 중 임시 공간을 더하고, 실제 peak와 남는 여유까지 확인해야 적재할지 말지 판단할 수 있다.</p>
        <ContentBoundary article="model-vram-budgeting" />
      </section>

      <section id="weight-residency" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h2>1단계 · 매개변수 수에 자료형별 바이트 수 곱하기</h2>
        </div>
        <MixedDtypeTensorViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            <strong>Parameter</strong>는 학습된 scalar 원소 하나를 가리키므로 27B는 27GB가 아니라 원소 약 270억 개라는 뜻이다. 원소 하나가 차지하는 폭은 BF16이면 2 byte, FP8이면 1 byte다. dtype이 섞여 있으면 dtype별로 원소 수를 따로 세어야 한다.
          </p>
        </div>

        <TermBreakdown
          title="weight 계산에 나오는 단위를 하나씩 정해 둔다"
          items={[
            { term: "B · billion parameters", description: "모델 규모를 말할 때 쓰는 십진 단위로, 1B는 원소 10억 개다.", example: "27.781B BF16은 27.781×2≈55.56 GB다.", boundary: "GB와 GiB는 다른 단위다." },
            { term: "GB · decimal bytes", description: "저장 장치나 checkpoint 설명에서 흔히 쓰는 10⁹ byte 단위", example: "55.56GB를 GPU 표기에 가까운 GiB로 바꾸면 약 51.75GiB다.", boundary: "숫자가 작아져도 실제 byte가 줄어든 것은 아니다." },
            { term: "GiB · binary bytes", description: "2³⁰ byte로, GPU capacity와 allocator 보고에서 흔히 쓴다.", example: "48GiB GPU는 KV를 넣기 전부터 51.75GiB BF16 weight를 담지 못한다.", boundary: "판매명의 48GB와 runtime의 48GiB 표기를 섞어 쓰지 않는다." },
            { term: "Quantization metadata", description: "낮은 bit payload를 되돌리는 데 필요한 scale·zero-point·group 정보", example: "INT4 payload가 parameter당 0.5 byte여도 group scale과 packing overhead가 더해진다.", boundary: "P×0.5는 checkpoint 전체나 runtime peak의 정확한 값이 아니다." },
          ]}
        />

        <div id="weight-estimate" className="scroll-mt-20">
          <ExplainedFormula
            question="Mixed-dtype checkpoint의 weight payload는 어떻게 계산할까?"
            idea={<>dtype이 같은 원소끼리 묶어 각 묶음에 byte 폭을 곱한 뒤, 그 결과를 합치면 된다.</>}
            formula={String.raw`M_W=\sum_d N_dB_d`}
            annotatedFormula={String.raw`\begin{aligned}
P_{FP8}
 &=\underbrace{N_{FP8}}_{\text{FP8 원소 수}}
   \times\underbrace{1\ \mathrm B}_{\text{원소 폭}}\\
P_{BF16}
 &=\underbrace{N_{BF16}}_{\text{BF16 원소 수}}
   \times\underbrace{2\ \mathrm B}_{\text{원소 폭}}\\
M_W
 &=\underbrace{P_{FP8}+P_{BF16}}_{\text{dtype별 payload 합산}}
\end{aligned}`}
            operations={[
              { expression: String.raw`N_{FP8}\times1`, annotation: ["FP8로 바꾼 원소에만", "1 byte 폭을 곱한다"] },
              { expression: String.raw`N_{BF16}\times2`, annotation: ["BF16으로 남긴 원소는", "2 byte 폭 그대로다"] },
              { expression: String.raw`(N_{FP8}\times1)+(N_{BF16}\times2)`, annotation: ["dtype별 payload를 합치면", "weight의 memory 바닥이 나온다"] },
            ]}
            terms={WEIGHT_TERMS}
            assumptions={["Tensor payload만 센 값이라 file header·alignment·runtime 변환 비용은 따로다.", "parameter 수는 checkpoint metadata에서 읽거나 모든 tensor shape의 곱으로 구한다."]}
            interpretation="headline에 dtype 하나를 곱한 값은 상한·하한을 빠르게 가늠할 때 쓸 만하지만, 실제 적재 판정에는 dtype histogram으로 계산한 payload를 써야 한다."
          />
          <p className="mt-6 leading-8">
            이 식에 공식 혼합 FP8 checkpoint를 넣어도 타일 개수는 dtype과 상관없이 같고, BF16 타일만 폭이 두 배가 된다. 절 머리 그림에서 그 차이 때문에 48 GiB 한 장의 칸 수가 어떻게 달라지는지 직접 세어 볼 수 있다. 아래 그림은 여기에 context와 request가 만드는 몫까지 얹는다.
          </p>
        </div>

        <div id="dtype-ledger" className="scroll-mt-20">
          <WeightVramViz />
        </div>
      </section>

      <QuantizationVramTradeoff />

      <section id="runtime-state" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h2>2단계 · 요청마다 늘어나는 상태의 크기 더하기</h2>
        </div>
        <HybridStateGrowthViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            <strong>KV cache</strong>는 attention layer가 지난 token의 key와 value를 다시 계산하지 않으려고 보관하는 tensor라서, context가 길어지면 token 축도 늘어난다. 반면 DeltaNet·SSM·RNN 계열의 <strong>recurrent state</strong>는 과거를 고정 shape에 눌러 담으므로 길이보다 active request 수를 따라간다.
          </p>
          <p className="leading-8">
            그래서 hybrid model은 “layer 수×KV” 하나로 셀 수 없다. KV를 실제로 저장하는 attention layer만 token 비례식에 넣고, recurrent layer의 state는 request마다 붙는 고정 항으로 따로 더한다. 이 분리가 48 DeltaNet·16 Attention 구성에서 왜 생기는지는 <Link to="/cs/ai/qwen36-hybrid-architecture">Qwen3.6-27B 아키텍처 글</Link>이 설명한다.
          </p>
        </div>

        <div id="kv-state" className="scroll-mt-20">
          <ExplainedFormula
            question="동시에 처리하는 요청 수와 각 요청의 길이가 달라지면 메모리는 얼마나 더 필요할까?"
            idea={<>모든 요청이 함께 쓰는 모델 가중치는 한 번만 센다. 요청별로 토큰 수에 따라 커지는 KV 캐시와 길이에 관계없이 필요한 메모리를 더한 다음, 모든 요청의 몫을 합한다.</>}
            formula={String.raw`M_{known}=M_W+\sum_{r=1}^{R}\left(M_{KV}(T_r)+M_R\right)`}
            annotatedFormula={String.raw`\begin{aligned}
m_r
 &=\underbrace{M_{KV}(T_r)}_{\text{길이에 따라 증가}}
  +\underbrace{M_R}_{\text{request당 고정}}\\
M_{req}
 &=\underbrace{\sum_{r=1}^{R}m_r}_{\text{active requests 합산}}\\
M_{known}
 &=\underbrace{M_W}_{\text{공유 weights}}+M_{req}
\end{aligned}`} mobileFormula={String.raw`\begin{aligned}m_r  &=\underbrace{M_{KV}(T_r)}_{\text{길이에 따라 증가}}   \\[5pt]&\quad{}+\underbrace{M_R}_{\text{요청당 고정}}\\ M_{req}  &=\underbrace{\sum_{r=1}^{R}m_r}_{\substack{\text{실행 중인 요청}\\[2pt]\text{합산}}}\\ M_{known}  &=\underbrace{M_W}_{\text{공유 가중치}}\\[5pt]&\quad{}+M_{req}\end{aligned}`}
            operations={[
              { expression: String.raw`M_{KV}(T_r)`, annotation: ["request r의 token 길이를 넣으면", "attention history 비용이 나온다"] },
              { expression: String.raw`M_{KV}(T_r)+M_R`, annotation: ["길이 비례 cache와 고정 state를", "request 하나의 몫으로 묶는다"] },
              { expression: String.raw`\sum_{r=1}^{R}(\cdots)`, annotation: ["동시에 살아 있는 request의 state는", "공유하지 않고 모두 더한다"] },
              { expression: String.raw`M_W+\sum_{r=1}^{R}(\cdots)`, annotation: ["함께 쓰는 model weights 위에", "request별 memory를 얹는다"] },
            ]}
            terms={STATE_TERMS}
            assumptions={["tensor parallel·prefix sharing·offload가 없는 logical device-local 계산이다.", "request마다 T는 달라도 되지만 recurrent state shape는 같다고 가정한다."]}
            interpretation="긴 request 하나의 최대 context와 짧은 request 여러 개의 동시성은 다른 문제다. scheduler admission은 실제 T₁…Tᴿ 분포로 계산해야 한다."
          />
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            이 식에 Qwen3.6-27B를 그대로 넣어 보자. 길이 T를 늘리면 attention 16층의 KV 띠만 자라고, request 수 R을 늘리면 DeltaNet 48층의 고정 state가 한 벌씩 더해진다. 두 항이 48 GiB 칸을 채우는 순서는 절 머리 그림에서 셀 수 있다.
          </p>
        </div>

        <div id="known-floor" className="scroll-mt-20">
          <ExplainedFormula
            question="지금까지 계산한 메모리 사용량이 GPU 용량보다 작으면 요청을 받아도 될까?"
            idea={<>지금까지 계산한 값은 하한이다. 실행 중에 필요한 임시 작업 공간을 더하고, GPU 용량에서 안전 여유를 뺀 값과 비교한다.</>}
            formula={String.raw`M_{peak}=M_{known}+M_{work}\le C_{GPU}-M_{headroom}`}
            annotatedFormula={String.raw`\begin{aligned}
M_{peak}
 &=\underbrace{M_{known}}_{\text{계산한 하한}}
  +\underbrace{M_{work}}_{\text{실측한 추가분}}\\
C_{use}
 &=\underbrace{C_{GPU}-M_{headroom}}_{\text{안전 여유를 먼저 제외}}\\
&\underbrace{M_{peak}\le C_{use}}_{\text{수락 여부 판정}}
\end{aligned}`} mobileFormula={String.raw`\begin{aligned}M_{peak}  &=\underbrace{M_{known}}_{\text{계산한 하한}}   \\[5pt]&\quad{}+\underbrace{M_{work}}_{\text{실측한 추가분}}\\ C_{use}  &=\underbrace{C_{GPU}-M_{headroom}}_{\text{안전 여유를 먼저 제외}}\\ &\underbrace{M_{peak}\le C_{use}}_{\text{수락 여부 판정}}\end{aligned}`}
            operations={[
              { expression: String.raw`M_{known}+M_{work}`, annotation: ["계산한 하한에", "실행 중 측정한 추가 사용량을 더한다"] },
              { expression: String.raw`C_{GPU}-M_{headroom}`, annotation: ["device를 다 쓰지 않고", "운영 안전 여유를 먼저 뗀다"] },
              { expression: String.raw`\begin{gathered}M_{peak}\\[4pt]\le C_{GPU}-M_{headroom}\end{gathered}`, annotation: ["예상 peak와 usable capacity를 견줘", "profile을 승인하거나 거절한다"] },
            ]}
            terms={STATE_TERMS}
            assumptions={["model revision·engine·kernel·batch profile을 똑같이 맞추고 warmup 뒤의 peak를 잰다.", "OOM 한 번으로 끝내지 않고 반복 실행과 fragmentation 조건까지 넣는다."]}
            interpretation="known floor가 44.89GiB이고 GPU가 48GiB라고 해서, 남은 3.11GiB에 모든 workspace가 들어간다는 증거는 없다. load에 성공한 것과 production에 받아들이는 것은 구별한다."
          />
        </div>
      </section>

      <VramBudgetingComponents />

      <MultiGpuVramStrategies />

      <section id="moe-serving-boundary" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h2>3단계 · MoE에서 전체 가중치와 실제로 쓰는 가중치 구분하기</h2>
        </div>
        <ShortExplainer spec={MOE_SPLIT_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            “N total / K active” 같은 MoE 표기는 두 질문을 한 줄에 겹쳐 놓은 것이다. <strong>Total parameters</strong>는 checkpoint 전체를 어떤 dtype으로 저장해 어느 device에 둘지를 묻는 값에 가깝고, <strong>active parameters</strong>는 token 하나가 router를 거쳐 실제로 지나는 expert path의 크기를 짐작하게 하는 값이다.
          </p>
          <p className="leading-8">
            다만 이 값이 exact FLOPs나 실제로 옮긴 weight byte와 같지는 않다. active 수가 작아도 모든 expert weight를 올려 둘 capacity, 그리고 expert routing·통신은 따로 남는다. 이 관계를 bandwidth 숫자로 푸는 일은 아래 절에서 이어 간다.
          </p>
          <p className="leading-8">
            full context를 요청하면 attention KV·recurrent state·prefill workload가 함께 늘고, Q8·NVFP4처럼 precision을 낮추는 선택도 known floor를 바꾼다. 두 결정이 각각 얼마나 되는지는 아래 절에서 다룬다.
          </p>
        </div>

        <MoEResidencyViz />

        <TermBreakdown
          title="병목이 옮겨 갔다는 관찰은 stage timing으로 다시 적는다"
          items={[
            { term: "Prefill profile", description: "prompt token을 처음 처리하는 TTFT 구간을 attention·expert GEMM·communication·host overhead로 나눈다.", example: "4K·32K·64K context를 같은 batch에서 바꿔 가며 token/s와 peak memory를 기록한다.", boundary: "long context에서 느려졌다는 숫자 하나로 원인이 compute인지 memory인지 단정하지 않는다." },
            { term: "Decode profile", description: "생성한 output token마다 model step의 weight/KV traffic과 active expert compute를 잰다.", example: "batch 1과 concurrency 16의 ITL·tokens/s·HBM counter를 나눠 본다.", boundary: "active parameter가 작다는 이유로 bandwidth 병목이 없다고 단정하지 않는다." },
            { term: "MTP / speculative profile", description: "draft·verification·acceptance를 관리하는 비용을 실제 committed token으로 나눠 target만 쓰는 baseline과 비교한다.", example: "acceptance length가 짧으면, base decode가 빠른 model에서는 늘어난 overhead가 이득을 지울 수 있다.", boundary: "MTP head가 있다고 해서 항상 켤 이유도, 항상 끌 이유도 되지 않는다." },
            { term: "Evidence status", description: "공식 artifact, 논문의 자기 보고, 독립 평가, project 실측, 현장 경험, 추정은 서로 다른 등급으로 남긴다.", example: "미공개 model의 parameter 수와 hardware의 최적 지점은 공식 card와 재현 receipt가 나오기 전까지 검증 대기다.", boundary: "소문이나 체감 임계점을 정식 model spec이나 구매 권고로 올리지 않는다." },
          ]}
        />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            그렇다고 경험에서 나온 관찰을 버리자는 말은 아니다. “Small-active MoE에서는 prefill 비중이 커졌다”, “base decode가 빨라 MTP 이득이 작았다”, “64K부터 특정 Mac에서 급락했다” 같은 말은 다음 benchmark를 고를 때 쓸 만한 가설이 된다.
          </p>
          <p className="leading-8">
            다만 정확한 model·runtime·hardware·quantization, input/output 길이, batch와 concurrency, KV dtype, 반복 측정이 모두 채워지기 전에는 임계점이라 부를 수 없다. MTP break-even 계산은{" "}
            <Link to="/cs/ai/vllm-spec-decode">추측 디코딩을 설명한 글</Link>에서 다룬다.
          </p>
        </div>

        <div id="paper-qwen3-next" className="scroll-mt-20">
          <CitationBlock source="Qwen3-Next · official architecture announcement" citeKey={1} type="paper" href="https://qwen.ai/blog?id=qwen3-next">
            <p><strong>문제:</strong> 큰 total capacity와 작은 active compute를 hybrid sequence model 안에 함께 담는다.</p>
            <p><strong>핵심 기여:</strong> 공식 공개 범위에서 80B total·약 3B active MoE와 Gated DeltaNet/attention·MTP 구성을 설명한다.</p>
            <p><strong>전제:</strong> 해당 Qwen3-Next release와 공식 benchmark 조건이다.</p>
            <p><strong>근거 범위:</strong> total과 active parameter가 서로 다른 serving 장부라는 것을 보여 주는 공개 model 사례다.</p>
            <p><strong>비주장:</strong> active 수만으로 임의 hardware의 latency·bandwidth·full-context 적재 여부가 정해진다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
        <div id="paper-nvfp4" className="scroll-mt-20">
          <CitationBlock source="NVIDIA Transformer Engine · NVFP4 format" citeKey={2} type="paper" href="https://docs.nvidia.com/deeplearning/transformer-engine-releases/release-2.15/user-guide/features/low_precision_training/nvfp4/nvfp4.html">
            <p><strong>문제:</strong> Blackwell에서 4-bit floating-point tensor를 scale과 함께 표현하고 실행한다.</p>
            <p><strong>핵심 기여:</strong> E2M1 value, 16개 값 block의 E4M3 scale, tensor 단위 FP32 scale을 문서로 밝힌다.</p>
            <p><strong>전제:</strong> 이를 지원하는 NVIDIA hardware·software와 실제 NVFP4 artifact가 있어야 한다.</p>
            <p><strong>근거 범위:</strong> NVFP4 format과 metadata를 weight 장부에 넣는 근거다.</p>
            <p><strong>비주장:</strong> 임의의 checkpoint가 NVFP4로 공개됐다거나 dual-GPU 구성의 품질·speedup이 보장된다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
      </section>

      <MoeVramServingTradeoff />

      <section id="admission-logs" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h2>4단계 · OOM 뒤에도 남는 기동 기록</h2>
        </div>
        <ShortExplainer spec={LOGS_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            OOM이 난 뒤에 model 이름과 마지막 오류만 남아 있으면 dtype upcast, fallback kernel, 만들어진 KV pool, CUDA graph capture가 얼마를 잡았는지 알 길이 없다. 첫 140줄 요약은 빠른 확인용으로 두되 원본 stdout·stderr는 rotation하는 별도 파일이나 journal에 그대로 남긴다.
          </p>
        </div>

        <TermBreakdown
          title="한 줄에 늘어놓지 않고 판정 순서대로 네 기록을 남긴다"
          items={[
            { term: "Identity receipt", description: "model ID·exact revision·checkpoint format·quantization config·text-only/vision mode를 줄마다 남긴다.", example: "Qwen/Qwen3.6-27B-FP8 · commit · safetensors · language-model-only=false", boundary: "이름이 같아도 conversion revision이 다르면 같은 artifact가 아니다." },
            { term: "Geometry receipt", description: "dtype별 parameter 수·loaded weight bytes·attention layer·KV heads·head dim·KV dtype·recurrent state shape를 적는다.", example: "weights 28.75GiB · KV 64KiB/token · Delta core 144MiB/request", boundary: "“FP8 weights” 한 줄이 KV dtype을 대신하지 못한다." },
            { term: "Runtime receipt", description: "max length·KV pool·graph capture 크기·backend/fallback·TP/PP·load 전후의 reserved와 peak를 적는다.", example: "128K의 논리 바닥값과 warmup peak의 차이로 runtime overhead를 확인한다.", boundary: "한 시점의 nvidia-smi 값을 KV 하나의 비용이라 부르지 않는다." },
            { term: "Retention · redaction receipt", description: "첫 140줄과 원본 로그의 보관 위치·rotation·기한·redaction test를 함께 정해 둔다.", example: "Summary 140 lines + size/time rotation + secret filter + incident retention", boundary: "원본을 보존한다는 이유로 access token·prompt secret·signed URL을 남기지 않는다." },
          ]}
        />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h3>Qwen3.6-27B를 48GiB 한 장에 올려 보기</h3>
          <p className="leading-8">
            공식 BF16 index의 55,562,855,904 bytes는 51.75GiB여서 weight만으로도 한 장을 넘는다. 공식 mixed-FP8 checkpoint는 FP8 약 24.699B와 BF16 약 3.084B를 합쳐 tensor payload가 약 28.75GiB다.
          </p>
          <p className="leading-8">
            여기에 BF16 attention KV가 32K/128K/262K에서 약 2/8/16GiB, Delta core state가 request당 약 144MiB 얹힌다. 그러면 known floor는 약 30.89/36.89/44.89GiB가 되는데, 마지막 값은 workspace를 넣기 전이라 262K를 안전하게 운용할 수 있다고 보장하지 못한다.
          </p>
        </div>

        <div id="paper-safetensors" className="scroll-mt-20">
          <CitationBlock source="Hugging Face · Safetensors documentation" citeKey={3} type="paper" href="https://huggingface.co/docs/safetensors/index">
            <p><strong>문제:</strong> tensor의 shape·dtype·payload를 안전하고 빠르게 읽을 checkpoint format이 필요하다.</p>
            <p><strong>핵심 기여:</strong> header와 이어 붙인 tensor data를 나눠 두어 tensor metadata와 byte 범위를 확인할 수 있게 한다.</p>
            <p><strong>전제:</strong> safetensors artifact와 metadata가 runtime이 실제로 올리는 revision과 같아야 한다.</p>
            <p><strong>근거 범위:</strong> checkpoint의 dtype·shape 장부를 읽는 format 근거다.</p>
            <p><strong>비주장:</strong> file payload에 GPU resident peak·KV·workspace까지 들어 있다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
        <div id="paper-qwen-weights" className="scroll-mt-20">
          <CitationBlock source="Qwen3.6-27B · official BF16 safetensors index" citeKey={4} type="code" href="https://huggingface.co/Qwen/Qwen3.6-27B/blob/main/model.safetensors.index.json">
            <p><strong>문제:</strong> 27B라는 반올림한 이름을 실제 tensor payload로 바꾼다.</p>
            <p><strong>핵심 기여:</strong> total_size 55,562,855,904 bytes를 공개해 BF16 weight 바닥을 직접 검산할 수 있게 한다.</p>
            <p><strong>전제:</strong> 공식 BF16 checkpoint의 해당 revision이다.</p>
            <p><strong>근거 범위:</strong> weight payload의 하한이다.</p>
            <p><strong>비주장:</strong> runtime peak나 FP8 artifact의 크기는 아니다.</p>
          </CitationBlock>
        </div>
        <div id="paper-vllm-memory" className="scroll-mt-20">
          <CitationBlock source="vLLM · Hybrid KV Cache Manager" citeKey={5} type="paper" href="https://docs.vllm.ai/en/stable/design/hybrid_kv_cache_manager/">
            <p><strong>문제:</strong> 종류가 다른 cache가 섞인 model의 block을 allocator 하나에서 관리해야 한다.</p>
            <p><strong>핵심 기여:</strong> cache group·page size·padding과 hybrid allocation의 설계 제약을 문서로 밝힌다.</p>
            <p><strong>전제:</strong> 사용한 vLLM revision과 model cache spec이 있어야 한다.</p>
            <p><strong>근거 범위:</strong> 논리적 model shape와 물리적 allocation이 달라지는 이유를 설명한다.</p>
            <p><strong>비주장:</strong> 모든 hybrid model의 physical overhead가 같다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
      </section>
      <InferenceRuntimeMapReturn current="budget" />
    </article>
  );
}
