import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./codeRefs";
import { cnnTree } from "./fileTree";
import { CnnOperatorViz } from "./viz/ModernCnnViz";
import LocalProductViz from "./viz/LocalProductViz";
import OutputGeometryViz from "./viz/OutputGeometryViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SHARED_KERNEL_HEAD_SHORT } from "./viz/sectionHeads.shorts";
import {
  VisionFoundationLocator,
  VisionMapReturn,
} from "../shared/VisionFoundationLocator";

export default function CnnFoundationArticle() {
  const sidebar = useCodeSidebar();
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          CNN은 이미지를 채널과 위치가 있는 격자로 읽는다
        </h2>
        <CnnOperatorViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            먼저 한 pixel의 값과 그 pixel의 row·column, red·green·blue channel을
            구분하고, 그 다음에 작은 window만 읽는 operator를 image 위에서
            반복한다. 이 순서를 건너뛰면 kernel·stride·padding이 무엇을
            바꾸는지 좌표 없이 외우게 된다.
          </p>
        </div>
        <TermBreakdown
          title="먼저 나눠 둘 네 물체"
          items={[
            {
              term: "Image tensor",
              description:
                "Batch·channel·height·width 축으로 배치한 pixel 측정값이다.",
              example: "NCHW에서 8장 RGB 32×32는 [8,3,32,32]이다.",
            },
            {
              term: "Local window",
              description:
                "Output cell 하나가 읽는 가까운 input 좌표 묶음이다.",
            },
            {
              term: "Kernel",
              description:
                "Window와 같은 offset에 곱할 학습 parameter 표이다.",
              boundary:
                "사람이 이름 붙인 edge detector라고 자동으로 보장되지는 않는다.",
            },
            {
              term: "Feature map",
              description:
                "같은 kernel score를 여러 시작 위치에서 계산해 만든 output grid이다.",
            },
          ]}
        />
        <ContentBoundary article="cnn" />
        <VisionFoundationLocator
          current="cnn"
          question="작은 숫자 창 하나가 어떻게 이미지 전체의 특징 지도가 될까?"
          fixture="3×3 입력에서 2×2 패치 [[1,2],[3,4]]와 커널 [[1,0],[0,−1]]로 첫 출력값 −3을 구한다."
          parentHref="/cs/ai/neural-network"
          parentLabel="신경망의 입력·가중치·출력"
        />
      </section>
      <section id="local-operator" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          입력과 커널에서 같은 위치의 값을 곱해 더하면 출력 한 칸이 된다
        </h2>
        <LocalProductViz />
        <ExplainedFormula
          question="왜 CNN output cell은 local patch와 kernel의 곱을 더한 값일까?"
          idea={
            <p>
              Output 좌표 p,q가 정한 input window를 열고, input channel c와 kernel offset u,v가 같은 값끼리 곱한다. 그 결과를 모두 더한 뒤
              output-channel bias를 붙인다.
            </p>
          }
          formula={String.raw`Y_{o,p,q}=b_o+\sum_{c,u,v}W_{o,c,u,v}X_{c,p+u,q+v}`}
          annotatedFormula={String.raw`\begin{aligned}P_{cuv}&=\underbrace{X_{c,p+u,q+v}}_{\text{local patch 선택}}\\M_{ocuv}&=\underbrace{W_{ocuv}P_{cuv}}_{\text{같은 offset끼리 곱}}\\Y_{opq}&=\underbrace{b_o+\sum_{cuv}M_{ocuv}}_{\text{local evidence 합}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`X_{c,p+u,q+v}`,
              annotation: ["output 좌표가 읽을", "local input window를 선택"],
            },
            {
              expression: String.raw`W_{o,c,u,v}P_{c,u,v}`,
              annotation: [
                "같은 channel·offset을 곱해",
                "kernel pattern과의 일치를 측정",
              ],
            },
            {
              expression: String.raw`b_o+\sum M`,
              annotation: [
                "local evidence를 더하고 bias를 붙여",
                "output feature cell을 생성",
              ],
            },
          ]}
          terms={[
            {
              symbol: "X",
              name: "Input tensor",
              description:
                "Channel·row·column 좌표의 image 또는 hidden feature이다.",
            },
            {
              symbol: "W",
              name: "Shared kernel",
              description:
                "모든 spatial 시작 위치에서 재사용하는 학습 parameter이다.",
            },
            {
              symbol: "Y",
              name: "Output feature map",
              description:
                "Output channel과 spatial grid를 가진 결과 tensor이다.",
            },
          ]}
          assumptions={[
            "Library operator는 보통 kernel을 뒤집지 않는 cross-correlation이다.",
            "Layout·padding·stride·dilation convention은 따로 고정한다.",
          ]}
          interpretation="2×2 patch [[1,2],[3,4]]와 kernel [[1,0],[0,−1]]이면 score는 1−4=−3이다."
        />
        <CodeViewButton
          onClick={() =>
            sidebar.open("conv-as-matmul", codeRefs["conv-as-matmul"])
          }
        />
      </section>
      <section id="shared-kernel" data-calculation-explained className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          여러 위치에서 같은 커널을 쓰므로 해상도가 달라도 매개변수 수는 같다
        </h2>
        <ShortExplainer spec={SHARED_KERNEL_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Filter 하나가 세로 3칸·가로 3칸이고 입력 channel 3개에서 값을 받아 출력 channel 32개를 만든다면, bias를 뺀 weight 수는 세로 3 × 가로 3 × 입력 channel 3 × 출력 channel 32 = 864개이다. 32×32 image와 224×224
            image는 같은 864개를 쓰지만, 큰 image는 처리할 window가 더 많아 activation과 FLOPs가 커진다.
          </p>
        </div>
      </section>
      <section id="output-geometry" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          커널을 일정 간격으로 옮겨 놓을 수 있는 위치를 세면 출력 크기가 된다
        </h2>
        <OutputGeometryViz />
        <ExplainedFormula
          question="Input 높이 H에서 output 높이를 어떻게 계산할까?"
          idea={
            <p>
              Dilation이 벌려 놓은 실제 kernel span을 먼저 구한다. Padding을
              붙인 유효 길이에서 그 span을 빼고, stride 간격으로 가능한 시작점
              수를 센 뒤 첫 시작점을 더한다.
            </p>
          }
          formula={String.raw`H_{out}=\left\lfloor\frac{H+2P-D(K-1)-1}{S}+1\right\rfloor`}
          annotatedFormula={String.raw`\begin{aligned}K_{\mathrm{span}}&=\underbrace{D(K-1)+1}_{\text{dilation을 반영한 실제 kernel 폭}}\\H_{\mathrm{room}}&=\underbrace{H+2P-K_{\mathrm{span}}}_{\text{padding된 축에서 시작점이 움직일 공간}}\\H_{\mathrm{out}}&=\underbrace{\left\lfloor H_{\mathrm{room}}/S\right\rfloor+1}_{\text{stride 간격 시작점 수와 첫 위치를 계산}}\end{aligned}`} mobileFormula={String.raw`\begin{aligned}K_{\mathrm{span}}&=\underbrace{D(K-1)+1}_{\substack{\text{dilation을 반영한}\\[2pt]\text{실제 kernel 폭}}}\\[8pt]H_{\mathrm{room}}&=\underbrace{H+2P-K_{\mathrm{span}}}_{\substack{\text{padding된 축에서}\\[2pt]\text{시작점이 움직일 공간}}}\\[8pt]H_{\mathrm{out}}&=\underbrace{\left\lfloor H_{\mathrm{room}}/S\right\rfloor+1}_{\substack{\text{stride 간격 시작점 수와}\\[2pt]\text{첫 위치를 계산}}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`D(K-1)+1`,
              annotation: [
                "tap 사이 간격을 반영해",
                "kernel의 실제 input span 계산",
              ],
            },
            {
              expression: String.raw`H+2P-K_{\mathrm{span}}`,
              annotation: [
                "padding된 input에서 span을 빼",
                "시작점 이동 공간 계산",
              ],
            },
            {
              expression: String.raw`\lfloor H_{\mathrm{room}}/S\rfloor+1`,
              annotation: [
                "stride 간격으로 나눈 뒤",
                "첫 시작 위치 하나를 포함",
              ],
            },
          ]}
          terms={[
            {
              symbol: "H",
              name: "Input height",
              description:
                "Input spatial 축의 pixel 또는 feature-cell 수이다.",
            },
            {
              symbol: "K",
              name: "Kernel taps",
              description: "한 축의 학습 tap 개수이다.",
            },
            {
              symbol: "P,S,D",
              name: "Padding·stride·dilation",
              description: "경계 확장, 시작점 간격, tap 간격이다.",
            },
          ]}
          assumptions={[
            "한 축의 symmetric padding 식이다.",
            "Framework의 same·ceil·asymmetric convention은 config로 확인한다.",
          ]}
          interpretation="H=7,K=3,P=1,S=2,D=1이면 span 3, room 6, floor(6/2)+1=4이다."
        />
        <CodeViewButton
          onClick={() =>
            sidebar.open("output-shape-spec", codeRefs["output-shape-spec"])
          }
        />
        <TermBreakdown
          title="같은 output 크기 식, 다른 aggregation — pooling"
          items={[
            {
              term: "Max pooling",
              description:
                "위 식과 똑같이 K×K window를 stride S로 옮기지만, 학습된 weight로 합을 만드는 대신 window 안 최댓값을 그대로 통과시킨다. 학습 parameter는 없다.",
              example:
                "2×2 window [[1,3],[2,0]]에서 max pooling은 3을 출력한다.",
              boundary:
                "가장 강하게 반응한 위치만 남기고 나머지 activation은 버린다. 정확한 위치 정보가 필요한 task(예: segmentation)에서는 이 정보 손실이 문제가 될 수 있다.",
            },
            {
              term: "Average pooling",
              description:
                "같은 window에서 최댓값 대신 평균을 낸다. Global average pooling은 K를 전체 spatial 크기로 두어 H×W 전체를 한 값으로 요약하며, classifier 직전에 흔히 쓴다.",
              example:
                "같은 2×2 window [[1,3],[2,0]]에서 average pooling은 (1+3+2+0)/4=1.5를 출력한다.",
              boundary:
                "작은 activation도 평균에 영향을 주므로 sharp한 feature가 max pooling보다 더 무뎌질 수 있다.",
            },
          ]}
        />
        <div id="paper-lenet" className="not-prose mt-8">
          <CitationBlock
            source="LeCun et al. — Gradient-Based Learning Applied to Document Recognition"
            citeKey={1}
            type="paper"
            href="https://doi.org/10.1109/5.726791"
          >
            Convolution·subsampling·classifier를 문서 인식 system에 연결한
            대표적 근거이다. 현대 CNN의 모든 구성 요소나 모든 vision task의
            최적 recipe를 이 논문 하나에 귀속하지는 않는다.
          </CitationBlock>
        </div>
        <VisionMapReturn
          title="CNN은 같은 지역 계산을 여러 좌표에서 재사용하는 연산이다."
          detail="한 칸의 score와 output 크기를 계산했으므로, 다음에는 입력을 옮겼을 때 feature의 좌표도 함께 옮겨지는지 확인한다."
          nextHref="/cs/ai/cnn-translation-equivariance"
          nextLabel="입력 이동과 출력 이동의 관계 확인"
        />
      </section>
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ torch: cnnTree }}
        projectMetas={{
          torch: {
            id: "torch",
            label: "PyTorch · Python",
            badgeClass: "bg-orange-500/10 border-orange-500 text-orange-700",
          },
        }}
      />
    </div>
  );
}
