import { KO_NFC_SHORT, KO_COMPAT_SHORT } from "./viz/heads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { NORMALIZE_SHORT } from "./viz/normalize.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

const SAME_NAME = `import unicodedata as u
a = u.normalize("NFC", "보고서_최종.txt")      # 완성형으로 적은 이름
b = u.normalize("NFD", "보고서_최종.txt")      # 조합형으로 적은 같은 이름
print(a == b, len(a), len(b), len(a.encode()), len(b.encode()))
# 직접 실행한 출력(파이썬 3.12.3, 유니코드 15.0.0):
# False 10 16 20 38`;

const ONE_CHAR = `s = "한"
for f in ("NFC", "NFD"):
    t = u.normalize(f, s)
    print(f, len(t), len(t.encode()), " ".join("U+%04X" % ord(c) for c in t))
# 직접 실행한 출력:
# NFC 1 3 U+D55C
# NFD 3 9 U+1112 U+1161 U+11AB`;

const COUNT = `from tokenizers import Tokenizer            # tokenizers 0.23.3
t = Tokenizer.from_file("tokenizer.json")
x = "근저당권설정등기를 말소하였다"
for f in ("NFC", "NFD"):
    print(f, len(t.encode(u.normalize(f, x)).ids))
# 직접 실행한 출력, GPT-2 tokenizer.json:    NFC 39, NFD 111
# 직접 실행한 출력, Qwen2.5-0.5B tokenizer.json: NFC 11, NFD 11`;

