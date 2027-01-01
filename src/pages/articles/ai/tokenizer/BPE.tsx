import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ByteMergeViz from "./viz/ByteMergeViz";
import { BPE_SHORT } from "./viz/bpe.shorts";

const PROSE = "prose prose-neutral dark:prose-invert max-w-none";
const PAPER = "not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4";
const LINK = "mt-3 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline";

export default function BPE() {
  return (
    <section id="bpe" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">BPE는 자주 붙어 나오는 쌍부터 병합 순서를 정한다</h2>
      <ShortExplainer spec={BPE_SHORT} />
      <div className={PROSE}>
        <p className="leading-7">
          서브워드 BPE(subword BPE)는 단어를 더 작은 조각으로 나눠 표현한다. 학습할 때는 이웃한 기호 쌍을 세어 가장 자주 붙어 나오는 두 기호를 하나로 합친다. 한 번 합칠 때마다 이웃이 달라지므로 말뭉치 전체에서 쌍을 다시 센다.
        </p>
        <p className="leading-7">
          그림의 말뭉치에는 <code>lower</code>, <code>low</code>, <code>lo</code>가 한 번씩, <code>er</code>가 세 번 나온다고 가정한다. 처음에는 글자 하나가 기호 하나다. 단어 안에서만 쌍을 세고 병합은 세 번만 한다. 병합 순번(rank)은 0부터 매긴다.
        </p>
        <p className="leading-7">
          처음에는 <code>e r</code>이 <code>lower</code>에서 한 번, <code>er</code>에서 세 번 나와 총 네 번으로 가장 많다. 네 곳을 모두 합치면 <code>lower</code>는 <code>l o w er</code>가 된다. 다시 세면 <code>l o</code>가 세 번으로 가장 많다. 이 쌍을 합치면 <code>lower</code>는 <code>lo w er</code>가 되고 <code>low</code>는 <code>lo w</code>가 된다. 세 번째로 고를 쌍은 두 번 나온 <code>lo w</code>다. 이 쌍까지 합치면 말뭉치에는 <code>low er</code> 한 쌍만 남는다.
        </p>
        <p className="leading-7">
          학습을 마치면 어휘표와 병합표(merge table)가 남는다. 새 입력을 인코딩할 때는 빈도를 다시 세지 않는다. 병합표에서 지금 적용할 수 있는 규칙 중 순번이 가장 작은 규칙부터 쓴다. 이 표로 <code>lower</code>를 읽으면 <code>low</code>와 <code>er</code> 두 조각이 남는다.
        </p>
      </div>
      <ExplainedFormula
        question="BPE는 이번에 어떤 쌍을 합칠까?"
        idea={<>지금까지 배운 규칙을 적용한 말뭉치에서 이웃한 기호 쌍을 센다. 가장 많이 나온 쌍을 골라 두 기호를 하나로 합친다.</>}
        formula={String.raw`(a^*,b^*)=\arg\max_{(a,b)\in\mathcal P}\operatorname{count}_{\mathcal C}(a,b)`}
        annotatedFormula={String.raw`\underbrace{(a^*,b^*)}_{\text{새 토큰이 될 쌍}}=\underbrace{\arg\max_{(a,b)\in\mathcal P}}_{\text{가장 흔한 쌍}}\underbrace{\operatorname{count}_{\mathcal C}(a,b)}_{\text{말뭉치 등장 횟수}}`}
        mobileFormula={String.raw`\begin{gathered}\underbrace{(a^*,b^*)}_{\text{합칠 쌍}}\\[10pt]=\underbrace{\arg\max_{(a,b)\in\mathcal P}}_{\text{최빈 쌍}}\underbrace{\operatorname{count}_{\mathcal C}(a,b)}_{\text{등장 횟수}}\end{gathered}`}
        operations={[
          { expression: String.raw`(a^*,b^*)`, annotation: ["두 기호를 합쳐 만든 기호 ab를", "어휘표에 추가한다"] },
          { expression: String.raw`\arg\max_{(a,b)\in\mathcal P}`, annotation: ["현재 이웃한 기호 쌍 가운데", "가장 많이 나온 쌍을 고른다"] },
          { expression: String.raw`\operatorname{count}_{\mathcal C}(a,b)`, annotation: ["현재 말뭉치에서 두 기호가", "나란히 나온 횟수다", "한 번 합칠 때마다 다시 센다"] },
        ]}
        terms={[
          { symbol: String.raw`\mathcal C`, name: "기호로 나눈 말뭉치", description: "지금까지 배운 병합 규칙을 적용한 학습 자료 전체다." },
          { symbol: String.raw`\mathcal P`, name: "이웃한 쌍", description: "현재 말뭉치에서 실제로 나란히 나온 기호 쌍의 집합이다." },
          { symbol: "(a^*,b^*)", name: "다음에 합칠 쌍", description: "새로 만든 기호 ab로 바꿀 두 기호다." },
        ]}
        assumptions={["빈도가 같을 때 고르는 기준, 단어 경계, 사전 분리 규칙을 미리 정한다.", "정해 둔 어휘 수에 도달할 때까지 매번 그때 가장 흔한 쌍을 합친다. 이 방법이 전체를 가장 짧게 압축한다고 보장할 수는 없다."]}
        interpretation="BPE의 병합 순서는 각 단계에서 센 빈도에 따라 정해진다. 말뭉치나 사전 분리 규칙이 바뀌면 순서도 달라질 수 있다. 이렇게 고른 조각이 형태소와 일치하거나 이후 과제에 가장 유용하다는 보장은 없다."
      />
      <div className={PROSE}>
        <h3 id="byte-level-tokenization" className="scroll-mt-20">바이트 단위 토큰화는 256가지 바이트에서 시작한다</h3>
      </div>
      <ByteMergeViz />
      <div className={PROSE}>
        <p className="leading-7">
          바이트 단위 토큰화(byte-level tokenization)는 0부터 255까지의 바이트 값마다 토큰을 하나씩 둔다. 학습할 때 한 번도 보지 못한 글자라도 UTF-8로 적으면 이 표에 있는 값들로만 이뤄진다. 따라서 바이트 토큰을 모두 갖춘 이 예에서는 미등록 토큰(UNK)으로 바꿔야 하는 글자가 없다.
        </p>
        <p className="leading-7">
          한글 ‘안’을 UTF-8로 쓰면 <code>EC 95 88</code> 세 바이트가 나온다. EC, 95, 88은 각 바이트의 값을 16진수로 적은 것이다. 처음에는 각 바이트가 토큰 하나다. 토큰 번호는 앞 절처럼 어휘표에서 따로 찾는다. 위 그림처럼 병합표에 두 규칙이 있다고 가정하자. 먼저 <code>EC</code>와 <code>95</code>를 합치면 <code>EC95</code>와 <code>88</code> 두 토큰이 남는다. 다음 규칙으로 이 둘을 합쳐야 ‘안’이 토큰 하나가 된다. 학습 자료에 드물게 등장한 글자는 병합 규칙이 적어 여러 토큰으로 남을 수 있다.
        </p>
        <p className="leading-7">
          <a href="https://github.com/openai/gpt-2/blob/master/src/encoder.py" target="_blank" rel="noreferrer">GPT-2의 인코더</a>는 256가지 바이트 값을 서로 다른 유니코드 문자에 하나씩 대응시킨다. 공백이나 제어 문자도 이 표를 거치면 병합할 기호로 다룰 수 있다. <a href="https://github.com/openai/tiktoken" target="_blank" rel="noreferrer">tiktoken</a>도 바이트 단위 BPE를 쓴다. 원문을 그대로 되찾아야 한다면 바이트 대응표와 함께 정규화, 사전 분리, 특수 토큰 처리 규칙을 확인한다.
        </p>
      </div>
      <div id="paper-gpt2-bytebpe" className={PAPER}>
        <p className="text-xs font-bold text-primary">논문 읽기 · Byte-level BPE</p>
        <p className="mt-2 text-sm font-semibold">Language Models are Unsupervised Multitask Learners (GPT-2)</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          문자 단위 BPE에서 아직 본 적 없는 문자를 처리하려면 어떤 시작 기호가 필요할까? GPT-2 논문의 2.2절은 시작 기호를 바이트 256가지로 정하면 모든 UTF-8 문자열을 표현할 수 있다고 설명한다. 그림의 두 병합 규칙은 이 원리를 보여 주려고 만든 예다. 실제 모델에서 ‘안’의 토큰 수는 그 모델의 병합표로 확인한다.
        </p>
        <a className={LINK} href="https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf" target="_blank" rel="noreferrer">원 논문 보기</a>
      </div>
      <div id="paper-bpe" className={PAPER}>
        <p className="text-xs font-bold text-primary">논문 읽기 · Subword BPE</p>
        <p className="mt-2 text-sm font-semibold">Neural Machine Translation of Rare Words with Subword Units</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          희귀 단어와 open vocabulary 번역을 위해 character sequence에 BPE를 적용해, 자주 나오는 character sequence를 subword로 학습했다. 현대 byte-level tokenizer의 normalization·regex·special-token 규격까지 이 논문이 정한 것은 아니다.
        </p>
        <a className={LINK} href="https://arxiv.org/abs/1508.07909" target="_blank" rel="noreferrer">원 논문과 학습 절차 보기</a>
      </div>
    </section>
  );
}
