import ShortExplainer from "@/components/viz/ShortExplainer";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import { DepthwiseViz } from "../cnn/viz/ModernCnnViz";
import ChannelReadMapViz from "./viz/ChannelReadMapViz";
import { DWS_PAPER_SHORT, DWS_RUN_SHORT } from "./viz/sections.shorts";
import {
  VisionFoundationLocator,
  VisionMapReturn,
} from "../shared/VisionFoundationLocator";

export default function DepthwiseArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          깊이별 분리 합성곱은 공간에서 특징을 찾는 일과 채널을 섞는 일을 나눈다
        </h2>
        <DepthwiseViz />
        <VisionFoundationLocator
          current="depthwise"
          question="공간 무늬를 찾는 계산과 채널을 섞는 계산을 나누면 얼마나 줄어들까?"
          fixture="k=3, Cin=32, Cout=64로 둔다. 출력 한 위치에서 일반 합성곱 18,432 MAC와 분리 합성곱 2,336 MAC를 비교한다."
          parentHref="/cs/ai/cnn#local-operator"
          parentLabel="CNN의 국소 교차상관"
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Dense convolution에서는 kernel 하나가 spatial tap과 모든 input channel을 동시에 읽어 output channel을 만든다. 분리하면 depthwise 단계가 channel 안에서만 pattern을 찾고, 뒤따르는 1×1 pointwise 단계가 같은 위치의 channel vector를 섞는다.
          </p>
        </div>
        <TermBreakdown
          title="두 operator를 따로 보기"
          items={[
            {
              term: "Depthwise",
              description:
                "Input channel마다 별도 k×k spatial kernel 하나를 적용한다.",
            },
            {
              term: "Pointwise",
              description:
                "1×1 projection으로 같은 위치의 Cin 값을 Cout 값으로 섞는다.",
            },
            {
              term: "MAC count",
              description:
                "Arithmetic work의 이론상 횟수이며 latency 자체는 아니다.",
            },
            {
              term: "Runtime boundary",
              description:
                "Memory traffic·launch·vectorization·fusion과 quality를 실제 device에서 잰다.",
            },
          ]}
        />
        <ContentBoundary article="depthwise-separable-convolution" />
      </section>
      <section id="cost" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          일반 합성곱의 k²CinCout에 해당하는 계산을 k²Cin과 CinCout 두 단계로 바꾼다
        </h2>
        <ChannelReadMapViz />
        <ExplainedFormula
          question="왜 depthwise separable convolution은 MAC가 작아질까?"
          idea={
            <p>
              Dense는 spatial tap마다 모든 input-output channel pair를 연결한다. 분해하면 spatial tap은 channel별로만 처리하면 되고, channel pair 연결은 1×1에서 한 번만 일어난다.
            </p>
          }
          formula={String.raw`\rho=\frac{k^2C_{in}+C_{in}C_{out}}{k^2C_{in}C_{out}}`}
          annotatedFormula={String.raw`\begin{aligned}M_{\mathrm{dense}}&=\underbrace{k^2C_{in}C_{out}}_{\text{tap·channel pair 계산}}\\M_{\mathrm{dw}}&=\underbrace{k^2C_{in}}_{\text{channel별 spatial filter}}\\M_{\mathrm{pw}}&=\underbrace{C_{in}C_{out}}_{\text{1×1 channel mixing}}\\\rho&=\underbrace{(M_{\mathrm{dw}}+M_{\mathrm{pw}})/M_{\mathrm{dense}}}_{\text{dense 대비 비율}}\end{aligned}`}
          mobileFormula={String.raw`\begin{gathered}M_{\mathrm{dense}}=\underbrace{k^2C_{in}C_{out}}_{\substack{\text{tap·channel}\\[2pt]\text{pair 계산}}}\\[9pt]M_{\mathrm{dw}}=\underbrace{k^2C_{in}}_{\substack{\text{channel별}\\[2pt]\text{spatial filter}}}\\[9pt]M_{\mathrm{pw}}=\underbrace{C_{in}C_{out}}_{\substack{\text{1×1 channel}\\[2pt]\text{mixing}}}\\[9pt]\rho=\underbrace{(M_{\mathrm{dw}}+M_{\mathrm{pw}})/M_{\mathrm{dense}}}_{\text{dense 대비 비율}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`k^2C_{in}C_{out}`,
              annotation: [
                "tap과 모든 channel pair를 곱해",
                "dense 위치당 MAC 계산",
              ],
            },
            {
              expression: String.raw`k^2C_{in}+C_{in}C_{out}`,
              annotation: [
                "spatial filtering과 channel mixing을 분리해",
                "separable 위치당 MAC 계산",
              ],
            },
            {
              expression: String.raw`M_{\mathrm{sep}}/M_{\mathrm{dense}}`,
              annotation: [
                "같은 output 위치 기준으로 나눠",
                "서로 다른 규모를 비율로 비교",
              ],
            },
          ]}
          terms={[
            {
              symbol: "k",
              name: "Kernel width",
              description: "Square spatial kernel의 한 축 tap 수다.",
            },
            {
              symbol: "C_{in}",
              name: "Input channels",
              description: "입력 feature channel 수다.",
            },
            {
              symbol: "C_{out}",
              name: "Output channels",
              description: "Pointwise projection이 만드는 channel 수다.",
            },
          ]}
          assumptions={[
            "Bias·batch·H·W 공통 factor를 생략한 위치당 MAC 비교다.",
            "같은 output geometry를 만든다고 가정한다.",
          ]}
          interpretation="k=3,Cin=32,Cout=64이면 dense는 18,432 MAC, 분리 연산은 288+2,048=2,336 MAC로 약 0.127배다."
        />
      </section>
      <section id="runtime" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          연산량 비율이 0.127이면 지연 시간도 0.127배가 될까?
        </h2>
        <ShortExplainer spec={DWS_RUN_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            실제 시간은 두 kernel launch, intermediate feature write/read, 낮은 arithmetic intensity, accelerator별 depthwise primitive 품질에 따라 달라진다. 그래서 batch와 shape, dtype, layout을 같게 맞춘 뒤 dense와 separable의 median·p95, memory traffic, energy, task quality를 함께 잰다.
          </p>
        </div>
      </section>
      <section id="paper-mobilenet" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          MobileNet 실험에서 정확도와 자원 사용량을 함께 읽는 방법
        </h2>
        <ShortExplainer spec={DWS_PAPER_SHORT} />
        <div className="not-prose">
          <CitationBlock
            source="Howard et al. — MobileNets"
            citeKey={1}
            type="paper"
            href="https://arxiv.org/abs/1704.04861"
          >
            Depthwise separable convolution과 width·resolution multiplier를 mobile vision에 적용한 논문이다. MAC 감소가 모든 accelerator에서 동일한 latency·energy 감소를 만든다는 뜻은 아니다.
          </CitationBlock>
        </div>
        <VisionMapReturn
          title="Depthwise separable convolution은 같은 일을 싸게 만드는 마법이 아니라 연산 책임을 둘로 나눈 구조다."
          detail="이론상 MAC를 줄였더라도 실제 장치에서 시간과 품질을 확인해야 한다. 다음 글은 모델이 최종적으로 답해야 할 좌표 단위를 정한다."
          nextHref="/cs/ai/vision-task-spatial-contracts"
          nextLabel="분류·상자·마스크 출력 비교"
        />
      </section>
    </div>
  );
}
