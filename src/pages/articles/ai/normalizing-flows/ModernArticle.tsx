import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./codeRefs";
import { normalizingFlowsTree } from "./fileTree";
import DensityStretchViz from "./viz/DensityStretchViz";
import FoldingBranchViz from "./viz/FoldingBranchViz";
import { FlowChangeViz } from "../generative-theory/viz/ModernGenerativeTheoryViz";
import {
  GenerativeFamilyLocator,
  GenerativeFamilyMapReturn,
} from "../shared/GenerativeFamilyLocator";

export default function NormalizingFlowsArticle() {
  const sidebar = useCodeSidebar();
  return (
    <div className="space-y-16">
      <GenerativeFamilyLocator current="flow" />
      <section id="overview" className="scroll-mt-20">
        <span id="bijection" className="scroll-mt-20" />
        <h2 className="mb-6 text-2xl font-bold">
          정규화 흐름은 단순한 분포에 가역 변환을 적용해 데이터 분포를 만든다
        </h2>
        <FlowChangeViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <strong>Normalizing flow</strong>는 density와 sampling이 쉬운 base
            variable z를 differentiable
            bijection f로 x에 옮긴다. 같은 함수를 역으로도 계산할 수 있어서
            sample·latent inference·exact likelihood가 하나로 이어진다.
          </p>
        </div>
        <p className="font-semibold">그림을 보기 전에 세 가지를 예측해 보자.</p>
        <ol className="list-decimal space-y-2 pl-6"><li>x=2z로 길이가 두 배가 되면 같은 확률 질량의 밀도는 절반이 될까?</li><li>정확한 단일 역함수를 쓰려면 z와 x가 일대일로 대응해야 할까?</li><li>여러 z를 하나의 x로 합치는 함수에도 같은 change-of-variables 식을 그대로 쓸 수 있을까?</li></ol>
        <p>답은 <strong>예, 예, 아니요</strong>다. 가역 변환이 부피를 늘린 만큼 밀도를 보정해 주어야 표본 생성과 정확한 likelihood가 같은 함수로 이어지기 때문이다.</p>
        <TermBreakdown
          title="좌표를 옮길 때 필요한 네 물체"
          items={[
            {
              term: "Base z",
              description: "Density와 sampling이 쉬운 출발 좌표다.",
              example: "Standard Gaussian이다.",
              boundary: "Data x와 같은 dimension을 쓴다.",
            },
            {
              term: "Bijection f",
              description: "각 z와 x를 일대일로 연결하는 가역 함수다.",
              example: "x=f(z), z=f⁻¹(x)다.",
              boundary:
                "Many-to-one transform에는 단일 inverse 공식을 쓸 수 없다.",
            },
            {
              term: "Jacobian",
              description:
                "입력의 작은 길이·면적·부피가 얼마나 변하는지 나타낸다.",
              example: "x=2z는 길이를 두 배 늘린다.",
              boundary:
                "High dimension에서는 determinant 계산 구조가 중요하다.",
            },
            {
              term: "Density correction",
              description: "늘어난 volume에 같은 mass를 나눠 담는 보정이다.",
              example: "길이가 두 배면 density는 절반이다.",
              boundary: "Probability mass와 density 값을 혼동하지 않는다.",
            },
          ]}
        />
        <ContentBoundary article="normalizing-flows" />
      </section>

      <section id="change-of-variables" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          확률 질량을 보존하려면 왜 역변환의 야코비 행렬식에 절댓값을 취해 곱할까?
        </h2>
        <DensityStretchViz />
        <ExplainedFormula
          question="x=2z처럼 공간이 늘어날 때 왜 inverse Jacobian을 density에 곱할까?"
          idea={
            <p>
              같은 probability mass가 두 배 넓은 x 구간에 퍼지면 단위 길이당 density는 절반이 되어야 한다. 그 보정 비율이 바로 inverse derivative다.
            </p>
          }
          formula={String.raw`\begin{aligned}z&=f^{-1}(x)\\r(x)&=\left|\det\frac{\partial z}{\partial x}\right|\\p_X(x)&=p_Z(z)r(x)\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}z&=\underbrace{f^{-1}(x)}_{\text{base 좌표로 되돌림}}\\r(x)&=\underbrace{\left|\det\frac{\partial z}{\partial x}\right|}_{\text{local volume 비율}}\\p_X(x)&=\underbrace{p_Z(z)r(x)}_{\text{같은 mass라 volume만큼 보정}}\end{aligned}`}
          mobileFormula={String.raw`\begin{gathered}z=\underbrace{f^{-1}(x)}_{\text{base 좌표로 되돌림}}\\[9pt]r(x)=\underbrace{\left|\det\frac{\partial z}{\partial x}\right|}_{\text{local volume 비율}}\\[9pt]p_X(x)=\underbrace{p_Z(z)r(x)}_{\substack{\text{같은 mass라}\\[2pt]\text{volume만큼 보정}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`f^{-1}(x)`,
              annotation: [
                "data 좌표를 역변환해",
                "base density를 읽을 위치 계산",
              ],
            },
            {
              expression: String.raw`\left|\det\partial z/\partial x\right|`,
              annotation: [
                "local volume 비율을 측정해",
                "늘어남·줄어듦을 양수 scale로 변환",
              ],
            },
            {
              expression: String.raw`p_Z(z)r(x)`,
              annotation: [
                "base density에 volume ratio를 곱해",
                "같은 probability mass 보존",
              ],
            },
          ]}
          terms={[
            {
              symbol: "f",
              name: "Forward transform",
              description: "Base z를 data x로 보내는 bijection이다.",
            },
            {
              symbol: String.raw`f^{-1}`,
              name: "Inverse transform",
              description: "Data x를 base 좌표로 되돌린다.",
            },
            {
              symbol: String.raw`\det(\partial z/\partial x)`,
              name: "Inverse Jacobian determinant",
              description: "Local volume correction scalar다.",
            },
          ]}
          assumptions={[
            "f는 differentiable bijection이다.",
            "x와 z의 dimension이 같다.",
            "Inverse와 determinant를 실제로 계산할 수 있는 architecture다.",
          ]}
          interpretation="x=2z이면 z=x/2이고 |dz/dx|=1/2이므로 pX(x)=pZ(x/2)/2다. 같은 mass가 두 배 넓어진 구간에 퍼져서 density가 절반이 된다."
        />
        <CodeViewButton
          onClick={() =>
            sidebar.open(
              "affine-inverse-jacobian",
              codeRefs["affine-inverse-jacobian"],
            )
          }
        />
        <CodeViewButton
          onClick={() =>
            sidebar.open(
              "change-of-variables-logprob",
              codeRefs["change-of-variables-logprob"],
            )
          }
        />
      </section>

      <section id="failure-boundary" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          우도를 정확히 계산하려면 변환을 되돌릴 수 있어야 한다
        </h2>
        <FoldingBranchViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            x=z²는 z와 −z가 같은 x로 가므로 bijection이 아니다. inverse
            branch 하나만 골라 determinant를 곱하면 다른 branch의 mass를 잃는다.
          </p>
          <p>
            실전 flow는 coupling layer처럼 Jacobian determinant와 inverse를 싸게
            계산할 수 있는 구조를 쓴다. likelihood가 높다고 perceptual quality의
            순위까지 같다는 보장은 없다.
          </p>
        </div>
      </section>

      <section id="paper-real-nvp" className="scroll-mt-20">
        <CitationBlock
          source="Density Estimation using Real NVP"
          citeKey={1}
          href="https://arxiv.org/abs/1605.08803"
        >
          <strong>문제:</strong> high-dimensional exact density와 sampling의
          양립. <strong>기여:</strong> tractable inverse·determinant를 가진
          affine coupling. <strong>전제:</strong> differentiable bijection과
          같은 dimension. <strong>근거 범위:</strong> 논문의 density·sample
          실험. <strong>과장 금지:</strong> likelihood와 perceptual quality의
          동일 순위를 뜻하지 않는다.
        </CitationBlock>
      </section>
      <GenerativeFamilyMapReturn current="flow" />
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ torch: normalizingFlowsTree }}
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
