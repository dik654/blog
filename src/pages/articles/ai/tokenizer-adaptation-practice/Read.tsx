import ShortExplainer from "@/components/viz/ShortExplainer";
import { TOK_READ_SHORT, TOK_ROUND_SHORT } from "./viz/heads.shorts";
import { Link } from "react-router-dom";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE =
  "not-prose my-6 overflow-x-auto rounded-lg border border-border bg-muted/30 p-4 text-sm leading-6";

/** 본문 대응: 3(read) → 4(roundtrip). 조각 경계는 tokenizers 0.23.3의 offsets로 얻은 값(2026-12-25). */
export default function Read() {
  return (
    <>
      <section id="read" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 표에서 읽을 것 셋: 글자당 토큰, 용어 조각, 칸에 드는 비율</h2>
        <ShortExplainer spec={TOK_READ_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            글자당 토큰은 비용과 길이를 한꺼번에 정한다. 같은 문서를 학습하려면 GPT-2 어휘에서는 Qwen3-8B 어휘의 약 2.8배(2.26 ÷ 0.80)의 토큰을 지나가야 하고, 서빙에서는 같은 문맥 길이에 담기는 글이 그만큼 줄어든다. 토큰 단위로 요금을 받는 호스팅 서비스라면 같은 비율이 청구서에도 나타난다.
          </p>
          <p className="leading-7">
            용어 조각은 어디서 끊기는지를 본다. 토큰이 잘게 쪼개졌다고 모델이 그 낱말을 모르는 것은 아니라는 점은 기반 모델 고르기에서 짚었으니, 여기서는 끊긴 모양만 확인한다. 조각의 경계는 인코딩 결과의 offsets로 읽는다.
          </p>
        </div>
        <pre className={PRE}>
{`e = t.encode("임대차보호법", add_special_tokens=False)
[ "임대차보호법"[a:b] for a, b in e.offsets ]

# 출력(2026-12-25, tokenizers 0.23.3)
Qwen3-8B       ['임', '대', '차', '보호', '법']        # 5토큰
KLUE-RoBERTa   ['임대차', '보호', '법']               # 3토큰
GPT-2 "근저당권"(4자)  -> 11토큰, offsets (0,1)(0,1)(0,1)(1,2)(1,2)(1,2)(2,3)(2,3)(3,4)(3,4)(3,4)`}
        </pre>
        <div className={PROSE}>
          <p className="leading-7">
            GPT-2 쪽 offsets에는 같은 글자 구간이 여러 번 나온다. 한 글자가 바이트 조각 둘이나 셋으로 갈라졌다는 신호인데, 이런 조각은 글로 출력하면 깨진 문자로 보이므로 내용은 offsets로 확인한다. Qwen3-8B는 임대차를 글자 셋으로 끊는 반면 한국어 인코더는 한 덩어리로 묶고, 한국어를 많이 본 어휘일수록 분야 용어의 앞부분이 한 칸이다.
          </p>
          <p className="leading-7">
            세 번째는 칸에 드는 비율인데, 최대 길이가 512처럼 정해져 있어 넘는 부분이 잘리는 인코더와 임베딩 모델에서 특히 중요하다. 문서당 토큰 수를 센 뒤 최대 길이 안에 들어오는 문서의 비율을 적어 두고, 95%를 넘지 않으면 문서를 나누는 규칙(청킹)부터 정한다. 나누는 방법 자체는 <Link to="/cs/ai/finetuning-run-guide">학습을 돌린다</Link>의 설정 절과 이어진다.
          </p>
          <p className="leading-7">
            이 표로 후보 모델을 줄이고, 학습의 최대 길이를 정하고, 문서를 나눌지 결정할 수 있다. 다만 토큰 효율이 좋은 어휘가 품질 좋은 모델이라는 뜻은 아니니 품질은 평가셋으로 따로 잰다.
          </p>
        </div>
      </section>

      <section id="roundtrip" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 왕복 검사: 인코딩했다가 풀면 원문이 돌아오나</h2>
        <ShortExplainer spec={TOK_ROUND_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            토큰 수와 함께 꼭 해 볼 검사가 하나 더 있다. 문서를 인코딩한 뒤 디코딩해서 원문과 같은지 보는 것으로, 공백이 사라지거나 글자가 바뀌거나 모르는 글자가 미등록 토큰으로 바뀌면 여기서 드러난다. 한국어에서 가장 흔한 원인은 같은 글자가 코드 포인트 둘 이상으로 표현되는 정규화 문제다.
          </p>
          <p className="leading-7">
            한글 한 글자는 완성형(NFC) 하나로도, 자음과 모음을 낱개로 늘어놓은 조합형(NFD)으로도 쓸 수 있다. 눈에는 같아도 문자열로는 다르며, 일부 파일 시스템이나 복사 경로에서 조합형이 섞여 들어온다. 근저당권설정등기 여덟 글자는 NFD로 바꾸면 코드 포인트 22개가 된다.
          </p>
        </div>
        <pre className={PRE}>
{`import unicodedata
s = "근저당권설정등기"
n = unicodedata.normalize("NFD", s)
ids = t.encode(n, add_special_tokens=False).ids
print(len(s), len(n), len(t.encode(s, add_special_tokens=False).ids), len(ids))
print(t.decode(ids) == s, t.decode(ids) == n)

# 출력(2026-12-25, Qwen3-8B tokenizer.json, tokenizers 0.23.3)
8 22 8 8
True False`}
        </pre>
        <div className={PROSE}>
          <p className="leading-7">
            Qwen3-8B의 tokenizer.json은 정규화 단계가 NFC라서 조합형을 넣어도 8토큰으로 같다. 그런데 디코딩 결과는 완성형 s와 같고 입력 n과는 다르다. 모델에게는 오히려 다행이지만, 학습 자료의 글자를 그대로 돌려받아야 하는 후처리(위치 계산, 글자 단위 라벨)를 한다면 위치가 어긋날 수밖에 없다.
          </p>
          <p className="leading-7">
            모든 토크나이저가 NFC를 해 주지는 않으므로 정규화 단계는 파일에서 직접 확인한다. 열어 보면 normalizer 항목에 이름이 적혀 있고, 없다면 자료 쪽에서 NFC로 통일한 뒤 토크나이저에 넣어야 한다. 한국어 글을 학습 자료로 다듬는 전체 절차는 다른 글(한국어 전처리)에서 다루고, 여기서는 검사법만 본다.
          </p>
          <p className="leading-7">
            왕복 검사의 판정은 단순하다. 자료 100건에서 디코딩 결과가 NFC로 정규화한 원문과 같은지 세어 모두 같으면 통과이고, 다른 건은 미등록 토큰이나 정규화 때문인지 한 건씩 본다. 이 검사는 어휘를 새로 만들 때 더 크게 걸리는데, 그 이야기는 8절의 몫이다.
          </p>
        </div>
      </section>
    </>
  );
}
