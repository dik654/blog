import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ModernImageStackViz from "./modern-image-model-stack/viz/ModernImageStackViz";
import SamplingLoopViz from "./modern-image-model-stack/viz/SamplingLoopViz";
import WorldModelLoopViz from "./modern-image-model-stack/viz/WorldModelLoopViz";
import { TRAINING_STACK_HEAD_SHORT } from "./modern-image-model-stack/viz/sectionHeads.shorts";
import {
  DiffusionLearningLocator,
  DiffusionLearningMapReturn,
} from "./shared/DiffusionLearningLocator";

export default function ModernImageModelStackArticle() {
  return (
    <div id="overview" className="space-y-16">
      <DiffusionLearningLocator current="stack" />
      <section id="system-map" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          이미지 한 장을 만들기까지 어떤 구성 요소가 필요할까?
        </h2>
        <ModernImageStackViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            사용자는 prompt 하나를 넣고 image 하나를 받으니 model 하나가
            처음부터 끝까지 처리한다고 느끼기 쉽다.
          </p>
          <p>
            실제 latent diffusion이나 flow 기반 제품은 여러 component로 나뉜다. 요청은 prompt encoder가 읽고, image의 압축과 복원은
            autoencoder가 맡는다. Transformer는 잡음 낀 잠재값의 이동 방향을 예측하고, 풀이기(solver)는 그 방향을 따라 잠재값을 갱신한다. 제품에 따라 prompt
            expander와 reference encoder, upscaler가 더 붙기도 한다.
          </p>
          <p>
            이 분해를 알아야 “아키텍처가 좋아졌다”는 말을 정확히 읽을 수 있다. 글자 이해가 좋아진 원인은 text encoder와 caption data일 수 있고, 피부
            detail의 상한은 VAE가 정할 수도 있으며, 구조 artifact라면 denoiser와 post-training reward가 함께 바꿀 수 있다. 최종
            sample만 보고 한 component에 원인을 몰아주면 잘못된 LoRA target과 잘못된 평가로 이어진다.
          </p>
          <p>
            앞의 <Link to="/cs/ai/visual-representation-tokenizers">visual representation
            글</Link>은 어떤 정보를 latent에 남길지를 다뤘고, <Link to="/cs/ai/diffusion-transformer-architecture">DiT
            글</Link>은 그 latent를 어떻게 복원하는지 다뤘다. 두 층을 실제
            text-to-image system으로 조립하는 것이 이 글의 일이다.
          </p>
        </div>
        <ContentBoundary article="modern-image-model-stack" />
      </section>

      <section id="component-contract" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          구성 요소 사이에서 어떤 텐서와 정보를 주고받을지 정한다
        </h2>
        <SamplingLoopViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Prompt encoder는 문자열을 condition token <code>c</code>로 바꾼다.
            Autoencoder는 학습 image를 latent <code>z₀</code>로 압축하고, sampling이 끝나면
            생성 latent를 pixel로 복원한다. DiT는 중간 상태 <code>zₜ</code>와 time을
            받아 velocity 또는 noise를 예측하고, solver는 그 예측으로
            <code>z₁</code>의 noise에서 <code>z₀</code>로 이동한다.
          </p>
          <p>
            이들은 따로 교체할 수 있으면서도 완전히 독립적이지는 않다. Autoencoder를 바꾸면 latent scale·channel·reconstruction ceiling이
            달라지고, text encoder를 바꾸면 condition length와 feature distribution이 달라진다. DiT checkpoint는 학습 때 본 exact
            contract와 맞아야 한다.
          </p>
        </div>
        <ExplainedFormula
          question="현대 latent image generator의 한 sample은 어떤 두 변환을 거치는가?"
          idea="Transformer가 latent path의 순간 velocity를 반복해서 예측하고, solver가 그 path를 적분한다. decoder는 마지막 latent만 pixel image로 바꾼다."
          formula={String.raw`\frac{dz_t}{dt}=v_\theta(z_t,t,c),\qquad \hat x=D(z_0)`}
          annotatedFormula={String.raw`\begin{aligned}
\frac{dz_t}{dt}&=\underbrace{v_\theta(z_t,t,c)}_{\substack{\text{현재 latent·time·condition에서}\text{이동할 방향을 DiT가 예측}}}\\
z_0&=\underbrace{\operatorname{Solve}(z_1,v_\theta,c)}_{\text{noise에서 data latent까지 반복 적분}}\\
\hat x&=\underbrace{D(z_0)}_{\text{마지막 latent를 pixel로 복원}}
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\frac{dz_t}{dt}=\underbrace{v_\theta(z_t,t,c)}_{\substack{\text{현재 latent·time·condition에서}\\[2pt]\text{이동할 방향을 DiT가 예측}}}\\[9pt]z_0=\underbrace{\operatorname{Solve}(z_1,v_\theta,c)}_{\substack{\text{noise에서 data latent까지}\\[2pt]\text{반복 적분}}}\\[9pt]\hat x=\underbrace{D(z_0)}_{\substack{\text{마지막 latent를}\\[2pt]\text{pixel로 복원}}}\end{gathered}`}
          operations={[
            { expression: String.raw`v_\theta(z_t,t,c)`, annotation: ["현재 latent와 조건을 결합해", "한 sampling step의 이동 방향 예측"] },
            { expression: String.raw`\operatorname{Solve}(z_1,v_\theta,c)`, annotation: ["network prediction을 여러 time에 누적해", "terminal noise에서 생성 latent 계산"] },
            { expression: String.raw`D(z_0)`, annotation: ["압축 latent를 decoder에 넣어", "최종 RGB image 복원"] },
          ]}
          terms={[
            { symbol: "z_t", name: "Noisy latent state", description: "Sampling time t에서의 압축 image state이다." },
            { symbol: "c", name: "Condition tokens", description: "Prompt·reference image 등에서 얻은 조건 표현이다." },
            { symbol: "D", name: "Image decoder", description: "생성 latent를 pixel image로 되돌리는 autoencoder decoder이다." },
          ]}
          assumptions={["Rectified-flow/ODE 표기로 단순화했다. Stochastic sampler나 noise-prediction parameterization은 update 식이 달라진다.", "z₁의 prior·time 방향·latent scale은 checkpoint와 solver convention에 맞아야 한다."]}
          interpretation="이 식에서 DiT는 pixel을 직접 내지 않는다. 따라서 denoiser 개선과 decoder reconstruction 개선은 서로 다른 실험으로 분리해야 한다."
        />
        <TermBreakdown
          title="교체 전에 고정할 component interface"
          items={[
            { term: "Condition encoder contract", description: "Tokenizer·max length·hidden width·pooled/token output과 image-reference 입력 지원을 고정한다.", boundary: "더 큰 text encoder가 image quality를 자동으로 보장하지는 않는다." },
            { term: "Autoencoder contract", description: "Spatial compression, channel 수, latent scaling, decoder revision과 reconstruction metric을 기록한다.", boundary: "Latent shape만 같아도 feature distribution이 다르면 checkpoint가 호환되지 않을 수 있다." },
            { term: "Denoiser contract", description: "Prediction target, time parameterization, condition path, stream design과 output shape를 고정한다.", boundary: "U-Net과 DiT는 같은 외부 contract를 구현할 수 있지만 내부 target module은 다르다." },
            { term: "Sampler contract", description: "Solver·schedule·NFE·guidance scale과 seed를 checkpoint 평가에 함께 기록한다.", boundary: "더 적은 step의 품질은 solver 하나가 아니라 training recipe·distillation과 결합된 결과일 수 있다." },
          ]}
        />
      </section>

      <section id="training-stack" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          데이터와 학습 단계도 출력 분포를 만든다
        </h2>
        <ShortExplainer spec={TRAINING_STACK_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            같은 DiT block을 써도 training data와 caption이 다르면 prompt와 visual
            feature의 연결이 달라진다. 넓은 pretraining 분포는 world knowledge와
            long-tail style을 만든다.
          </p>
          <p>
            고해상도 stage는 detail을 더 학습하고, 이후의 curated SFT와 preference optimization, RL은 자주 나오는 artifact와 기본 미감을
            바꾼다. Architecture는 이런 신호를 담는 그릇일 뿐이고, 그것만으로 output 분포가 정해지지는 않는다.
          </p>
          <p>
            Krea 2 공식 technical report는 이 다층 구조를 보여 주는 현재 사례다. 모델 구조에서 그치지 않고 데이터 준비부터 prompt 확장과 post-
            training까지 하나의 생성 시스템으로 설명한다.
          </p>
          <p>
            이 목록을 “현대 image model의 필수 부품”으로 외우면 놓치는 것이 있다. 보고서 안에서도 hybrid stream이 약간 앞섰지만 단순성을 위해 single
            stream을 골랐고, MLA는 약간의 gain에도 compute overhead 때문에 채택하지 않았다. 하나의 연구팀이 stability·kernel
            생태계·iteration speed를 포함해 내린 engineering 선택이다.
          </p>
        </div>
        <ProgressiveDetail
          title="Krea 2는 실제로 어떤 component와 학습 단계를 선택했는가?"
          preview="256→512→1024 해상도 curriculum 위에 condition encoder, autoencoder, rectified-flow transformer와 여러 post-training 단계를 조립했다."
        >
          <p>
            보고서의 condition 쪽에는 Qwen 3 VL encoder와 prompt expander가 있다. Image representation 쪽에는 Qwen Image
            또는 FLUX 2 계열 autoencoder가 있고, 생성 backbone은 rectified-flow Transformer다.
          </p>
          <p>
            Final backbone은 single-stream을 택했고, 그 안에서 attention에는 K/V를 묶어 줄이는 GQA와 gated sigmoid attention이, FFN에는
            SwiGLU가 들어간다. Normalization은 zero-centered RMSNorm과 QKNorm으로, 위치 표현은 3D axial RoPE로 잡았다.
          </p>
          <p>
            학습은 256에서 512, 다시 1024 해상도로 올라가고 그 뒤 SFT, preference optimization과 RL이 이어진다. 여기까지가 Krea가 고른 구성이며
            현대 이미지 모델의 필수 부품 목록과는 다르다.
          </p>
        </ProgressiveDetail>
        <AlgorithmBlock
          title="modern text-to-image request 한 건의 실행 경로"
          input={["user prompt와 optional reference image", "exact encoder·autoencoder·DiT revisions", "sampler·NFE·guidance·seed", "출력 resolution"]}
          steps={[
            { code: "expanded_prompt ← prompt_expander(user_prompt)", note: "사용하는 stack에서만 수행하고, 원문 prompt와 확장본을 모두 기록한다." },
            { code: "c ← condition_encoder(expanded_prompt, reference?)", note: "Text·image condition을 DiT가 읽는 token representation으로 만든다." },
            { code: "z ← sample_prior(latent_shape(resolution, autoencoder_contract), seed)", note: "Autoencoder 압축률과 channel이 terminal latent shape를 정한다." },
            { code: "for (t_next, t) in solver_schedule: prediction ← DiT(z, t, c)", note: "NFE마다 전체 noisy latent token을 다시 읽는다." },
            { code: "z ← solver_update(z, prediction, t, t_next, guidance)", note: "Prediction target과 solver convention이 일치해야 한다." },
            { code: "image ← autoencoder.decode(z / latent_scale)", note: "마지막 latent를 exact decoder scale로 pixel에 복원한다." },
            { code: "artifact ← save(prompt_pair, revisions, schedule, seed, image, metrics)", note: "최종 image만 남기지 않아야 component 회귀를 재현할 수 있다." },
          ]}
          output="generated image + component/sampler manifest + evaluation trace"
        />
        <div id="paper-krea2" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Krea · Krea 2 Technical Report"
            citeKey={1}
            href="https://www.krea.ai/blog/krea-2-technical-report"
          >
            2026년 6월 공식 보고서는 architecture ablation뿐 아니라 data filtering,
            captioning, resolution curriculum, midtraining·SFT·preference·RL과 serving
            component를 함께 공개한다. 결과와 선택 이유는 Krea의 자기보고이며 다른
            data budget에 그대로 전이되는 일반 법칙은 아니다.
          </CitationBlock>
        </div>
        <div id="paper-sd3-stack" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Esser et al. · Scaling Rectified Flow Transformers for High-Resolution Image Synthesis"
            citeKey={2}
            href="https://arxiv.org/abs/2403.03206"
          >
            SD3 연구는 rectified-flow training과 text·image modality의 separate weights,
            bidirectional joint attention을 함께 평가했다. 이 글에서는 stream 설계와
            objective가 별도 축이라는 근거로 쓰며, Krea 2가 SD3 내부 module을 그대로
            쓴다는 뜻은 아니다.
          </CitationBlock>
        </div>
      </section>

      <section id="world-model-boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          월드모델에는 시간·행동·검증 루프가 더 필요하다
        </h2>
        <WorldModelLoopViz />
        <p className="my-5 leading-8"><Link to="/cs/ai/world-model-latent-planning">월드모델의 계획 과정을 설명한 글</Link>에서는 위치 0에서 목표 2로 가는 네 후보를 비교한 뒤, 예측 1.0 대신 실제 관측 0.8에서 다시 계획한다. LeWM의 공식 rollout 코드와 JEPA의 표현 붕괴, 짧은 예측으로 먼 목표를 판단할 때의 한계도 같은 흐름에서 다룬다.</p>
        <p className="my-5 leading-8">월드모델이라는 말이 실제로 가리키는 다섯 가지 대상은 <Link to="/cs/ai/world-model-five-meanings">월드모델의 다섯 가지 의미</Link>에서 구분한다.</p>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Text-to-image model은 조건 <code>c</code>에 맞는 sample <code>x</code>를
            생성한다. 월드모델은 현재 state <code>sₜ</code>와 action <code>aₜ</code>가
            주어졌을 때 다음 state <code>sₜ₊₁</code>의 분포를 예측해야 한다. 한 장의
            사실감이 있다고 해서 물체가 다음 frame에도 존재하고 action에 맞게 움직인다는 보장은
            없다.
          </p>
          <p>
            그래서 다음 단계는 spatial latent에 time axis를 붙이는 것만으로 끝나지 않는다. 여기서 camera motion과 object motion을 분리하고,
            action·control frequency를 condition으로 넣고, rollout이 길어질 때 error가 누적되는지 검증하는 일이 남는다. Physical AI에서는
            예측을 다시 실제 controller와 sensor observation으로 닫는 closed loop까지 필요하다.
          </p>
          <p>
            Diffusion이라는 생성 원리를 language token에 옮기는 별도 분기는 다음 글인
            <Link to="/cs/ai/diffusion-language-models">Diffusion LLM</Link>에서 다룬다.
            그 글은 image diffusion과 닮은 점을 보이면서, discrete MASK state와 KV cache
            경계가 왜 다른지를 따로 짚는다.
          </p>
        </div>
        <ProgressiveDetail
          title="Image model을 video·world model로 늘릴 때 최소한 어떤 검사를 추가해야 하는가?"
          preview="Frame 품질 외에 시간 일관성, action sensitivity, long-rollout drift, closed-loop success를 별도 slice로 둔다."
        >
          <p>
            Appearance가 같은데 action만 다른 paired rollout으로 action sensitivity를 보고, action과 object가 같은데 camera만 움직이는
            pair로 viewpoint robustness를 본다. compounding은 1-step error와 32-step rollout error를 나눠 확인한다.
          </p>
          <p>
            prediction metric이 좋아도 실제 planner/controller가 task를 성공하는지는 따로 확인한다. Representation과 video
            quality가 좋아졌다는 결과를 physical action generalization으로 자동 승격하지는 않는다.
          </p>
        </ProgressiveDetail>
      </section>
      <DiffusionLearningMapReturn current="stack" />
    </div>
  );
}
