import ExplainedFormula from "@/components/ui/explained-formula";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { UNIGRAM_SHORT } from "./viz/unigram.shorts";
import ViterbiTableViz from "./viz/ViterbiTableViz";

export default function SentencePiece() {
  return (
    <section id="sentencepiece" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        SentencePiece는 도구이고 Unigram은 분절 모델이다
      </h2>

      <ShortExplainer spec={UNIGRAM_SHORT} />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          SentencePiece는 공백을 기준으로 단어를 미리 나누지 않고도 원문에서 조각을 학습하고 새 문장을 나눌 수 있는 도구다.
          그 안에서 BPE도 Unigram도 고를 수 있다. 그래서 SentencePiece를 썼다는 말만으로는 어느 방식으로 글을 나눴는지 알 수 없다.
        </p>
        <p>
          공백을 <code>▁</code>로 표시해 어휘표에 넣으면 글을 다시 이어 붙일 때 공백 위치를 알 수 있다.
          정규화 방식과 모르는 글자를 처리하는 규칙, 바이트 단위로 나눌지는 따로 정한다.
        </p>
        <p>
          Unigram은 학습용 말뭉치에 나온 글자를 하나씩 어휘표에 넣는다. 접미사 배열(suffix array) 등으로 자주 나오는 문자열을 찾아 후보에 더한다. 처음에는 목표보다 많은 후보를 두고 조각마다 얼마나 자주 쓰일지 추정한다.
        </p>
        <p>
          같은 문장도 여러 방식으로 나눌 수 있다. E단계에서는 각 분할의 확률을 반영해 조각마다 몇 번 쓰일지 계산한다.
          M단계에서는 이 기대 횟수로 조각별 확률을 다시 추정한다. 두 단계를 번갈아 반복하는 방법을 기댓값 최대화(EM)라고 한다.
        </p>
        <p>
          어떤 조각을 빼도 될까? <a href="https://arxiv.org/pdf/1804.10959#page=3" target="_blank" rel="noreferrer">Kudo가 논문 3쪽에서 제시한 방법</a>은 한 글자 조각을 모두 남긴다. 그래야 긴 조각이 없어도 학습 때 본 글자를 하나씩 읽을 수 있다.
        </p>
        <p>
          나머지 후보는 말뭉치 전체의 점수로 비교한다. 문장마다 가능한 모든 분할의 확률을 합하고 그 값에 로그를 취한다. 이 값을 모든 문장에 걸쳐 더한 점수가 로그 우도다.
          후보를 하나씩 뺐다고 가정하고 로그 우도가 얼마나 낮아지는지 계산한다. 이 손실이 작은 조각부터 덜어 낸다. 어휘표가 목표 크기에 이를 때까지 확률을 다시 추정하고 후보를 줄인다.
        </p>
        <p className="leading-7">
          BPE는 배운 순서대로 이웃한 조각을 합친다. Unigram은 학습을 마친 어휘표로 입력을 처음부터 끝까지 읽는 여러 경로를 비교한다.
        </p>
      </div>

      <ExplainedFormula
        question="같은 문자열의 여러 subword 분할 가운데 Unigram은 어느 경로를 고를까?"
        idea={
          <>
            한 경로에 든 piece가 서로 독립으로 생성된다는 단순한 model을 두고
            piece probability를 곱한다. 아주 작은 수를 계속 곱하면 계산이
            불안정하므로, logarithm의 곱→합 규칙으로 log-probability 합이
            가장 큰 경로를 찾는다.
          </>
        }
        formula={String.raw`\begin{aligned}P(\mathbf s)&=\prod_{i=1}^{m}p(s_i)\\\mathbf s^*&=\arg\max_{\mathbf s\in S(X)}\sum_{i=1}^{m}\log p(s_i)\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}P(\mathbf s)&=\underbrace{\prod_{i=1}^{m}p(s_i)}_{\text{독립 piece 확률의 곱}}\\\mathbf s^*&=\underbrace{\arg\max_{\mathbf s\in S(X)}}_{\text{가능한 분할 중 최고}}\underbrace{\sum_{i=1}^{m}\log p(s_i)}_{\text{log 확률 합}}\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}P(\mathbf s)=\underbrace{\prod_{i=1}^{m}p(s_i)}_{\text{토큰 확률의 곱}}\\[10pt]\mathbf s^*=\underbrace{\arg\max_{\mathbf s\in S(X)}}_{\text{최적 분할}}\underbrace{\sum_{i=1}^{m}\log p(s_i)}_{\text{로그 확률의 합}}\end{gathered}`}
        operations={[
          { expression: String.raw`\prod_{i=1}^{m}p(s_i)`, annotation: ["한 분할 경로의 piece들이 독립으로 생성됐다고","보고 각 piece 확률을 곱한다.","[▁안, 녕]이면 0.01×0.02=0.0002"] },
          { expression: String.raw`\sum_{i=1}^{m}\log p(s_i)`, annotation: ["작은 확률의 곱 대신 log를 더한다.","[▁안, 녕]은 −4.61+(−3.91)=−8.52,","[▁안녕]은 −6.21"] },
          { expression: String.raw`\arg\max_{\mathbf s\in S(X)}`, annotation: ["문자열을 빈틈없이 덮는 모든 분할 S(X) 중","log 합이 가장 큰(0에 가까운) 경로를 Viterbi로","고른다. −6.21 > −8.52라 [▁안녕]이 이긴다"] },
        ]}
        terms={[
          {
            symbol: "S(X)",
            name: "valid segmentations",
            description: "문자열 X를 현재 vocabulary piece로 빈틈없이 덮는 모든 경로다.",
          },
          {
            symbol: "p(s_i)",
            name: "piece probability",
            description: "training corpus와 현재 vocabulary 아래에서 추정한 각 piece의 확률이다.",
          },
          {
            symbol: String.raw`\mathbf s^*`,
            name: "best path",
            description: "보통 Viterbi dynamic programming으로 찾는 최대 score segmentation이다.",
          },
        ]}
        assumptions={[
          "piece 독립 가정은 segmentation score를 계산하기 위한 model이지 실제 언어가 독립이라는 뜻이 아니다.",
          "normalizer와 unknown·byte-fallback 처리를 거친 문자열을 vocabulary 경로가 완전히 덮을 수 있어야 한다.",
        ]}
        interpretation="Unigram은 최고 score 경로 하나를 고를 수도 있고 확률에 따라 다른 경로를 sampling할 수도 있다. 뒤쪽을 training augmentation으로 쓰는 subword regularization과 production의 deterministic encoding 계약은 따로 관리한다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>‘안녕’을 한 조각으로 읽을 때 점수가 더 높은 이유</h3>
        <p className="leading-7">
          아래에서는 두 경로의 점수를 비교하려고 어휘표를 단순화한다. <code>▁안녕</code>을 읽을 때는 세 조각만 쓸 수 있고 공백 표시 <code>▁</code>만 따로 읽는 조각은 없다고 가정한다.
          각 조각의 확률은 <code>▁안녕</code>이 0.002, <code>▁안</code>이 0.01, <code>녕</code>이 0.02다. 나머지 조각에도 확률이 배정되므로 이 세 값만 더해서는 1이 되지 않는다.
        </p>
        <p className="leading-7">
          한 조각으로 읽는 경로 <code>[▁안녕]</code>의 확률은 0.002다. 두 조각으로 읽는 경로 <code>[▁안, 녕]</code>에서는 두 확률을 곱한다. 0.01 × 0.02 = 0.0002다. 한 조각 경로의 확률은 두 조각 경로의 10배다.
        </p>
        <p className="leading-7">
          그림에서는 확률에 자연로그를 취해 점수로 쓴다. 소수 둘째 자리까지 반올림하면 한 조각 경로의 점수는 −6.21이고 두 조각 경로의 점수는 −4.61 + (−3.91) = −8.52다. −6.21이 0에 더 가깝고 값도 더 크므로 한 조각 경로를 고른다.
        </p>
      </div>

      <h3 id="viterbi" className="scroll-mt-20 text-xl font-bold">가장 높은 점수에서 거꾸로 읽기</h3>
      <ViterbiTableViz />

      <AlgorithmBlock
        title="Viterbi 최적 분할 — 문자열 X를 최대 log-probability 경로로 나누기"
        input={[
          "X: 정규화된 입력 문자열(길이 n)",
          "vocab: piece → log p(piece) 사전(현재 학습된 Unigram vocabulary)",
        ]}
        steps={[
          {
            code: "best[0] = 0; back[0] = null",
            note: "빈 prefix의 점수는 0에서 시작한다.",
          },
          {
            code: "for j in 1..n:\n    best[j] = -infinity",
            note: "위치 j에서 끝나는 최적 경로 점수를 아직 모르는 상태로 초기화한다.",
          },
          {
            code: "    for i in 0..j-1:\n        piece = X[i:j]\n        if piece in vocab:\n            score = best[i] + logp(piece)\n            if score > best[j]:\n                best[j] = score; back[j] = i",
            note: "piece로 끝날 수 있는 모든 시작점 i를 비교해 누적 log-probability가 가장 큰 것을 남기고, 그 선택을 back[j]에 기록한다.",
          },
          {
            code: "path = backtrack(back, n)",
            note: "back 배열을 n에서 0까지 거꾸로 따라가 최적 segmentation 경로를 복원한다.",
          },
        ]}
        output="best[n] (전체 최적 log-probability 합)과 path (선택된 piece 순서)"
        repeatUntil="모든 위치 j=1..n의 best[j]를 채울 때까지 반복한다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          SentencePiece 구현은 NFKC 기반 normalization rule을 포함할 수 있다.
          compatibility normalization은 일부 문자 차이를 합치므로, exact source
          reconstruction이나 code·identifier가 중요하면 model file의
          normalization rule과 원문 offset alignment를 반드시 검사해야 한다.
        </p>
      </div>

      <div
        id="paper-sentencepiece"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">논문 읽기 · Toolkit boundary</p>
        <p className="mt-2 text-sm font-semibold">
          SentencePiece: A simple and language independent subword tokenizer and detokenizer
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          핵심 기여는 end-to-end toolkit이다. language-specific pre-tokenizer에 기대지 않고 raw sentence에서 고정 vocabulary
          size의 model을 학습하며 공백까지 일반 symbol로 다룬다. 품질이 모든 언어에서 같다는 보장까지 논문이 내놓지는 않는다.
        </p>
        <a
          className="mt-3 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline"
          href="https://aclanthology.org/D18-2012/"
          target="_blank"
          rel="noreferrer"
        >
          원 논문과 raw-sentence 설계 보기
        </a>
      </div>

      <div
        id="paper-subword-regularization"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">논문 읽기 · Stochastic segmentation</p>
        <p className="mt-2 text-sm font-semibold">
          Subword Regularization: Improving Neural Network Translation Models with Multiple Subword Candidates
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          하나의 정답 segmentation만 고정하는 대신 Unigram model의 여러 후보를 sampling해 translation model을 학습한 연구다. 보고된 개선은
          실험한 번역 corpus와 model 조건에서 나온 결과이고, sampling을 켠다고 모든 downstream task가 자동으로 좋아지지는 않는다.
        </p>
        <a
          className="mt-3 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline"
          href="https://aclanthology.org/P18-1007/"
          target="_blank"
          rel="noreferrer"
        >
          원 논문과 실험 조건 보기
        </a>
      </div>
    </section>
  );
}
