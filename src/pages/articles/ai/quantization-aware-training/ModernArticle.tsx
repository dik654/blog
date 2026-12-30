import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import QuantizationPathLocator, { QuantizationMapReturn } from "../quantization/QuantizationPathLocator";
import { QATLoopViz } from "../quantization/viz/ModernQuantizationViz";
import FakeQuantStaircaseViz from "./viz/FakeQuantStaircaseViz";
import SteGateViz from "./viz/SteGateViz";
import { QAT_RELEASE_SHORT } from "./viz/release.shorts";

export default function QuantizationAwareTrainingArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          QAT, 배포 때의 오차를 학습 중에 미리 겪는 재학습
        </h2>
        <QATLoopViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <strong>Quantization-aware training</strong>(QAT)은 원본 가중치를
            float로 그대로 두고, forward에 quantize–dequantize를 끼워 넣어
            rounding·clipping 오차를 학습 중에 드러내는 방법이다.
          </p>
          <p>
            PTQ가 quality gate를 통과하지 못했는데 data와 compute를 쓸 여유가
            있다면 후보가 된다. <a href="/cs/ai/ptq-calibration">PTQ calibration</a>과
            갈리는 점은 optimizer가 지나는 학습 궤적이 새로 생긴다는 데 있다.
          </p>
        </div>
        <p className="font-semibold">본문을 더 읽기 전에 세 가지를 먼저 예측해 보자.</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>QAT의 optimizer는 저장용 low-bit code 자체를 master parameter로 갱신할까?</li>
          <li>Forward의 fake quantizer는 rounding·clipping 오차를 학습 중에 보여 줄까?</li>
          <li>Fake-quant checkpoint의 점수만 통과하면, 실제로 변환한 artifact는 검증 없이 배포해도 될까?</li>
        </ol>
        <p>답은 <strong>아니요, 예, 아니요</strong>다. 갱신되는 것은 float master이고 forward에만 저정밀 오차가 들어가며, 마지막에는 실제 변환·kernel 경로를 다시 검증해야 한다.</p>
        <ContentBoundary article="quantization-aware-training" />
        <TermBreakdown
          title="QAT loop의 네 물체"
          items={[
            {
              term: "Float master weight",
              description:
                "Optimizer가 실제로 갱신하는 고정밀 parameter다.",
              example: "Adam moments도 float master에 연결된다.",
              boundary: "저장용 low-bit code와는 다른 tensor다.",
            },
            {
              term: "Fake quantizer",
              description:
                "Forward에서 round·clip을 한 뒤 곧바로 float로 되돌린다.",
              example: "다음 float operator가 low-bit 오차를 보게 된다.",
              boundary:
                "실제 integer kernel 실행과 똑같다고 단정할 수는 없다.",
            },
            {
              term: "STE",
              description: "Backward에서 대신 쓰는 surrogate derivative다.",
              example: "Range 안에서는 ∂FQ/∂x≈1로 둔다.",
              boundary: "Round의 참 derivative는 아니다.",
            },
            {
              term: "Converted artifact",
              description:
                "학습 graph를 실제로 배포할 수 있는 operator와 packing으로 바꾼 결과다.",
              example: "Fallback op와 kernel revision을 함께 기록한다.",
              boundary:
                "Fake-quant checkpoint의 점수만 보고 release하지 않는다.",
            },
          ]}
        />
        <QuantizationPathLocator current="qat" />
      </section>
      <section id="fake-quant" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          Forward는 계단을 그대로 지난다
        </h2>
        <FakeQuantStaircaseViz />
        <ExplainedFormula
          question="Fake quantization은 왜 quantize하자마자 다시 dequantize할까?"
          idea={
            <p>
              Low-bit code의 오차는 만들되, 나머지 training graph는 float
              tensor를 주고받는 인터페이스를 그대로 두려는 것이다.
            </p>
          }
          formula={String.raw`q=Q(x;s,z),\quad \hat x=s(q-z),\quad L=L(f_{\theta}(\hat x),y)`}
          annotatedFormula={String.raw`\begin{aligned}q&=\underbrace{Q(x;s,z)}_{\text{low-bit 오차 생성}}\\\hat x&=\underbrace{s(q-z)}_{\text{float graph로 복원}}\\\hat y&=\underbrace{f_\theta(\hat x)}_{\text{오차를 포함해 예측}}\\L&=\underbrace{L(\hat y,y)}_{\text{target과 비교}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`Q(x;s,z)`,
              annotation: [
                "scale·zero-point를 적용해",
                "discrete forward error 생성",
              ],
            },
            {
              expression: String.raw`s(q-z)`,
              annotation: [
                "code를 float 단위로 복원해",
                "다음 training operator에 전달",
              ],
            },
            {
              expression: String.raw`L(f_\theta(\hat x),y)`,
              annotation: [
                "오차가 포함된 prediction과 target을 비교해",
                "학습 signal 계산",
              ],
            },
          ]}
          terms={[
            {
              symbol: "Q",
              name: "Quantize operator",
              description: "Round와 clip을 수행한다.",
            },
            {
              symbol: String.raw`\hat x`,
              name: "Fake-quantized value",
              description: "Low-bit 오차를 품은 float tensor다.",
            },
            {
              symbol: "L",
              name: "Task loss",
              description: "Quantize를 거친 forward 출력을 평가한다.",
            },
          ]}
          assumptions={[
            "Float master parameter는 그대로 유지한다.",
            "Observer·scale을 언제 freeze하는지 recipe에 기록한다.",
            "Fake graph와 target backend의 동작 정의를 대조한다.",
          ]}
          interpretation="QAT가 배우는 것은 low-bit code를 없애는 방법이 아니라, 그 code가 만드는 오차를 견디는 parameter 배치다."
        />
      </section>
      <section id="ste" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          Backward는 round를 곧이곧대로 미분하지 않는다
        </h2>
        <SteGateViz />
        <ExplainedFormula
          question="Round의 derivative가 0이라면 gradient는 어떻게 전달할까?"
          idea={
            <p>
              표현할 수 있는 range 안에서는 fake quantizer를 identity처럼 보고,
              바깥에서는 포화한 gate처럼 근사한다.
            </p>
          }
          formula={String.raw`\frac{\partial \hat x}{\partial x}\approx\mathbf1[r_{\min}\le x\le r_{\max}],\quad \frac{\partial L}{\partial x}\approx\frac{\partial L}{\partial\hat x}\mathbf1[x\in R]`}
          annotatedFormula={String.raw`\begin{aligned}\frac{\partial \hat x}{\partial x}&\approx\underbrace{\mathbf1[r_{\min}\le x\le r_{\max}]}_{\substack{\text{range 안에서는 identity처럼 1}\\\text{포화된 밖에서는 0}}}\\\frac{\partial L}{\partial x}&\approx\underbrace{\frac{\partial L}{\partial\hat x}}_{\text{upstream gradient}}\underbrace{\mathbf1[x\in R]}_{\text{STE gate로 전달 여부 결정}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\frac{\partial \hat x}{\partial x}\approx\underbrace{\mathbf1[r_{\min}\le x\le r_{\max}]}_{\substack{\text{range 안에서는 identity처럼 1}\\[2pt]\text{포화된 밖에서는 0}}}\\[9pt]\frac{\partial L}{\partial x}\\[8pt]\approx\underbrace{\frac{\partial L}{\partial\hat x}}_{\substack{\text{upstream}\\[2pt]\text{gradient}}}\underbrace{\mathbf1[x\in R]}_{\substack{\text{STE gate로}\\[2pt]\text{전달 여부 결정}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\mathbf1[x\in R]`,
              annotation: [
                "현재 값이 representable range인지 검사해",
                "gradient 통과 여부 결정",
              ],
            },
            {
              expression: String.raw`(\partial L/\partial\hat x)\mathbf1[x\in R]`,
              annotation: [
                "upstream gradient에 gate를 곱해",
                "float master로 보낼 surrogate 계산",
              ],
            },
          ]}
          terms={[
            {
              symbol: "R",
              name: "Representable range",
              description: "지금의 scale이 표현하는 float 구간이다.",
            },
            {
              symbol: String.raw`\partial L/\partial\hat x`,
              name: "Upstream gradient",
              description: "뒤쪽 graph에서 돌아온 loss 변화율이다.",
            },
            {
              symbol: "STE",
              name: "Straight-through estimator",
              description:
                "끊어진 연산을 지나가려고 정한 근사 backward 규칙이다.",
            },
          ]}
          assumptions={[
            "Range 밖의 처리와 scale gradient의 정의는 STE variant마다 다르다.",
            "이 근사는 참 derivative를 주지도, 이산 최적해를 보장하지도 않는다.",
            "Optimizer·data·normalization state도 recipe의 일부다.",
          ]}
          interpretation="Forward와 backward가 일부러 다른 규칙을 쓰기 때문에, training graph와 export graph가 같은 결과를 내는지 반드시 검증해야 한다."
        />
      </section>
      <section id="release" className="scroll-mt-20">
        <h2 className="mb-4 text-2xl font-bold">
          변환한 artifact에서 검증을 다시 시작한다
        </h2>
        <ShortExplainer spec={QAT_RELEASE_SHORT} />
        <div id="paper-integer-qat" className="scroll-mt-24">
          <CitationBlock
            source="Integer-Arithmetic-Only Inference"
            citeKey={1}
            href="https://arxiv.org/abs/1712.05877"
          >
            <strong>문제:</strong> integer만 지원하는 hardware에서 inference를
            효율적으로 돌리는 것. <strong>기여:</strong> affine quantization과 QAT
            절차를 함께 제시했다. <strong>전제:</strong> 당시의
            MobileNet·ImageNet·COCO·CPU 조건. <strong>근거 범위:</strong> 논문의
            training·integer inference 설계. <strong>과장 금지:</strong> 현대
            LLM·FP8·모든 accelerator에 같은 recipe가 통한다고 보장하지 않는다.
          </CitationBlock>
        </div>
      </section>
      <QuantizationMapReturn current="qat" />
    </div>
  );
}
