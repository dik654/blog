import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import EmbeddingPathLocator, { EmbeddingMapReturn } from "./EmbeddingPathLocator";
import { SentenceVectorViz } from "./viz/ModernSentenceEmbeddingViz";
import MaskPoolingPlotViz from "./viz/MaskPoolingPlotViz";
import CosineDirectionViz from "./viz/CosineDirectionViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RELATION_SHORT } from "./viz/relation.shorts";

export default function SentenceEmbeddingsArticle() {
  return <div className="space-y-16">
    <section id="overview" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">문장 임베딩은 숫자로 옮기는 데서 끝나지 않고 비교할 관계를 vector 하나에 담는 일이다</h2>
      <SentenceVectorViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert"><p className="text-lg leading-8">
            Encoder가 문장을 읽으면 token마다 문맥을 반영한 state가 나온다. 길이가 제각각인 token 묶음은 검색기가 그대로 견주기 어려워서 여러 state를 고정 길이 vector 하나로 줄이고, 어떤 문장끼리 가까워야 하는지는 training pair로 배운다.
          </p><p>여기에는 서로 다른 두 질문이 겹쳐 있다. <strong>Pooling</strong>은 여러 token state를 vector 하나로 만드는 모양의 문제이고, <strong>Relation objective</strong>는 그 vector의 가까움이 질문–답, paraphrase, entailment 가운데 무엇을 뜻할지 정하는 학습 문제다.</p></div>
      <p className="font-semibold">먼저 세 가지를 셈해 보자.</p><ol className="list-decimal space-y-2 pl-6"><li>State (1,1)·(3,1)·(9,9)의 mask가 1·1·0이면 masked mean은 (2,1)일까?</li><li>Padding state까지 평균에 넣으면 같은 문장이라도 batch 최대 길이에 따라 vector가 달라질 수 있을까?</li><li>두 vector의 L2 norm을 1로 맞추면 cosine similarity는 내적과 같아질까?</li></ol><p>답은 <strong>예, 예, 예</strong>이다. Valid token만 모아 vector 하나로 만들고 길이를 정규화한 다음에야, 학습한 관계 안에서 방향을 견줄 수 있다.</p><ContentBoundary article="sentence-embeddings" />
      <TermBreakdown title="문장 하나가 vector가 될 때 만나는 네 용어" items={[
        { term: "Token hidden state", description: "Encoder가 문장 전체 문맥 속에서 token 하나를 표현한 숫자 열이다.", example: "‘bank’의 state는 강둑을 말하는 문장과 금융을 말하는 문장에서 서로 다르게 나온다.", boundary: "아직 문장 전체를 대표하는 vector는 아니다." },
        { term: "Padding mask", description: "Batch 길이를 맞추려고 끼워 넣은 빈 token을 계산에서 빼는 0·1 표시다.", example: "실제 token 세 개는 1, 뒤의 PAD 두 개는 0이다." },
        { term: "Pooling", description: "Valid token state 여러 개를 mean·CLS·last-token 같은 규칙으로 vector 하나로 줄이는 연산이다.", boundary: "어떤 pooling이 맞는지는 checkpoint가 학습한 recipe에 달렸다." },
        { term: "Sentence embedding", description: "Pooling과 normalization을 거쳐 저장·비교할 수 있게 만든 고정 길이 vector artifact다.", boundary: "Vector가 있다는 사실만으로 cosine의 뜻까지 정해지지는 않는다." },
      ]} />
      <EmbeddingPathLocator current="sentence-vector" />
    </section>

    <section id="pooling" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">빈 칸을 뺀 평균, mask pooling</h2>
      <MaskPoolingPlotViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert"><p>문장 A가 token 셋, 문장 B가 다섯이면 batch tensor는 둘 다 다섯 칸이 된다. A의 뒤 두 칸은 정보가 아니라 shape를 맞추려는 padding이다. 그래서 mask를 곱해 이 빈 state가 합에 끼지 못하게 하고, 문장 길이가 달라도 <em>valid token 한 개당 평균</em>이 되도록 mask의 합으로 나눈다.</p></div>
      <ExplainedFormula question="Padding을 제외한 token state 세 개에서 sentence vector를 어떻게 만들까?" idea={<p>
            Mask가 1인 state만 더해 valid-token 수로 평균한다. 여기서 norm으로 한 번 더 나눠 길이를 1로 만들면 내적을 그대로 방향 유사도로 읽게 된다.
          </p>} formula={String.raw`\mathbf h_{\rm pool}=\frac{\sum_t m_t\mathbf h_t}{\sum_t m_t},\quad \mathbf z=\frac{\mathbf h_{\rm pool}}{\lVert\mathbf h_{\rm pool}\rVert_2}`} annotatedFormula={String.raw`\begin{aligned}\mathbf s&=\underbrace{\sum_{t=1}^{T}m_t\mathbf h_t}_{\text{PAD는 0으로 지우고 valid state만 합산}}\\&n=\underbrace{\sum_{t=1}^{T}m_t}_{\text{실제 token 수를 세어 길이 차이를 제거}}\\\mathbf h_{\rm pool}&=\underbrace{\mathbf s/n}_{\text{valid token 한 개당 평균을 계산}}\\\mathbf z&=\underbrace{\mathbf h_{\rm pool}/\lVert\mathbf h_{\rm pool}\rVert_2}_{\text{크기를 1로 맞춰 방향만 비교}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\mathbf s=\underbrace{\sum_{t=1}^{T}m_t\mathbf h_t}_{\substack{\text{PAD는 0으로 지우고}\\[2pt]\text{valid state만 합산}}}\\[9pt]n=\underbrace{\sum_{t=1}^{T}m_t}_{\substack{\text{실제 token 수를 세어}\\[2pt]\text{길이 차이를 제거}}}\\[9pt]\mathbf h_{\rm pool}=\underbrace{\mathbf s/n}_{\substack{\text{valid token 한 개당}\\[2pt]\text{평균을 계산}}}\\[9pt]\mathbf z=\underbrace{\mathbf h_{\rm pool}/\lVert\mathbf h_{\rm pool}\rVert_2}_{\text{크기를 1로 맞춰 방향만 비교}}\end{gathered}`} operations={[
        { expression: String.raw`m_t\mathbf h_t`, annotation: ["mask 0인 PAD state를 없애고", "실제 token state만 남김"] },
        { expression: String.raw`\sum_t m_t\mathbf h_t`, annotation: ["남은 token의 정보를", "문장 전체 합으로 누적"] },
        { expression: String.raw`\mathbf s/\sum_t m_t`, annotation: ["문장마다 다른 valid 길이로 나눠", "token당 평균으로 정규화"] },
        { expression: String.raw`\mathbf h_{\rm pool}/\lVert\mathbf h_{\rm pool}\rVert_2`, annotation: ["vector 크기로 다시 나눠", "cosine용 unit direction 생성"] },
      ]} terms={[
        { symbol: String.raw`\mathbf h_t`, name: "Token hidden state", description: "t번째 token의 문맥을 담은 d차원 vector다." },
        { symbol: String.raw`m_t`, name: "Valid-token mask", description: "실제 token이면 1, padding이면 0이다." },
        { symbol: String.raw`\mathbf h_{\rm pool}`, name: "Pooled vector", description: "Valid state를 평균한 값이다." },
        { symbol: String.raw`\mathbf z`, name: "Unit embedding", description: "L2 norm이 1인 최종 sentence embedding이다." },
      ]} assumptions={["Mask의 합과 pooled norm은 0이 아니다.", "Special token을 넣을지와 pooling 방식은 checkpoint recipe를 그대로 따른다.", "Mean pooling이 모든 encoder에서 CLS보다 낫다고 가정하지 않는다."]} interpretation="State가 (1,1),(3,1),(9,9)이고 mask가 1,1,0이면 합은 (4,2), valid 수는 2라서 평균은 (2,1)이다. Padding까지 넣으면 같은 문장이 batch max length에 따라 달라진다." />
    </section>

    <section id="relation" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">가까움의 뜻을 가르치는 것은 positive·negative 관계</h2>
      <ShortExplainer spec={RELATION_SHORT} />
      <TermBreakdown title="Vector를 만든 뒤에야 학습할 관계" items={[
        { term: "Positive pair", description: "목표 task에서 가까워져야 하는 text 두 개다.", example: "질문 ‘연차는?’과 답을 포함한 인사 규정 문단." },
        { term: "Negative pair", description: "같은 batch나 corpus에 있어도 목표 relation에서는 멀어져야 하는 text다.", boundary: "Label이 없다는 것만 보고 진짜 negative로 단정하면 false negative가 생긴다." },
        { term: "Relation objective", description: "Positive score는 올리고 negative score는 내리도록 encoder를 고치는 loss다.", boundary: "Paraphrase에 맞춘 공간이 retrieval·classification에도 저절로 최적이 되는 것은 아니다." },
      ]} />
      <div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            Masked language model로 배운 BERT도 CLS나 mean vector라는 숫자는 내놓지만, 원래 objective는 query와 answer가 cosine 순서에서 가까워지는지를 직접 채점한 적이 없다. 그래서 Sentence-BERT는 따로따로 만든 vector에 pair relation이 남도록 supervision을 주는데, 핵심은 Siamese라는 모양보다 이 supervision에 있다.
          </p></div>
      <div id="paper-sbert" className="not-prose mt-8 scroll-mt-24"><CitationBlock type="paper" citeKey={1} source="Reimers & Gurevych — Sentence-BERT" href="https://aclanthology.org/D19-1410/">Siamese·triplet BERT와 pooling으로 다시 쓸 수 있는 sentence embedding을 학습한 원 논문이다. NLI·STS 결과가 모든 domain의 retrieval에서 같은 품질을 보장한다는 뜻은 아니다.</CitationBlock></div>
    </section>

    <section id="similarity" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">Cosine은 방향 점수일 뿐 사실성 판정이 아니다</h2>
      <CosineDirectionViz />
      <ExplainedFormula question="두 unit embedding의 cosine score는 왜 내적 하나로 계산할 수 있을까?" idea={<p>보통의 cosine은 내적을 두 vector의 크기로 나눈 값이다. 앞 단계에서 두 길이를 모두 1로 맞췄으니 분모가 1이 되고 내적만 남는다.</p>} formula={String.raw`\cos(\mathbf z_q,\mathbf z_d)=\frac{\mathbf z_q^\top\mathbf z_d}{\lVert\mathbf z_q\rVert_2\lVert\mathbf z_d\rVert_2}=\mathbf z_q^\top\mathbf z_d`} annotatedFormula={String.raw`\begin{aligned}c&=\underbrace{\frac{\mathbf z_q^\top\mathbf z_d}{\lVert\mathbf z_q\rVert_2\lVert\mathbf z_d\rVert_2}}_{\substack{\text{방향 정렬을 재고}\\\text{vector 길이는 제거}}}\\\lVert\mathbf z_q\rVert_2&=\lVert\mathbf z_d\rVert_2=\underbrace{1}_{\text{앞 단계에서 unit화}}\\s(q,d)&=\underbrace{\mathbf z_q^\top\mathbf z_d}_{\substack{\text{분모가 1이므로}\\\text{내적만 계산}}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}c=\underbrace{\frac{\mathbf z_q^\top\mathbf z_d}{\lVert\mathbf z_q\rVert_2\lVert\mathbf z_d\rVert_2}}_{\substack{\text{방향 정렬을 재고}\\[2pt]\text{vector 길이는 제거}}}\\[9pt]\lVert\mathbf z_q\rVert_2=\lVert\mathbf z_d\rVert_2=\underbrace{1}_{\substack{\text{앞 단계에서}\\[2pt]\text{unit화}}}\\[9pt]s(q,d)=\underbrace{\mathbf z_q^\top\mathbf z_d}_{\substack{\text{분모가 1이므로}\\[2pt]\text{내적만 계산}}}\end{gathered}`} operations={[
        { expression: String.raw`\mathbf z_q^\top\mathbf z_d`, annotation: ["같은 dimension 성분끼리 곱해 더하고", "두 방향이 얼마나 정렬됐는지 계산"] },
        { expression: String.raw`\lVert\mathbf z_q\rVert_2\lVert\mathbf z_d\rVert_2`, annotation: ["각 vector 크기의 곱으로 나눠", "길이가 score를 키우는 효과 제거"] },
        { expression: String.raw`\lVert\mathbf z_q\rVert_2=\lVert\mathbf z_d\rVert_2=1`, annotation: ["pooling 뒤 normalization을 재사용해", "cosine 계산을 dot product로 축약"] },
      ]} terms={[
        { symbol: String.raw`\mathbf z_q`, name: "Query embedding", description: "Query role과 checkpoint recipe로 만든 unit vector다." },
        { symbol: String.raw`\mathbf z_d`, name: "Document embedding", description: "Document role과 같은 model generation으로 만든 unit vector다." },
        { symbol: "s(q,d)", name: "Similarity score", description: "Training relation 안에서 두 text가 얼마나 가까운지를 나타낸다." },
      ]} assumptions={["두 vector는 같은 encoder space와 dimension을 쓴다.", "둘 다 L2-normalize된 상태다.", "Score calibration과 threshold는 target validation에서 정한다."]} interpretation="q=(1,0), d=(.6,.8)이면 score는 .6이다. 이 값은 d가 사실이거나 안전하다는 증명이 아니라, 학습한 relation에서 더 가깝다는 신호에 그친다." />
    </section>
    <EmbeddingMapReturn current="sentence-vector" />
  </div>;
}
