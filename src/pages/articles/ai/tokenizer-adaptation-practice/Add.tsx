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
        <h2 className="mb-6 text-2xl font-bold">5. 토큰을 더하면 임베딩 표에 빈 줄이 생긴다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            분야 용어나 [이름1] 같은 치환 표지를 한 토큰으로 만들고 싶을 때가 있습니다. 어휘에 항목을 더하는 일 자체는 한 줄이고, 어려운 것은 그 뒤입니다. 아래는 Qwen3-8B 토크나이저에 [이름1]과 &lt;표&gt; 두 개를 더해 본 결과로, 모델 쪽은 건드리지 않고 토크나이저만 실행했습니다.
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
            문장이 16토큰에서 12토큰으로 줄었고(표지가 나오는 곳마다 한 토큰), 새 토큰의 번호는 기존 어휘 끝 번호 151,669와 151,670입니다. 이미 있는 항목을 또 더하면 0을 돌려주니 중복 걱정은 없습니다. add_tokens 대신 add_special_tokens로 넣으면 디코딩의 기본값이 특수 토큰을 건너뛰어서 이 판에서는 a &lt;표&gt; b가 a  b로 풀렸으니, 표지가 출력에도 남아야 한다면 일반 토큰으로 더합니다.
          </p>
          <p className="leading-7">
            번호가 중요한 까닭은 모델 안에서 토큰 번호가 임베딩 표의 줄 번호이기 때문입니다. 새 토큰 151,669번이 오면 모델은 표의 151,669번 줄을 읽어야 하고, 그 줄이 없거나 비어 있으면 문제가 됩니다. 이 모델에서는 사정이 조금 특이해서 아래 계산을 해 봅니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · Qwen3-8B 임베딩 표와 토큰 500개의 무게"
          question="새 토큰 500개를 더하면 표를 늘려야 하고 매개변수가 얼마나 늘어나나요?"
          scope="vocab_size 151,936, hidden_size 4,096, 입력·출력 표가 따로(tie_word_embeddings false), 전체 8,190,735,360개는 2026-12-25 모델 저장소에서 읽은 값입니다. 토큰 500개는 설명용 가정입니다."
          steps={[
            { label: "표 하나의 크기", expression: "151,936 × 4,096", result: "622,329,856", reason: "줄 수 × 은닉 크기이고, 입력 표와 출력 표가 따로 있어 두 개입니다." },
            { label: "두 표의 매개변수", expression: "622,329,856 × 2", result: "1,244,659,712", reason: "전체 8,190,735,360개의 약 15.2%입니다." },
            { label: "bf16 저장 크기", expression: "1,244,659,712 × 2바이트", result: "약 2.49GB", reason: "어댑터에 표 전체를 넣으면 이만큼이 같이 저장됩니다." },
            { label: "여유 줄", expression: "151,936 − 151,669", result: "267", reason: "토크나이저 어휘보다 표가 267줄 큽니다. 두 토큰은 표를 늘리지 않아도 들어갑니다." },
            { label: "500개를 더하면 필요한 줄", expression: "151,669 + 500", result: "152,169", reason: "표보다 233줄 모자라 표를 늘려야 합니다." },
            { label: "새 줄의 매개변수", expression: "500 × 4,096 × 2", result: "4,096,000", reason: "두 표에 각 500줄이 느는 양이고 전체의 약 0.05%입니다." },
          ]}
          conclusion="토큰 500개가 늘리는 매개변수는 전체의 0.05%에 불과하지만, 그 줄들은 한 번도 학습된 적이 없다는 점이 문제입니다."
          caveats={["표 크기와 은닉 크기는 config.json에서 읽었고 이 서버에서 모델을 올려 확인하지 않았습니다. 표를 늘리는 코드(resize)는 실행하지 않고 문서와 소스의 설명만 확인했습니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            표 크기와 어휘 수가 같다고 가정하지 말고, 모델마다 config.json의 vocab_size와 토크나이저의 어휘 수를 나란히 놓고 비교합니다. 여유 줄이 있으면 적은 수의 토큰은 표를 늘리지 않고도 들어갑니다.
          </p>
        </div>
      </section>

      <section id="init" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 빈 줄은 무엇으로 채우고, 누가 학습하나</h2>
        <div className={PROSE}>
          <p className="leading-7">
            새 줄을 무작위로 두면 출력 쪽에서 그 토큰의 확률이 엉뚱하게 튀어 다른 토큰의 분포까지 흔들 수 있습니다. transformers의 resize_token_embeddings는 이를 막으려고 mean_resizing의 기본값을 True로 두고 새 줄을 기존 임베딩의 평균과 공분산을 따르는 분포에서 뽑는데, 소스 설명에는 이렇게 하면 늘리기 전후의 다음 토큰 확률 분포가 덜 달라진다고 적혀 있습니다.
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
            여기서 두 번째 함정이 나옵니다. LoRA는 기반 가중치를 얼려 두는데, 새 줄까지 얼어 있으면 영영 학습되지 못하니까요. PEFT의 LoraConfig에는 이를 위한 trainable_token_indices가 있어서 골라 준 번호의 줄만 학습할 수 있고, 소스 설명은 표 전체를 다시 학습하지 않고도 된다고 적고 있습니다. 반대로 modules_to_save에 임베딩 층을 넣으면 표 전체가 학습 대상이 되어 위 계산의 2.49GB가 어댑터에 따라 붙습니다.
          </p>
          <p className="leading-7">
            이 둘은 소스를 읽어 확인한 것이고 직접 학습을 돌려 본 것은 아닙니다. PEFT 최신 배포판은 0.22.0이고 위 필드가 그 배포판에 들어 있는지는 확인하지 못해서, 쓰기 전에 설치한 판의 LoraConfig를 열어 필드 이름부터 봅니다. 학습 설정의 나머지는 <Link to="/cs/ai/finetuning-run-guide">학습을 돌린다</Link>에서 이어집니다.
          </p>
        </div>
      </section>

      <section id="not-add" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 굳이 더하지 않는 편이 나을 때</h2>
        <div className={PROSE}>
          <p className="leading-7">
            용어를 통째로 한 토큰으로 넣고 싶은 마음은 이해되지만, 대개는 이득이 작습니다. 근저당권설정등기는 이미 글자 조각의 조합으로 모델이 뜻을 배운 낱말입니다. 한 토큰으로 바꾸면 그 지식이 새 줄에 이어지지 않아서, 사전학습에서 수없이 본 조합을 버리고 내 자료에서 처음부터 배우게 됩니다.
          </p>
          <p className="leading-7">
            자료가 얼마나 있는지 세어 봐야 합니다. 학습 자료 3,000건에 용어가 문서마다 평균 2번 나오고 용어를 200개 더한다면 용어당 3,000 × 2 ÷ 200 = 30번 등장합니다(모두 가정). 은닉 4,096차원 벡터 하나를 서른 번의 신호로 정해야 하는 셈이고, 새 줄이 쓸모 있게 되기 전에 학습이 끝나기 쉽습니다.
          </p>
          <p className="leading-7">
            더해도 좋은 경우로는 구조 표지처럼 뜻이 하나로 고정되고 아주 자주 나오는 것과, 계속 사전학습을 할 만큼 글이 많은 경우가 있습니다. 채팅 템플릿의 역할 표지는 모델이 이미 정의해 둔 것을 쓰는 것이 원칙이라 <Link to="/cs/ai/chat-format-and-loss-masking">파일 한 줄과 채팅 템플릿</Link> 글에서 다룹니다. 용어 몇 개가 아쉬운 정도라면 비용이 더 싼 길부터 시도하게 되죠. 용어를 표기 하나로 통일하거나, 프롬프트에 용어 설명을 넣거나, 어댑터가 조각 조합에서 뜻을 이어 배우게 두는 것입니다.
          </p>
        </div>
      </section>
    </>
  );
}
