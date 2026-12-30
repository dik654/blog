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
          subword BPE는 처음의 symbol 열에서 이웃한 pair의 빈도를 세어 가장 자주 붙는 pair를 새 symbol로 병합한다. 이 과정을 반복하면 vocabulary와 순서가 있는 merge table이 남는다. encoding에서는 corpus 빈도를 다시 세지 않고, 이 table의 우선순위대로 입력 symbol을 합친다.
        </p>
      </div>
      <ExplainedFormula
        question="BPE training의 한 round에서 어떤 pair를 새 token으로 만들까?"
        idea={<>현재 corpus segmentation에서 이웃한 symbol pair의 발생 횟수를 모두 센 뒤 가장 많은 pair를 고른다. 병합하면 corpus 표현이 바뀌므로 다음 round의 count도 달라진다.</>}
        formula={String.raw`(a^*,b^*)=\arg\max_{(a,b)\in\mathcal P}\operatorname{count}_{\mathcal C}(a,b)`}
        annotatedFormula={String.raw`\underbrace{(a^*,b^*)}_{\text{새 token이 될 pair}}=\underbrace{\arg\max_{(a,b)\in\mathcal P}}_{\text{인접 pair 중 1등}}\underbrace{\operatorname{count}_{\mathcal C}(a,b)}_{\text{corpus 등장 횟수}}`}
        mobileFormula={String.raw`\begin{gathered}\underbrace{(a^*,b^*)}_{\text{합칠 쌍}}\\[10pt]=\underbrace{\arg\max_{(a,b)\in\mathcal P}}_{\text{최빈 쌍}}\underbrace{\operatorname{count}_{\mathcal C}(a,b)}_{\text{등장 횟수}}\end{gathered}`}
        operations={[
          { expression: String.raw`(a^*,b^*)`, annotation: ["고른 pair는 새 symbol ab가 되어", "vocabulary에 항목 하나로 추가된다"] },
          { expression: String.raw`\arg\max_{(a,b)\in\mathcal P}`, annotation: ["현재 segmentation에서 실제로", "이웃한 pair 후보 가운데 1등을 고른다"] },
          { expression: String.raw`\operatorname{count}_{\mathcal C}(a,b)`, annotation: ["지금까지의 merge를 적용한 corpus에서", "두 symbol이 나란히 나온 횟수", "병합한 뒤에는 다음 round에서 다시 센다"] },
        ]}
        terms={[
          { symbol: String.raw`\mathcal C`, name: "segmented corpus", description: "현재까지 학습한 merge를 적용한 전체 training corpus다." },
          { symbol: String.raw`\mathcal P`, name: "adjacent pairs", description: "현재 segmentation에서 실제로 이웃한 symbol pair의 집합이다." },
          { symbol: "(a^*,b^*)", name: "next merge", description: "새 vocabulary symbol ab가 되는 pair다." },
        ]}
        assumptions={["빈도가 같을 때의 tie-break, word boundary, pre-tokenizer 규칙을 구현에서 고정한다.", "vocabulary budget에 닿을 때까지 greedy하게 반복하므로 전체 최적 compression은 보장하지 않는다."]}
        interpretation="BPE는 merge 당시의 local frequency를 보존한다. token의 형태소성이나 downstream 효용을 직접 최적화하는 식은 아니어서, corpus와 pre-tokenizer가 바뀌면 merge 결과도 달라진다."
      />
      <div className={PROSE}>
        <h3 id="byte-level-tokenization" className="scroll-mt-20">바이트 단위 토큰화는 256가지 바이트에서 시작한다</h3>
        <p className="leading-7">
          byte-level tokenization은 character나 subword 대신 UTF-8 byte 값 0~255를 초기 alphabet으로 삼는다. 어떤 입력이든 결국 byte 열로 표현되므로, training vocabulary에 없던 문자열도 처음부터 알려진 256개 base token만으로 완전히 표현할 수 있다. unknown 문자를 위한 fallback 규칙이 따로 필요 없어 UNK 비율이 정확히 0이 된다.
        </p>
      </div>
      <ByteMergeViz />
      <div className={PROSE}>
        <p className="leading-7">
          한글 ‘안’을 UTF-8로 쓰면 <code>EC 95 88</code> 세 바이트가 나온다. 처음에는 각 바이트가 토큰 하나다. 위 그림처럼 병합표에 두 규칙이 있다고 가정하자. 먼저 <code>EC</code>와 <code>95</code>를 합치면 <code>EC95</code>와 <code>88</code> 두 토큰이 남는다. 다음 규칙으로 이 둘을 합쳐야 ‘안’이 토큰 하나가 된다. 학습용 글에서 드물게 등장한 문자는 이런 규칙을 충분히 배우지 못해 토큰 여러 개로 남을 수 있다.
        </p>
        <p className="leading-7">
          OpenAI GPT-2는 이 byte-to-unicode 매핑 위에 BPE 병합을 적용해 <code>&lt;UNK&gt;</code> 없이 임의의 텍스트를 인코딩했고, 이후 <a href="https://github.com/openai/tiktoken" target="_blank" rel="noreferrer">tiktoken</a>처럼 되돌릴 수 있는 byte-level BPE 구현으로 이어졌다. 그러나 모든 BPE 구현이 byte 기반이거나 항상 lossless인 것은 아니므로 normalizer, regex pre-tokenizer, byte mapping, special-token policy를 함께 확인한다.
        </p>
      </div>
      <div id="paper-gpt2-bytebpe" className={PAPER}>
        <p className="text-xs font-bold text-primary">논문 읽기 · Byte-level BPE</p>
        <p className="mt-2 text-sm font-semibold">Language Models are Unsupervised Multitask Learners (GPT-2)</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          character-level BPE의 256-byte 시작 alphabet을 그대로 쓰되 byte를 출력할 수 있는 unicode 문자로 매핑했다. 그렇게 만든 byte-level BPE encoder는 UNK 없이 임의의 텍스트에 BPE를 적용한다. 이 글이 가져오는 것은 초기 alphabet을 byte로 고정한다는 mechanism 하나뿐이고, 논문의 language-model 성능 주장까지 그대로 옮기지는 않는다.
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
