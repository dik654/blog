import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import MultimodalSeriesLocator, {
  MultimodalMapReturn,
} from "./vision-language-model-architecture/shared/MultimodalSeriesLocator";
import VisionLanguageModelArchitectureViz, {
  MultimodalPathBoundary,
  VlmConnectorComparison,
} from "./vision-language-model-architecture/viz/VisionLanguageModelArchitectureViz";
import VisualInsertionPointViz from "./vision-language-model-architecture/viz/VisualInsertionPointViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import {
  PROJECTOR_HEAD_SHORT,
  TRACE_HEAD_SHORT,
} from "./vision-language-model-architecture/viz/sectionHeads.shorts";

/**
 * 한 이미지가 visual token이 되어 LLM 입력에 합류하는 경로를 추적한다.
 */
export default function VisionLanguageModelArchitectureArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          이미지를 LLM이 읽는 입력으로 바꾼다
        </h2>
        <VisionLanguageModelArchitectureViz />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            생성형 vision-language model(VLM)은 픽셀을 LLM에 곧바로 넣지 않는다. 먼저 vision
            encoder가 이미지를 patch 표현으로 바꾸고, connector가 그 표현을 언어 모델이 받을 수
            있는 형태로 옮긴 뒤에야 visual token과 text token이 같은 추론에 참여한다.
          </p>
          <p>
            224×224 이미지 속 빨간 컵을 묻는 요청 하나를 끝까지 따라가 보자. 숫자는 LLaVA가
            공개한 CLIP ViT-L/14와 Vicuna 조합을 설명하려고 고른 사례일 뿐이어서, 다른 VLM은
            입력 해상도, patch 수, connector, LLM hidden 차원이 달라질 수 있다.
          </p>
          <p>
            따라가며 물을 것은 “멀티모달 모델이 무엇인가”라는 이름이 아니라, 각 단계에서 배열의
            개수와 차원이 어떻게 바뀌고 어떤 부품이 그 변환을 맡느냐다.
          </p>
        </div>
        <ContentBoundary article="vision-language-model-architecture" />
        <MultimodalSeriesLocator current="vlm-assembly" />
      </section>

      <section id="trace" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          한 요청의 배열 모양을 끝까지 센다
        </h2>
        <ShortExplainer spec={TRACE_HEAD_SHORT} />
        <AlgorithmBlock
          title="224px 이미지와 질문이 하나의 LLM 입력이 되는 순서"
          input={[
            "image: 224×224×3",
            "question: ‘빨간 컵은 어디에 있나?’",
            "vision encoder: CLIP ViT-L/14",
            "LLM: Vicuna-13B 예시",
          ]}
          steps={[
            {
              code: "patches = split(image, 14, 14)",
              note: "224÷14=16이므로 16×16=256개의 patch가 생긴다.",
            },
            {
              code: "Z_v = vision_encoder(patches)",
              note: "각 patch가 1024차원 표현이 되어 Z_v의 모양은 256×1024다.",
            },
            {
              code: "H_v = Z_v @ W",
              note: "Projector W가 마지막 차원을 1024에서 5120으로 바꿔 256×5120 visual token이 된다.",
            },
            {
              code: "sequence = concat(H_v, embed(question))",
              note: "256개 visual token 뒤에 질문의 text token embedding을 이어 붙인다.",
            },
            {
              code: "answer = LLM(sequence)",
              note: "LLM은 이 sequence를 보며 답의 다음 token을 차례로 생성한다.",
            },
          ]}
          output="이미지 내용을 참조해 생성한 답 token sequence"
        />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            <Link to="/cs/ai/vision-transformer#patch-embedding">Vision Transformer</Link> 글에서
            만든 patch sequence가 출발점이다. Vision encoder는 256개 위치를 그대로 두고 각 위치에
            1024개의 수를 담으며, projector도 256개라는 개수는 건드리지 않고 각 위치의 마지막
            차원만 LLM hidden 차원에 맞춘다.
          </p>
          <p>
            그래서 “이미지를 token으로 바꾼다”는 말에는 두 변환이 들어 있다. Vision encoder는
            픽셀 묶음을 시각 표현으로 바꾸고, projector는 그 표현을 언어 모델의 입력 공간으로
            옮긴다. 둘 중 하나가 빠지면 그림을 보며 답하는 경로가 이어지지 않는다.
          </p>
        </div>
        <TermBreakdown
          title="전체 모델과 세 부품의 관계"
          description="이름이 비슷해도 가리키는 범위가 다르다."
          items={[
            {
              term: "Vision Encoder",
              description: "이미지를 patch 표현 sequence로 바꾸는 시각 처리 부품이다.",
              example: "CLIP ViT-L/14가 224px 이미지를 256개의 1024차원 표현으로 바꾼다.",
              boundary: "혼자서는 질문의 text token을 처리하거나 답을 생성하지 않는다.",
            },
            {
              term: "Connector",
              description: "시각 표현을 언어 모델에 연결하는 projector·cross-attention·Q-Former 같은 부품이다.",
              example: "LLaVA의 projection matrix W는 1024차원을 5120차원으로 바꾼다.",
              boundary: "차원을 맞추는 것과 의미 대응을 학습하는 것은 같은 일이 아니다.",
            },
            {
              term: "Vision-Language Model",
              description: "이미지 표현과 text token을 한 추론 안에서 함께 처리하는 전체 모델이다.",
              example: "LLaVA·Flamingo·BLIP-2는 connector 위치는 달라도 image와 text를 함께 추론한다.",
              boundary: "Image encoder와 text encoder의 embedding만 비교하는 검색 경로와 생성 경로는 구분해야 한다.",
            },
          ]}
        />
      </section>

      <section id="projector" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          투영층은 차원을 맞추고 학습은 의미를 맞춘다
        </h2>
        <ShortExplainer spec={PROJECTOR_HEAD_SHORT} />
        <ExplainedFormula
          question="256×1024인 patch 표현은 어떻게 256×5120 visual token이 될까?"
          idea="각 patch의 1024개 수에 같은 projection matrix를 적용한다. Patch 수 256은 그대로이고 마지막 차원만 바뀐다."
          formula={String.raw`H_v = Z_v W,\quad (256\times1024)(1024\times5120)=256\times5120`}
          annotatedFormula={String.raw`\underbrace{H_v}_{\text{visual token}}=\underbrace{Z_v}_{\text{256개 patch 표현}}\underbrace{W}_{\text{공유 projection 행렬}}`} mobileFormula={String.raw`\underbrace{H_v}_{\substack{\text{visual}\\[2pt]\text{token}}}=\underbrace{Z_v}_{\substack{\text{256개 patch}\\[2pt]\text{표현}}}\;\underbrace{W}_{\substack{\text{공유 projection}\\[2pt]\text{행렬}}}`}
          operations={[
            {
              expression: String.raw`Z_v\in\mathbb{R}^{256\times1024}`,
              annotation: ["Vision encoder가 만든", "256개 patch의 1024차원 표현"],
            },
            {
              expression: String.raw`W\in\mathbb{R}^{1024\times5120}`,
              annotation: ["모든 patch에 함께 적용되는", "학습 가능한 projection matrix"],
            },
            {
              expression: String.raw`H_v\in\mathbb{R}^{256\times5120}`,
              annotation: ["LLM hidden 차원과 맞춘", "256개 visual token"],
            },
          ]}
          terms={[
            {
              symbol: String.raw`Z_v`,
              name: "Patch representation",
              description: "Vision encoder가 이미지에서 만든 시각 표현이다.",
            },
            {
              symbol: "W",
              name: "Projection matrix",
              description: "시각 표현의 마지막 차원을 LLM hidden 차원으로 옮기는 parameter다.",
            },
            {
              symbol: String.raw`H_v`,
              name: "Visual token",
              description: "Text token embedding과 같은 hidden 차원을 가진 LLM 입력이다.",
            },
          ]}
          assumptions={[
            "256·1024·5120은 CLIP ViT-L/14와 Vicuna-13B 조합을 설명하기 위한 공개 설정 예이다.",
            "식은 linear projector를 나타낸다. 다른 모델은 MLP·cross-attention·query transformer를 쓸 수 있다.",
          ]}
          interpretation="행렬 곱으로 shape가 맞았다는 사실은 image의 ‘빨간 컵’ 의미가 text 표현과 맞아졌다는 증거가 아니다. LLaVA의 첫 학습 단계는 vision encoder와 LLM을 고정하고 W를 학습해 이 대응을 익힌다."
        />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            LLaVA 논문의 첫 학습 단계는 vision encoder와 LLM을 고정하고 projection matrix만
            업데이트한다. 사전학습된 두 모델 사이에서 image feature가 어느 language embedding으로
            가야 하는지를 먼저 맞추는 단계다.
          </p>
          <p>
            두 번째 instruction tuning 단계에서도 vision encoder는 고정하지만 projector와 LLM은
            함께 업데이트한다. 첫 단계가 두 표현 사이에 다리를 놓았다면, 두 번째 단계는 그 다리를
            건너 질문에 답하는 방식을 배운다.
          </p>
        </div>
      </section>

      <section id="connectors" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          모델마다 연결 부품과 삽입 위치가 다르다
        </h2>
        <VlmConnectorComparison />
        <div className="mt-8">
          <VisualInsertionPointViz />
        </div>
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            LLaVA는 visual token을 질문의 text token 앞에 이어 붙이므로 LLM 구조를 크게 바꾸지 않는다.
            Flamingo는 이와 달리 Perceiver Resampler가 visual feature를 64개로 줄이고, frozen LLM 층
            사이에 넣은 gated cross-attention이 필요할 때 그 정보를 읽는다.
          </p>
          <p>
            BLIP-2는 32개의 learnable query를 가진 Q-Former를 병목으로 둔다. Q-Former가 frozen
            image encoder의 많은 feature 중 언어 모델에 넘길 정보를 뽑고, 32개 query 출력을 projection해
            frozen LLM의 텍스트 입력 embedding 앞에 붙인다(soft visual prompt). Flamingo처럼 층 사이에서
            읽지 않고 LLaVA처럼 입력 단계에서 이어 붙이는 방식이다.
          </p>
          <p>
            세 방법은 “무엇이 가장 좋은가”보다 “어느 기존 parameter를 고정하고, 새로 학습할
            parameter를 어디에 둘 것인가”라는 설계 차이로 읽는 편이 정확하다. 논문마다 데이터,
            모델 규모, 평가 과제가 달라 구조만 보고 성능 순위를 정할 수는 없다.
          </p>
        </div>
      </section>

      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          답 생성과 후보 검색은 서로 다른 데이터 경로다
        </h2>
        <MultimodalPathBoundary />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            지금까지 따라온 경로의 출력은 답 token이다. CLIP류 검색 경로의 출력은 이와 달리 query와
            후보 image 사이의 similarity와 순위다. 검색 결과를 생성형 VLM에 다시 넣어 답을
            만들 수는 있지만, 그때도 검색과 생성은 서로 다른 두 단계다.
          </p>
          <p>
            다음 글에서는 같은 “빨간 컵” 요청으로 text query와 후보 이미지 세 장의 similarity를
            직접 계산한다. 가장 가까운 이미지를 고른 다음에야, 그 이미지 안에서 컵의 위치를
            찾는 grounding으로 넘어간다.
          </p>
          <p>
            <Link to="/cs/ai/multimodal-retrieval-and-visual-grounding#overview">
              검색과 grounding 경로를 계속 따라가기
            </Link>
          </p>
        </div>
      </section>

      <section id="sources" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          세 연결 방식의 원문 근거
        </h2>
        <div id="paper-llava" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Liu, Li, Wu, Lee · Visual Instruction Tuning (NeurIPS 2023)"
            citeKey={1}
            href="https://arxiv.org/abs/2304.08485"
          >
            CLIP ViT-L/14가 만든 grid feature를 trainable projection matrix로 language embedding
            차원에 맞춘 뒤 Vicuna와 연결한다. 첫 단계에서는 vision encoder와 LLM을 고정하고
            projection만 학습하며, 두 번째 단계에서는 projection과 LLM을 함께 조정한다.
          </CitationBlock>
        </div>
        <div id="paper-flamingo" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Alayrac et al. · Flamingo: a Visual Language Model for Few-Shot Learning (NeurIPS 2022)"
            citeKey={2}
            href="https://arxiv.org/abs/2204.14198"
          >
            Perceiver Resampler로 image·video feature를 고정된 64개 visual token으로 줄이고,
            frozen LLM 층 사이에 gated cross-attention을 삽입해 이미지 정보를 참조한다.
          </CitationBlock>
        </div>
        <div id="paper-blip2" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Li, Li, Savarese, Hoi · BLIP-2 (ICML 2023)"
            citeKey={3}
            href="https://arxiv.org/abs/2301.12597"
          >
            Frozen image encoder와 frozen LLM 사이에 32개의 learnable query를 쓰는 Q-Former를 두고,
            표현 학습과 vision-to-language 생성 학습을 두 단계로 나눈다.
          </CitationBlock>
        </div>
        <MultimodalMapReturn current="vlm-assembly" />
      </section>
    </div>
  );
}
