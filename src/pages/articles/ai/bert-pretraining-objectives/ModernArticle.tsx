import ShortExplainer from "@/components/viz/ShortExplainer";
import { BPO_COMPARE, BPO_RTD } from "./viz/sections.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import { BertObjectiveViz } from "../bert/viz/ModernBertViz";
import { PairConstructionViz, RtdLabelViz } from "./viz/ObjectiveExampleViz";
import { NlpFoundationLocator, NlpMapReturn } from "../shared/NlpFoundationLocator";

export default function BertObjectivesArticle() {
  return (
    <div className="space-y-16">
      <NlpFoundationLocator
        current="objective"
        question="인코더를 사전 학습하는 NSP·SOP·RTD는 어떤 단위로 정답을 붙이고 오답 예시를 어떻게 만들까?"
        fixture="A→B, B→A, 생성기가 바꾼 토큰 세 사례에서 문장 쌍에 붙는 라벨과 토큰에 붙는 라벨을 구분한다."
        parentHref="/cs/ai/bert-mlm-corruption#objective"
        parentLabel="선택한 토큰 위치에서 계산하는 MLM의 학습 목표"
        secondaryHref="/cs/ai/bert#visibility"
        secondaryLabel="공통으로 쓰는 양방향 인코더"
      />
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          BERT 이후의 학습 목표는 정답을 붙일 위치와 오답 예시를 만드는 방식이 다르다
        </h2>
        <BertObjectiveViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            NSP, SOP, RTD는 모델 이름 목록으로 외워 둘 것이 아니다. 각 방법의{" "}
            <strong>example construction</strong>,{" "}
            <strong>prediction unit</strong>, <strong>label</strong>,{" "}
            <strong>compute</strong>를 한 줄씩 정의한 뒤 같은 budget에서
            비교해 보자.
          </p>
        </div>
        <ContentBoundary article="bert-pretraining-objectives" />
      </section>
      <section id="nsp-sop" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          NSP는 다음 문장인지, SOP는 같은 문서에서 순서를 바꿨는지 구별한다
        </h2>
        <PairConstructionViz />
        <TermBreakdown
          title="두 segment-level objective"
          items={[
            {
              term: "Next Sentence Prediction · NSP",
              description:
                "Segment B가 A의 실제 다음 segment인지 corpus random segment인지 CLS에서 분류한다.",
              example: "Positive A→B, negative A→R이다.",
              boundary: "Random negative의 topic 차이만으로 풀릴 수 있다.",
            },
            {
              term: "Sentence Order Prediction · SOP",
              description:
                "같은 문서에서 A→B와 B→A를 만들어 정상 순서를 분류한다.",
              example: "Topic은 유지하고 discourse order를 바꾼다.",
              boundary:
                "ALBERT의 sharing·factorization과 함께 평가된 결과다.",
            },
          ]}
        />
        <ExplainedFormula
          question="NSP와 SOP의 binary loss는 같아 보이는데 무엇이 다를까?"
          idea={
            <p>
              두 objective 모두 CLS에서 binary probability를 만들지만 label을 만드는 pair distribution이 다르다. Loss 식은 같아도
              supervision source가 다르다.
            </p>
          }
          formula={String.raw`L_{pair}=-y\log p-(1-y)\log(1-p)`}
          annotatedFormula={String.raw`\begin{aligned}p&=\underbrace{\sigma(w^\top h_{\mathrm{CLS}}+b)}_{\text{CLS state를 pair label 확률로 변환}}\\L_{\mathrm{pair}}&=\underbrace{-y\log p}_{\text{positive pair가 낮으면 penalty}}\\&\quad\underbrace{-(1-y)\log(1-p)}_{\text{negative pair가 높으면 penalty}}\end{aligned}`}
          mobileFormula={String.raw`\begin{aligned}
            p&=\underbrace{\sigma(w^\top h_{\mathrm{CLS}}+b)}_{\substack{\text{CLS state를}\\[2pt]\text{pair label 확률로 변환}}}\\[9pt]
            L_{\mathrm{pair}}&=\underbrace{-y\log p}_{\substack{\text{positive pair가}\\[2pt]\text{낮으면 penalty}}}\\[9pt]
            &\quad\underbrace{-(1-y)\log(1-p)}_{\substack{\text{negative pair가}\\[2pt]\text{높으면 penalty}}}
          \end{aligned}`}
          operations={[
            {
              expression: String.raw`w^\top h_{\mathrm{CLS}}+b`,
              annotation: [
                "sequence state를 binary 축으로 투영해",
                "pair score 하나 생성",
              ],
            },
            {
              expression: String.raw`\sigma(\cdot)`,
              annotation: ["실수 score를", "0과 1 사이 확률로 변환"],
            },
            {
              expression: String.raw`\begin{gathered}-y\log p\\[8pt]{}-(1-y)\log(1-p)\end{gathered}`,
              annotation: [
                "정답 branch의 log probability만",
                "binary NLL로 선택",
              ],
            },
          ]}
          terms={[
            {
              symbol: "y",
              name: "Pair label",
              description:
                "NSP의 next/random 또는 SOP의 normal/reversed label이다.",
            },
            {
              symbol: "h_{CLS}",
              name: "Pair representation",
              description: "Packed A·B input의 CLS contextual state다.",
            },
            {
              symbol: "p",
              name: "Positive probability",
              description:
                "현재 pair가 positive construction일 model probability다.",
            },
          ]}
          assumptions={[
            "Positive와 negative construction rule을 versioning한다.",
            "Pair balance와 document sampling policy를 기록한다.",
          ]}
          interpretation="같은 BCE 식을 쓴다고 NSP와 SOP가 같은 task가 되는 것은 아니다. 핵심은 negative example이 어떤 정보를 남기느냐다."
        />
      </section>
      <section id="rtd" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          RTD는 각 위치의 토큰이 생성기가 바꾼 것인지 판별한다
        </h2>
        <ShortExplainer spec={BPO_RTD} />
        <TermBreakdown
          title="Replaced-token detection의 세 역할"
          items={[
            {
              term: "Generator",
              description:
                "일부 위치에 plausible replacement token을 제안한다.",
              boundary: "Generator compute도 전체 budget에 포함한다.",
            },
            {
              term: "Discriminator",
              description:
                "각 input 위치가 original인지 replaced인지 binary label을 예측한다.",
            },
            {
              term: "Label convention",
              description:
                "Generator가 우연히 원래 token을 낸 위치를 original/replaced 가운데 무엇으로 볼지 고정한다.",
              boundary: "Implementation별 convention을 확인한다.",
            },
          ]}
        />
        <RtdLabelViz />
        <ExplainedFormula
          question="RTD는 왜 MLM보다 더 많은 위치에 supervision을 줄 수 있을까?"
          idea={
            <p>
              MLM은 selected set M의 vocabulary loss만 쓰지만 RTD
              discriminator는 실제 input의 각 eligible position에서
              original/replaced binary loss를 계산한다.
            </p>
          }
          formula={String.raw`L_{RTD}=\sum_i BCE(r_i,D_i(\widetilde x))`}
          annotatedFormula={String.raw`\begin{aligned}r_i&=\underbrace{\mathbf1[\widetilde x_i=x_i]}_{\text{현재 input token이 원본인지 label 생성}}\\d_i&=\underbrace{D_\theta(\widetilde x)_i}_{\text{각 위치의 original 확률 예측}}\\L_{\mathrm{RTD}}&=\underbrace{\sum_{i\in V}\operatorname{BCE}(r_i,d_i)}_{\text{eligible 위치의 binary signal을 누적}}\end{aligned}`}
          mobileFormula={String.raw`\begin{aligned}
            r_i&=\underbrace{\mathbf1[\widetilde x_i=x_i]}_{\substack{\text{현재 input token이}\\[2pt]\text{원본인지 label 생성}}}\\[9pt]
            d_i&=\underbrace{D_\theta(\widetilde x)_i}_{\substack{\text{각 위치의}\\[2pt]\text{original 확률 예측}}}\\[9pt]
            L_{\mathrm{RTD}}&=\underbrace{\sum_{i\in V}\operatorname{BCE}(r_i,d_i)}_{\substack{\text{eligible 위치의}\\[2pt]\text{binary signal을 누적}}}
          \end{aligned}`}
          operations={[
            {
              expression: String.raw`\mathbf1[\widetilde x_i=x_i]`,
              annotation: [
                "corrupted token과 원 token을 비교해",
                "위치별 binary 정답 생성",
              ],
            },
            {
              expression: String.raw`D_\theta(\widetilde x)_i`,
              annotation: [
                "전체 corrupted context를 읽고",
                "각 위치의 original 확률 출력",
              ],
            },
            {
              expression: String.raw`\sum_{i\in V}`,
              annotation: [
                "선택 위치보다 넓은 eligible set에서",
                "token-level supervision 누적",
              ],
            },
          ]}
          terms={[
            {
              symbol: "r_i",
              name: "Original-token label",
              description: "현재 visible token이 원본과 같은지 나타낸다.",
            },
            {
              symbol: "d_i",
              name: "Discriminator probability",
              description: "Position i가 original이라고 예측한 확률이다.",
            },
            {
              symbol: "V",
              name: "Eligible positions",
              description:
                "PAD·special token을 제외한 discriminator loss 위치다.",
            },
          ]}
          assumptions={[
            "Generator와 discriminator compute를 함께 센다.",
            "Accidental original token의 label convention을 고정한다.",
          ]}
          interpretation="Label이 더 조밀하다고 representation이 자동으로 좋아지는 것은 아니다. 같은 wall time·data·parameter budget에서 transfer를 비교한다."
        />
      </section>
      <section id="comparison" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          모델 사이의 성능 차이를 학습 목표 하나로 설명할 수 있을까?
        </h2>
        <ShortExplainer spec={BPO_COMPARE} />
        <TermBreakdown
          title="공정 비교 표"
          items={[
            {
              term: "One changed axis",
              description:
                "Architecture·data·token budget·masking을 맞추고 objective만 바꾼다.",
            },
            {
              term: "Total compute",
              description:
                "Generator·discriminator·sequence length·wall time을 함께 기록한다.",
            },
            {
              term: "Common transfer",
              description:
                "동일 downstream tasks와 fine-tuning budget으로 평가한다.",
            },
            {
              term: "Failure slices",
              description:
                "Sentence relation·token semantics·long input slice를 나눠 본다.",
            },
          ]}
        />
        <div className="not-prose mt-8 grid gap-4">
          <div id="paper-roberta">
            <CitationBlock
              source="Liu et al. — RoBERTa"
              citeKey={1}
              type="paper"
              href="https://arxiv.org/abs/1907.11692"
            >
              Data·batch·training length·dynamic masking·NSP removal을 함께
              재검토한다. 전체 향상을 NSP 단독 효과로 읽지 않는다.
            </CitationBlock>
          </div>
          <div id="paper-albert">
            <CitationBlock
              source="Lan et al. — ALBERT"
              citeKey={2}
              type="paper"
              href="https://arxiv.org/abs/1909.11942"
            >
              Embedding factorization·parameter sharing과 SOP를 함께 제시한다.
              SOP 단독의 보편 우위를 주장하지 않는다.
            </CitationBlock>
          </div>
          <div id="paper-electra">
            <CitationBlock
              source="Clark et al. — ELECTRA"
              citeKey={3}
              type="paper"
              href="https://arxiv.org/abs/2003.10555"
            >
              Generator replacement와 discriminator RTD로 token-level
              supervision을 조밀하게 만든다. 모든 scale·generator에서의 우위를
              보장하지 않는다.
            </CitationBlock>
          </div>
        </div>
      </section>
      <NlpMapReturn
        title="같은 loss 식을 써도 training example을 만드는 방법과 label을 붙이는 위치가 다르면 다른 pretraining objective다."
        detail="Pretraining이 끝나면 downstream task가 요구하는 답의 축에 맞춰 sequence·token·span·retrieval head를 붙인다."
        nextHref="/cs/ai/bert-task-heads"
        nextLabel="BERT task head로 이어가기"
      />
    </div>
  );
}
