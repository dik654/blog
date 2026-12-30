import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import { VisionTaskViz } from "../cnn/viz/ModernCnnViz";
import {
  VisionFoundationLocator,
  VisionMapReturn,
} from "../shared/VisionFoundationLocator";
import ShortExplainer from "@/components/viz/ShortExplainer";
import StrideGridViz from "./viz/StrideGridViz";
import { SHAPES_HEAD_SHORT, RELEASE_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function VisionTaskArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          이미지에서 어떤 답을 구하느냐에 따라 보존할 공간 정보가 달라진다
        </h2>
        <VisionTaskViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            사진 전체에 이름 하나를 붙이는 classification과 모든 pixel에 label을 붙이는 segmentation은 같은 feature를 요구하지 않는다. 먼저
            prediction unit과 output tensor를 정하고, 그 답을 만들 수 있도록 backbone의 output stride·receptive
            field·boundary detail을 고른다.
          </p>
        </div>
        <p className="font-semibold">아래 세 가지를 먼저 예측해 보자.</p>
        <ol className="list-decimal space-y-2 pl-6"><li>이미지를 분류할 때는 공간 축을 모아 한 이미지에 클래스별로 점수를 하나씩 낼까?</li><li>영상을 분할할 때는 출력 격자의 각 위치에 클래스별 점수를 남겨야 할까?</li><li>백본에서 작은 물체의 경계가 사라져도 출력 헤드의 이름을 분할로 바꾸면 원래 경계가 자동으로 복원될까?</li></ol>
        <p>답은 <strong>예, 예, 아니요</strong>이다. 무엇을 한 단위로 예측할지, 어느 좌표축을 보존할지 먼저 정한다.</p>
        <ContentBoundary article="vision-task-spatial-contracts" />
        <TermBreakdown
          title="Task별 답의 단위"
          items={[
            {
              term: "Classification",
              description: "이미지 한 장마다 클래스별 확률 분포를 하나씩 낸다.",
            },
            {
              term: "Detection",
              description: "Object마다 class와 box 좌표를 낸다.",
            },
            {
              term: "Segmentation",
              description: "Pixel마다 class 또는 mask membership을 낸다.",
            },
            {
              term: "Restoration",
              description:
                "Output image의 color·texture·geometry를 원 좌표에 맞춰 복원한다.",
            },
          ]}
        />
        <VisionFoundationLocator
          current="tasks"
          question="분류·탐지·분할은 같은 이미지에서 무엇을 하나의 답으로 볼까?"
          fixture="특징 텐서 하나로 이미지별 범주, 물체별 상자, 픽셀별 마스크를 예측할 때 출력의 축이 어떻게 달라지는지 비교한다."
          parentHref="/cs/ai/cnn-receptive-fields"
          parentLabel="CNN의 연결 범위와 공간 해상도"
        />
      </section>
      <section id="output-shapes" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          예측할 단위를 고르면 출력 헤드의 축이 정해진다
        </h2>
        <ShortExplainer spec={SHAPES_HEAD_SHORT} />
        <ExplainedFormula
          question="같은 특징 텐서를 쓰더라도 과제에 따라 출력 모양이 어떻게 달라질까?"
          idea={
            <p>
              분류에서는 공간 축을 모아 이미지마다 클래스별 점수를 낸다. 탐지에서는 물체 후보 K개에 각각
              클래스별 점수와 상자 좌표 네 개를 붙인다. 분할에서는 출력 격자의 각 위치에 클래스별 점수를 남긴다.
            </p>
          }
          formula={String.raw`F\in\mathbb R^{B\times C\times H\times W}\longrightarrow Y_{task}`}
          annotatedFormula={String.raw`\begin{aligned}Y_{cls}&\in\underbrace{\mathbb R^{B\times C_{cls}}}_{\text{이미지마다 클래스별 점수}}\\Y_{det}&\in\underbrace{\mathbb R^{B\times K\times(C_{cls}+4)}}_{\text{후보별 점수와 상자 좌표}}\\Y_{seg}&\in\underbrace{\mathbb R^{B\times C_{cls}\times H_o\times W_o}}_{\text{출력 픽셀마다 클래스별 점수}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`B\times C_{cls}`,
              annotation: [
                "spatial feature를 집계해",
                "image-level class axis만 남김",
              ],
            },
            {
              expression: String.raw`B\times K\times(C_{cls}+4)`,
              annotation: ["물체 후보마다", "클래스별 점수와 상자 좌표 네 개를 결합"],
            },
            {
              expression: String.raw`B\times C_{cls}\times H_o\times W_o`,
              annotation: [
                "output spatial grid를 유지해",
                "pixel별 class score 생성",
              ],
            },
          ]}
          terms={[
            {
              symbol: "B",
              name: "Batch",
              description: "동시에 처리하는 이미지 수다.",
            },
            {
              symbol: "C_{cls}",
              name: "클래스 수",
              description: "분류에서는 이미지 한 장에 이 수만큼 점수가 나온다.",
            },
            {
              symbol: "K",
              name: "Object slots",
              description:
                "Detection head가 보존하거나 선택한 candidate 수이다.",
            },
            {
              symbol: "H_o,W_o",
              name: "Output grid",
              description:
                "Segmentation label과 대응할 spatial resolution이다.",
            },
          ]}
          assumptions={[
            "구현별 anchor·query·mask representation은 다를 수 있다.",
            "Output shape만으로 label geometry와 metric이 완성되지는 않는다.",
          ]}
          interpretation="Task head는 이름이 아니라 prediction unit과 output coordinate contract로 고른다."
        />
      </section>
      <section id="preservation" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          해상도를 줄일 때 지워진 작은 물체와 경계는 출력 헤드만으로 복원하기 어렵다
        </h2>
        <StrideGridViz />
        <TermBreakdown
          title="보존해야 할 spatial evidence"
          items={[
            {
              term: "Output stride",
              description:
                "한 feature cell이 input에서 몇 pixel 간격인지 나타낸다.",
            },
            {
              term: "Multi-scale feature",
              description:
                "작은 object의 detail과 큰 object의 context를 서로 다른 resolution에서 보존한다.",
            },
            {
              term: "Skip path",
              description:
                "Encoder의 높은 resolution feature를 decoder에 직접 전달한다.",
            },
            {
              term: "Coordinate receipt",
              description:
                "Resize·crop·padding·augmentation과 label 변환을 같은 frame으로 기록한다.",
            },
          ]}
        />
      </section>
      <section id="release" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          위치까지 예측하는 모델을 출시하려면 분류 정확도 외에 무엇을 확인해야 할까?
        </h2>
        <ShortExplainer spec={RELEASE_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Detection은 object size별 AP와 box error를, segmentation은 IoU와
            boundary slice를, restoration은 distortion·perceptual metric과 failure
            image를 본다. Input resolution·latency·activation
            memory·pretraining·head budget을 맞춘 paired evaluation을 마친 뒤에야
            backbone을 채택한다.
          </p>
        </div>
        <div id="paper-fcn" className="not-prose mt-8">
          <CitationBlock
            source="Long et al. — Fully Convolutional Networks"
            citeKey={1}
            type="paper"
            href="https://arxiv.org/abs/1411.4038"
          >
            Classification network의 coarse semantic feature를 dense
            prediction으로 바꾸고 skip architecture로 detail을 결합한다. 모든
            modern segmentation head나 다른 task의 metric을 대신 규정하지는
            않는다.
          </CitationBlock>
        </div>
        <VisionMapReturn
          title="과제의 이름보다 먼저 예측 단위와 출력 좌표를 정해야 한다."
          detail="분류는 공간축을 모을 수 있지만 탐지와 분할은 위치를 보존해야 한다. 이 계약은 다음 글에서 이름이나 예시로 지정한 개념을 실제 mask로 찾는 출발점이 된다."
          nextHref="/cs/ai/sam3-promptable-concept-segmentation"
          nextLabel="이름으로 지정한 개념을 mask로 찾기"
        />
      </section>
    </div>
  );
}
