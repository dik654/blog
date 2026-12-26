import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import AdapterScopeMap from "./image-video-lora-architecture/viz/AdapterScopeMap";
import ImagePipelineScopeViz from "./image-video-lora-architecture/viz/ImagePipelineScopeViz";
import ProjectionLayoutViz from "./image-video-lora-architecture/viz/ProjectionLayoutViz";
import SpaceTimeAttentionViz from "./image-video-lora-architecture/viz/SpaceTimeAttentionViz";
import PatternMatchViz from "./image-video-lora-architecture/viz/PatternMatchViz";
import SignalAdapterViz from "./image-video-lora-architecture/viz/SignalAdapterViz";
import FpsMotionViz from "./image-video-lora-architecture/viz/FpsMotionViz";
import {
  IMAGE_SCOPE_HEAD_SHORT,
  VIDEO_SCOPE_HEAD_SHORT,
  TRAINING_HEAD_SHORT,
} from "./image-video-lora-architecture/viz/sectionHeads.shorts";
import {
  GenerativeControlLocator,
  GenerativeControlMapReturn,
} from "./shared/GenerativeControlLocator";

export default function ImageVideoLoraArchitectureArticle() {
  return (
    <div className="space-y-16">
      <GenerativeControlLocator current="scope" />
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          LoRA 수식은 같아도 학습 능력은 원래 모델의 구조가 정한다
        </h2>
        <AdapterScopeMap />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            언어 모델이든 이미지·영상 생성 모델이든 LoRA(저랭크 어댑터)는 학습 중 값을 바꾸지 않는 얼린(frozen) 가중치 옆에 작은 변화량을 더하는
            방법이다. 그래서 “LoRA를 붙였다”는 말만으로는 무엇을 학습했는지 알 수 없다. 어댑터가 들어간 원래 모델의 경로가 공간 모양, 시간
            변화, 문장 조건 가운데 무엇을 처리하느냐가 실제 능력의 범위를 정하기 때문이다.
          </p>
          <p>
            예를 들어 이미지 denoiser(잡음을 걷어 내며 그림을 복원하는 부품)의 attention projection(어텐션 안에서 Q·K·V를 만드는 선형 층)을 바꾸면 한
            장면의 대상이나 화풍을 학습할 수 있다.
          </p>
          <p>
            같은 이름의 projection이 영상 모델 안에 있어도 frame(영상의 장면 한 장) 안의 공간
            attention인지, frame 사이의 시간 attention인지, 음성과 영상을 잇는 cross-modal(서로 다른 매체를 잇는) attention인지에 따라 update가
            닿는 정보가 달라진다.
          </p>
          <p>
            <Link to="/cs/ai/lora-finetuning#lora">LoRA의 행렬식</Link>은 여기서 다시 유도하지 않는다. 원래 모델을 조사해 학습 경로를 고르고, 영상
            묶음으로 학습한 뒤, 독립 평가로 확인하는 순서를 따라가며, 이미지 설정을 영상에 그대로 옮길 때 어디가 빠지는지를 본다.
          </p>
        </div>
        <ProgressiveDetail
          title="읽기 전에 알아 둘 세 개념은 무엇일까?"
          preview="LoRA는 변화량을 줄이고, latent diffusion은 생성 과정을 부품으로 나누며, 영상 token은 시간축을 더한다."
        >
          <p>
            <a href="/cs/ai/lora-finetuning#lora">LoRA</a>는 원래 가중치 전체 대신 고른 선형(linear) 가중치의 변화량을 작은 두 행렬로 표현한다.
            여기서는 그 식보다 “고른 선형 가중치가 무슨 일을 하는가”가 관심사이다.
          </p>
          <p>
            <a href="/cs/ai/latent-diffusion-guidance#pipeline">Latent diffusion</a>(그림을 압축한 latent 공간에서 잡음을 걷어 내는 생성 방식)은
            autoencoder(그림을 압축·복원하는 부품), text conditioner(문장을 조건으로 바꾸는 부품), denoiser, sampler(잡음을 걷는 순서를 정하는
            부분)를 서로 다른 부품으로 둔다.
          </p>
          <p>
            마지막으로 <a href="/cs/ai/video-transformers#tubelets">영상 token</a>(모델이 한 번에 다루는 조각)은
            한 장의 공간 patch가 아니라 여러 frame을 포함하므로 시간축의 일관성을 따로 다뤄야 한다.
          </p>
        </ProgressiveDetail>
        <ContentBoundary article="image-video-lora-architecture" />
      </section>

      <section id="image-scope" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          이미지 LoRA는 어디에 붙일까: denoiser 안의 실제 module부터 찾는다
        </h2>
        <ShortExplainer spec={IMAGE_SCOPE_HEAD_SHORT} />
        <ImagePipelineScopeViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            text-to-image(문장에서 그림을 만드는) 파이프라인에는 보통 그림을 latent(압축한 표현)로 바꾸는 autoencoder, prompt(입력 문장)를
            embedding(수치 표현)으로 바꾸는 text encoder, 잡음 섞인 latent를 복원하는 denoiser가 들어 있다.
          </p>
          <p>
            이 가운데 대상이나 화풍을 맞추는
            adaptation(적응 학습)의 기본 출발점은 denoiser이다. 학습할 때 매 step마다 예측 손실(loss)이 직접 지나가는 부품이기 때문이다.
          </p>
        </div>
        <ProjectionLayoutViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            그렇다고 모든 denoiser가 같은 module(모델 안의 계층 하나) 이름을 쓰지는 않는다. U-Net(층을 줄였다 늘리는 구조)은 공간 block과
            attention을 섞을 수 있고, DiT(diffusion transformer, transformer로 만든 denoiser)는 transformer block을 중심으로 구성한다.
          </p>
          <p>
            Q·K·V를 한
            덩어리로 합친(fused QKV) 모델과 따로 둔 모델도 다르다. 그래서 설정 문자열을 복사하기 전에 named module(이름이 붙은 module) 목록과 실제
            학습되는 parameter 수를 출력해야 한다.
          </p>
          <p>
            Hugging Face Diffusers의 text-to-image 예제는 U-Net의 <code>to_q</code>, <code>to_k</code>, <code>to_v</code>,{" "}
            <code>to_out.0</code>을 target(LoRA를 붙일 대상)으로 둔다. 이 네 개는 그 예제를 이해하는 좋은 출발점이지, 모든 이미지 모델에 통하는
            target 목록은 아니다.
          </p>
        </div>
        <TermBreakdown
          title="이미지 파이프라인에서 어댑터 범위를 나누는 세 부품"
          items={[
            {
              term: "Denoiser target scope",
              description:
                "잡음이나 velocity(잡음에서 그림으로 가는 방향)를 예측하는 U-Net·DiT 안에서 LoRA를 붙일 실제 선형 module의 집합이다.",
              example:
                "attention projection만 학습할지 FFN(attention 뒤의 feed-forward 층) projection까지 넓힐지를 named module과 parameter 수로 확인한다.",
              boundary:
                "module 이름이 같아도 모델 계열마다 역할과 fused 배치가 다를 수 있다.",
            },
            {
              term: "Text-encoder scope",
              description:
                "새 token이나 이름, prompt 표현 자체를 바꿔야 할 때 선택적으로 학습하는 조건 경로이다.",
              example:
                "denoiser만 학습한 run(학습 한 번)과 denoiser와 text encoder를 함께 학습한 run을 같은 validation prompt로 비교한다.",
              boundary:
                "항상 켜는 기본값이 아니다. 추가 memory와 language drift(언어 이해가 흔들리는 현상)는 따로 평가한다.",
            },
            {
              term: "Frozen pipeline components",
              description:
                "VAE(autoencoder의 한 종류)와 scheduler처럼 이번 adaptation에서 학습하지 않지만 입력 크기(scale)와 출력 품질의 상한을 정하는 부품이다.",
              example:
                "같은 어댑터라도 다른 VAE revision(판본)으로 decode하면 결과의 artifact(깨진 무늬)가 달라질 수 있어 revision을 기록한다.",
              boundary:
                "frozen은 영향이 없다는 뜻이 아니라 gradient update(기울기로 값을 고치는 일)의 대상이 아니라는 뜻이다.",
            },
          ]}
        />
        <div className="not-prose my-8">
          <CitationBlock
            source="Hugging Face Diffusers — LoRA training guide"
            citeKey={1}
            href="https://huggingface.co/docs/diffusers/main/training/lora"
          >
            공식 text-to-image 예제는 U-Net attention projection 네 종류에 LoRA를 추가하고, requires_grad가 켜진 LoRA parameter만 optimizer에
            전달한다. 문서 자체도 이 코드를 특정 학습 스크립트의 walkthrough(따라 하기)로 한정한다.
          </CitationBlock>
        </div>
      </section>

      <section id="video-scope" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          영상 LoRA에서는 “무엇이 움직이는가”를 별도 경로로 따라간다
        </h2>
        <ShortExplainer spec={VIDEO_SCOPE_HEAD_SHORT} />
        <SpaceTimeAttentionViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            영상 모델의 입력은 한 장이 아니라 여러 frame이 이어진 clip(짧은 영상 토막)이다. 한 frame 안의 모양을 처리하는 공간 경로와 frame 사이의
            변화를 처리하는 시간 경로가 나뉘어 있다면, 어느 쪽을 학습하느냐에 따라 어댑터의 뜻도 appearance(겉모습)와 motion(움직임)으로 갈린다.
          </p>
        </div>
        <PatternMatchViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            최신 video DiT에서는 이 구분이 module 이름에 그대로 드러나지 않을 수도 있다. 공간과 시간을 한 번에 읽는 joint space-time attention을
            쓰거나, 음성 가지와 영상 가지가 서로를 읽는 양방향 cross-attention을 함께 둘 수 있기 때문이다.
          </p>
          <p>
            짧은 <code>to_q</code> pattern(이름
            조각으로 module을 고르는 문자열) 하나가 모든 attention에 match(일치)하면 간편하지만, 의도하지 않은 매체의 경로까지 학습할 수 있다.
          </p>
          <p>
            LTX-2의 현재 공개 T2V(text-to-video) LoRA 설정은 짧은 projection pattern이 영상·음성·cross-modal attention에 모두 match한다고
            설명한다. 이 선택은 음성과 영상을 함께 만드는 그 설정의 권장값이다. 다른 영상 backbone(기반 모델)에서 같은 문자열을 써야 한다는
            규칙은 아니다.
          </p>
        </div>
        <TermBreakdown
          title="영상 어댑터가 구분해야 하는 세 정보 경로"
          items={[
            {
              term: "Spatial path",
              description:
                "각 frame 안에서 대상의 모양, 질감(texture), 배치를 처리하는 경로이다.",
              example:
                "학습 step마다 무작위로 고른 한 frame만 써서 appearance 어댑터를 학습할 수 있다.",
              boundary:
                "한 장의 품질이 좋다고 해서 frame 사이 운동이 맞는지는 알 수 없다.",
            },
            {
              term: "Temporal path",
              description:
                "여러 frame의 순서와 변화량을 이어 motion과 시간 일관성(temporal consistency)을 처리하는 경로이다.",
              example:
                "걷는 동작을 학습하려면 한 frame이 아니라 같은 clip의 연속 frame이 loss에 들어가야 한다.",
              boundary:
                "reference(참고) 영상의 배경이나 인물까지 motion과 함께 외우는 coupling(얽힘)이 생길 수 있다.",
            },
            {
              term: "Cross-modal path",
              description:
                "문장·음성·영상처럼 서로 다른 매체(modality)의 feature(특징값)가 서로를 조건으로 삼는 경로이다.",
              example:
                "audio query가 video key/value를 읽는 attention에 LoRA를 붙이면 입 모양을 소리에 맞추는 lip-sync 조건화도 update 범위에 들어간다.",
              boundary:
                "영상만 적응시키는 경우 이 경로까지 여는 것은 불필요한 capacity(표현 용량)와 drift(원래 능력에서 벗어남)를 만들 수 있다.",
            },
          ]}
        />
        <SignalAdapterViz />
        <div id="paper-motiondirector" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="MotionDirector — ECCV 2024"
            citeKey={2}
            href="https://www.ecva.net/papers/eccv_2024/papers_ECCV/papers/07327.pdf"
          >
            저자들은 한 frame의 appearance에는 spatial LoRA를, 여러 frame의 motion에는 temporal LoRA를 따로 학습하는 dual-path(두 갈래) 구조와
            appearance-debiased temporal loss(겉모습 편향을 덜어 낸 시간 손실)를 제안했다. 이는 논문이 쓴 video diffusion backbone과 benchmark에서
            appearance와 motion의 coupling을 줄인 한 방법이며, 모든 영상 LoRA가 반드시 어댑터를 둘로 나눠야 한다는 뜻은 아니다.
          </CitationBlock>
        </div>
        <ProgressiveDetail
          title="이미지 LoRA를 영상 모델에 불러오면 motion LoRA가 될까?"
          preview="아니다. 가중치 모양(shape)이 호환돼도 겉모습 update와 움직임 update는 같은 학습 신호가 아니다."
        >
          <p>
            이미지 어댑터가 영상 backbone의 spatial layer와 호환되면 frame별 appearance prior(겉모습에 대한 사전 지식)로 다시 쓸 수는 있다. 그러나 그
            어댑터는 연속 frame의 변화나 속도를 본 적이 없으므로 motion을 학습했다고 볼 수 없다.
          </p>
          <p>
            반대로 영상 clip으로 모든 projection을 한꺼번에 학습하면 motion과 reference의 겉모습이 어댑터 하나에 얽힐 수 있다. 어댑터를 나누기, block별
            target scope(붙일 범위) 정하기, loss 설계는 이 coupling을 줄이는 서로 다른 선택지이며, validation(검증 평가)으로 구분해야 한다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="training-evaluation" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          한 장의 품질이 아니라 clip 전체와 붙인 범위를 함께 검증한다
        </h2>
        <ShortExplainer spec={TRAINING_HEAD_SHORT} />
        <FpsMotionViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            이미지 LoRA의 학습 sample은 그림과 caption(설명문)으로 시작할 수 있지만, 영상 LoRA의 sample은 clip 길이, FPS(초당 frame 수), 해상도
            bucket(크기별로 묶은 그룹), crop(잘라 낸 영역)과 conditioning(조건으로 주는) 구간까지 포함한다.
          </p>
          <p>
            같은 영상을 서로 다른 FPS로 읽으면
            모델이 보는 움직임의 속도도 달라지므로, 이 metadata(부가 정보)는 단순한 loader 옵션이 아니라 학습 대상의 정의이다.
          </p>
          <p>
            학습 전에 target module을 확정하고 학습될 parameter 목록을 저장한다. 학습 뒤에는 따로 떼어 둔(held-out) prompt에서 frame 품질,
            prompt 충실도, 대상·화풍의 fidelity(재현도)를 보고, 영상이면 여기에 시간 일관성과 motion 재현도를 따로 더한다. 첫 frame만 예쁘게 뽑아
            성공으로 판정하면 시간 경로의 실패가 가려진다.
          </p>
        </div>
        <AlgorithmBlock
          title="이미지·영상 LoRA run을 재현 가능하게 고정하는 절차"
          input={[
            "base pipeline revision과 실제 named modules",
            "image 또는 clip dataset + caption/condition metadata",
            "candidate target patterns, rank, alpha, optimizer budget",
            "held-out prompts·seeds와 image/clip evaluators",
          ]}
          steps={[
            {
              code: "inventory ← enumerate(base.named_modules)",
              note: "pattern 문자열이 실제로 match한 전체 경로(full path)와 가중치 모양을 저장한다.",
            },
            {
              code: "targets ← classify(inventory, spatial, temporal, cross_modal, text_encoder)",
              note: "이름이 아니라 원래 모델 안에서 맡은 역할로 분류한다.",
            },
            {
              code: "adapters ← attach_lora(targets, rank, alpha); freeze(base − explicit_trainables)",
              note: "학습될 parameter 수와 저장될 checkpoint key(항목 이름)를 학습 전에 검증한다.",
            },
            {
              code: "sample ← load(image_or_clip, caption, fps, frames, resolution, conditions)",
              note: "그림에는 없는 시간·조건 metadata를 영상 sample의 정체성에 포함한다.",
            },
            {
              code: "prediction, target ← run_denoising_objective(sample); update(adapters)",
              note: "reference나 첫 frame처럼 깨끗한 조건은 잡음을 섞는지, loss 대상인지를 따로 표시한다.",
            },
            {
              code: "artifact ← save(adapter_weights, target_paths, base_revision, preprocessing, metrics)",
              note: "어댑터 가중치만 저장하고 어떤 범위에서 만들어졌는지를 잃으면 재사용할 수 없다.",
            },
            {
              code: "release ← evaluate(held_out_images, held_out_clips, base_regression, cost)",
              note: "영상은 frame 지표와 시간·움직임 지표를 분리하고, 원본 clip도 함께 본다.",
            },
          ]}
          repeatUntil="target, generalization(새 입력으로의 일반화), temporal slice(시간 평가 구간)가 정한 기준을 넘고 base의 기존 능력과 비용의 회귀(나빠짐)가 허용 범위 안에 들 때까지 후보 범위를 한 축씩 바꾼다."
          output="어댑터 artifact + 정확한 원래 모델·target 목록(manifest) + 이미지·clip 평가 보고서"
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            이 절차의 핵심은 rank(저랭크 행렬의 크기)만 기록하지 않는 것이다. 같은 rank 16이라도 spatial attention의 projection 네 개에만 붙인 run과
            음성·영상·cross-modal attention 전체에 붙인 run은 parameter 수와 학습 능력이 전혀 다르다.
          </p>
          <p>
            reference와 target(만들 결과)을 한 context에 넣어 별도 어댑터 구조 없이 조건화를 배우는 방법은 다음 글인{" "}
            <Link to="/cs/ai/in-context-lora">IC-LoRA</Link>에서 이어진다. 그 글을 읽을 때도 먼저 이 글의 원래 모델과 target 범위를 확인해야
            “in-context”라는 이름이 실제로 어느 가중치를 바꾸는지 알 수 있다.
          </p>
        </div>
      </section>
      <GenerativeControlMapReturn current="scope" />
    </div>
  );
}
