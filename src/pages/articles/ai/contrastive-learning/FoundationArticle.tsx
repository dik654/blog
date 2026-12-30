import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ContrastivePathLocator, { ContrastiveMapReturn } from "./ContrastivePathLocator";
import {
  PairContractViz,
  PairMeaningOverviewViz,
  ProjectionHandoffViz,
} from "./viz/ModernContrastiveViz";
import UnitNormalizeGeometryViz from "./viz/UnitNormalizeGeometryViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RELEASE_SHORT } from "./viz/release.shorts";
import { RETURN_SHORT } from "./viz/return.shorts";

const PAIR_RECEIPT_CODE = `type PairRelation = "positive" | "negative" | "unknown";

type PairReceipt = {
  // 어떤 두 sample을 비교했는지 고정합니다.
  leftSampleId: string;
  rightSampleId: string;

  // 학습에 넣을 관계와 그 판단 근거를 분리합니다.
  relation: PairRelation;
  relationSource: "same-sku" | "human-review" | "unverified";

  // 무엇을 보존하려는지와 어떤 변환을 썼는지 기록합니다.
  target: "product-identity";
  transformationRevision: "color-v3";
};`;

export default function ContrastiveLearningFoundationArticle() {
  return (
    <div className="space-y-10 sm:space-y-12">
      <section
        id="overview"
        data-teach-level="1"
        data-assumed-case="sku-42-product-search-pairs"
        className="scroll-mt-20"
      >
        <h2 className="mb-5 text-2xl font-bold">
          두 사진을 당기기 전에 정할 것, 무엇이 같다는 뜻인가
        </h2>

        <PairMeaningOverviewViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            상품 검색 모델에 <code>SKU-42</code>의 정면 사진을 넣는다고 해 보자. 같은 상품을 밝게 찍은 crop은 가까워져야 하고, 다른 상품인
            <code> SKU-77</code>은 멀어져야 한다. 중복 상품인지 확인되지 않은 판매자 사진은 어느 쪽인지 아직 알 수 없다.
          </p>
          <p>
            대조 학습은 이 세 관계를 vector 사이의 거리로 옮기는데, 모델은 파일 이름만 보고는 관계를 알지 못한다. 그래서 가장 먼저 설계할 것은 loss 이름이 아니라, 지금 업무에서 무엇을 같게 남기고 무엇을 가려낼지다.
          </p>
        </div>

        <TermBreakdown
          title="이 글에서 구분할 세 관계"
          items={[
            {
              term: "Positive pair",
              description: "지금 업무에서 남겨야 할 뜻이 같아, 가까워지게 할 sample 두 개다.",
              example: "같은 SKU의 원본과 밝은 crop.",
            },
            {
              term: "Negative pair",
              description: "지금 업무에서 반드시 가려내야 해서 멀어지게 할 sample 두 개다.",
              example: "서로 다른 SKU.",
            },
            {
              term: "Unknown pair",
              description: "같다고도 다르다고도 할 근거가 모자라 학습 신호에서 빼는 관계다.",
              example: "중복 등록인지 확인되지 않은 판매자 사진.",
              boundary: "record가 다르다는 이유만으로 negative를 만들지 않는다.",
            },
          ]}
        />
        <ContentBoundary article="contrastive-learning" />
        <ContrastivePathLocator current="pair-contract" />
      </section>

      <section id="pair-contract" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          Positive는 파일의 속성이 아니라 업무상 관계
        </h2>

        <PairContractViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            색 변화가 같아도 상품 식별에서는 무시해도 되지만, 피부 병변 분류에서는 진단 단서를 지울 수 있다. 어떤 변화를 positive transformation으로 정하면 모델에는 “이 변화는 구분하지 말라”는 불변성 가정이 들어간다. augmentation 이름만 저장해서는 어떤 가정을 학습했는지 되짚을 길이 없는 것도 그래서다.
          </p>
          <p>
            Pair 기록에는 sample ID 두 개와 relation, 판단 근거, target, transformation revision을 함께 남긴다. Unknown이라는 칸을 두면 불확실한 후보가 강한 negative 신호로 바뀌는 일을 막을 수 있다.
          </p>
        </div>

        <div className="not-prose my-7 border-y border-border py-4">
          <p className="mb-3 text-xs font-bold text-muted-foreground">
            관계 판단을 다시 확인하기 위한 TypeScript 기록 예시
          </p>
          <pre className="overflow-x-auto bg-muted/25 p-4 text-[12px] leading-6">
            <code>{PAIR_RECEIPT_CODE}</code>
          </pre>
        </div>
      </section>

      <section id="projection" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          Encoder의 h와 loss가 견주는 z는 따로
        </h2>

        <ProjectionHandoffViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            같은 encoder <code>fθ</code>가 두 view를 <code>h</code>로 바꾼다.
            <code> h</code>는 분류나 검색에서 다시 쓸 표현이고, Projection head
            <code> gφ</code>는 이를 contrastive loss가 직접 비교할 공간의
            <code> z̃</code>로 옮긴다. 끝으로 L2 norm으로 나누면 길이가 1인
            <code> z</code>가 나오는 셈이다.
          </p>
        </div>

        <UnitNormalizeGeometryViz />

        <CalculationWalkthrough
          title="Projection을 unit vector로 바꾸는 계산"
          question="z̃=(3,4)는 어떻게 z=(0.6,0.8)이 되고, r=(1,0)과 cosine 0.6을 만들까?"
          scope="두 차원짜리 설명용 projection만 셈한다. 실제 모델 품질이나 학습 결과를 뜻하지는 않는다."
          steps={[
            {
              label: "L2 norm",
              expression: "√(3² + 4²)",
              result: "5",
              reason: "두 성분의 제곱을 더해 제곱근을 구하면 vector 길이다.",
            },
            {
              label: "Normalization",
              expression: "(3/5, 4/5)",
              result: "z = (0.6, 0.8)",
              reason: "성분을 자기 길이로 나누면 방향은 남고 길이는 1이 된다.",
            },
            {
              label: "Cosine similarity",
              expression: "0.6×1 + 0.8×0",
              result: "0.6",
              reason: "unit vector 둘의 대응 성분을 곱해 더한 값이 곧 방향의 cosine이다.",
            },
          ]}
          conclusion="이 예시에서는 z̃의 길이 5가 사라지고, reference 방향과 얼마나 맞는지를 뜻하는 0.6만 비교에 남는다."
          caveats={[
            "영벡터는 정규화할 수 없으니 구현에는 오류 처리나 epsilon 정책이 있어야 한다.",
            "h와 z 가운데 무엇을 배포할지는 학습 방법이 정한 계약이어서, 이름을 섞어 저장하면 다시 만들 수 없다.",
          ]}
        />

        <div id="paper-simclr-handoff" className="not-prose mt-8 scroll-mt-24">
          <CitationBlock
            type="paper"
            citeKey={1}
            source="Chen et al. — A Simple Framework for Contrastive Learning of Visual Representations"
            href="https://proceedings.mlr.press/v119/chen20j.html"
          >
            SimCLR은 두 augmentation view를 같은 encoder에 넣고, representation
            <code> h</code>를 projection head로 <code>z</code>에 옮긴 뒤 contrastive loss를 건다. 논문의 linear evaluation에서는 학습이 끝나면 projection head를 버리고 <code>h</code>를 쓴다. 이 결과는 논문의 ImageNet·ResNet·학습 설정 범위 안의 이야기다.
          </CitationBlock>
        </div>
      </section>

      <section id="release" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          다음 objective는 관계 형식을 정한 뒤에
        </h2>
        <ShortExplainer spec={RELEASE_SHORT} />

        <div className="not-prose my-7 grid gap-px bg-border p-px sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-stretch">
          <div className="bg-background px-4 py-4">
            <span className="text-[10px] font-bold text-primary">AUGMENTATION PAIR</span>
            <strong className="mt-2 block break-keep text-sm leading-6">한 원본에서 두 view</strong>
            <span className="mt-2 block text-xs leading-5 text-muted-foreground">다음 · SimCLR과 NT-Xent</span>
          </div>
          <span className="hidden items-center text-muted-foreground sm:flex" aria-hidden="true">·</span>
          <div className="bg-background px-4 py-4">
            <span className="text-[10px] font-bold text-primary">RELATIVE TRIPLET</span>
            <strong className="mt-2 block break-keep text-sm leading-6">Anchor·positive·negative</strong>
            <span className="mt-2 block text-xs leading-5 text-muted-foreground">다음 · Margin과 mining</span>
          </div>
          <span className="hidden items-center text-muted-foreground sm:flex" aria-hidden="true">·</span>
          <div className="bg-background px-4 py-4">
            <span className="text-[10px] font-bold text-primary">CLASS LABEL</span>
            <strong className="mt-2 block break-keep text-sm leading-6">한 anchor의 여러 positive</strong>
            <span className="mt-2 block text-xs leading-5 text-muted-foreground">다음 · Supervised contrastive</span>
          </div>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Pair 관계가 맞는지 보지도 않고 loss만 바꾸면 틀린 뜻을 더 정교하게 배울 뿐이다. 색 변화가 target을 망가뜨리는 반례, hidden positive, projection head를 잘못 배포한 경우부터 확인하고 나서 관계 형식에 맞는 다음 글로 넘어가자.
          </p>
        </div>

        <div id="paper-alignment-uniformity" className="not-prose mt-8 scroll-mt-24">
          <CitationBlock
            type="paper"
            citeKey={2}
            source="Wang & Isola — Understanding Contrastive Representation Learning through Alignment and Uniformity"
            href="https://proceedings.mlr.press/v119/wang20k.html"
          >
            이 논문은 positive pair가 가까워지는 alignment와, normalized representation이 unit hypersphere에 퍼지는 uniformity를 갈라서 분석한다. 어떤 pair나 augmentation이 업무상 옳은지까지 대신 판단해 주지는 않는다.
          </CitationBlock>
        </div>
      </section>

      <section id="return-map" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">사진의 관계와 변환 조건, 표현을 어떻게 기록할까?</h2>
        <ShortExplainer spec={RETURN_SHORT} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          {[
            ["관계", "positive · negative · unknown", "업무상 의미와 근거"],
            ["불변성", "target · transformation revision", "반례로 보존 여부 확인"],
            ["표현", "x → h → z̃ → z", "인코더 출력 h와 손실 계산에 쓰는 z 구분"],
          ].map(([label, path, result]) => (
            <div key={label} className="min-w-0 bg-background px-4 py-4">
              <span className="text-[10px] font-bold text-primary">{label}</span>
              <strong className="mt-2 block break-keep text-sm leading-6">{result}</strong>
              <code className="mt-3 block break-words font-mono text-[10px] leading-5 text-muted-foreground">{path}</code>
            </div>
          ))}
        </div>
        <ContrastiveMapReturn current="pair-contract" />
      </section>
    </div>
  );
}
