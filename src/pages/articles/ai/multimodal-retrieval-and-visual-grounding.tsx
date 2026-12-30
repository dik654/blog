import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import MultimodalSeriesLocator, {
  MultimodalMapReturn,
} from "./vision-language-model-architecture/shared/MultimodalSeriesLocator";
import MultimodalRetrievalAndVisualGroundingViz, {
  DocumentRetrievalPathComparison,
  GroundingPrimitiveComparison,
} from "./multimodal-retrieval-and-visual-grounding/viz/MultimodalRetrievalAndVisualGroundingViz";
import CosinePlaneViz from "./multimodal-retrieval-and-visual-grounding/viz/CosinePlaneViz";
import ClipBatchMatrixViz from "./multimodal-retrieval-and-visual-grounding/viz/ClipBatchMatrixViz";
import MaxSimViz from "./multimodal-retrieval-and-visual-grounding/viz/MaxSimViz";
import LocationBinViz from "./multimodal-retrieval-and-visual-grounding/viz/LocationBinViz";
import CropZoomLoopViz from "./multimodal-retrieval-and-visual-grounding/viz/CropZoomLoopViz";
import { MMR_EVIDENCE_SHORT } from "./multimodal-retrieval-and-visual-grounding/viz/sections.shorts";

/**
 * Text query로 이미지를 고른 뒤, 선택된 이미지 안의 위치를 찾는 경로를 따라갑니다.
 */