/**
 * 본문 대응: 1(overview) → 2(nfc) → 3(compat). 출력은 모두 이 서버의 임시 가상환경(파이썬 3.12.3 표준 라이브러리 unicodedata, 유니코드 15.0.0)에서 직접 실행한 값이다.
 * 토큰 수는 tokenizers 0.23.3과 공개 tokenizer.json 두 개(GPT-2 MIT, Qwen2.5-0.5B Apache-2.0)로 직접 센 값이다.
 */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 눈으로 같은 파일 이름이 같지 않다고 나온다</h2>
        <ShortExplainer spec={NORMALIZE_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            법령 해설서에서 뽑은 학습 자료를 정리하다 보니 &quot;보고서_최종.txt&quot;가 두 번 나왔다. 눈으로는 한 글자도 다르지 않은데 같은지 비교하면 거짓이 나오고, 글자 수가 10과 16, UTF-8 바이트가 20과 38이니 둘은 아예 다른 문자열이다(가상으로 만든 이름이다).
          </p>
        </div>
        <pre className={PRE}>{SAME_NAME}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            한글은 글자 하나를 완성형 코드 한 칸으로 적을 수도 있고 초성·중성·종성 자모 세 칸으로 풀어 적을 수도 있다. 어느 쪽이 들어오는지는 파일을 만든 프로그램이나 문서를 뽑아 낸 도구에 달려 있어(어떤 도구가 어느 쪽을 내는지는 이번에 확인하지 못했다), 자료를 여러 출처에서 모을수록 두 모양이 섞일 가능성이 커진다.
          </p>
          <p className="leading-7">
            학습 자료로 쓸 한국어 글은 이 문제 말고도 줄이 뜬금없이 끊긴 PDF 추출문, 쪽 번호와 머리말, 안 보이는 공백, 띄어쓰기가 제각각인 글을 함께 데려온다. 그래서 가장 값싼 통일부터 시작해 한국어에서 특히 조심할 곳을 하나씩 짚고, 형태소 분석처럼 모델 입력에는 오히려 해로울 수 있는 처리가 언제 필요한지로 마무리한다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            유니코드 정규화 자체(NFC, NFD, NFKC가 무엇이고 어떻게 분해하고 합치는지)는 <Link to="/cs/ai/text-unicode-encoding#normalization">텍스트 인코딩 글</Link>이 정의한다. 여기서는 그것을 한국어 학습 자료에 적용할 때 무엇을 고르고 무엇을 남기는지에 집중하며, 중복을 가리는 법은 <Link to="/cs/ai/training-data-quality-gates#dedup">자료 모으기 ③</Link>, 토크나이저의 동작은 <Link to="/cs/ai/tokenizer">토크나이저</Link>에 맡긴다.
          </p>
        </div>
        <ContentBoundary article="korean-text-preprocessing" />
      </section>

      <section id="nfc" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 조합형과 완성형: 토큰이 세 배가 될 수 있다</h2>
        <ShortExplainer spec={KO_NFC_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            글자 하나로 줄여서 보면 차이가 선명하다. 한은 완성형으로 코드 한 칸에 3바이트인데 조합형으로는 U+1112, U+1161, U+11AB 세 칸에 9바이트가 된다. 두 모양을 서로 바꾸는 것이 정규화이고, 조합형으로 풀어 주는 쪽이 NFD, 완성형으로 합쳐 주는 쪽이 NFC다.
          </p>
        </div>
        <pre className={PRE}>{ONE_CHAR}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            이 차이가 학습에 닿는 곳은 토크나이저다. 영어 위주로 만든 바이트 단위 토크나이저는 한글 완성형도 이미 바이트 조각으로 쪼개는데, 조합형이 들어오면 바이트가 두 배 반 넘게 늘어난 만큼 토큰도 늘어난다. 같은 문장을 공개 토크나이저 파일 두 개로 직접 세어 봤다.
          </p>
        </div>
        <pre className={PRE}>{COUNT}</pre>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">문장(가상)</th>
                <th className="py-2 pr-3">GPT-2 토크나이저 NFC → NFD</th>
                <th className="py-2">Qwen2.5-0.5B 토크나이저 NFC → NFD</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b"><td className="py-2 pr-3">근저당권설정등기를 말소하였다 (15자)</td><td className="py-2 pr-3">39 → 111</td><td className="py-2">11 → 11</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">환불은 구매 후 7일 이내에 신청할 수 있습니다. (27자)</td><td className="py-2 pr-3">53 → 137</td><td className="py-2">18 → 18</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">한 (1자)</td><td className="py-2 pr-3">2 → 9</td><td className="py-2">1 → 1</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            오른쪽 열이 같은 이유는 Qwen 쪽 tokenizer.json에 정규화가 내장되어 있기 때문이다. 파일을 열어 보면 normalizer 항목이 NFC로 되어 있어 조합형 입력도 토큰으로 쪼개기 전에 완성형이 되고, GPT-2 파일에는 그 항목이 없다(2026-12-25에 받은 공개 파일, 각각 MIT와 Apache-2.0으로 표기).
          </p>
          <p className="leading-7">
            쓰려는 모델의 tokenizer.json에서 normalizer를 먼저 열어 보면 NFC를 내가 걸어야 하는지 이미 걸려 있는지 알 수 있다.
          </p>
          <p className="leading-7">
            다만 이미 걸려 있다고 내 쪽 처리를 생략해도 된다는 뜻은 아니다. 학습 파일을 거르고 중복을 찾고 글자 수로 길이를 재는 일은 토크나이저 바깥에서 일어나고, 모델을 다른 엔진으로 옮기면 그 엔진이 같은 정규화를 해 줄지 장담할 수 없기 때문이다. 그래서 학습 자료를 만드는 첫 줄에 NFC를 두는 것을 기본으로 삼는다.
          </p>
        </div>
      </section>

      <section id="compat" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 호환 문자 접기(NFKC)는 편하지만 ㅋㅋㅋ를 바꿔 놓는다</h2>
        <ShortExplainer spec={KO_COMPAT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            NFC가 같은 글자의 다른 저장 모양만 맞춘다면 NFKC는 모양이 다른 비슷한 문자까지 접는다. 법령이나 약관 문서에 많이 나오는 문자를 몇 개 넣어 직접 돌려 보니 아래처럼 바뀌었다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">원문(가상)</th>
                <th className="py-2 pr-3">NFKC 결과</th>
                <th className="py-2">읽는 법</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">㈜한빛</td><td className="py-2 pr-3">(주)한빛</td><td className="py-2">검색·비교에는 이롭다</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">제①항, 10㎏, ｋｇ, Ⅲ</td><td className="py-2 pr-3">제1항, 10kg, kg, III</td><td className="py-2">조항 번호와 단위가 보통 글자가 된다</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">m², H₂O</td><td className="py-2 pr-3">m2, H2O</td><td className="py-2">위·아래 첨자의 뜻이 사라진다</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">말줄임표 …</td><td className="py-2 pr-3">...</td><td className="py-2">글자 수가 1에서 3으로 늘어난다</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">ㅋㅋㅋ, ㄱㅅ</td><td className="py-2 pr-3">ᄏᄏᄏ, ᄀᄉ (U+110F, U+1100, U+1109)</td><td className="py-2">낱자 자모가 조합용 초성으로 바뀐다</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            마지막 줄이 한국어 대화 자료에서 특히 위험한 부분이다. 호환용 낱자 ㅋ(U+314B)이 NFKC를 지나면 조합용 초성 ᄏ(U+110F)이 되어, 눈으로는 비슷해도 코드가 다른 글자가 된다. 토큰 수도 달라져 위의 두 토크나이저로 &quot;ㅋㅋㅋ 이거 대박&quot;을 세면 GPT-2는 14에서 21, Qwen2.5는 7에서 10으로 늘었다(직접 실행).
          </p>
          <p className="leading-7">
            그래서 규칙을 둘로 나눈다. 모델이 읽을 학습 본문과 서빙 입력에는 NFC만 걸고, 같은 글인지 비교하는 열쇠(중복 판정, 평가 정답 비교)에는 NFKC를 걸어도 된다. 비교 열쇠는 원문을 바꾸지 않고 옆에 따로 계산해 두는 값이라 접어서 생기는 손실이 학습에 닿지 않으며, 앞 글의 중복 판정 코드가 NFKC를 쓰는 것도 그런 쓰임이다.
          </p>
        </div>
      </section>
    </>
  );
}
