import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import VisualRepresentationMap from "./visual-representation-tokenizers/viz/VisualRepresentationMap";
import LatentGridViz from "./visual-representation-tokenizers/viz/LatentGridViz";
import InvarianceViz from "./visual-representation-tokenizers/viz/InvarianceViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { VIS_REP_STATE } from "./visual-representation-tokenizers/viz/sections.shorts";
import {
  DiffusionLearningLocator,
  DiffusionLearningMapReturn,
} from "./shared/DiffusionLearningLocator";

export default function VisualRepresentationTokenizersArticle() {
  return (
    <div id="overview" className="space-y-16">
      <DiffusionLearningLocator current="representation" />
      <section id="objective" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          이미지를 토큰으로 압축하면 어떤 정보가 남을까?
        </h2>
        <VisualRepresentationMap />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            요즘 image model은 pixel을 끝까지 그대로 들고 가지 않고 더 작은 숫자 표현으로 바꿔서 처리한다. 그 표현을 흔히 뭉뚱그려 visual token이라고 부르지만, 생성용 autoencoder latent와 인식용 semantic feature는 서로 다른 물건이다. 둘을 가르는 것은 architecture 이름보다 <strong>어떤 loss가 무엇을 보존하도록 요구했는가</strong>에 가깝다.
          </p>
          <p>
            생성 model의 latent는 decoder가 원래 image를 되살릴 수 있어야 쓸모가 있다. CLIP·SigLIP·DINO 계열의 representation은 사정이 달라서, text와의 대응이나 같은 image의 view 일치, teacher-student 일치처럼 의미상의 관계(semantic relation)를 지키도록 학습된다.
          </p>
          <p>
            그러니 retrieval에 좋은 feature라고 해서 곧바로 image decoder의 입력으로 좋은 것은 아니다. 거꾸로 reconstruction이 잘 되는 latent가 object나 affordance까지 잘 갈라 놓는다는 보장도 없다.
          </p>
          <p>
            이 구분은 뒤에 나올 world model에서 더 무거워진다. 다음 상태를 예측할 때는 texture를 전부 들고 있기보다 움직일 물체와 접촉 상태를 남기는 쪽이 유리할 수 있는데, 로봇이 작은 손잡이를 잡아야 한다면 그 detail을 지워 버린 semantic feature로는 모자랄 수도 있기 때문이다.
          </p>
        </div>
        <ContentBoundary article="visual-representation-tokenizers" />
      </section>

      <section id="reconstruction" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          잠재 표현을 압축하면 계산은 줄지만 복원할 수 있는 정보도 줄어든다
        </h2>
        <LatentGridViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Latent diffusion의 autoencoder는 image <code>x</code>를 더 작은 spatial tensor <code>z</code>로 압축한다. 1024×1024 RGB image를 공간축마다 8배 압축하면 latent grid는 128×128이 된다. channel이 16개라면 원 pixel scalar는 약 314만 개이고 latent scalar는 약 26만 개다. denoiser가 되풀이해서 처리할 위치가 그만큼 크게 줄어드는 셈이다.
          </p>
          <p>
            다만 decoder는 <code>z</code>에 남지 않은 정보를 되살릴 수 없다.
            diffusion transformer가 latent를 완벽하게 만들어도, autoencoder 단계에서 가는 글자 획이나 피부 texture가 사라졌다면 최종 image에는 reconstruction ceiling이 그대로 남는다. 압축률은 memory를 아끼는 선택지에 그치지 않고 생성할 수 있는 detail의 상한을 정한다.
          </p>
        </div>
        <ExplainedFormula
          question="공간 압축률 f는 latent 위치 수와 반복 denoising 비용을 어떻게 바꿀까?"
          idea="height와 width를 각각 f로 나누니 spatial 위치 수는 f²분의 1로 줄어든다. 그 대신 위치 하나의 channel c_z가 여러 pixel의 정보를 함께 실어 나른다."
          formula={String.raw`N_z=\frac{H}{f}\frac{W}{f},\qquad |z|=N_zc_z`}
          annotatedFormula={String.raw`\begin{aligned}
N_z&=\underbrace{\frac{H}{f}\frac{W}{f}}_{\substack{\text{두 공간축을 각각 압축}\text{위치 수는 }f^2\text{만큼 감소}}}\\
|z|&=\underbrace{N_zc_z}_{\text{위치 수}\times\text{latent channel payload}}
\end{aligned}`}
          mobileFormula={String.raw`\begin{gathered}N_z=\underbrace{\frac{H}{f}\frac{W}{f}}_{\substack{\text{두 공간축을 각각 압축}\\[2pt]\text{위치 수는 }f^2\text{만큼 감소}}}\\[9pt]|z|=\underbrace{N_zc_z}_{\substack{\text{위치 수}\times\\[2pt]\text{latent channel payload}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`H/f`,
              annotation: ["image height를", "spatial compression factor로 축소"],
            },
            {
              expression: String.raw`W/f`,
              annotation: ["image width도 같은 방식으로 줄여", "2D latent grid 구성"],
            },
            {
              expression: String.raw`N_zc_z`,
              annotation: ["latent 위치 수에 channel payload를 곱해", "전체 latent scalar 수 계산"],
            },
          ]}
          terms={[
            { symbol: "H,W", name: "Image size", description: "입력 image의 pixel 높이와 너비다." },
            { symbol: "f", name: "Spatial compression", description: "각 공간축을 몇 배 줄이는지를 뜻한다." },
            { symbol: "c_z", name: "Latent channels", description: "압축한 위치 하나가 실어 나르는 feature 수다." },
          ]}
          assumptions={["H와 W가 f로 나누어떨어지는 단순한 grid를 예로 든 것이다.", "실제 비용은 channel, patch size, attention 방식, network width에도 좌우된다."]}
          interpretation="f=8이면 spatial 위치는 64분의 1이 되지만 전체 compute까지 정확히 64분의 1이 된다는 뜻은 아니다. channel 수와 transformer tokenization이 비용을 다시 바꾼다."
        />
        <div id="paper-ldm" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Rombach et al. · High-Resolution Image Synthesis with Latent Diffusion Models"
            citeKey={1}
            href="https://openaccess.thecvf.com/content/CVPR2022/html/Rombach_High-Resolution_Image_Synthesis_With_Latent_Diffusion_Models_CVPR_2022_paper.html"
          >
            LDM은 perceptual compression을 먼저 학습해 두고 그 latent space에서 diffusion을 돌려, 계산량과 detail 보존 사이의 경계를 조절했다. 이 결과는 논문의 autoencoder·dataset·metric 범위 안의 이야기이며, 어떤 compression ratio에서나 낫다는 뜻은 아니다.
          </CitationBlock>
        </div>
      </section>

      <section id="semantic" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          의미 인코더는 과제와 무관한 변화에 흔들리지 않는 표현을 배운다
        </h2>
        <InvarianceViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            semantic representation은 같은 object를 crop하거나 조명을 바꿔도 비슷한 feature가 나오도록 학습되기도 한다. 알아보는 데는 유용하다. 그러나 decoder가 원 image의 조명과 pixel phase를 정확히 복원하려 할 때는, 그 차이가 이미 지워진 뒤일 수 있다. 그러니 invariance는 공짜로 얻는 robustness가 아니라, 어떤 차이를 일부러 무시한 결과다.
          </p>
          <p>
            최근에는 미리 학습한 semantic encoder에 decoder를 따로 붙여 생성 latent로 다시 쓰는 representation autoencoder 연구도 나왔다. 의미가 풍부한 feature를 생성 backbone에 넣을 수 있다는 장점이 있는 반면, latent channel이 넓어지고 feature 통계가 기존 VAE와 달라서 transformer head와 decoder는 다시 설계해야 한다.
          </p>
          <p>
            2025년 RAE 결과는 유망한 연구 방향일 뿐, 모든 production image model의 새 기본값으로 굳어진 사실은 아니다.
          </p>
        </div>
        <TermBreakdown
          title="visual representation을 고를 때 던질 네 가지 질문"
          items={[
            {
              term: "Objective",
              description: "reconstruction, text alignment, self-distillation, future prediction 가운데 무엇이 feature에 보상을 줬는지 확인한다.",
              boundary: "encoder 이름만 보고 어떤 정보가 보존됐다고 정하지 않는다.",
            },
            {
              term: "Spatial granularity",
              description: "global vector인지 patch grid인지, 작은 object와 위치 정보가 어느 해상도로 남는지 본다.",
              example: "image 단위의 retrieval vector는 object 위치가 필요한 manipulation state로는 모자랄 수 있다.",
            },
            {
              term: "Decoder contract",
              description: "feature에서 pixel·depth·mask·future state 가운데 무엇을 실제로 복원하도록 학습했는지 적어 둔다.",
              boundary: "decoder를 나중에 붙일 수 있다는 말과 feature에 정보가 남아 있다는 말은 다르다.",
            },
            {
              term: "Consumer",
              description: "diffusion backbone, VLM projector, world predictor, robot policy 가운데 누가 이 표현을 읽는지 정해 둔다.",
              boundary: "한 consumer의 benchmark에서 앞섰다고 다른 consumer에도 그대로 옮겨 말하지 않는다.",
            },
          ]}
        />
        <div id="paper-rae" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Zheng et al. · Diffusion Transformers with Representation Autoencoders"
            citeKey={2}
            href="https://arxiv.org/abs/2510.11690"
          >
            저자들은 DINO·SigLIP·MAE 계열 encoder에 학습한 decoder를 짝지은 RAE와, 넓은 latent channel을 처리하는 DiT head를 제안했다. 지금으로서는 2025년 preprint에서 저자가 스스로 보고한 결과이므로, semantic latent가 기존 VAE를 어디서나 대체했다고 쓰지 않는다.
          </CitationBlock>
        </div>
      </section>

      <section id="world-state" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          월드모델의 상태로 행동의 결과를 예측할 수 있어야 한다
        </h2>
        <ShortExplainer spec={VIS_REP_STATE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            image generator는 조건에 맞는 한 장을 만들어 내면 할 일을 마친다. 월드모델은 지금의 state와 action을 받아 다음 state가 어떻게 달라지는지 내다봐야 한다. visual tokenizer를 reconstruction FID만 보고 고를 수 없는 까닭이 여기 있다. object permanence, motion, contact, camera motion, controllability가 feature에 남아 있는지는 따로 검증해야 한다.
          </p>
          <p>
            다음 글인 <Link to="/cs/ai/diffusion-transformer-architecture">Diffusion
            Transformer 구조</Link>에서는 이 latent를 실제 token sequence로 바꾸고 time·text 조건을 transformer block에 넣는 방법을 살펴본다. 이어서 modern image stack까지 합치고 나면 video와 action-conditioned state transition으로 넘어갈 준비가 된다.
          </p>
        </div>
        <ProgressiveDetail
          title="world-state representation으로 쓸 만한지 어떤 작은 실험으로 확인할까?"
          preview="겉모습은 그대로 두고 action만 바꿨을 때 next-state 예측이 달라지는지, 거꾸로 상관없는 texture가 바뀌어도 흔들리지 않는지를 짝지어 본다."
        >
          <p>
            같은 장면에서 action만 push-left와 push-right로 바꾼 rollout 두 개를 만들고, representation predictor가 서로 다른 next state를 내놓는지 확인한다. 그다음에는 물체와 action은 같고 조명만 다른 쌍을 넣어 state 예측이 쓸데없이 흔들리지 않는지 본다.
          </p>
          <p>
            앞의 실험은 action sensitivity를, 뒤의 실험은 nuisance invariance를 재는 것이다. pixel reconstruction 하나로는 둘을 대신할 수 없고, 실제로 이 표현을 쓰는 policy의 성공률과 closed-loop error까지 이어서 확인해야 한다.
          </p>
        </ProgressiveDetail>
      </section>
      <DiffusionLearningMapReturn current="representation" />
    </div>
  );
}
