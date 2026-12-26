import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { WOQ_PATHS_SHORT } from "./viz/paths.shorts";
import { WOQ_ARTIFACT_SHORT } from "./viz/artifact.shorts";
import QuantizationPathLocator, { QuantizationMapReturn } from "../quantization/QuantizationPathLocator";
import { WeightOnlyMethodViz } from "../quantization/viz/ModernQuantizationViz";
import OutputErrorViz from "./viz/OutputErrorViz";
import EquivalentScalingViz from "./viz/EquivalentScalingViz";

export default function WeightOnlyQuantizationArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          weight만 낮추고 activation은 높은 정밀도로
        </h2>
        <WeightOnlyMethodViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <strong>Weight-only quantization</strong>은 checkpoint weight를
            low-bit로 저장하고 읽되, activation과 보통의 accumulation은 더 높은
            정밀도로 두는 배포 방식이다.
          </p>
          <p>
            <a href="/cs/ai/quantization">Quantizer 기초</a>에서 element error를
            배웠다면, 여기서는 실제 calibration input을 통과한 layer output을
            지키려는 이유를 본다.
          </p>
        </div>
        <p className="font-semibold">먼저 세 가지를 예측해 보자.</p>
        <ol className="list-decimal space-y-2 pl-6"><li>Calibration input의 첫 channel norm이 10배 크면 같은 weight error라도 output을 더 크게 바꿀 수 있을까?</li><li>Float 함수를 유지하는 equivalent scaling도 channel별 quantization resolution은 바꿀까?</li><li>GGUF 같은 container 이름만으로 quantization method와 실행 kernel까지 알 수 있을까?</li></ol>
        <p>답은 <strong>예, 예, 아니요</strong>다. Method·수치 format·실행 dtype·container는 서로 다른 계약으로 따로 추적한다.</p>
        <ContentBoundary article="weight-only-quantization" />
        <TermBreakdown
          title="이름 하나에 섞이면 안 되는 네 층"
          items={[
            {
              term: "Method",
              description: "Low-bit weight를 만드는 보정 절차다.",
              example: "GPTQ와 AWQ가 여기에 든다.",
              boundary: "INT4라는 숫자 format과 같은 말이 아니다.",
            },
            {
              term: "Numerical format",
              description: "Code가 값을 표현하는 방식이다.",
              example: "INT4·NF4·FP8처럼 codebook이 제각각이다.",
              boundary: "bit 수가 같아도 표현하는 값과 error는 다르다.",
            },
            {
              term: "Execution profile",
              description: "Weight·activation·KV·compute dtype의 조합이다.",
              example: "W4A16은 weights 4-bit, activation 16-bit다.",
              boundary: "KV dtype은 따로 설정할 수 있다.",
            },
            {
              term: "Container",
              description: "Tensor encoding과 metadata를 담는 file 규격이다.",
              example: "GGUF는 여러 quantized tensor type을 담을 수 있다.",
              boundary:
                "Container 이름만으로는 method와 kernel이 정해지지 않는다.",
            },
          ]}
        />
        <QuantizationPathLocator current="weight-only" />
      </section>
      <section id="output-reconstruction" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          weight 차이가 아니라 layer output 차이를
        </h2>
        <OutputErrorViz />
        <ExplainedFormula
          question="‖W-Ŵ‖가 아니라 ‖XW-XŴ‖를 최소화하는 이유는?"
          idea={
            <p>
              크기가 같은 weight error라도 calibration input에서 자주 크게
              활성화되는 channel에 놓이면 output을 더 많이 바꾸기 때문이다.
            </p>
          }
          formula={String.raw`E=W-\widehat W,\quad \widehat W^*=\arg\min_{\widehat W\in\mathcal Q}\|XE\|_F^2=\arg\min\operatorname{tr}(E^\top X^\top X E)`}
          annotatedFormula={String.raw`\begin{aligned}E&=\underbrace{W-\widehat W}_{\text{weight error}}\\D&=\underbrace{XE}_{\text{output으로 전파}}\\J(\widehat W)&=\underbrace{\|D\|_F^2}_{\text{output error 크기}}\\\widehat W^*&=\underbrace{\operatorname*{arg\,min}_{\widehat W\in\mathcal Q}J(\widehat W)}_{\text{허용 후보 중 선택}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`W-\widehat W`,
              annotation: [
                "float weight에서 후보 weight를 빼",
                "weight error matrix 생성",
              ],
            },
            {
              expression: String.raw`XE`,
              annotation: [
                "실제 calibration activation을 곱해",
                "output으로 전파된 error 계산",
              ],
            },
            {
              expression: String.raw`\arg\min_{\widehat W\in\mathcal Q}\|XE\|_F^2`,
              annotation: [
                "허용 low-bit 후보 중",
                "layer output error가 작은 weight 선택",
              ],
            },
          ]}
          terms={[
            {
              symbol: "X",
              name: "Calibration activations",
              description:
                "현재 layer에 들어온 representative input row들이다.",
            },
            {
              symbol: "W",
              name: "Float weights",
              description: "원래 checkpoint의 weight matrix다.",
            },
            {
              symbol: String.raw`\widehat W`,
              name: "Quantized weights",
              description: "허용 codebook·group layout 안의 후보다.",
            },
            {
              symbol: String.raw`\mathcal Q`,
              name: "Candidate set",
              description:
                "Format과 granularity가 허용하는 low-bit weight다.",
            },
          ]}
          assumptions={[
            "한 layer의 proxy일 뿐 전체 task loss와 같지는 않다.",
            "Calibration distribution 밖의 input은 보장하지 않는다.",
            "Packing·kernel 성능은 objective 밖에서 따로 잰다.",
          ]}
          interpretation="X의 첫 channel norm이 10배 크면 그 방향의 작은 weight error도 output에 크게 드러나니, 모든 error를 똑같이 다루지 않는다."
        />
      </section>
      <section id="gptq-awq" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          GPTQ와 AWQ, 같은 목적에 다른 보정
        </h2>
        <ShortExplainer spec={WOQ_PATHS_SHORT} />
        <EquivalentScalingViz />
        <ExplainedFormula
          question="AWQ의 equivalent scaling이 함수를 유지할 수 있는 까닭은?"
          idea={
            <p>
              Input channel을 a로 나누고 대응하는 weight row에 a를 곱하면
              float matrix product는 그대로인데 weight range와 quantization
              error의 분포는 달라진다.
            </p>
          }
          formula={String.raw`XW=(XD^{-1})(DW),\quad \widehat W_D=Q(DW),\quad Y_q=(XD^{-1})\widehat W_D`}
          annotatedFormula={String.raw`\begin{aligned}X'&=\underbrace{XD^{-1}}_{\text{activation 재조정}}\\W'&=\underbrace{DW}_{\text{weight 역방향 조정}}\\XW&=\underbrace{X'W'}_{\text{float function 보존}}\\\widehat W'&=\underbrace{Q(W')}_{\text{low-bit weight 생성}}\\Y_q&=\underbrace{X'\widehat W'}_{\text{근사 output 계산}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`(XD^{-1})(DW)`,
              annotation: [
                "서로 역인 channel scaling을 양쪽에 적용해",
                "float matrix product 보존",
              ],
            },
            {
              expression: String.raw`Q(DW)`,
              annotation: [
                "중요 channel의 effective range를 바꾼 뒤",
                "low-bit weight 생성",
              ],
            },
            {
              expression: String.raw`(XD^{-1})\widehat W_D`,
              annotation: [
                "activation 보정과 quantized weight를 곱해",
                "근사 output 생성",
              ],
            },
          ]}
          terms={[
            {
              symbol: "D",
              name: "Channel scaling",
              description:
                "Activation statistics로 정한 diagonal scale matrix다.",
            },
            {
              symbol: "Q",
              name: "Weight quantizer",
              description: "Scale을 건 weight를 low-bit code로 바꾼다.",
            },
            {
              symbol: String.raw`Y_q`,
              name: "Quantized output",
              description: "Weight-only path의 layer output이다.",
            },
          ]}
          assumptions={[
            "D의 diagonal 원소는 0이 아니다.",
            "Float에서 성립하는 항등식과 quantized 결과의 일치를 혼동하지 않는다.",
            "실제 AWQ의 search·clipping·kernel 세부는 구현 revision에 달려 있다.",
          ]}
          interpretation="Equivalent scaling은 float 함수를 그대로 둔 채 어느 channel이 quantization resolution을 더 받을지를 바꾼다."
        />
      </section>
      <section id="artifact-boundary" className="scroll-mt-20">
        <h2 className="mb-4 text-2xl font-bold">
          file 이름 말고 정확한 artifact와 kernel
        </h2>
        <ShortExplainer spec={WOQ_ARTIFACT_SHORT} />
        <div className="grid gap-5 md:grid-cols-2">
          <div id="paper-gptq" className="scroll-mt-24">
            <CitationBlock
              source="GPTQ"
              citeKey={1}
              href="https://arxiv.org/abs/2210.17323"
            >
              <strong>문제:</strong> 대형 generative model의 one-shot weight
              quantization. <strong>기여:</strong> approximate second-order
              blockwise 보정. <strong>전제:</strong> 논문의
              model·hardware·kernel. <strong>근거 범위:</strong> GPTQ
              algorithm과 당시 실험. <strong>과장 금지:</strong> 모든 4-bit
              artifact에 같은 speedup이 붙는다는 뜻은 아니다.
            </CitationBlock>
          </div>
          <div id="paper-awq" className="scroll-mt-24">
            <CitationBlock
              source="AWQ"
              citeKey={2}
              href="https://arxiv.org/abs/2306.00978"
            >
              <strong>문제:</strong> salient channel의 weight-only error.{" "}
              <strong>기여:</strong> activation-aware scaling과 TinyChat.{" "}
              <strong>전제:</strong> 논문의 LLM/VLM·device·packing.{" "}
              <strong>근거 범위:</strong> AWQ search와 실험.{" "}
              <strong>과장 금지:</strong> GPTQ와 같은 method라거나 모든
              runtime에서 같은 이득을 낸다는 뜻은 아니다.
            </CitationBlock>
          </div>
        </div>
        <div id="spec-gguf" className="mt-5 scroll-mt-24">
          <CitationBlock
            source="GGUF specification"
            citeKey={3}
            href="https://github.com/ggml-org/ggml/blob/master/docs/gguf.md"
          >
            <strong>문제:</strong> Tensor와 typed metadata를 mmap할 수 있는
            binary로 주고받는 것. <strong>기여:</strong> Header·metadata·tensor
            layout 규격. <strong>전제:</strong> 사용하는 GGUF version과 tensor
            type. <strong>근거 범위:</strong> Container semantics.{" "}
            <strong>과장 금지:</strong> Quantization method·quality·supported
            kernel은 파일명만으로 보장되지 않는다.
          </CitationBlock>
        </div>
      </section>
      <QuantizationMapReturn current="weight-only" />
    </div>
  );
}
