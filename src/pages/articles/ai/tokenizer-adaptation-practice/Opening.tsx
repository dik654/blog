import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import WindowFitViz from "./viz/WindowFitViz";
import { TOKEN_ROW_SHORT } from "./viz/token.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE =
  "not-prose my-6 overflow-x-auto rounded-lg border border-border bg-muted/30 p-4 text-sm leading-6";

/** 본문 대응: 1(overview) → 2(count). 숫자는 ../tokenizer-adaptation-practice.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 한국어 문서 600자를 512토큰 칸에 넣었더니</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            한국어 계약 문서를 분류하는 작은 인코더를 학습한다고 해 봅시다(설명용으로 구성한 가상 사례입니다). 문서는 평균 600자이고 모델이 한 번에 받는 길이는 512토큰인데, 토크나이저가 영어 위주 어휘라면 문서가 칸에 들어가지 않습니다.
          </p>
          <p className="leading-7">
            한국어 세 문장(138자)을 영어 위주 어휘인 GPT-2 토크나이저로 세면 312토큰, 글자 하나에 2.26토큰입니다. 같은 비율이면 600자 문서는 1,356토큰이라 512에서 잘리고, 모델이 읽는 것은 앞 226자뿐이며 뒤쪽 조항과 서명 부분은 보지도 못한 채 학습합니다.
          </p>
          <p className="leading-7">
            같은 세 문장을 Qwen3-8B 어휘로 세면 110토큰(글자당 0.80), 한국어 인코더 KLUE-RoBERTa 어휘로 세면 75토큰(글자당 0.54)입니다. 600자 문서가 각각 478토큰, 326토큰이라 둘 다 512칸에 들어갑니다. 어휘 하나를 잘못 고른 탓에 모델이 문서의 38%만 보는 셈입니다.
          </p>
          <p className="leading-7">
            그래서 토크나이저를 고치겠다고 나서기 전에 먼저 이 숫자를 내 문서로 세어 봅니다. 세어 보고 나서야 그대로 쓸지, 토큰을 더할지, 아예 새로 만들지가 갈리는데, 대부분은 첫 번째로 끝나고 새로 만드는 쪽은 드뭅니다. <Link to="/cs/ai/base-model-selection">기반 모델 고르기</Link>에서 한 번 해 본 토큰 세기를 이번에는 내 자료로 끝까지 밀고 가 봅니다.
          </p>
        </div>
        <ShortExplainer spec={TOKEN_ROW_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림의 23, 8, 5는 낱말 하나(근저당권설정등기, 8자)를 세 어휘로 센 값이고, 뒤쪽 두 장면이 이 글의 나머지를 요약합니다. 토큰을 더하면 임베딩 표에 빈 줄이 하나 생기고 그 줄은 채워서 학습시켜야 쓸모가 생깁니다. 토크나이저의 동작 원리(BPE, WordPiece)는 <Link to="/cs/ai/tokenizer">토크나이저</Link>에서 다룬 것으로 갈음합니다.
          </p>
        </div>
        <ContentBoundary article="tokenizer-adaptation-practice" />
      </section>

      <section id="count" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 세어 보기: 용어 200개와 문서 100건이면 충분하다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            필요한 것은 내 분야에서 실제로 쓰는 용어 200개와 학습·서빙에 쓸 실제 문서 100건이 전부이고, 후보 모델마다 tokenizer.json 한 파일을 내려받아 같은 계산을 돌립니다. 모델 전체를 받을 필요가 없어서 후보가 열 개여도 몇 분이면 끝납니다.
          </p>
        </div>
        <pre className={PRE}>
{`# tokenizers 0.23.3  (pip install "tokenizers<0.24")
from tokenizers import Tokenizer
t = Tokenizer.from_file("tokenizer.json")          # 모델 저장소에서 내려받은 파일
n = lambda s: len(t.encode(s, add_special_tokens=False).ids)

per_term = sum(n(w) for w in terms) / len(terms)    # 용어당 평균 토큰 수
per_char = sum(n(d) for d in docs) / sum(len(d) for d in docs)   # 글자당 토큰
fit = sum(n(d) <= 512 for d in docs) / len(docs)    # 최대 길이 칸에 들어가는 문서 비율`}
        </pre>
        <div className={PROSE}>
          <p className="leading-7">
            아래는 2026-12-25에 실제로 돌려 얻은 값입니다. 용어는 법률·의료 낱말 여섯 개, 문서는 제가 지어 쓴 문장 세 개(138자)라 표본이 작고, 모양을 보이는 것이 목적입니다. 평균이 아니라 문서당 토큰 수의 95% 분위수로 최대 길이를 판단하는 쪽이 안전하니 실제 100건에서는 분위수까지 같이 뽑습니다.
          </p>
        </div>
        <pre className={PRE}>
{`# 출력(2026-12-25, tokenizers 0.23.3, 특수 토큰 제외)
GPT-2         vocab  50,257  용어 평균 15.5토큰  글자당 2.26  512칸에 약 226자
Qwen3-8B      vocab 151,669  용어 평균  5.2토큰  글자당 0.80  512칸에 약 640자
KLUE-RoBERTa  vocab  32,000  용어 평균  3.3토큰  글자당 0.54  512칸에 약 942자`}
        </pre>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">용어(글자 수)</th>
                <th className="py-2 pr-3">GPT-2</th>
                <th className="py-2 pr-3">Qwen3-8B</th>
                <th className="py-2">KLUE-RoBERTa</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">근저당권설정등기(8)</td><td className="py-2 pr-3">23</td><td className="py-2 pr-3">8</td><td className="py-2">5</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">심근경색(4)</td><td className="py-2 pr-3">12</td><td className="py-2 pr-3">4</td><td className="py-2">3</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">항생제(3)</td><td className="py-2 pr-3">8</td><td className="py-2 pr-3">3</td><td className="py-2">1</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">소유권이전(5)</td><td className="py-2 pr-3">14</td><td className="py-2 pr-3">5</td><td className="py-2">4</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">임대차보호법(6)</td><td className="py-2 pr-3">18</td><td className="py-2 pr-3">5</td><td className="py-2">3</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">채권자대위권(6)</td><td className="py-2 pr-3">18</td><td className="py-2 pr-3">6</td><td className="py-2">4</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            첫 절의 600자 문서는 이 표의 글자당 값에서 나왔고, 그 계산을 장부로 펼치면 아래와 같습니다. 문서 길이 600자는 가정이고 비율은 위 출력의 세 문장에서 얻은 값이라 표본이 작습니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 600자 문서가 512토큰 칸에 얼마나 들어가나"
          question="영어 위주 어휘와 한국어 인코더 어휘에서 600자 문서의 몇 퍼센트가 모델에 보이나요?"
          scope="글자당 토큰은 위 출력(세 문장, 138자)에서 얻은 값입니다. 600자 문서와 512토큰 한도는 설명용 가정이고, 한도를 넘는 부분은 잘린다고 봅니다."
          steps={[
            { label: "GPT-2 글자당 토큰", expression: "312 ÷ 138", result: "2.26", reason: "세 문장이 312토큰, 138자입니다." },
            { label: "600자 문서의 토큰", expression: "600 × 2.26", result: "약 1,356", reason: "512를 넘어 뒤쪽이 잘립니다." },
            { label: "512칸에 들어가는 글자", expression: "512 ÷ 2.26", result: "약 226자", reason: "문서의 앞부분만 읽힙니다." },
            { label: "문서 중 보이는 비율", expression: "226 ÷ 600", result: "약 38%", reason: "나머지 62%는 학습에도 평가에도 쓰이지 않습니다." },
            { label: "KLUE-RoBERTa 글자당 토큰", expression: "75 ÷ 138", result: "0.5435", reason: "한국어 인코더 어휘이고 소수 둘째 자리로는 0.54입니다." },
            { label: "600자 문서의 토큰", expression: "600 × 0.5435", result: "약 326", reason: "512칸 안에 문서 전체가 들어갑니다." },
          ]}
          conclusion="어휘만 바꿔도 같은 문서가 38%만 보이던 것이 전부 보입니다. 모델 구조는 그대로입니다."
          caveats={["표본이 세 문장이라 글자당 값은 거칠고, 실제 판단은 문서 100건의 분위수로 합니다. KLUE-RoBERTa는 영어를 잘게 쪼개는 어휘라 영어가 섞인 문서에서는 값이 달라집니다."]}
        />
        <WindowFitViz />
        <div className={PROSE}>
          <p className="leading-7">
            판단에 쓰는 숫자는 문서당 토큰 수의 95% 분위수와 모델의 최대 길이 둘뿐입니다. 앞의 값이 뒤의 값 안이면 그대로 쓰고, 넘으면 모델을 바꾸거나 문서를 나눕니다. 세는 도구의 판 번호는 마지막 절에 적었는데, 같은 코드가 1.0에서는 한 줄이 다르기 때문입니다.
          </p>
        </div>
      </section>
    </>
  );
}
