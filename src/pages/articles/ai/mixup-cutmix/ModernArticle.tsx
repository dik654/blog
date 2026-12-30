import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import { SampleMixingViz } from "../data-augmentation/viz/ModernAugmentationViz";
import {
  DataAugmentationPracticeLocator,
  DataAugmentationPracticeMapReturn,
} from "../shared/DataAugmentationPracticeLocator";
import CutMixClipViz from "./viz/CutMixClipViz";
import MosaicAnnotationViz from "./viz/MosaicAnnotationViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MIX_MIXUP } from "./viz/section-flows.shorts";

export default function MixupCutMixArticle() {
  return (
    <div className="space-y-16">
      <DataAugmentationPracticeLocator current="mixing" />
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">여러 sample을 한 training pair로, Mixup·CutMix·Mosaic</h2>
        <SampleMixingViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">Flip이나 color jitter는 한 sample의 identity를 그대로 둔다. Sample mixing은 input 두 개 이상을 합치기 때문에 <strong>target도 같은 조합 규칙으로 다시 만들어야</strong> 한다. Input만 섞고 one-hot label 하나를 남기면 model이 보는 증거와 정답이 어긋난다.</p>
        </div>
        <p className="font-semibold">두 표본을 섞을 때 입력과 정답이 어떻게 달라질지 예측해 보자.</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Mixup에서 input을 70:30으로 섞으면 class target도 70:30으로 섞어야 할까?</li>
          <li>CutMix patch가 화면 밖에서 잘려도 처음 뽑은 λ를 target에 그대로 써야 할까?</li>
          <li>Mosaic의 box·mask·keypoint는 tile마다의 resize와 offset을 따라 옮겨야 할까?</li>
        </ol>
        <p>답은 <strong>예, 아니요, 예</strong>다. 화면에 보이는 input의 조합과 supervision의 좌표·질량을 같은 변환 기록으로 이어야 한다.</p>
        <TermBreakdown
          title="세 mixing 방법을 먼저 분리"
          items={[
            {
              term: "Mixup",
              description:
                "두 tensor 전체와 두 target distribution을 같은 coefficient로 선형 보간한다.",
            },
            {
              term: "CutMix",
              description:
                "한 image의 region을 다른 image의 patch로 바꾸고, class target은 실제 visible area로 섞는다.",
            },
            {
              term: "Mosaic",
              description:
                "여러 image를 tile에 맞춰 resize·offset하고 각 annotation을 합쳐 canvas 하나를 만든다.",
              boundary:
                "Area target 하나로 box·mask·keypoint까지 대신할 수는 없다.",
            },
          ]}
        />
        <ContentBoundary article="mixup-cutmix" />
      </section>

      <section id="mixup" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">같은 λ로 묶는 input과 target의 interpolation, Mixup</h2>
        <ShortExplainer spec={MIX_MIXUP} />
        <ExplainedFormula
          question="λ를 뽑아 두 sample을 섞을 때 각 곱셈과 덧셈은 무엇을 뜻할까?"
          idea={
            <p>λ는 sample i의 몫이고 1−λ는 sample j의 몫이다. 이 두 weight를 input과 target 양쪽에 똑같이 쓴다.</p>
          }
          formula={String.raw`\lambda\sim\operatorname{Beta}(\alpha,\alpha),\quad \tilde x=\lambda x_i+(1-\lambda)x_j,\quad \tilde y=\lambda y_i+(1-\lambda)y_j`}
          annotatedFormula={String.raw`\begin{aligned}\lambda&\sim\underbrace{\operatorname{Beta}(\alpha,\alpha)}_{\text{mixing 비율 sampling}}\\x_i^\star&=\underbrace{\lambda x_i}_{\text{i input 몫}}\\x_j^\star&=\underbrace{(1-\lambda)x_j}_{\text{j input 몫}}\\\widetilde x&=\underbrace{x_i^\star+x_j^\star}_{\text{두 input 몫 합산}}\\y_i^\star&=\underbrace{\lambda y_i}_{\text{i target mass}}\\y_j^\star&=\underbrace{(1-\lambda)y_j}_{\text{j target mass}}\\\widetilde y&=\underbrace{y_i^\star+y_j^\star}_{\text{두 target mass 합산}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`\operatorname{Beta}(\alpha,\alpha)`,
              annotation: [
                "0과 1 사이 비율을 뽑아",
                "source dominance를 training마다 변경",
              ],
            },
            {
              expression: String.raw`\lambda x_i+(1-\lambda)x_j`,
              annotation: [
                "두 input을 complementary weight로 더해",
                "한 mixed tensor 생성",
              ],
            },
            {
              expression: String.raw`\lambda y_i+(1-\lambda)y_j`,
              annotation: [
                "동일 weight를 class mass에 적용해",
                "보이는 input 비율과 soft target을 일치",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`\lambda`,
              name: "Mixing coefficient",
              description: "Sample i가 차지하는 비율이다. sample j는 1−λ를 가진다.",
            },
            {
              symbol: String.raw`\alpha`,
              name: "Beta shape",
              description: "λ가 양 끝에 모일지 0.5 근처에 모일지, 그 정도를 정한다.",
            },
            {
              symbol: String.raw`\widetilde x`,
              name: "Mixed input",
              description: "Shape와 scale이 같은 두 input을 보간한 tensor다.",
            },
            {
              symbol: String.raw`\widetilde y`,
              name: "Soft target",
              description:
                "합이 1인 두 class distribution의 convex combination이다.",
            },
          ]}
          assumptions={[
            "두 input은 shape가 같고 의미 있는 linear scale을 쓴다.",
            "Loss가 soft target distribution을 올바르게 처리한다.",
            "λ와 source IDs를 pair receipt에 저장한다.",
          ]}
          interpretation="λ=.7이면 input과 target 모두 i:j가 70:30이다. Discrete·causal feature에서는 이렇게 보간한 값이 현실에 있는 sample이 아닐 수 있다."
        />
        <div id="paper-mixup" className="not-prose mt-8 scroll-mt-24">
          <CitationBlock
            type="paper"
            citeKey={1}
            source="Zhang et al. — mixup"
            href="https://arxiv.org/abs/1710.09412"
          >Input과 label의 convex combination으로 sample 사이가 선형으로 움직이도록 유도한다. 논문 domain에서 나온 실험 근거일 뿐, 모든 feature space의 interpolation이 현실적이라는 주장은 아니다.</CitationBlock>
        </div>
      </section>

      <section id="cutmix" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">CutMix의 target은 nominal λ가 아닌 clip 뒤 mask 면적</h2>
        <CutMixClipViz />
        <ExplainedFormula
          question="Patch를 붙인 뒤 target weight를 왜 mask 면적으로 다시 계산할까?"
          idea={
            <p>patch가 canvas 경계에서 잘리면 처음 뽑은 크기와 실제 visible pixel 수가 달라진다. 그래서 sample i의 target mass에는 최종 mask M의 평균을 쓴다.</p>
          }
          formula={String.raw`\tilde x=M\odot x_i+(1-M)\odot x_j,\quad \lambda_{\rm area}=\frac1{HW}\sum_{h,w}M_{h,w},\quad \tilde y=\lambda_{\rm area}y_i+(1-\lambda_{\rm area})y_j`}
          annotatedFormula={String.raw`\begin{aligned}x_i^\star&=\underbrace{M\odot x_i}_{\text{mask가 1인 i pixel}}\\x_j^\star&=\underbrace{(1-M)\odot x_j}_{\text{나머지 j pixel}}\\\widetilde x&=\underbrace{x_i^\star+x_j^\star}_{\text{두 region 합산}}\\n_i&=\underbrace{\sum_{h,w}M_{h,w}}_{\text{i의 visible pixel 수}}\\n_{\rm all}&=\underbrace{HW}_{\text{전체 canvas pixel 수}}\\\lambda_{\rm area}&=\underbrace{n_i/n_{\rm all}}_{\text{i의 visible area ratio}}\\y_i^\star&=\underbrace{\lambda_{\rm area}y_i}_{\text{i target mass}}\\y_j^\star&=\underbrace{(1-\lambda_{\rm area})y_j}_{\text{j target mass}}\\\widetilde y&=\underbrace{y_i^\star+y_j^\star}_{\text{두 target mass 합산}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`M\odot x_i`,
              annotation: [
                "mask와 image를 위치별 곱해",
                "i에서 가져올 region만 남김",
              ],
            },
            {
              expression: String.raw`(1-M)\odot x_j`,
              annotation: [
                "complement mask로 j region을 골라",
                "두 image를 겹치지 않게 결합",
              ],
            },
            {
              expression: String.raw`\sum M/(HW)`,
              annotation: [
                "clip 뒤 mask pixel을 세어 canvas 크기로 나눠",
                "실제 visible area ratio 계산",
              ],
            },
            {
              expression: String.raw`\lambda_{\rm area}y_i+(1-\lambda_{\rm area})y_j`,
              annotation: [
                "면적 비율로 두 target mass를 합쳐",
                "classification soft target 생성",
              ],
            },
          ]}
          terms={[
            {
              symbol: "M",
              name: "Binary spatial mask",
              description: "Pixel마다 i와 j 중 어느 쪽에서 가져올지 정한다.",
            },
            {
              symbol: "H,W",
              name: "Canvas size",
              description: "최종 classification image의 높이와 너비다.",
            },
            {
              symbol: String.raw`\lambda_{\rm area}`,
              name: "Visible area ratio",
              description:
                "Clip까지 끝난 최종 mask에서 sample i가 차지한 비율이다.",
            },
            {
              symbol: String.raw`\odot`,
              name: "Element-wise product",
              description:
                "Mask와 image를 같은 spatial coordinate끼리 곱한다.",
            },
          ]}
          assumptions={[
            "Image classification에서는 area가 class evidence의 비율을 근사한다.",
            "Detection·segmentation annotation은 별도 target map으로 갱신한다.",
            "Mask와 source target revision을 저장한다.",
          ]}
          interpretation="작은 object가 patch 하나에 몰리면 면적과 semantic evidence가 어긋날 수 있다. Area target은 classification에서의 근사일 뿐, 어디에나 통하는 target rule이 아니다."
        />
        <div id="paper-cutmix" className="not-prose mt-8 scroll-mt-24">
          <CitationBlock
            type="paper"
            citeKey={2}
            source="Yun et al. — CutMix"
            href="https://openaccess.thecvf.com/content_ICCV_2019/html/Yun_CutMix_Regularization_Strategy_to_Train_Strong_Classifiers_With_Localizable_Features_ICCV_2019_paper.html"
          >Image region을 다른 sample로 바꾸고 visible area에 비례한 classification target을 쓴다. Detection·segmentation target까지 면적 하나로 처리해도 된다는 뜻은 아니다.</CitationBlock>
        </div>
      </section>

      <section id="mosaic" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">Mosaic의 본체는 네 장을 붙인 그림이 아니라 annotation composition</h2>
        <MosaicAnnotationViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>Tile마다 resize matrix와 offset이 다르다. 그래서 box·mask·keypoint를 tile 좌표로 옮겨 canvas에서 clip하고, visible ratio와 minimum size를 통과한 annotation만 union한다. 여기서 source ID·tile map·clip 결과가 빠지면 잘못 들어간 object를 다시 만들어 볼 수 없다.</p>
          <p>Mixup·CutMix·Mosaic은 한꺼번에 켜지 않는다. Soft-target composition, object loss, calibration이 서로 영향을 주기 때문에 family 하나씩 paired ablation한다.</p>
        </div>
      </section>
      <DataAugmentationPracticeMapReturn current="mixing" />
    </div>
  );
}
