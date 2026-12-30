import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { QUANT_OVERVIEW_SHORT } from "./viz/overview.shorts";
import { QUANT_FORMAT_SHORT } from "./viz/format.shorts";
import QuantizationPathLocator, { QuantizationMapReturn } from "./QuantizationPathLocator";
import { QuantizerNumberLineViz } from "./viz/ModernQuantizationViz";
import ScaleTradeoffViz from "./viz/ScaleTradeoffViz";

export default function QuantizationArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          실수 하나를 작은 codebook에 올려 보기
        </h2>
        <ShortExplainer spec={QUANT_OVERVIEW_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <strong>Quantization</strong>은 연속적인 실수 값을 유한한 code 중
            하나로 바꿨다가, 필요할 때 근사 실수로 되돌리는 표현 계약이다.
            “4-bit”라는 말은 code가 몇 개인지만 알려 줄 뿐이고
            scale·zero-point·공유 범위·rounding·kernel은 말해 주지 않는다.
          </p>
          <p>
            여기서는 숫자 하나가 옮겨 가는 길만 따라간다. 표본으로 scale을
            고르는 일은
            <a href="/cs/ai/ptq-calibration"> PTQ calibration</a>에서, 학습으로
            오차에 적응하는 일은
            <a href="/cs/ai/quantization-aware-training"> QAT</a>에서,
            GPTQ·AWQ는
            <a href="/cs/ai/weight-only-quantization"> weight-only quantization</a>
            에서, 실제 GPU 메모리와 속도는{" "}
            <a href="/cs/ai/quantized-model-deployment">배포 장부</a>에서
            이어진다.
          </p>
        </div>
        <p className="font-semibold">먼저 세 가지를 예측해 보자.</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>x=0.7, scale=0.5, zero-point=0이면 code는 1이고 복원값은 0.5일까?</li>
          <li>“4-bit”라는 말만으로 scale 공유 범위와 실제 GPU kernel까지 알 수 있을까?</li>
          <li>Scale을 줄이면 rounding과 clipping을 합친 전체 오차가 언제나 작아질까?</li>
        </ol>
        <p>답은 <strong>예, 아니요, 아니요</strong>다. Code 간격을 좁히면 가운데 값은 정밀해지지만 표현 범위가 같이 줄어서, 바깥의 outlier가 더 많이 잘릴 수 있다.</p>
        <ContentBoundary article="quantization" />
        <TermBreakdown
          title="Quantizer를 이루는 물체를 한 줄씩"
          items={[
            {
              term: "Codebook",
              description: "저장할 수 있는 유한한 code 집합이다.",
              example: "Signed INT2라면 {-2,-1,0,1} 네 code다.",
              boundary: "FP8의 exponent·mantissa 표현과는 구조가 다르다.",
            },
            {
              term: "Scale s",
              description: "Code 한 칸이 실수 축에서 차지하는 간격이다.",
              example: "s=.5이면 q=1은 실수 .5로 복원된다.",
              boundary:
                "작을수록 무조건 좋은 것이 아니라 표현 range도 함께 좁아진다.",
            },
            {
              term: "Zero-point z",
              description: "실수 0이 대응하는 integer code 위치다.",
              example: "z=3이면 q=3이 실수 0을 나타낸다.",
              boundary: "Symmetric quantization은 보통 z=0으로 단순화한다.",
            },
            {
              term: "Quantized code q",
              description: "Round와 clip이 끝난 뒤 실제로 저장하는 값이다.",
              example: "x=.7,s=.5,z=0이면 q=1이다.",
              boundary: "q 자체를 원래 실수와 같은 단위로 읽지 않는다.",
            },
          ]}
        />
        <QuantizationPathLocator current="quantizer-contract" />
      </section>

      <section id="affine-map" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          나누고, 옮기고, 반올림하고, 자른 뒤 되돌리기
        </h2>
        <QuantizerNumberLineViz />
        <ExplainedFormula
          question="실수 x는 어떤 연산을 거쳐 integer code q가 될까?"
          idea={
            <p>
              Scale로 실수 축을 code 간격 단위로 바꾸고 zero-point만큼 옮긴 다음, 가장 가까운 integer를 고르고 허용 range 안으로 자른다.
            </p>
          }
          formula={String.raw`u=\operatorname{round}(x/s)+z,\quad q=\operatorname{clip}(u,q_{\min},q_{\max}),\quad \hat x=s(q-z)`}
          annotatedFormula={String.raw`\begin{aligned}u_0&=\underbrace{x/s}_{\text{눈금 좌표}}\\u_1&=\underbrace{\operatorname{round}(u_0)+z}_{\text{정수 눈금·0 위치}}\\q&=\underbrace{\operatorname{clip}(u_1,q_{\min},q_{\max})}_{\text{bit range로 제한}}\\\hat x&=\underbrace{s(q-z)}_{\text{실수 단위로 복원}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`x/s`,
              annotation: [
                "실수 값을 scale 간격으로 나눠",
                "code 축 좌표로 변환",
              ],
            },
            {
              expression: String.raw`\operatorname{round}(x/s)+z`,
              annotation: ["가까운 눈금을 고르고", "zero-point 위치로 이동"],
            },
            {
              expression: String.raw`\operatorname{clip}(u,q_{\min},q_{\max})`,
              annotation: ["표현할 수 없는 code를", "양 끝 code로 포화"],
            },
            {
              expression: String.raw`s(q-z)`,
              annotation: ["integer 좌표를 되돌려", "근사 실수 생성"],
            },
          ]}
          terms={[
            {
              symbol: "x",
              name: "원래 실수",
              description: "Quantization 전 tensor 원소다.",
            },
            {
              symbol: "s",
              name: "Scale",
              description: "Code 한 칸의 실수 폭이며 양수다.",
            },
            {
              symbol: "z",
              name: "Zero-point",
              description: "실수 0에 대응하는 integer code다.",
            },
            {
              symbol: "q",
              name: "저장 code",
              description: "허용 integer range 안에 든 최종 code다.",
            },
            {
              symbol: String.raw`\hat x`,
              name: "복원값",
              description: "q와 metadata로 만든 근사 실수다.",
            },
          ]}
          assumptions={[
            "qmin·qmax와 signed convention을 고정한다.",
            "Round tie-breaking을 artifact에 기록한다.",
            "이 식은 affine integer quantizer라서 FP8 전체를 설명하지는 않는다.",
          ]}
          interpretation="s=.5,z=0,x=.7이면 round(1.4)=1, q=1, x̂=.5다. 저장량은 줄어들지만 .2의 근사 오차가 남는다."
        />
      </section>

      <section id="error-shape" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          range 안의 반올림, 밖의 포화
        </h2>
        <ScaleTradeoffViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Range를 넓히면 outlier가 덜 잘리는 대신, 같은 bit 수로는 눈금
            간격이 벌어진다. 거꾸로 scale을 줄이면 가운데 값은 정밀해지지만
            range 밖의 값은 끝점에 붙어 버린다.
          </p>
        </div>
        <ExplainedFormula
          question="range 안의 s/2 bound를 outlier에도 적용하면 왜 안 될까?"
          idea={
            <p>
              Nearest rounding은 값을 인접 눈금의 중간점보다 멀리 옮기지 않는 반면, clipping은 endpoint와 원래 값 사이의 거리를 고스란히 남긴다.
            </p>
          }
          formula={String.raw`e=x-\hat x,\quad |e|\le s/2\;(x\in R),\quad |e|=|x-x_{\rm edge}|\;(x\notin R)`}
          annotatedFormula={String.raw`\begin{aligned}e&=\underbrace{x-\hat x}_{\text{원래 값에서 복원값을 빼 오차 정의}}\\|e|&\le\underbrace{s/2}_{\substack{\text{range 안 nearest rounding은}\\\text{눈금 반 칸 이내로 이동}}}\quad(x\in R)\\|e|&=\underbrace{|x-x_{\rm edge}|}_{\substack{\text{range 밖 값은 endpoint에 붙어}\\\text{outlier 거리만큼 오차 발생}}}\quad(x\notin R)\end{aligned}`} mobileFormula={String.raw`\begin{gathered}e=\underbrace{x-\hat x}_{\substack{\text{원래 값에서 복원값을 빼}\\[2pt]\text{오차 정의}}}\\[9pt]|e|\le\underbrace{s/2}_{\substack{\text{range 안}\\[2pt]\text{nearest rounding은}\\[2pt]\text{눈금 반 칸}\\[2pt]\text{이내로 이동}}}\;(x\in R)\\[9pt]|e|=\underbrace{|x-x_{\rm edge}|}_{\substack{\text{range 밖 값은}\\[2pt]\text{endpoint에 붙어}\\[2pt]\text{outlier 거리만큼}\\[2pt]\text{오차 발생}}}\;(x\notin R)\end{gathered}`}
          operations={[
            {
              expression: String.raw`x-\hat x`,
              annotation: ["원래 값과 복원값을 빼", "signed error 계산"],
            },
            {
              expression: String.raw`s/2`,
              annotation: [
                "인접 눈금 사이 폭을 반으로 나눠",
                "nearest-rounding 최대 거리 계산",
              ],
            },
            {
              expression: String.raw`|x-x_{\rm edge}|`,
              annotation: [
                "outlier와 endpoint 거리를 재어",
                "clipping error 계산",
              ],
            },
          ]}
          terms={[
            {
              symbol: "R",
              name: "복원 가능 range",
              description: "qmin·qmax와 scale이 만드는 실수 구간이다.",
            },
            {
              symbol: String.raw`x_{\rm edge}`,
              name: "Range endpoint",
              description: "Clipped code가 복원되는 최소 또는 최대 실수다.",
            },
            {
              symbol: "e",
              name: "Quantization error",
              description: "원래 값과 복원값의 차이다.",
            },
          ]}
          assumptions={[
            "Uniform grid와 nearest rounding을 가정한다.",
            "Stochastic rounding과 nonuniform codebook에는 다른 bound가 필요하다.",
            "element error가 작다고 task loss까지 작아진다는 보장은 없다.",
          ]}
          interpretation="Calibration은 만능 scale 하나를 찾는 일이 아니다. 가운데의 rounding 손실과 꼬리의 clipping 손실 중 어느 쪽을 얼마나 감수할지 실제 분포를 보고 고르는 일이다."
        />
      </section>

      <section id="format-boundary" className="scroll-mt-20">
        <h2 className="mb-4 text-2xl font-bold">
          “8-bit” 하나로 INT와 FP8을 묶을 수 있을까
        </h2>
        <ShortExplainer spec={QUANT_FORMAT_SHORT} />
        <div id="paper-transformer-engine-fp8" className="scroll-mt-24">
          <CitationBlock
            source="NVIDIA Transformer Engine · FP8 Current Scaling"
            citeKey={1}
            href="https://docs.nvidia.com/deeplearning/transformer-engine/user-guide/features/low_precision_training/fp8_current_scaling/fp8_current_scaling.html"
          >
            <strong>문제:</strong> FP8의 좁은 dynamic range에서 tensor를
            안전하게 표현하는 것. <strong>기여:</strong> E4M3·E5M2와 amax
            기반 current scaling 단계를 명시한다. <strong>전제:</strong>{" "}
            Transformer Engine 2.16과 지원 GPU·shape.{" "}
            <strong>근거 범위:</strong> FP8 format과 scaling recipe.{" "}
            <strong>과장 금지:</strong> affine INT 식을 뜻하지도, 모든
            operator가 자동으로 FP8로 실행된다는 뜻도 아니다.
          </CitationBlock>
        </div>
      </section>
      <QuantizationMapReturn current="quantizer-contract" />
    </div>
  );
}