export default function MultimodalRetrievalAndVisualGroundingArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          어느 이미지인지 먼저, 이미지의 어디인지는 그다음
        </h2>
        <MultimodalRetrievalAndVisualGroundingViz />
        <MultimodalSeriesLocator current="retrieval-grounding" />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            “빨간 컵”이라는 text query가 들어오면 retrieval은 후보 이미지 중 의미가 가장 가까운 한 장을 고른다. 그렇게 고른 이미지 안에서 빨간 컵의 좌표나 영역을 찾는 일은 grounding의 몫이다. 같은 요청에 이어서 쓸 수 있어도 둘은 출력과 책임이 다른 계산이다.
          </p>
          <p>
            Retrieval의 결과는 image ID와 similarity여서, 이 시점에는 컵의 위치를 모른다. Grounding의 결과는 bounding box·point·segmentation mask인데, 여기서는 어느 후보를 고를지 비교하지 않는다.
          </p>
          <p>
            먼저 분명히 해 둘 경계가 하나 더 있다. 앞 글의 생성형 VLM은 visual token을 LLM에 넣어 답을 생성하지만, 이 글의 CLIP류 retrieval은 image encoder와 text encoder의 embedding을 비교해 후보 순위를 만든다. 두 경로는 서로 조합할 수 있어도 같은 파이프라인의 앞뒤 부품은 아니다.
          </p>
        </div>
        <ContentBoundary article="multimodal-retrieval-and-visual-grounding" />
      </section>

      <section id="similarity" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          코사인 유사도로 후보 세 장의 순서를 정한다
        </h2>
        <CosinePlaneViz />
        <ExplainedFormula
          question="q=(1,0)인 query와 후보 A=(0.8,0.6)의 cosine similarity는 얼마일까?"
          idea="두 벡터를 길이 1로 정규화했다고 가정하면 cosine similarity는 내적과 같다. 같은 계산을 B와 C에도 반복한 뒤 가장 큰 점수를 고르면 된다."
          formula={String.raw`\cos(q,A)=\frac{q\cdot A}{\lVert q\rVert\lVert A\rVert}=1\times0.8+0\times0.6=0.8`}
          annotatedFormula={String.raw`\cos(\underbrace{q}_{(1,0)},\underbrace{A}_{(0.8,0.6)})=\underbrace{0.8}_{\text{세 후보 중 가장 큼}}`}
          mobileFormula={String.raw`\begin{gathered}\cos(\underbrace{q}_{(1,0)},\underbrace{A}_{(0.8,0.6)})=\underbrace{0.8}_{\substack{\text{세 후보 중}\\[2pt]\text{가장 큼}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\lVert q\rVert=\lVert A\rVert=1`,
              annotation: ["비교 전에 두 embedding을", "길이 1로 정규화한 가정"],
            },
            {
              expression: String.raw`q\cdot A=0.8`,
              annotation: ["같은 방향 성분을 곱해 더한", "query와 후보 A의 내적"],
            },
            {
              expression: String.raw`q\cdot B=0,\ q\cdot C=-0.6`,
              annotation: ["후보 B·C에도 같은 계산을 적용한", "비교 점수"],
            },
          ]}
          terms={[
            {
              symbol: "q",
              name: "Text embedding",
              description: "Text encoder가 ‘빨간 컵’을 바꾼 query 벡터다.",
            },
            {
              symbol: "A, B, C",
              name: "Image embedding",
              description: "Image encoder가 후보 이미지 세 장을 바꾼 벡터다.",
            },
            {
              symbol: String.raw`\cos(q,A)`,
              name: "Cosine similarity",
              description: "두 벡터의 방향이 얼마나 가까운지를 −1부터 1 사이로 나타낸 값이다.",
            },
          ]}
          assumptions={[
            "q=(1,0), A=(0.8,0.6), B=(0,1), C=(−0.6,0.8)은 계산을 눈으로 확인하기 위한 교육용 가정이다.",
            "네 벡터는 모두 길이 1이다. 실제 retrieval embedding은 보통 수백 차원 이상이다.",
          ]}
          interpretation="A의 0.8이 가장 크므로 retrieval은 A를 top-1으로 선택한다. 이 결론은 ‘A 안에서 컵이 어디에 있다’는 뜻이 아니라, 세 후보 중 query와 가장 가까운 이미지라는 뜻이다."
        />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            CLIP은 image encoder와 text encoder를 따로 두고 두 출력을 같은 embedding 공간으로 projection한다. 학습에서는 batch 안의 실제 image-text 짝을 가깝게 당기고, 짝이 아닌 조합은 멀어지게 만든다.
          </p>
        </div>
        <ClipBatchMatrixViz />
        <AlgorithmBlock
          title="CLIP이 같은 batch에서 진짜 짝을 찾도록 학습하는 순서"
          input={[
            "N개의 image-text 짝",
            "image encoder와 text encoder",
            "학습 가능한 temperature",
          ]}
          steps={[
            {
              code: "V = normalize(image_encoder(images))",
              note: "N개 image를 길이 1인 embedding으로 바꾼다.",
            },
            {
              code: "T = normalize(text_encoder(texts))",
              note: "짝을 이루는 N개 text를 같은 차원의 embedding으로 바꾼다.",
            },
            {
              code: "logits = V @ T.T / temperature",
              note: "N×N 조합 전체의 similarity를 계산한다. 실제 짝은 대각선뿐이다.",
            },
            {
              code: "loss = mean(CE(logits), CE(logits.T))",
              note: "Image→text와 text→image 두 방향에서 대각선 짝의 확률을 높인다.",
            },
          ]}
          output="Text와 image가 같은 공간에서 서로의 진짜 짝을 높은 점수로 찾는 두 encoder"
        />
        <TermBreakdown
          title="공간·검색·생성 구분하기"
          description="같은 embedding을 쓰더라도 단계마다 출력은 다르다."
          items={[
            {
              term: "Multimodal Embedding",
              description: "Image와 text를 비교할 수 있도록 같은 차원과 거리 규칙을 쓰는 표현이다.",
              example: "CLIP의 image embedding과 text embedding을 cosine similarity로 비교한다.",
              boundary: "같은 공간에 있다는 사실만으로 모든 인간 의미가 정확히 정렬됐다고 볼 수는 없다.",
            },
            {
              term: "Cross-Modal Retrieval",
              description: "Text로 image를 찾는 것처럼 query와 후보의 modality가 다른 검색을 말한다.",
              example: "‘빨간 컵’ text query로 후보 이미지 A를 선택한다.",
              boundary: "검색 결과는 후보와 점수이며 답 문장이나 대상 좌표가 아니다.",
            },
            {
              term: "Multimodal RAG",
              description: "검색한 image·표·스크린샷을 생성 모델의 evidence로 다시 넣는 구성이다.",
              example: "A를 검색한 뒤 생성형 VLM에 질문과 함께 넣어 설명을 만든다.",
              boundary: "검색과 generation의 context budget·citation 책임을 하나로 뭉뚱그리면 안 된다.",
            },
          ]}
        />
      </section>

      <section id="document-retrieval" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          문서 검색, 페이지를 표현하는 경로부터 갈린다
        </h2>
        <DocumentRetrievalPathComparison />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            OCR 중심 경로는 layout 분석, 문자 인식, 필요하면 caption 생성을 거쳐 페이지를 text로 바꾼다. 이렇게 하면 검색 결과를 사람이 읽고 인용하기는 쉽지만, 표의 배치나 그림처럼 text만으로 옮기기 어려운 정보가 중간에 줄어들 수 있다.
          </p>
        </div>
        <MaxSimViz />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            ColPali는 문서 페이지 이미지를 PaliGemma에 넣어 patch마다 128차원 벡터를 만든다. Query token마다 가장 잘 맞는 page patch를 고르는 MaxSim 점수를 더해 페이지 순위를 정하는데, 하나의 page vector로 압축하지 않기 때문에 어느 query token이 어느 시각 영역과 맞았는지 더 세밀하게 비교할 수 있다.
          </p>
          <p>
            논문은 저자들이 구성한 OCR·layout·captioning 경로와 비교해 페이지당 index 처리 시간이 7.22초에서 0.39초로 줄고, ViDoRe의 평균 nDCG@5가 67.0에서 81.3으로 높아졌다고 보고한다. 이 값은 해당 모델·하드웨어·benchmark 조건의 자기보고 결과이며, 모든 OCR 구현과 모든 문서에서 같은 차이가 난다는 뜻은 아니다.
          </p>
          <p>
            OCR을 쓰지 않는다는 말도 “문자 정보를 보지 않는다”는 뜻은 아니다. VLM이 페이지 이미지를 보며 문자와 배치를 함께 표현하되, 별도 OCR 결과를 중간 산출물로 만들지 않는 경로라는 뜻이다.
          </p>
        </div>
      </section>

      <section id="grounding" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          선택한 이미지 안의 위치를 나타내는 세 가지 형태
        </h2>
        <GroundingPrimitiveComparison />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            Bounding box는 좌상단과 우하단 좌표 네 개로 대상을 감싸는데, 대략적인 범위는 알 수 있어도 사각형 안의 배경까지 함께 들어온다. Point는 좌표 두 개만 내므로 클릭할 지점처럼 한 위치면 충분한 작업에 맞지만 대상의 크기는 표현하지 못한다.
          </p>
          <p>
            Segmentation mask는 각 pixel이 대상에 속하는지를 표시한다. 컵의 윤곽까지 남기는 대신 해상도에 비례해 출력과 계산이 커지므로, 정밀하다는 이유만으로 모든 작업에 mask가 필요한 것은 아니다.
          </p>
        </div>
        <LocationBinViz />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            Kosmos-2는 224px 이미지를 가로와 세로 각각 32개 bin으로 나누고, bounding box 좌표를 32×32=1,024개의 location token으로 양자화해 text sequence 안에 넣는다. 덕분에 언어 생성과 위치 출력을 한 vocabulary에서 다루게 되지만, bin보다 세밀한 위치는 표현하지 못한다.
          </p>
        </div>
      </section>

      <section id="vision-loop" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          작은 영역은 찾고, 자르고, 다시 읽는다
        </h2>
        <CropZoomLoopViz />
        <AlgorithmBlock
          title="Grounding 결과를 다음 판단에 되먹이는 순서"
          input={[
            "원본 image와 질문",
            "bbox·point·mask 중 하나를 내는 grounding 모델",
            "충분한 근거인지 판단하는 종료 조건",
          ]}
          steps={[
            {
              code: "region = ground(image, question)",
              note: "질문과 관련된 영역부터 찾는다.",
            },
            {
              code: "crop = crop_and_zoom(image, region)",
              note: "찾은 영역만 잘라 확대해 작은 문자나 겹친 대상을 더 크게 본다.",
            },
            {
              code: "answer, confidence = read(crop, question)",
              note: "확대된 영역으로 다시 답하고 근거가 충분한지 확인한다.",
            },
          ]}
          output="종료 조건을 만족한 답, 또는 다음에 더 좁혀 볼 영역"
          repeatUntil="확신도가 기준을 넘거나 더 좁힐 영역이 없을 때까지"
        />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            예를 들어 “표 3행의 값은?”이라는 질문은 전체 페이지를 한 번에 볼 때 글자가 너무 작을 수 있다. 표 영역을 먼저 찾아 그 부분만 확대해 다시 읽으면, 같은 pixel 수를 중요한 영역에 더 많이 쓰게 된다.
          </p>
          <p>
            이 반복에는 종료 조건이 필요하다. 새 영역이 이전보다 작아지지 않거나, confidence가 더는 오르지 않거나, 최대 반복 횟수에 도달하면 멈춰야 한다. 그렇지 않으면 같은 영역을 계속 자르며 비용만 늘어난다.
          </p>
        </div>
      </section>

      <section id="retrieval-evidence" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          검색·문서 표현·위치 출력의 원문 근거
        </h2>
        <ShortExplainer spec={MMR_EVIDENCE_SHORT} />
        <div id="paper-clip" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Radford et al. · Learning Transferable Visual Models From Natural Language Supervision / CLIP (ICML 2021)"
            citeKey={1}
            href="https://arxiv.org/abs/2103.00020"
          >
            4억 개 image-text 쌍으로 별도의 image encoder와 text encoder를 대조학습한다. 두 embedding의 cosine similarity를 temperature로 조절하고, batch 안의 실제 짝은 양방향 cross-entropy로 맞춘다.
          </CitationBlock>
        </div>
        <div id="paper-colpali" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Faysse et al. · ColPali: Efficient Document Retrieval with Vision Language Models (ICLR 2025)"
            citeKey={2}
            href="https://arxiv.org/abs/2407.01449"
          >
            문서 페이지 이미지를 patch 단위 multi-vector로 직접 표현하고 query token과 page patch의
            late interaction으로 검색하는 ColPali와 ViDoRe benchmark를 제안한 논문이다.
          </CitationBlock>
        </div>
        <div id="paper-kosmos2" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Peng et al. · Kosmos-2: Grounding Multimodal Large Language Models to the World (ICLR 2024)"
            citeKey={3}
            href="https://arxiv.org/abs/2306.14824"
          >
            Referring expression과 bounding box를 연결하고, 위치를 location token sequence로 나타내
            language generation과 visual grounding을 한 모델에서 다룬다.
          </CitationBlock>
        </div>
        <p className="prose prose-neutral max-w-none dark:prose-invert">
          생성형 VLM의 visual token 경로는{" "}
          <Link to="/cs/ai/vision-language-model-architecture#overview">VLM 조립</Link> 글을,
          text-only retrieval의 index와 근사 최근접 탐색은{" "}
          <Link to="/cs/ai/vector-search-and-ann-indexes#dense-retrieval-embedding-space">
            벡터 검색
          </Link>{" "}
          글에서 이어 볼 수 있다.
        </p>
        <MultimodalMapReturn current="retrieval-grounding" />
      </section>
    </div>
  );
}
