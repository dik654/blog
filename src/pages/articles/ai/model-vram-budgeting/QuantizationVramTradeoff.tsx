import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import BlockScaleBitsViz from "./viz/BlockScaleBitsViz";

const BIT_WIDTH_TERMS = [
  { symbol: "b_{payload}", name: "payload bit", description: "Q8은 8bit, NVFP4는 4bit(E2M1)다." },
  { symbol: "b_{scale}", name: "block scale bit", description: "Q8은 fp16 scale 16bit, NVFP4는 E4M3 scale 8bit다." },
  { symbol: "g", name: "group size", description: "scale 하나를 함께 쓰는 원소 수로, Q8은 32개, NVFP4는 16개다." },
] as const;

export default function QuantizationVramTradeoff() {
  return (
    <section id="quantization-vram-tradeoff" className="scroll-mt-20 space-y-7">
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h2>Q8과 NVFP4에서 배율을 저장하는 데 드는 추가 공간</h2>
      </div>
      <BlockScaleBitsViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          둘을 서로 다른 계열로 갈라 볼 필요는 없다. 둘 다 payload bit에, block마다 붙는 scale bit을 원소 수로 나눠 더한다는 같은 공식 위의 두 점이다. Q8은 8bit payload에 원소 32개당 scale 1개가 붙어 평균 8.5bit/parameter, NVFP4는 4bit payload에 원소 16개당 scale 1개가 붙어 평균 4.5bit/parameter가 된다.
        </p>
        <p className="leading-8">
          27.781B parameter에 두 값을 넣으면 Q8은 약 27.49GiB, NVFP4는 약 14.55GiB다. Q8은 앞에서 계산한 mixed FP8 checkpoint의 28.75GiB와 거의 같은 자리이고, NVFP4는 그 절반에 가깝다.
        </p>
      </div>

      <TermBreakdown
        title="Q8과 NVFP4를 같은 항목으로 비교한다"
        items={[
          {
            term: "Q8 (Q8_0 계열)",
            description: "8bit payload와 block당 scale로 평균 8.5bit/parameter",
            example: "27.781B에 적용하면 약 27.49GiB다.",
            boundary: "INT8 W8A8은 Turing·Ampere·Ada·Hopper 세대에서 실행된다.",
          },
          {
            term: "NVFP4",
            description: "4bit E2M1 payload와 원소 16개당 E4M3 scale로 평균 4.5bit/parameter",
            example: "27.781B에 적용하면 약 14.55GiB다.",
            boundary: "Blackwell급 tensor core의 지원이 필요하다.",
          },
        ]}
      />

      <ExplainedFormula
        question="Q8·NVFP4처럼 블록마다 배율을 저장할 때 원소 하나에 평균 몇 비트가 들까?"
        idea={<>블록 하나의 배율을 저장하는 비트 수를 그 블록의 원소 수로 나눈다. 원소 자체를 저장하는 데 드는 비트 수에 이 몫을 더한다.</>}
        formula={String.raw`b_{avg}=b_{payload}+\frac{b_{scale}}{g}`}
        annotatedFormula={String.raw`b_{avg}=\underbrace{b_{payload}}_{\text{원소 하나의 순수 payload bit}}+\underbrace{\frac{b_{scale}}{g}}_{\text{block scale을 원소 수 }g\text{로 나눈 몫}}`} mobileFormula={String.raw`\begin{gathered}b_{avg}=\underbrace{b_{payload}}_{\substack{\text{원소 하나의}\\[2pt]\text{데이터 비트 수}}}\\[9pt]{}+\underbrace{\frac{b_{scale}}{g}}_{\substack{\text{배율의 비트 수를}\\[2pt]\text{원소 수 }g\text{로 나눈 몫}}}\end{gathered}`}
        operations={[
          { expression: String.raw`b_{scale}/g`, annotation: ["block 하나의 scale bit을", "그 block의 원소 수로 나눈다"] },
          { expression: String.raw`b_{payload}+b_{scale}/g`, annotation: ["payload bit에 더해", "원소당 평균 overhead를 넣는다"] },
        ]}
        terms={BIT_WIDTH_TERMS}
        assumptions={[
          "tensor 단위의 추가 scale과 packing alignment는 뺀 1차 근사다.",
          "두 format 모두 원소당 overhead가 우연히 0.5bit로 같아, payload 차이가 그대로 평균에 드러난다.",
        ]}
        interpretation="Q8은 8+16/32=8.5bit, NVFP4는 4+8/16=4.5bit다. llama.cpp의 Llama-3.1-8B 실측(8.5008bit·7.95GiB)이 이 계산과 거의 맞는다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          물론 이 값은 payload와 scale을 더한 1차 근사일 뿐이다. 게다가 NVFP4는 Blackwell급 tensor core가 있어야 실행되고 Q8류 INT8 W8A8은 Turing 이후 더 넓은 세대에서 돌아, hardware 지원 범위부터 다르다.
        </p>
      </div>

      <div id="paper-q8-quantization" className="scroll-mt-20">
        <CitationBlock
          source="llama.cpp · GGUF quantize tool README"
          citeKey={6}
          type="code"
          href="https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md"
        >
          <p><strong>문제:</strong> GGUF의 여러 quantization type이 실제 크기·속도·품질에서 어느 정도인지 reference model 하나로 비교한다.</p>
          <p><strong>핵심 기여:</strong> Llama-3.1-8B에서 Q8_0가 8.5008bit/weight·7.95GiB로 나온 실측 표를 공개한다.</p>
          <p><strong>전제:</strong> 해당 llama.cpp revision과 표에 쓴 정확한 Llama-3.1-8B checkpoint·측정 조건이다.</p>
          <p><strong>근거 범위:</strong> Q8_0 block scale overhead가 만드는 평균 bit 폭을 확인해 주는 project 실측 근거다.</p>
          <p><strong>비주장:</strong> 다른 model이나 revision에서도 같은 bit 폭·품질이 나온다는 뜻은 아니다.</p>
        </CitationBlock>
      </div>
    </section>
  );
}
