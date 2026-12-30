import ShortExplainer from "@/components/viz/ShortExplainer";
import { BTH_HEAD } from "./viz/sections.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import { BertTaskHeadViz } from "../bert/viz/ModernBertViz";
import { NlpFoundationLocator, NlpMapReturn } from "../shared/NlpFoundationLocator";
import HeadAxisViz from "./viz/HeadAxisViz";
import RetrievalCostViz from "./viz/RetrievalCostViz";

export default function BertTaskHeadsArticle() {
  return (
    <div className="space-y-16">
      <NlpFoundationLocator
        current="heads"
        question="같은 BERT 출력 [B,L,H]에서 문장 분류와 개체명 인식(NER), 정답 구간과 검색 점수를 구할 때 각각 어느 상태와 축을 읽을까?"
        fixture="출력 형태를 문장 [B,C], 토큰 [B,L,C], 구간의 시작과 끝 [B,L], 검색 벡터와 문장 쌍의 점수로 나누어 본다."
        parentHref="/cs/ai/bert#encoder-boundary"
        parentLabel="문맥을 반영한 BERT의 토큰 상태"
        secondaryHref="/cs/ai/bert-input-packing#boundary"
        secondaryLabel="입력을 자르고 라벨 위치를 맞추는 방법"
      />
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          미세 조정에서는 과제가 요구하는 답의 단위에 맞춰 BERT 상태를 읽는다
        </h2>
        <BertTaskHeadViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Encoder output <code>[B,L,H]</code>를 먼저 고정한다. 그다음 답이
            sequence 하나인지, token마다 하나인지, span의 두 끝인지에 따라 읽을
            state와 output axis를 정한다.
          </p>
        </div>
        <TermBreakdown
          title="Task별 prediction unit"
          items={[
            {
              term: "Sequence head",
              description:
                "CLS 또는 pooler state 하나를 class logits로 바꾼다.",
              example: "3-class output은 [B,3]이다.",
            },
            {
              term: "Token head",
              description: "각 token state를 C개 label logits로 바꾼다.",
              example: "NER output은 [B,L,C]다.",
              boundary: "Subword와 word label alignment가 필요하다.",
            },
            {
              term: "Span head",
              description: "각 위치에서 start와 end score를 따로 만든다.",
              example: "두 tensor 모두 [B,L]이다.",
              boundary: "Answer span이 truncated input 안에 있어야 한다.",
            },
            {
              term: "Retrieval interface",
              description:
                "Pair를 함께 읽을지 독립 vector로 저장할지 고른다.",
              boundary:
                "Vanilla CLS가 자동으로 좋은 sentence embedding이 되는 것은 아니다.",
            },
          ]}
        />
        <ContentBoundary article="bert-task-heads" />
      </section>
      <section id="task-head" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          문장 분류기는 CLS 상태에서 정답 후보별 점수를 구한다
        </h2>
        <ShortExplainer spec={BTH_HEAD} />
        <ExplainedFormula
          question="[B,L,H]에서 [B,C] class probability는 어떻게 만들까?"
          idea={
            <p>
              각 sequence의 CLS row만 모아 [B,H]를 만들고 linear projection으로 C logits를 만든 뒤 softmax한다.
            </p>
          }
          formula={String.raw`p(y\mid x)=softmax(W_c h_{CLS}+b_c)`}
          annotatedFormula={String.raw`\begin{aligned}h_{\mathrm{seq}}&=\underbrace{H[:,0,:]}_{\text{각 sequence의 CLS row 선택}}\\z&=\underbrace{W_c h_{\mathrm{seq}}+b_c}_{\text{hidden axis를 class logits로 투영}}\\p(y\mid x)&=\underbrace{\operatorname{softmax}(z)}_{\text{class score를 합이 1인 확률로 변환}}\end{aligned}`}
          mobileFormula={String.raw`\begin{aligned}
            h_{\mathrm{seq}}&=\underbrace{H[:,0,:]}_{\substack{\text{각 sequence의}\\[2pt]\text{CLS row 선택}}}\\[9pt]
            z&=\underbrace{W_c h_{\mathrm{seq}}+b_c}_{\substack{\text{hidden axis를}\\[2pt]\text{class logits로 투영}}}\\[9pt]
            p(y\mid x)&=\underbrace{\operatorname{softmax}(z)}_{\substack{\text{class score를}\\[2pt]\text{합이 1인 확률로 변환}}}
          \end{aligned}`}
          operations={[
            {
              expression: String.raw`H[:,0,:]`,
              annotation: ["sequence tensor에서", "CLS position row만 선택"],
            },
            {
              expression: String.raw`W_c h+b_c`,
              annotation: [
                "hidden feature를 weighted sum해",
                "class별 logit 생성",
              ],
            },
            {
              expression: String.raw`\operatorname{softmax}(z)`,
              annotation: [
                "class logits를 exponentiate·정규화해",
                "categorical probability 생성",
              ],
            },
          ]}
          terms={[
            {
              symbol: "H",
              name: "Encoder output",
              description: "Shape [B,L,H]의 final contextual states다.",
            },
            {
              symbol: "W_c,b_c",
              name: "Task head",
              description:
                "Hidden width를 C labels로 바꾸는 trainable projection이다.",
            },
            {
              symbol: "p(y|x)",
              name: "Class distribution",
              description: "각 sequence의 C-class probability다.",
            },
          ]}
          assumptions={[
            "CLS position과 tokenizer packing이 checkpoint와 일치한다.",
            "Task evidence가 truncation 뒤에도 남는다.",
          ]}
          interpretation="Fine-tuning하면 gradient가 head를 지나 encoder에도 흐른다. Encoder를 freeze한 linear probe와는 다른 실험이다."
        />
      </section>
      <section id="token-span" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          토큰과 구간을 예측할 때는 입력의 위치를 그대로 유지한다
        </h2>
      <HeadAxisViz />
        <ExplainedFormula
          question="NER와 extractive QA는 각각 어느 output shape를 만들까?"
          idea={
            <p>
              NER는 각 hidden row를 C labels로 투영하고, QA는 각 row를 start와
              end scalar 두 개로 투영한다.
            </p>
          }
          formula={String.raw`Z_{NER}=HW_{tok},\quad s=Hw_s,\quad e=Hw_e`}
          annotatedFormula={String.raw`\begin{aligned}Z_{\mathrm{NER}}&=\underbrace{H W_{\mathrm{tok}}}_{\text{각 token state를 C label로 투영}}\\s&=\underbrace{H w_s}_{\text{각 위치의 answer-start score}}\\e&=\underbrace{H w_e}_{\text{각 위치의 answer-end score}}\end{aligned}`}
          mobileFormula={String.raw`\begin{aligned}
            Z_{\mathrm{NER}}&=\underbrace{H W_{\mathrm{tok}}}_{\substack{\text{각 token state를}\\[2pt]\text{C label로 투영}}}\\[9pt]
            s&=\underbrace{H w_s}_{\substack{\text{각 위치의}\\[2pt]\text{answer-start score}}}\\[9pt]
            e&=\underbrace{H w_e}_{\substack{\text{각 위치의}\\[2pt]\text{answer-end score}}}
          \end{aligned}`}
          operations={[
            {
              expression: String.raw`H W_{\mathrm{tok}}`,
              annotation: [
                "length axis는 유지하고",
                "hidden axis만 token-label axis로 변환",
              ],
            },
            {
              expression: String.raw`H w_s`,
              annotation: [
                "각 token state를 scalar로 줄여",
                "start 후보 score 생성",
              ],
            },
            {
              expression: String.raw`H w_e`,
              annotation: [
                "같은 token states를 별도 vector로 읽어",
                "end 후보 score 생성",
              ],
            },
          ]}
          terms={[
            {
              symbol: "Z_{NER}",
              name: "Token logits",
              description: "Shape [B,L,C]의 label scores다.",
            },
            {
              symbol: "s,e",
              name: "Span boundary scores",
              description: "각각 shape [B,L]의 start·end scores다.",
            },
            {
              symbol: "H",
              name: "Contextual token states",
              description:
                "PAD를 포함한 fixed length tensor이며 loss mask가 필요하다.",
            },
          ]}
          assumptions={[
            "PAD·special token loss를 제외한다.",
            "Word/subword label alignment와 impossible-answer rule을 고정한다.",
          ]}
          interpretation="encoder가 같아도 prediction unit이 달라지면 head axis, label construction, loss mask가 모두 달라진다."
        />
      </section>
      <section id="retrieval" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          교차 인코더는 두 입력을 함께 읽고 이중 인코더는 각 벡터를 재사용한다
        </h2>
      <RetrievalCostViz />
        <TermBreakdown
          title="Retrieval의 두 계산 경로"
          items={[
            {
              term: "Cross-encoder",
              description:
                "Query와 document를 한 input으로 packing해 모든 token이 상호작용한 pair score를 만든다.",
              example: "상위 100개 후보 reranking에 쓴다.",
              boundary: "Document마다 query와 다시 forward해야 한다.",
            },
            {
              term: "Bi-encoder",
              description:
                "Query와 document를 각각 vector로 만들고 similarity로 후보를 찾는다.",
              example: "100만 document vector를 미리 index한다.",
              boundary:
                "Pair token-level interaction은 retrieval 전에 볼 수 없다.",
            },
            {
              term: "Two-stage retrieval",
              description:
                "Bi-encoder ANN으로 recall 후보를 만들고 cross-encoder로 정밀 rerank한다.",
              example: "Recall@100과 NDCG@10, p95를 따로 측정한다.",
            },
          ]}
        />
        <div id="paper-sentence-bert" className="not-prose mt-8">
          <CitationBlock
            source="Reimers & Gurevych — Sentence-BERT"
            citeKey={1}
            type="paper"
            href="https://arxiv.org/abs/1908.10084"
          >
            Pair를 매번 함께 encoding하는 비용을 siamese/triplet 구조와
            pooling으로 줄인다. Vanilla BERT CLS가 추가 학습 없이 강한
            retrieval vector라는 뜻은 아니다.
          </CitationBlock>
        </div>
      </section>
      <NlpMapReturn
        title="Fine-tuning은 head 이름을 고르는 일이 아니라, 답의 단위와 읽을 hidden state·output axis·loss mask를 맞추는 일이다."
        detail="이 경로로 tokenizer부터 encoder transfer까지 이어졌다. 후속 글에서는 decoder-only LLM과 학습·서빙 경로를 별도 축으로 넓힌다."
        nextHref="/cs/ai/llm-training-stages"
        nextLabel="LLM 학습 단계로 이어가기"
      />
    </div>
  );
}
