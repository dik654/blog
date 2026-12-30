import ShortExplainer from "@/components/viz/ShortExplainer";
import { TOK_ADD_SHORT, TOK_INIT_SHORT, TOK_NOTADD_SHORT } from "./viz/heads.shorts";
import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE =
  "not-prose my-6 overflow-x-auto rounded-lg border border-border bg-muted/30 p-4 text-sm leading-6";

/**
 * 본문 대응: 5(add) → 6(init) → 7(not-add).
 * Qwen3-8B 값은 2026-12-25 모델 저장소의 config.json(vocab_size 151,936, hidden_size 4,096, tie_word_embeddings false)과
 * 저장소 정보(safetensors 총합 8,190,735,360), tokenizer.json(151,669)에서 읽은 것이다.
 */
export default function Add() {
  return (
    <>
      <section id="add" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 토큰을 더할 때 임베딩 표의 여유 줄을 확인한다</h2>
        <ShortExplainer spec={TOK_ADD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            분야 용어나 [이름1] 같은 치환 표지를 한 토큰으로 만들고 싶을 때가 있다. 어휘에 항목을 더하는 일 자체는 한 줄이며, 어려운 것은 그 뒤다. 아래는 Qwen3-8B 토크나이저에 [이름1]과 &lt;표&gt; 두 개를 더해 본 결과로, 모델 쪽은 건드리지 않고 토크나이저만 실행했다.
          </p>
        </div>
        <pre className={PRE}>
{`from tokenizers import Tokenizer
t = Tokenizer.from_file("tokenizer.json")           # Qwen3-8B
text = "계약서에 [이름1]과 <표> 가 나온다"
print(len(t.encode(text, add_special_tokens=False).ids))     # 더하기 전
print(t.add_tokens(["[이름1]", "<표>"]), t.get_vocab_size()) # 더한 개수, 새 어휘 수
print(t.token_to_id("[이름1]"), t.token_to_id("<표>"))
print(len(t.encode(text, add_special_tokens=False).ids))     # 더한 뒤
print(t.add_tokens(["[이름1]"]))                              # 같은 것을 또

# 출력(2026-12-25, tokenizers 0.23.3)
16
2 151671
151669 151670
12
0`}
        </pre>
        <div className={PROSE}>
          <p className="leading-7">
            문장이 16토큰에서 12토큰으로 줄었고(표지가 나오는 곳마다 한 토큰), 새 토큰의 번호는 기존 어휘 끝 번호 151,669와 151,670이다. 이미 있는 항목을 또 더하면 0을 돌려주므로 중복 걱정은 없다. add_tokens 대신 add_special_tokens로 넣으면 디코딩 기본값이 특수 토큰을 건너뛰어 이 판에서는 a &lt;표&gt; b가 a  b로 풀렸으니, 표지가 출력에도 남아야 한다면 일반 토큰으로 더한다.
          </p>
          <p className="leading-7">
            번호가 중요한 까닭은 모델 안에서 토큰 번호가 임베딩 표의 줄 번호이기 때문이다. 새 토큰 151,669번이 오면 모델은 표의 151,669번 줄을 읽어야 하는데, 그 줄이 없거나 비어 있으면 문제가 된다. 이 모델은 사정이 조금 특이해서 아래 계산을 해 본다.
          </p>
        </div>
        <CalculationWalkthrough
          title="Qwen3-8B의 두 표에서 새 토큰 500개가 차지하는 자리"
          question="토큰 500개를 더할 때 여유 줄을 먼저 쓰면 매개변수는 얼마나 늘어날까?"
          scope="vocab_size 151,936, hidden_size 4,096, 입력·출력 표가 따로(tie_word_embeddings false), 전체 8,190,735,360개는 2026-12-25 모델 저장소에서 읽은 값이다. 토큰 500개는 설명용 가정이다."
          steps={[
            { label: "표 하나의 크기", expression: "151,936 × 4,096", result: "622,329,856", reason: "줄 수 × 은닉 크기이며, 입력 표와 출력 표가 따로 있어 두 개다." },
            { label: "두 표의 매개변수", expression: "622,329,856 × 2", result: "1,244,659,712", reason: "전체 8,190,735,360개의 약 15.2%다." },
            { label: "bf16 저장 크기", expression: "1,244,659,712 × 2바이트", result: "약 2.49GB", reason: "어댑터에 표 전체를 넣으면 이만큼이 같이 저장된다." },
            { label: "여유 줄", expression: "151,936 − 151,669", result: "267", reason: "토크나이저 어휘보다 표가 267줄 크다. 두 토큰은 표를 늘리지 않아도 들어간다." },
            { label: "500개를 더하면 필요한 줄", expression: "151,669 + 500", result: "152,169", reason: "기존 표는 151,936줄이므로 표마다 233줄이 더 필요하다." },
            { label: "새 토큰 500개가 쓰는 매개변수", expression: "500 × 4,096 × 2", result: "4,096,000", reason: "두 표에서 새 토큰 500개가 쓸 매개변수는 전체의 약 0.05%다. 표마다 이 중 267줄은 이미 있다." },
          ]}
          conclusion="각 표를 부족한 233줄씩만 늘리면 매개변수가 233 × 4,096 × 2 = 1,908,736개 늘어난다. 기존 여유 줄까지 포함해 토큰 500개에 해당하는 줄은 모두 새 토큰의 뜻을 학습해야 한다."
          caveats={["표 크기와 은닉 크기는 config.json에서 읽었고 이 서버에서 모델을 올려 확인하지 않았다. 표를 늘리는 코드(resize)는 실행하지 않고 문서와 소스의 설명만 확인했다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            표 크기와 어휘 수가 같다고 가정하지 말고, 모델마다 config.json의 vocab_size와 토크나이저의 어휘 수를 나란히 놓고 비교한다. 여유 줄이 있으면 적은 수의 토큰은 표를 늘리지 않고도 들어간다.
          </p>
        </div>
      </section>

      <section id="init" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 빈 줄은 무엇으로 채우고, 누가 학습하나</h2>
        <ShortExplainer spec={TOK_INIT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            새 줄을 무작위로 두면 출력 쪽에서 그 토큰의 확률이 엉뚱하게 튀어 다른 토큰의 분포까지 흔들 수 있다. 이를 막으려고 transformers의 resize_token_embeddings는 mean_resizing의 기본값을 True로 두고 새 줄을 기존 임베딩의 평균과 공분산을 따르는 분포에서 뽑는다. 소스 설명은 이렇게 하면 늘리기 전후의 다음 토큰 확률 분포가 덜 달라진다고 적고 있다.
          </p>
        </div>
        <pre className={PRE}>
{`# transformers 5.27.1 (modeling_utils.py 소스의 시그니처, 2026-12-25 확인. 이 서버에서 실행하지 않음)
model.resize_token_embeddings(new_num_tokens, pad_to_multiple_of=None, mean_resizing=True)

# 어댑터(LoRA)만 학습할 때 새 줄을 학습 대상에 넣는 설정 (PEFT 주 개발 가지 소스의 LoraConfig 필드)
LoraConfig(..., trainable_token_indices=[151669, 151670])`}
        </pre>
        <div className={PROSE}>
          <p className="leading-7">
            여기서 두 번째 함정이 나온다. LoRA는 기반 가중치를 얼려 두는데, 새 줄까지 얼어 있으면 영영 학습되지 못한다. PEFT의 LoraConfig에는 이를 위한 trainable_token_indices가 있어 골라 준 번호의 줄만 학습할 수 있고, 소스 설명은 표 전체를 다시 학습하지 않아도 된다고 적고 있다. 반대로 modules_to_save에 임베딩 층을 넣으면 표 전체가 학습 대상이 되어 위 계산의 2.49GB가 어댑터에 따라 붙는다.
          </p>
          <p className="leading-7">
            이 둘은 소스를 읽어 확인한 것일 뿐 직접 학습을 돌려 본 것은 아니다. PEFT 최신 배포판은 0.22.0인데 위 필드가 그 배포판에 들어 있는지는 확인하지 못했으므로, 쓰기 전에 설치한 판의 LoraConfig를 열어 필드 이름부터 본다. 나머지 학습 설정은 「<Link to="/cs/ai/finetuning-run-guide">학습을 돌린다</Link>」에서 다룬다.
          </p>
        </div>
      </section>

      <section id="not-add" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 굳이 더하지 않는 편이 나을 때</h2>
        <ShortExplainer spec={TOK_NOTADD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            용어를 통째로 한 토큰으로 넣고 싶은 마음은 이해되지만 대개는 이득이 작다. 근저당권설정등기는 이미 글자 조각의 조합으로 모델이 뜻을 배운 낱말이다. 한 토큰으로 바꾸면 그 지식이 새 줄에 이어지지 않아, 사전학습에서 수없이 본 조합을 버리고 내 자료에서 처음부터 배우게 된다.
          </p>
          <p className="leading-7">
            자료가 얼마나 있는지부터 세어야 한다. 학습 자료 3,000건에 용어가 문서마다 평균 2번 나오고 용어를 200개 더한다면 용어당 3,000 × 2 ÷ 200 = 30번 등장한다(모두 가정). 은닉 4,096차원 벡터 하나를 서른 번의 신호로 정해야 하는 셈이라, 새 줄이 쓸모 있게 되기 전에 학습이 끝나기 쉽다.
          </p>
          <p className="leading-7">
            더해도 좋은 경우는 구조 표지처럼 뜻이 하나로 고정되고 아주 자주 나오는 것이 있을 때, 그리고 계속 사전학습을 할 만큼 글이 많을 때다. 채팅 템플릿의 역할 표지는 모델이 이미 정의해 둔 것을 쓰는 것이 원칙이라 <Link to="/cs/ai/chat-format-and-loss-masking">파일 한 줄과 채팅 템플릿</Link> 글에서 다룬다. 용어 몇 개가 아쉬운 정도라면 용어를 표기 하나로 통일하거나, 프롬프트에 설명을 넣거나, 어댑터가 조각 조합에서 뜻을 이어 배우게 두는 더 싼 길부터 시도한다.
          </p>
        </div>
      </section>
    </>
  );
}
