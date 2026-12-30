import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import DiffusionTransformerBlockViz from "./diffusion-transformer-architecture/viz/DiffusionTransformerBlockViz";
import PatchTokenGridViz from "./diffusion-transformer-architecture/viz/PatchTokenGridViz";
import SamplingCostViz from "./diffusion-transformer-architecture/viz/SamplingCostViz";
import StreamTopologyViz from "./diffusion-transformer-architecture/viz/StreamTopologyViz";
import { CONDITIONED_BLOCK_HEAD_SHORT } from "./diffusion-transformer-architecture/viz/sectionHeads.shorts";
import {
  DiffusionLearningLocator,
  DiffusionLearningMapReturn,
} from "./shared/DiffusionLearningLocator";

export default function DiffusionTransformerArchitectureArticle() {
  return (
    <div id="overview" className="space-y-16">
      <DiffusionLearningLocator current="transformer" />
      <section id="latent-patches" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          DiT는 잡음이 섞인 잠재 표현을 복원하는 트랜스포머다
        </h2>
        <DiffusionTransformerBlockViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Diffusion Transformer(DiT)는 U-Net이 맡던 복원기(denoiser) 자리를 Transformer로
            채운 모델이다. 한 번 호출될 때 잡음 낀 latent <code>zₜ</code>, 잡음 시각
            <code>t</code>, 선택적인 조건 <code>c</code>를 받는다.
          </p>
          <p>
            출력은 입력과 같은 공간 모양(spatial shape)의 잡음, 속도(velocity), 또는 깨끗한 그림
            예측이다. 글을 이어 쓰는 decoder-only LLM과 블록의 생김새가 닮았어도 학습 목표와
            출력 계약은 다르다.
          </p>
        </div>
        <PatchTokenGridViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            먼저 latent 격자를 patch로 잘라 token 열(sequence)로 바꾼다. 64×64 latent를 2×2 patch로 자르면 32×32, 곧 1024 token이
            된다. patch를 4×4로 키우면 token은 256개로 줄지만 token 하나가 더 넓은 공간을 뭉친다. attention 비용과 세부 묘사의 정밀도(detail granularity)를
            한꺼번에 정하는 변수가 patch 크기다.
          </p>
        </div>
        <ExplainedFormula
          question="latent 격자와 patch 크기는 Transformer의 token 수를 어떻게 정할까?"
          idea="각 공간 축에 patch가 몇 개 들어가는지 센 뒤 두 축의 개수를 곱한다. self-attention을 dense하게 쓰면 token 쌍의 수가 N²으로 늘어난다."
          formula={String.raw`N=\frac{h}{p}\frac{w}{p},\qquad C_{\mathrm{attn}}\propto N^2d`}
          annotatedFormula={String.raw`\begin{aligned}
N&=\underbrace{\frac{h}{p}\frac{w}{p}}_{\substack{\text{latent를 }p\times p\text{ patch로 분할}\text{두 축의 patch 수를 곱함}}}\\
C_{\mathrm{attn}}&\propto\underbrace{N^2}_{\text{모든 token pair}}\underbrace{d}_{\text{한 head가 읽는 feature scale}}
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}N=\underbrace{\frac{h}{p}\frac{w}{p}}_{\substack{\text{latent를 }p\times p\text{ patch로 분할}\\[2pt]\text{두 축의 patch 수를 곱함}}}\\[10pt]C_{\mathrm{attn}}\propto\underbrace{N^2}_{\substack{\text{모든 token}\\[2pt]\text{pair}}}\;\underbrace{d}_{\substack{\text{한 head가 읽는}\\[2pt]\text{feature scale}}}\end{gathered}`}
          operations={[
            { expression: String.raw`h/p`, annotation: ["latent 높이를 patch 높이로 나눠", "세로 token 수를 구한다"] },
            { expression: String.raw`w/p`, annotation: ["latent 폭을 patch 폭으로 나눠", "가로 token 수를 구한다"] },
            { expression: String.raw`N^2d`, annotation: ["token 쌍의 수와 feature 폭을 곱해", "dense attention의 지배 비용을 읽는다"] },
          ]}
          terms={[
            { symbol: "h,w", name: "latent 격자", description: "autoencoder가 만든 latent의 공간 크기다." },
            { symbol: "p", name: "latent patch 크기", description: "Transformer token 하나로 묶을 latent patch의 한 변이다." },
            { symbol: "d", name: "hidden 폭", description: "Transformer token의 model dimension이다." },
          ]}
          assumptions={["h와 w가 p로 나누어떨어지고 dense global self-attention을 쓴다고 보는 단순 계산이다.", "FlashAttention은 materialization IO를 줄이지만 N²개 쌍의 의미 자체를 저절로 sparse하게 만들지는 않는다."]}
          interpretation="patch를 절반으로 줄이면 한 축의 token은 두 배, 전체 token은 네 배, dense attention 쌍은 열여섯 배가 된다. 세부를 얻는 대신 비용이 급격히 커지는 까닭이다."
        />
        <ContentBoundary article="diffusion-transformer-architecture" />
        <div id="paper-dit" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Peebles & Xie · Scalable Diffusion Models with Transformers"
            citeKey={1}
            href="https://arxiv.org/abs/2212.09748"
          >
            원 DiT는 frozen VAE latent를 patchify하고 class·time 조건을 adaLN-Zero 등에
            넣었다. ImageNet class-conditional 실험에서 width·depth·token 수로
            GFLOPs를 늘린 후보가 더 낮은 FID를 보였다는 결과이며, 모든 text-to-image
            stack에 통하는 보편 scaling law로 넓혀 읽지 않는다.
          </CitationBlock>
        </div>
      </section>

      <section id="conditioned-block" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          시간 조건은 잠재 표현에 잡음이 얼마나 섞였는지에 따라 블록의 계산을 바꾼다
        </h2>
        <ShortExplainer spec={CONDITIONED_BLOCK_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            같은 latent 무늬라도 잡음이 거의 없는 마지막 step과 순수한 잡음에 가까운 첫 step에서는 필요한 갱신이 달라진다. DiT는 시간 임베딩(timestep
            embedding)으로 블록마다 normalization의 scale·shift와 residual 게이트를 조절할 수 있고, AdaLN-Zero는 이 게이트를 0에
            가깝게 초기화해서 학습 초기에 각 residual branch가 갑자기 큰 변화를 만들지 않게 한다.
          </p>
          <p>
            글 조건은 따로 풀어야 한다. 원 DiT처럼 class 벡터 하나라면 adaLN에 합칠 수 있지만, 긴 prompt의 token마다 다른 의미를 읽으려면
            cross-attention이나 글·그림 token이 만나는 joint stream이 필요하다. 시간 조절과 글-그림 상호작용은 둘 다 조건을 넣는 일이어도 같은
            메커니즘은 아닌 것이다.
          </p>
        </div>
        <ExplainedFormula
          question="AdaLN은 시간·조건 벡터로 normalize된 활성값을 어떻게 바꿀까?"
          idea="먼저 token마다 normalize한 뒤 조건에서 얻은 feature별 scale과 shift를 적용하고, residual 게이트로 branch의 기여를 조절한다."
          formula={String.raw`y=x+g(c,t)\odot F\!\left((1+s(c,t))\odot\mathrm{LN}(x)+b(c,t)\right)`}
          annotatedFormula={String.raw`y=\underbrace{x}_{\substack{\text{기존}\\[2pt]\text{residual}}}+\underbrace{g(c,t)}_{\substack{\text{branch}\\[2pt]\text{gate}}}\odot F\!\left(\underbrace{(1+s(c,t))\odot\mathrm{LN}(x)}_{\substack{\text{condition별}\\[2pt]\text{scale}}}+\underbrace{b(c,t)}_{\substack{\text{condition별}\\[2pt]\text{shift}}}\right)`} mobileFormula={String.raw`\begin{gathered}y=\underbrace{x}_{\substack{\text{기존}\\[2pt]\text{residual}}}\\[8pt]+\underbrace{g(c,t)}_{\substack{\text{branch}\\[2pt]\text{gate}}}\\[8pt]\odot F\!\left(\begin{gathered}\underbrace{(1+s(c,t))\odot\mathrm{LN}(x)}_{\substack{\text{condition별}\\[2pt]\text{scale}}}\\[9pt]+\underbrace{b(c,t)}_{\substack{\text{condition별}\\[2pt]\text{shift}}}\end{gathered}\right)\end{gathered}`}
          operations={[
            { expression: String.raw`(1+s(c,t))\odot\mathrm{LN}(x)`, annotation: ["normalize된 feature를 조건별로 늘리거나 줄여", "잡음 시각과 조건에 맞는 feature scale을 만든다"] },
            { expression: String.raw`+b(c,t)`, annotation: ["조건별 offset을 더해", "블록이 보는 활성값의 기준점을 옮긴다"] },
            { expression: String.raw`g(c,t)\odot F(\cdot)`, annotation: ["branch 출력에 게이트를 곱해", "residual stream에 더할 크기를 정한다"] },
          ]}
          terms={[
            { symbol: "x", name: "residual token", description: "현재 DiT 블록에 들어온 latent token 열이다." },
            { symbol: "c,t", name: "조건과 시각", description: "prompt·class 조건과 잡음 시각 임베딩이다." },
            { symbol: "F", name: "attention·FFN branch", description: "조절을 거친 활성값을 처리하는 sublayer다." },
          ]}
          assumptions={["표기는 DiT 계열의 공통 직관을 단순화한 것이며 모델마다 scale·shift·gate를 만드는 위치와 개수가 다르다.", "AdaLN-Zero의 zero initialization은 초기 조건일 뿐 학습 뒤에도 게이트가 계속 0이라는 뜻은 아니다."]}
          interpretation="시간 벡터는 token을 새로 추가하지 않고도 블록 전체의 처리 방식을 바꿀 수 있다. 다만 긴 글 token 사이의 정렬까지 이 식 하나로 풀리지는 않는다."
        />
        <AlgorithmBlock
          title="DiT 복원 forward 한 번을 tensor 연산으로 옮기기"
          input={["잡음 낀 latent z_t ∈ R^{B×h×w×c}", "시각 t", "글·class 조건 c", "patch 크기 p와 학습된 DiT θ"]}
          steps={[
            { code: "tokens ← linear_patchify(z_t, patch=p)", note: "p×p×c patch마다 hidden 폭 d의 token 하나로 투영한다." },
            { code: "tokens ← tokens + position_encoding(h/p, w/p)", note: "unpatchify할 때 쓸 공간 위치가 사라지지 않게 2D 위치를 넣는다." },
            { code: "modulation ← condition_mlp(time_embedding(t), pooled_condition(c))", note: "scale·shift·gate처럼 블록을 바꿀 조건 parameter를 만든다." },
            { code: "for block in DiT: tokens ← block(tokens, modulation, condition_tokens=c)", note: "모델에 따라 cross-attention, dual stream, joint stream 중 일부를 쓴다." },
            { code: "patch_payload ← output_projection(tokens)", note: "token마다 속도·잡음 patch의 scalar 값 묶음으로 되돌린다." },
            { code: "prediction ← unpatchify(patch_payload, h, w, p)", note: "solver가 받아 쓸 z_t와 같은 공간 모양을 복원한다." },
          ]}
          output="v_θ(z_t,t,c), ε_θ(z_t,t,c) 또는 모델이 고른 예측 대상"
        />
      </section>

      <section id="multimodal-streams" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          단일·이중·결합 경로에서 글과 그림은 어디서 만날까?
        </h2>
        <StreamTopologyViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            글 token과 그림 token은 길이와 통계가 다르다. dual-stream 설계는 modality마다 따로 둔 weight로 먼저 처리한 뒤 attention에서 정보를
            주고받을 수 있고, single-stream 설계는 token을 한 열로 합쳐 공통 블록에 넣으므로 kernel과 구현을 단순하게 만들 수 있다. 앞부분과
            뒷부분에서 두 방식을 섞은 절충이 hybrid다.
          </p>
          <p>
            Stable Diffusion 3의 MMDiT는 글과 그림 modality에 별도 weight를 두면서
            joint attention으로 양방향 정보가 흐르게 했다.
          </p>
          <p>
            Krea 2는 자체 ablation에서 hybrid가 약간 앞섰지만 단순성을 이유로 최종 single-stream을 골랐다고 보고했다. 두 결과는 서로 다른 데이터와 규모,
            학습 recipe에서 나온 것이어서, single stream을 MMDiT의 상위호환으로 읽을 근거는 여기에 없다.
          </p>
        </div>
        <TermBreakdown
          title="stream 설계를 비교할 때 같은 축으로 물어볼 것"
          items={[
            { term: "weight 공유", description: "글·그림 token이 attention·FFN weight를 공유하는지, modality별로 나누는지 본다.", boundary: "token을 concat했다는 사실만으로 모든 weight가 공유된다고 단정하지 않는다." },
            { term: "정보 교환", description: "cross-attention처럼 한 방향인지, joint attention처럼 양방향인지 확인한다.", example: "그림 query가 글 key/value를 읽는 것과 글 token도 그림 token으로 갱신되는 것은 다르다." },
            { term: "token 예산", description: "글 token과 그림 token을 합친 열의 길이와 attention 비용을 기록한다.", boundary: "single-stream의 코드가 단순하다고 계산량 감소가 저절로 보장되지는 않는다." },
            { term: "ablation 범위", description: "같은 scale·data·resolution·training horizon 안에서 stream만 바꾼 비교인지 확인한다.", boundary: "제품 사이의 최종 benchmark 차이를 stream 하나의 인과 효과로 돌리지 않는다." },
          ]}
        />
        <div id="paper-mmdit" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Esser et al. · Scaling Rectified Flow Transformers for High-Resolution Image Synthesis"
            citeKey={2}
            href="https://arxiv.org/abs/2403.03206"
          >
            논문은 글과 그림에 별도 weight를 쓰면서 joint attention으로 양방향
            정보를 교환하는 MMDiT와 rectified-flow training을 제시했다. typography와
            prompt-following 개선은 해당 ablation·human evaluation 범위 안의 결과다.
          </CitationBlock>
        </div>
        <div id="paper-krea2-architecture" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Krea · Krea 2 Technical Report"
            citeKey={3}
            href="https://www.krea.ai/blog/krea-2-technical-report"
          >
            2026년 6월 공개된 공식 보고서는 single·dual·hybrid stream, GQA·MLA,
            attention gate, normalization, RoPE, autoencoder와 text encoder를 ablation한
            뒤 final configuration을 설명한다. Krea의 자기보고이자 선택 기준일 뿐
            industry-wide 최적 구조를 확정하지는 않는다.
          </CitationBlock>
        </div>
      </section>

      <section id="runtime-boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          기본 모델이 빨라져도 표본을 뽑을 때 여러 번 호출하는 비용은 남는다
        </h2>
        <SamplingCostViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            DiT forward 한 번의 비용은 token 수·width·depth·attention kernel에 좌우되는데,
            DiT 호출에 드는 시간의 합은 평균 호출 시간에 풀이기가 신경망을 부른 횟수(network function evaluation, NFE)를
            곱해 구한다. 이미지 한 장의 전체 지연에는 조건 처리와 디코딩 시간도 들어간다. rectified flow가 더 곧은 path를 학습하도록 설계됐다는 말과
            특정 checkpoint가 몇 step에서 같은 품질을 내는지는 서로 다른 주장이다.
          </p>
          <p>
            이미지 diffusion은 sampling step마다 잡음 낀 token 전체를 다시 읽는다. decoder-only LLM처럼 변하지 않는 prefix의 K/V를
            token마다 cache하는 구조가 기본은 아니며, Krea 2 보고서가 diffusion inference를 “purely prefill”이라고 표현한 것도 이
            차이를 가리킨다.
          </p>
          <p>
            다음 글 <Link to="/cs/ai/modern-image-model-stack">현대 이미지 모델
            전체 스택</Link>에서는 autoencoder·text/VLM encoder·DiT·prompt expander와
            post-training을 하나의 시스템으로 조립한다.
          </p>
        </div>
        <ProgressiveDetail
          title="DiT의 attention 최적화와 sampling step 축소는 왜 따로 평가할까?"
          preview="하나는 forward 한 번의 시간을, 다른 하나는 forward를 부르는 횟수를 바꾼다. 총 latency에서는 곱으로 만나지만 실패 원인은 다르다."
        >
          <p>
            FlashAttention과 GQA, kernel fusion은 NFE 한 번이 실행되는 시간을 바꾼다. distillation과 solver 선택은 필요한 NFE 수를
            바꾼다.
          </p>
          <p>
            비교할 때는 같은 prompt와 seed, resolution을 쓴다. 그런 다음 forward 한 번의
            시간, 총 호출 수, end-to-end latency, quality regression을 따로
            기록해야 어느 축의 개선인지 알 수 있다.
          </p>
        </ProgressiveDetail>
      </section>
      <DiffusionLearningMapReturn current="transformer" />
    </div>
  );
}
