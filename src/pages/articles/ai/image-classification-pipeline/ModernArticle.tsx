import ShortExplainer from "@/components/viz/ShortExplainer";
import { IC_IDENTITY, IC_RELEASE } from "./viz/section-flows.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import ImageClassificationPathLocator, {
  ImageClassificationMapReturn,
} from "./ImageClassificationPathLocator";
import {
  BaselineReceiptViz,
  ImageIdentityViz,
} from "./viz/ImageDataBoundaryViz";
import PairedReleaseViz from "./viz/PairedReleaseViz";

export default function ImageClassificationDataBoundaryArticle() {
  return (
    <div className="space-y-16">
      <ImageClassificationPathLocator current="data-boundary" />

      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          파일이 네 장이라고 실제 대상도 네 개인 것은 아니다
        </h2>
        <ImageIdentityViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            검증 자료는 서비스가 출시된 뒤 처음 마주칠 대상을 흉내 내야 한다. 새 상품을 분류하는 서비스라면 상품 하나가 평가 단위다. 같은 상품을 연속 촬영하거나 원본 하나에서 crop을 여러 장 만들어도 평가 단위는 늘지 않는다.
          </p>
          <p>
            파일부터 무작위로 나누면 같은 상품의 질감·배경·촬영 흔적이 학습 자료와 검증 자료 양쪽에 남을 수 있다. 모델이 상품 종류의 규칙 대신 product-17 자체를 외워도 검증 점수는 올라간다. 그래서 모델 구조를 고르기 전에 파일의 출처와 identity key부터 고정한다.
          </p>
        </div>
        <TermBreakdown
          title="그림에서 사용한 네 이름"
          items={[
            {
              term: "원본 대상",
              description:
                "촬영과 파생 파일 생성의 출발점이 된 실제 사람·상품·문서.",
            },
            {
              term: "파생 이미지",
              description:
                "Crop·resize·압축·연속 촬영처럼 같은 대상에서 만든 파일.",
            },
            {
              term: "Identity group",
              description:
                "평가 단위가 같아서 학습·검증·시험 자료 사이를 함께 옮겨야 하는 파일 묶음.",
            },
            {
              term: "Split manifest",
              description:
                "각 group의 위치와 분리 규칙을 다시 확인할 수 있게 남긴 기록.",
            },
          ]}
        />
        <ContentBoundary article="image-classification-pipeline" />
      </section>

      <section id="identity" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          같은 대상의 파일은 한 group으로 묶고 양쪽의 교집합을 검사한다
        </h2>
        <ShortExplainer spec={IC_IDENTITY} />
        <ExplainedFormula
          question="같은 실제 대상이 train과 validation을 건너지 않았는지 어떻게 검사할까?"
          idea={
            <p>
              각 image를 deployment identity로 바꾼 다음 split마다 identity 집합을 만들고, 교집합이 비었는지 확인한다. 마지막 평균 loss도 이렇게 고정한 validation samples에서만 계산한다.
            </p>
          }
          formula={String.raw`\mathcal G_{\rm tr}\cap\mathcal G_{\rm val}=\varnothing`}
          annotatedFormula={String.raw`\begin{aligned}g_i&=\underbrace{\operatorname{identity}(x_i)}_{\substack{\text{파일을 실제 배포 단위에}\\\text{연결}}}\\[4pt]\mathcal G_s&=\underbrace{\{g_i:i\in s\}}_{\substack{\text{split 안의 identity만}\\\text{집합으로 모음}}}\\[4pt]O&=\underbrace{\mathcal G_{\rm tr}\cap\mathcal G_{\rm val}}_{\substack{\text{두 split에 동시에 나타난}\\\text{identity를 찾음}}}\\[4pt]\operatorname{pass}&=\underbrace{\mathbf 1[|O|=0]}_{\substack{\text{overlap이 없을 때만}\\\text{평가를 허용}}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`\operatorname{identity}(x_i)`,
              annotation: [
                "파일을 source metadata에 연결해",
                "deployment group을 정함",
              ],
            },
            {
              expression: String.raw`\{g_i:i\in s\}`,
              annotation: [
                "split별 group IDs를 모아",
                "비교 가능한 집합을 만듦",
              ],
            },
            {
              expression: String.raw`\mathcal G_{\rm tr}\cap\mathcal G_{\rm val}`,
              annotation: [
                "두 집합의 공통 원소를 찾아",
                "identity leakage를 드러냄",
              ],
            },
            {
              expression: String.raw`\mathbf 1[|O|=0]`,
              annotation: [
                "겹친 group 수가 0인지 검사해",
                "split release를 결정",
              ],
            },
          ]}
          terms={[
            {
              symbol: "x_i",
              name: "Image file",
              description: "i번째 image bytes와 source metadata.",
            },
            {
              symbol: "g_i",
              name: "Identity key",
              description:
                "같은 실제 대상에서 나온 derivatives가 공유하는 group ID.",
            },
            {
              symbol: String.raw`\mathcal G_s`,
              name: "Split groups",
              description: "Split s에 배정된 identity key의 집합.",
            },
            {
              symbol: "O",
              name: "Overlap",
              description:
                "Train과 validation 양쪽에 나타난 identity 집합.",
            },
          ]}
          assumptions={[
            "Identity rule은 label과 model score를 보기 전에 수집 구조를 보고 정한다.",
            "Exact hash만 보지 말고 crop·resize·compression near-duplicate도 검사한다.",
            "Time·device·site shift가 배포의 핵심이라면 identity 말고 holdout axis를 따로 둔다.",
          ]}
          interpretation="상품 17의 원본과 crop 세 장을 모두 train에 두고 상품 42의 views를 모두 validation에 두면, 두 group 집합의 교집합은 비어 있다."
        />
        <div className="not-prose my-8">
          <p className="text-xs font-bold text-primary">검증용 코드</p>
          <h3 className="mt-2 text-lg font-bold leading-7">
            GroupKFold에 identity를 넘긴 뒤 교집합을 한 번 더 확인한다
          </h3>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
            이 코드가 identity를 찾아 주는 것은 아니다. 수집 단계에서 만든 product ID를 splitter에 넘기고, 결과가 실제로 겹치지 않는지 검사할 뿐이다.
          </p>
          <pre className="mt-5 max-w-full overflow-x-auto rounded-xl border border-border/70 bg-muted/25 p-4 font-mono text-xs leading-6 text-foreground">
            <code>{`import numpy as np
from sklearn.model_selection import GroupKFold

# 비교할 여섯 파일의 이름을 고정한다.
files = np.array(["17-original", "17-crop-a", "17-crop-b", "17-crop-c", "42-left", "42-right"])

# 파일마다의 분류 정답을 같은 순서로 둔다.
labels = np.array(["shoe", "shoe", "shoe", "shoe", "bag", "bag"])

# 파일을 만든 실제 상품 ID를 group label로 적는다.
groups = np.array(["product-17", "product-17", "product-17", "product-17", "product-42", "product-42"])

# 서로 다른 identity 두 개를 두 fold로 나눈다.
splitter = GroupKFold(n_splits=2)

# Splitter가 돌려준 index로 train과 validation의 group을 다시 읽는다.
for train_index, valid_index in splitter.split(files, labels, groups):
    # 학습 파일이 가진 identity만 집합으로 모은다.
    train_groups = set(groups[train_index])

    # 검증 파일이 가진 identity만 집합으로 모은다.
    valid_groups = set(groups[valid_index])

    # 같은 identity가 양쪽에 있으면 release를 바로 멈춘다.
    assert train_groups.isdisjoint(valid_groups)`}</code>
          </pre>
        </div>
      </section>

      <section id="baseline" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          비교 기록에는 model weight만이 아니라 공정한 비교에 들어간 모든 입력을 남긴다
        </h2>
        <BaselineReceiptViz />
        <TermBreakdown
          title="한 generation에 따로 기록할 네 묶음"
          items={[
            {
              term: "Data 기록",
              description:
                "Dataset revision, split digest, identity rule, class-to-index mapping, excluded rows.",
            },
            {
              term: "Input 기록",
              description:
                "Decode, color order, resize·crop interpolation, normalization, inference transform.",
            },
            {
              term: "Model 기록",
              description:
                "Architecture config, pretrained weight revision, classifier head, random seeds.",
            },
            {
              term: "Evaluation 기록",
              description:
                "Metric denominator, slices, NLL, p50·p95 latency, throughput, memory, hardware.",
            },
          ]}
        />
        <PairedReleaseViz />
        <ExplainedFormula
          question="Candidate가 baseline보다 좋아졌다고 말하려면 무엇을 같은 짝으로 비교해야 할까?"
          idea={
            <p>
              같은 validation examples와 seeds에서 candidate와 baseline의 metric 차이를 먼저 구한 다음 그 차이를 평균한다.
            </p>
          }
          formula={String.raw`\overline\Delta_q=K^{-1}\sum_k(q_k^{\rm cand}-q_k^{\rm base})`}
          annotatedFormula={String.raw`\begin{aligned}\Delta_{q,k}&=\underbrace{q_k^{\rm cand}-q_k^{\rm base}}_{\substack{\text{같은 seed와 split에서}\\\text{candidate gain 계산}}}\\[4pt]\overline\Delta_q&=\underbrace{\frac1K\sum_{k=1}^{K}\Delta_{q,k}}_{\substack{\text{paired gains를 평균내}\\\text{run noise를 분리}}}\\[4pt]\operatorname{release}&=\underbrace{\mathbf1[\overline\Delta_q>0]}_{\text{quality 개선 확인}}\underbrace{\mathbf1[L_{95}\le B_L]}_{\text{latency budget 확인}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\Delta_{q,k}=\underbrace{q_k^{\rm cand}-q_k^{\rm base}}_{\substack{\text{같은 seed와 split에서}\\[2pt]\text{candidate gain 계산}}}\\[9pt]\overline\Delta_q=\underbrace{\frac1K\sum_{k=1}^{K}\Delta_{q,k}}_{\substack{\text{paired gains를 평균내}\\[2pt]\text{run noise를 분리}}}\\[9pt]\operatorname{release}\\[8pt]=\underbrace{\mathbf1[\overline\Delta_q>0]}_{\substack{\text{quality 개선}\\[2pt]\text{확인}}}\underbrace{\mathbf1[L_{95}\le B_L]}_{\substack{\text{latency budget}\\[2pt]\text{확인}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`q_k^{\rm cand}-q_k^{\rm base}`,
              annotation: [
                "같은 seed 결과를 빼",
                "candidate의 paired gain을 구함",
              ],
            },
            {
              expression: String.raw`K^{-1}\sum_k\Delta_{q,k}`,
              annotation: ["seed별 차이를 합산·평균해", "비교 noise를 줄임"],
            },
            {
              expression: String.raw`\mathbf1[\overline\Delta_q>0]`,
              annotation: [
                "quality gain의 부호를 검사해",
                "개선 없는 후보를 차단",
              ],
            },
            {
              expression: String.raw`\mathbf1[L_{95}\le B_L]`,
              annotation: [
                "p95 latency를 한도와 비교해",
                "배포 불가능 후보를 차단",
              ],
            },
          ]}
          terms={[
            {
              symbol: "K",
              name: "Paired runs",
              description: "같은 seed 목록으로 돌린 비교 쌍의 수.",
            },
            {
              symbol: "q",
              name: "Quality metric",
              description: "미리 고정한 macro recall처럼 높을수록 좋은 품질 지표다. NLL처럼 낮을수록 좋은 지표는 −NLL로 부호를 뒤집어 넣는다.",
            },
            {
              symbol: String.raw`L_{95}`,
              name: "P95 latency",
              description:
                "Target runtime에서 잰 95번째 백분위 응답 시간.",
            },
            {
              symbol: String.raw`B_L`,
              name: "Latency budget",
              description: "배포 전에 고정한 latency 허용 상한.",
            },
          ]}
          assumptions={[
            "두 run은 split·input transform·seed·search budget이 같다.",
            "Quality metric의 방향과 denominator는 기록에 고정한다.",
            "Latency는 같은 hardware·batch·warmup·concurrency 조건에서 잰다.",
          ]}
          interpretation="Candidate recall이 올라도 p95 한도를 넘으면 release하지 않는다. Baseline 기록은 이 판단의 좌우 항이 같은 실험에서 나왔음을 보장한다."
        />
      </section>

      <section id="release" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          분리와 비교 조건을 재현할 수 있어야 backbone 실험으로 넘어간다
        </h2>
        <ShortExplainer spec={IC_RELEASE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Release gate는 group overlap 0, missing source lineage 0, class mapping parity, preprocessing replay parity를 검사한다. 같은 checkpoint를 다시 불러 raw logits와 metric denominator가 일치하는지도 본다. 하나라도 실패하면 model tuning을 멈추고 data generation부터 되돌아간다.
          </p>
        </div>
        <div id="paper-group-kfold" className="not-prose mt-8 scroll-mt-24">
          <CitationBlock
            type="paper"
            citeKey={1}
            source="scikit-learn 1.9.1 문서 — GroupKFold"
            href="https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html"
          >
            <div className="space-y-2 text-sm leading-6">
              <p>
                <strong>문제.</strong> 서로 연관된 samples가 train과 validation fold에 걸쳐 들어가는 leakage를 막아야 한다.
              </p>
              <p>
                <strong>기여.</strong> Non-overlapping group을 fold 단위로 배정하는 splitter contract를 제공한다.
              </p>
              <p>
                <strong>가정.</strong> Caller가 sample마다 올바른 group ID를 이미 준다고 본다.
              </p>
              <p>
                <strong>근거 범위.</strong> Group-aware cross-validation API와 non-overlap semantics까지다.
              </p>
              <p>
                <strong>일반화 금지.</strong> GroupKFold가 identity key를 찾아 주거나 time·site shift를 저절로 흉내 낸다는 뜻은 아니다.
              </p>
            </div>
          </CitationBlock>
        </div>
        <div id="paper-ml-checklist" className="not-prose mt-6 scroll-mt-24">
          <CitationBlock
            type="paper"
            citeKey={2}
            source="Pineau et al. — Improving Reproducibility in Machine Learning Research"
            href="https://www.jmlr.org/papers/v22/20-303.html"
          >
            <div className="space-y-2 text-sm leading-6">
              <p>
                <strong>문제.</strong> Data·code·hyperparameter·result reporting이 빠지면 ML 결과를 재현하기 어려워진다.
              </p>
              <p>
                <strong>기여.</strong> 연구 제출과 코드 공개 때 확인할 reproducibility checklist와 관찰을 제시한다.
              </p>
              <p>
                <strong>가정.</strong> 논문의 conference process와 empirical survey 범위를 전제한다.
              </p>
              <p>
                <strong>근거 범위.</strong> 재현할 수 있는 artifact와 reporting practice의 근거로 쓴다.
              </p>
              <p>
                <strong>일반화 금지.</strong> Checklist를 채웠다고 scientific claim이나 production parity가 증명되는 것은 아니다.
              </p>
            </div>
          </CitationBlock>
        </div>
      </section>

      <ImageClassificationMapReturn current="data-boundary" />
    </div>
  );
}
