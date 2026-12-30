import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import QuantizationPathLocator, { QuantizationMapReturn } from "./quantization/QuantizationPathLocator";
import QuantizationFormatsAndGranularityViz from "./quantization-formats-and-granularity/viz/QuantizationFormatsAndGranularityViz";
import CodeSpacingViz from "./quantization-formats-and-granularity/viz/CodeSpacingViz";
import ZeroPointMappingViz from "./quantization-formats-and-granularity/viz/ZeroPointMappingViz";
import ScaleCountViz from "./quantization-formats-and-granularity/viz/ScaleCountViz";
import { FG_AXES_SHORT } from "./quantization-formats-and-granularity/viz/axes.shorts";
import { FG_CODES_SHORT } from "./quantization-formats-and-granularity/viz/codes.shorts";
import { FG_LOWBIT_SHORT } from "./quantization-formats-and-granularity/viz/lowbit.shorts";

/**
 * 양자화 숫자 형식과 granularity: 비트 폭과 스케일 단위
 *
 * 작성 규칙은 docs/coverage-batch-playbook.md 를 따른다.
 */
export default function QuantizationFormatsAndGranularityArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          같은 quantizer도 숫자 형식과 scale 폭에 따라 다른 artifact가 된다
        </h2>
        <ShortExplainer spec={FG_AXES_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <Link to="/cs/ai/quantization#affine-map">Scale·zero-point로 code를 만드는 규약</Link>
            은 하나지만, 그 위에 어떤 bit 수·숫자 형식을 얹느냐와 scale 하나를
            얼마나 잘게 나눠 함께 쓰느냐는 서로 다른 두 축이며, 이 글은 그 두
            축만 다룬다.
          </p>
          <p>
            첫 축은 몇 bit로 몇 개의 값을 어떻게 표현하는가를 묻는다. 정수 code에서 floating-point code를 거쳐 극단적인 저bit weight까지가 모두 이 축 위에 놓인다.
          </p>
          <p>
            둘째 축에서는 zero-point를 어떻게 고를지,{" "}
            <Link to="/cs/ai/ptq-calibration#scale-granularity">
              scale 공유 범위
            </Link>
            를 어디까지 둘지, 거기에 block quantization을 더해 scale을 얼마나
            잘게 나눌지를 정한다.
          </p>
        </div>
        <ContentBoundary article="quantization-formats-and-granularity" />
        <QuantizationPathLocator current="formats-granularity" />
      </section>

      <section id="integer-formats" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          8bit가 4bit가 되면 code 수는 16분의 1이 된다
        </h2>
        <ShortExplainer spec={FG_CODES_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <strong>INT8 quantization</strong>과{" "}
            <strong>INT4 quantization</strong>은 affine quantizer가 만드는
            등간격 정수 code의 개수를 bit 수로 못 박은 구체적인 format이다.
            8bit는 2⁸=256개, 4bit는 2⁴=16개의 code를 같은 간격으로
            나눠 갖는다.
          </p>
          <p>
            8bit를 4bit로 절반 줄이면 code 수는 절반이 아니라 16분의
            1(256/16)로 줄어드는데, 지수적인 관계라서 그렇다. 같은 실수 range를
            더 적은 code로 나누면 code 사이 간격(step)이 벌어지고, 그만큼
            rounding error가 커진다.
          </p>
          <p>
            <Link to="/cs/ai/weight-only-quantization#artifact-boundary">
              GPTQ·AWQ 같은 weight 변환 method
            </Link>
            가 이름으로만 말하던 INT4가 실제로 어떤 값을 표현하는지는 이 code
            수와 간격이 정한다.
          </p>
        </div>
      </section>

      <section id="floating-point-formats" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          Exponent bit는 dynamic range를, mantissa bit는 정밀도를 정한다
        </h2>
        <CodeSpacingViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            정수 code는 간격이 일정하지만 <strong>FP8 quantization</strong>과{" "}
            <strong>FP4 quantization</strong>은 값을 sign·exponent·mantissa로
            적기 때문에, 같은 bit 수라도 지수 구간마다 step이 다르다. FP8에서는
            4bit exponent·3bit mantissa인 E4M3와 5bit exponent·2bit
            mantissa인 E5M2 두 변형을 흔히 쓴다.
          </p>
          <p>
            <strong>NVFP4</strong>는 NVIDIA Blackwell이 쓰는 4bit
            floating-point format이다. 1bit sign에 2bit exponent·1bit
            mantissa(E2M1)를 붙여 0부터 6까지 여덟 개 값을 표현한다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            같은 4bit라도 INT4는 16개 code를 같은 간격으로 나눈다. NVFP4는 0 근처를 촘촘하게, 큰 값 쪽을 성기게 나눠서 dynamic range를 더 넓게
            가져간다.
          </p>
          <p>
            Exponent bit가 늘면 표현할 수 있는 값의 폭(dynamic range)은
            넓어지지만, mantissa bit가 줄어 같은 지수 구간 안의 정밀도는
            떨어진다. E5M2의 range가 E4M3보다 넓고 E4M3의 정밀도가 E5M2보다
            높은 이유가 여기에 있다.
          </p>
        </div>
        <div id="paper-fp8" className="scroll-mt-24">
          <CitationBlock
            source="NVIDIA Transformer Engine · FP8 Current Scaling"
            citeKey={1}
            href="https://docs.nvidia.com/deeplearning/transformer-engine/user-guide/features/low_precision_training/fp8_current_scaling/fp8_current_scaling.html"
          >
            <strong>문제:</strong> FP8의 좁은 dynamic range에서 tensor를
            안전하게 표현하는 것. <strong>기여:</strong> E4M3·E5M2 bit 배치와 amax
            기반 scaling 단계를 명시했다. <strong>전제:</strong> Transformer
            Engine의 해당 version과 지원 GPU·shape. <strong>근거 범위:</strong>{" "}
            FP8 format과 current scaling 절차. <strong>과장 금지:</strong>{" "}
            모든 model·shape에서 같은 정확도가 나온다고 보장하지 않는다.
          </CitationBlock>
        </div>
        <div id="paper-nvfp4" className="scroll-mt-24">
          <CitationBlock
            source="NVIDIA · Introducing NVFP4"
            citeKey={2}
            href="https://developer.nvidia.com/blog/introducing-nvfp4-for-efficient-and-accurate-low-precision-inference/"
          >
            <strong>문제:</strong> 4bit inference에서 정확도 손실 없이 memory
            대역폭을 더 줄이는 것. <strong>기여:</strong> E2M1 4bit code에
            16개 원소마다 FP8(E4M3) micro-block scale과 tensor 하나의 FP32
            scale을 더한 two-level scaling을 제시했다. <strong>전제:</strong>{" "}
            NVIDIA Blackwell 세대 GPU와 문서의 model·benchmark 조건.{" "}
            <strong>근거 범위:</strong> 문서가 보고한 DeepSeek-R1 계열
            benchmark 변환과 측정. <strong>과장 금지:</strong> 모든
            model·task에서 정확도 저하가 1% 이하라고 보장하지 않는다.
          </CitationBlock>
        </div>
      </section>

      <section id="extreme-low-bit" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          INT4보다도 적은 값만 남기는 binary·ternary weight
        </h2>
        <ShortExplainer spec={FG_LOWBIT_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <strong>Binary weight</strong>는 weight 하나를 1bit로 만들어{" "}
            {"{-1, +1}"} 두 값 가운데 하나만 갖게 하고,{" "}
            <strong>ternary weight</strong>는 log₂3≈1.58bit로{" "}
            {"{-1, 0, +1}"} 세 값 가운데 하나를 갖게 한다. INT4의 16개
            code보다도 훨씬 적은 값만 남기는 극단적인 저bit weight
            quantization이다.
          </p>
          <p>
            BitNet b1.58은 이 세 값만으로 학습부터 해 나간다. 학습이 끝난 checkpoint를 변환하는 PTQ나 fake quantization으로 재학습하는 QAT와 달리,
            처음부터 optimizer가 ternary weight를 직접 다룬다.
          </p>
        </div>
        <div id="paper-bitnet" className="scroll-mt-24">
          <CitationBlock
            source="The Era of 1-bit LLMs (BitNet b1.58)"
            citeKey={3}
            href="https://arxiv.org/abs/2402.17764"
          >
            <strong>문제:</strong> INT4보다도 낮은 bit로 처음부터 학습한
            LLM이 float 성능을 유지할 수 있는가. <strong>기여:</strong>{" "}
            {"{-1, 0, +1}"} ternary weight로 처음부터 학습하는 BitNet b1.58을
            제시하고, 같은 크기·토큰 수의 FP16 baseline과 perplexity·zero-shot
            정확도를 비교했다. <strong>전제:</strong> 논문의 model 크기·학습
            토큰 수·평가 조건. <strong>근거 범위:</strong> 논문이 보고한
            학습·추론 실험. <strong>과장 금지:</strong> 모든 model
            크기·task에서 같은 memory·속도 이득이 난다고 보장하지 않는다.
          </CitationBlock>
        </div>
      </section>

      <section id="zero-point-symmetry" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          Zero-point가 0이면 대칭, 아니면 비대칭 range
        </h2>
        <ZeroPointMappingViz />
        <ExplainedFormula
          question="같은 quantize·dequantize 식에서 symmetric과 asymmetric은 어디가 다를까?"
          idea={
            <p>
              부호 있는 code 범위(−127…127)에서 zero-point z가 정확히 0이면 code 범위는 원점을 중심으로 대칭이고, z가 0이 아니면 실수 range의 한쪽으로 치우친 구간을 덮는다. 다만 unsigned code [0, 255]에서는 [0, 6]처럼 최솟값이 정확히 0인 asymmetric range도 z=0이 되므로, 이 규칙은 부호 있는 code를 기준으로 한 것이다.
            </p>
          }
          formula={String.raw`q=\mathrm{clip}\!\left(\mathrm{round}\left(\frac{x}{s}\right)+z,\,q_{\min},q_{\max}\right),\quad \hat{x}=s\,(q-z)`}
          annotatedFormula={String.raw`\begin{aligned}q&=\underbrace{\mathrm{clip}\!\left(\underbrace{\mathrm{round}(x/s)}_{\text{정수 눈금으로}}+\underbrace{z}_{\text{zero-point 이동}},\,q_{\min},q_{\max}\right)}_{\text{quantize}}\\\hat{x}&=\underbrace{s\,(q-z)}_{\text{dequantize: 눈금을 다시 실수로}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}q=\underbrace{\begin{gathered}\mathrm{clip}\!\Bigl(\underbrace{\mathrm{round}(x/s)}_{\text{정수 눈금으로}}\\[8pt]{}+\underbrace{z}_{\text{zero-point 이동}},\\[8pt]q_{\min},q_{\max}\Bigr)\end{gathered}}_{\text{quantize}}\\[9pt]\hat{x}=\underbrace{s\,(q-z)}_{\text{dequantize: 눈금을 다시 실수로}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\mathrm{round}(x/s)+z`,
              annotation: [
                "실수를 scale로 나눠 정수 눈금에 놓고",
                "zero-point만큼 이동",
              ],
            },
            {
              expression: String.raw`s\,(q-z)`,
              annotation: ["저장된 code에서 이동을 되돌리고", "scale을 곱해 복원"],
            },
          ]}
          terms={[
            {
              symbol: "s",
              name: "Scale",
              description: "정수 눈금 한 칸이 나타내는 실수 폭이다.",
            },
            {
              symbol: "z",
              name: "Zero-point",
              description: "실수 0이 어느 정수 code에 대응하는지를 정한다.",
            },
            {
              symbol: String.raw`q_{\min},q_{\max}`,
              name: "Code 범위",
              description: "bit 수가 정하는 최소·최대 정수 code다.",
            },
          ]}
          assumptions={[
            "Round는 nearest이고, clip은 범위 밖의 값을 경계값으로 자른다.",
            "s>0이며 tensor·channel·group 하나 안에서는 고정된다.",
            "z=0이라고 늘 더 정확한 것은 아니다.",
          ]}
          interpretation="Weight처럼 원점에 대칭인 분포는 symmetric(z=0)이 code space를 낭비 없이 쓴다. ReLU를 지난 activation처럼 [0, 6] 같은 한쪽 range에 몰린 값이라면, min·max를 code 양 끝에 맞추는 asymmetric이 같은 bit 수로 step을 더 촘촘하게 만든다."
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            예를 들어 activation range가 [-2, 6]이고 8bit code가 [0, 255]라면 scale=8/255≈0.0314, zero-
            point=round(0-(-2)/0.0314)≈64가 된다. Range 전체를 옮겨 code 64가 실수 0에 대응하게 한 셈이다. weight range가 [-3, 3]처럼
            원점 대칭이라면 scale=3/127≈0.0236, zero-point=0인 symmetric 쪽이 code 절반을 버리지 않는다.
          </p>
        </div>
      </section>

      <section id="granularity" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          Scale 공유 범위를 좁힐수록 정확도와 metadata가 함께 늘어난다
        </h2>
        <QuantizationFormatsAndGranularityViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <Link to="/cs/ai/ptq-calibration#scale-granularity">
              Per-tensor·per-channel·group-wise
            </Link>
            는 scale 하나를 얼마나 넓게 함께 쓰느냐에 따라 점점 좁아지는
            한 줄의 spectrum이다. Tensor 전체가 scale 하나를 함께 쓰는 쪽에서
            출발해 출력 channel마다 따로 두는 쪽을 거쳐, N개 원소 묶음마다
            따로 두는 쪽으로 갈수록 범위가 좁아진다.
          </p>
          <p>
            <strong>Block quantization</strong>은 이 spectrum을 한 단계 더
            늘린다. NVFP4처럼 좁은 단위(원소 16개) 하나마다 낮은 정밀도의
            scale을 두고, 그 block scale들을 다시 tensor 하나의 scale로
            정규화하는 second-level scaling을 얹는다.
          </p>
        </div>
        <ScaleCountViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            4096×4096 weight matrix(원소 16,777,216개)를 놓고 세어 보면
            per-tensor는 scale 1개, per-channel(출력 channel 4096개)은 scale
            4096개가 필요하다.
          </p>
          <p>
            Group-wise(128개 단위)는 131,072개가 되고, NVFP4식 block(16개
            단위)은 block scale 1,048,576개에 tensor scale 1개까지 더해야 한다.
            범위를 좁힐수록 outlier 하나가 전체 scale을 망치는 정도는 줄지만,
            저장할 scale metadata는 늘어난다.
          </p>
        </div>
      </section>
      <QuantizationMapReturn current="formats-granularity" />
    </div>
  );
}
