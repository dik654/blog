import ShortExplainer from "@/components/viz/ShortExplainer";
import { TOK_BUILD_SHORT, TOK_SWAP_SHORT, TOK_VERSION_SHORT } from "./viz/heads.shorts";
import { Link } from "react-router-dom";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE =
  "not-prose my-6 overflow-x-auto rounded-lg border border-border bg-muted/30 p-4 text-sm leading-6";

/**
 * 본문 대응: 8(build) → 9(swap) → 10(versions).
 * 8절 표는 직접 만든 가상 말뭉치(3,000문장, 법률 용어 8개 × 8개 × 6 × 6 조합)로 tokenizers 0.23.3에서 학습해 얻은 값(2026-12-25).
 * 9절의 번호 1234와 "법원" 번호는 Qwen3-8B, KLUE-RoBERTa, GPT-2의 tokenizer.json에서 읽은 값.
 */
export default function Build() {
  return (
    <>
      <section id="build" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 새로 학습할 때 정할 네 가지</h2>
        <ShortExplainer spec={TOK_BUILD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            새 토크나이저를 학습할 일은 많지 않다. 모델을 처음부터 학습하거나, 기반 모델의 어휘가 내 언어와 분야를 거의 덮지 못할 때뿐이다. 그럴 때 BPE냐 Unigram이냐보다 더 큰 영향을 주는 것이 아래 네 가지이며, 알고리즘의 원리는 <Link to="/cs/ai/tokenizer">토크나이저</Link>에 있다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">정할 것</th>
                <th className="py-2 pr-3">고르는 기준</th>
                <th className="py-2">확인하는 법</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">바이트 수준 여부</td><td className="py-2 pr-3">처음 보는 글자가 나와도 미등록 토큰 없이 처리하려면 바이트 수준</td><td className="py-2">낯선 글자 문장의 미등록 토큰 수, 왕복 검사</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">어휘 크기</td><td className="py-2 pr-3">크면 문장이 짧아지고 임베딩 표가 커진다</td><td className="py-2">글자당 토큰, 표 매개변수 수</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">학습 말뭉치</td><td className="py-2 pr-3">모델 학습 말뭉치의 표본이고 평가셋은 뺀다</td><td className="py-2">학습 분포와 평가 분포의 글자당 토큰</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">정규화와 특수 토큰</td><td className="py-2 pr-3">NFC로 통일하고 채팅 템플릿 표지를 처음부터 넣는다</td><td className="py-2">tokenizer.json의 normalizer, 특수 토큰 번호</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            첫째와 둘째가 어떻게 갈리는지는 아주 작은 실험으로 볼 수 있다. 법률 용어 조합으로 직접 만든 3,000문장(가상 말뭉치)에서 같은 설정으로 두 종류를 학습하고, 학습 분포와 닮은 문장 200개의 글자당 토큰과 처음 보는 글자가 섞인 문장 세 개의 미등록 토큰을 센다. 아래 학습 코드는 요점만 옮겼다.
          </p>
        </div>
        <pre className={PRE}>
{`# tokenizers 0.23.3
from tokenizers import Tokenizer, models, trainers, normalizers, pre_tokenizers, decoders

tk = Tokenizer(models.BPE())                          # 미등록 토큰 없는 바이트 수준
tk.normalizer = normalizers.NFC()
tk.pre_tokenizer = pre_tokenizers.ByteLevel(add_prefix_space=False)
tk.decoder = decoders.ByteLevel()
trainer = trainers.BpeTrainer(vocab_size=2000, min_frequency=2,
                              initial_alphabet=pre_tokenizers.ByteLevel.alphabet())
tk.train_from_iterator(corpus, trainer)               # corpus: 문장 문자열의 반복자

# 비교용: 글자 수준 BPE는 models.BPE(unk_token="<unk>"), pre_tokenizer=Metaspace(),
# trainer에 special_tokens=["<unk>"]를 넣어 같은 말뭉치로 학습`}
        </pre>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">종류, 요청 어휘 → 실제</th>
                <th className="py-2 pr-3">글자당 토큰(닮은 문장)</th>
                <th className="py-2 pr-3">낯선 문장 3개의 미등록 토큰</th>
                <th className="py-2">낯선 문장 3개의 왕복</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">글자 수준, 100 → 100</td><td className="py-2 pr-3">0.78</td><td className="py-2 pr-3">23</td><td className="py-2">셋 다 실패</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">글자 수준, 150 → 150</td><td className="py-2 pr-3">0.48</td><td className="py-2 pr-3">23</td><td className="py-2">셋 다 실패</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">글자 수준, 400·2,000 → 204</td><td className="py-2 pr-3">0.22</td><td className="py-2 pr-3">23</td><td className="py-2">셋 다 실패</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">바이트 수준, 400 → 400</td><td className="py-2 pr-3">0.74</td><td className="py-2 pr-3">0</td><td className="py-2">셋 다 성공</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">바이트 수준, 2,000 → 495</td><td className="py-2 pr-3">0.26</td><td className="py-2 pr-3">0</td><td className="py-2">셋 다 성공</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표에서 먼저 눈에 띄는 것은 글자 수준 어휘다. 말뭉치에 없던 글자(한자 抵當權, 학습에 없던 한글 낱자)를 미등록 토큰 23개로 바꿔 버려 디코딩해도 원문이 돌아오지 않는데, 바이트 수준은 미등록 토큰이 0이고 왕복이 모두 맞는다. 대신 낯선 문장 하나(수술 후 3일째부터 미열이 지속되었다.)는 39토큰으로 불어났다. 글자 수준에서는 같은 문장이 20토큰이었지만 미등록 토큰이 섞인 값이라 비교할 수 없다.
          </p>
          <p className="leading-7">
            두 번째로, 요청한 어휘 크기가 그대로 나오지 않는다. 합칠 쌍이 더는 없으면 학습이 먼저 멈추기 때문에 2,000을 요청해도 글자 수준은 204, 바이트 수준은 495에서 끝났는데, 3,000문장짜리 가상 말뭉치라 단어 조합이 얼마 되지 않은 탓이다. 실제 어휘를 가득 채우려면 말뭉치가 얼마나 커야 하는지는 이번에 확인하지 못했다.
          </p>
          <p className="leading-7">
            세 번째로, 어휘 크기는 곧바로 표 크기가 된다. 은닉 크기 256인 소형 모델에서 어휘 8,000이면 임베딩이 8,000 × 256 = 2,048,000개, 32,000이면 8,192,000개다. 본체가 600만 개 안팎(가정)인 모델이면 어휘 3만 2천이 모델의 절반을 넘으므로 작은 모델일수록 어휘를 작게 잡는다. 작은 모델에서 어휘와 나머지 크기를 함께 정하는 문제는 <Link to="/cs/ai/small-language-model-design">작은 언어 모델 설계</Link> 글에서 이어진다.
          </p>
        </div>
      </section>

      <section id="swap" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 토크나이저를 바꾸면 모델이 왜 다시 배워야 하나</h2>
        <ShortExplainer spec={TOK_SWAP_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            새 토크나이저를 만들었다고 기반 모델에 그대로 물릴 수는 없다. 모델의 임베딩 표는 어휘의 번호 순서대로 학습되어 있어서 같은 번호가 새 어휘에서는 전혀 다른 조각을 가리키기 때문이다. 세 토크나이저 파일에서 번호 1234가 무엇인지 열어 보면 바로 보인다.
          </p>
        </div>
        <pre className={PRE}>
{`# 출력(2026-12-25, 각 저장소의 tokenizer.json, tokenizers 0.23.3)
id 1234 :  Qwen3-8B 'Item'   KLUE-RoBERTa '삭'   GPT-2 'Ġput'      # 'Ġ'는 앞 공백을 뜻함
"법원"  :  Qwen3-8B [126270, 54321] (2토큰)   KLUE-RoBERTa [4772] (1토큰)`}
        </pre>
        <div className={PROSE}>
          <p className="leading-7">
            Qwen3-8B 모델에 KLUE의 토크나이저를 붙이면 법원이라는 낱말이 4772번으로 들어가는데, 모델이 4772번 줄에서 읽는 것은 자기 어휘의 4772번 조각이 갖는 뜻이다. 줄 수가 달라 입력 표가 맞지 않는 것은 물론이고, 줄 수를 맞춘다 해도 번호마다 가리키는 의미가 전부 엉뚱하다. 위쪽 층들도 그 표의 벡터 배치에 맞춰 학습되어 있어 함께 어긋난다.
          </p>
          <p className="leading-7">
            어휘를 통째로 갈아 끼우려면 임베딩 표부터 위쪽 층까지 모델을 다시 학습하는 규모의 일이 된다. 새 어휘와 옛 어휘에 같은 조각이 있으면 그 줄을 옮겨 올 수 있다는 방법도 있지만, 이번에 문서로 확인하지 못해 소개만 하고 절차는 쓰지 않는다. 그래서 현실에서는 어휘가 이미 괜찮은 다른 기반 모델을 고르거나 5절처럼 토큰 몇 개만 더하는 쪽을 택하게 된다.
          </p>
        </div>
      </section>

      <section id="versions" data-teach-level="8" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 도구 판 주의: 0.23에서 쓰던 코드가 1.0에서는 다르다</h2>
        <ShortExplainer spec={TOK_VERSION_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            2026-12-25 현재 tokenizers의 최신 배포는 1.0.1인데, 같은 날 확인한 transformers 5.27.1은 tokenizers 0.23.1 이상 0.24 미만만 받는다. 모델 학습 코드와 한 환경에 넣으려면 0.23대를 써야 해서 이 글의 코드도 0.23.3 기준이다. 1.0에서 돌리려면 바꿔야 하는 곳이 있어 직접 설치해 확인했다.
          </p>
        </div>
        <pre className={PRE}>
{`# tokenizers 1.0.1 (별도 가상환경에서 실행, 2026-12-25)
from tokenizers import Tokenizer
t = Tokenizer.from_file("tokenizer.json")      # tokenizer.json은 그대로 읽힘
hasattr(t, "encode")                           # False: Tokenizer에는 encode가 없다
c = t.compile()                                # CompiledTokenizer를 얻는다
len(c.encode("근저당권설정등기", add_special_tokens=False).ids)   # 8
# 패키지에 trainers 모듈이 보이지 않았다(models, normalizers, pre_tokenizers 등은 있음)`}
        </pre>
        <div className={PROSE}>
          <p className="leading-7">
            1.0에서 Tokenizer는 편집 가능한 명세이고, compile()로 얻은 CompiledTokenizer가 encode와 decode를 맡는다. 설치한 1.0.1 패키지에는 trainers 모듈이 없었고, 1.0 문서의 Trainers 페이지(2026-12-25 확인)에도 &quot;TODO — coming soon&quot;이라는 안내와 클래스 이름 목록뿐이다.
          </p>
          <p className="leading-7">
            그래서 토크나이저를 새로 학습하는 일은 0.23대에서 하는 것이 안전하고, 토큰 수 세기는 1.0에서도 compile()을 거치면 된다. 글이나 노트에 코드를 남길 때도 판 번호를 함께 적어 둔다. 같은 파일과 같은 판이면 누구나 같은 숫자를 얻고, 판이 올라가 줄이 바뀌면 어디가 달라졌는지도 바로 짚을 수 있다.
          </p>
        </div>
      </section>
    </>
  );
}
