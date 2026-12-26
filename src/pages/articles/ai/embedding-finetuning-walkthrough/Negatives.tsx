import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import CodePanel from "@/components/ui/code-panel";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { EM_EASY_SHORT, EM_MINE_SHORT } from "./viz/sections.shorts";

const PROSE = "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "not-prose my-4 overflow-x-auto rounded-md border border-border/60 bg-muted/30 p-3 text-sm leading-6";

const MINE_CODE = `from datasets import Dataset
from sentence_transformers import SentenceTransformer
from sentence_transformers.util import mine_hard_negatives

model = SentenceTransformer("intfloat/multilingual-e5-base")
pairs = Dataset.from_list(kept_pairs)           # 열 순서가 뜻: 첫 열 anchor(질문), 둘째 열 positive(문단)

hard = mine_hard_negatives(
    dataset=pairs, model=model,
    corpus=list(passages.values()),             # 후보는 표본 문단 전체. 안 주면 정답 열만 후보가 된다
    range_min=0, range_max=50,                  # 유사도 상위 50개 안에서
    relative_margin=0.05,                       # 정답 점수의 95%보다 높은 후보는 버린다
    num_negatives=3, sampling_strategy="top",
    output_format="n-tuple",                    # anchor, positive, negative_1..3
    query_prompt="query: ", corpus_prompt="passage: ",
    batch_size=128, use_faiss=False)`;

/** 본문 대응: easy → mine. 숫자는 설명용 가정(정답 0.80·0.84, 배율 20). */
export default function Negatives() {
  return (
    <>
      <section id="easy" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 쉬운 음성 예는 왜 가르치지 못하나</h2>
        <ShortExplainer spec={EM_EASY_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            배치 안 음성 예를 쓰는 손실은 점수에 배율을 곱한 값으로 소프트맥스를 하고, sentence-transformers의 기본 배율은 20이다(손실 소스에서 확인). 질의와 정답의 코사인이 0.80이고 음성 둘이 0.30과 0.10이면 점수는 16, 6, 2가 되어 정답 확률이 0.99995이고 손실은 4.6 × 10⁻⁵, 정답 쪽 기울기는 −4.6 × 10⁻⁵다.
          </p>
          <p className="leading-7">
            음성 하나가 0.75로 가까우면 점수가 16 대 15로 붙어 정답 확률이 0.731, 손실 0.313, 기울기 −0.269가 된다. 두 기울기의 비가 약 5,800배다. 같은 배치라도 학습에 실제로 쓰이는 것은 가까운 음성 예 몇 개뿐이라는 뜻이고(손실식의 유도는 <Link to="/cs/ai/embedding-model-fine-tuning#objective">임베딩 미세조정</Link>에 있다), 그래서 음성 예를 어떻게 고르느냐가 곧 학습 효율이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="손으로 따라가는 기울기"
          question="음성 예가 멀 때와 가까울 때 정답 쪽 기울기는 얼마나 다를까?"
          scope="배율 20, 정답 코사인 0.80, 음성 코사인은 (0.30, 0.10)과 (0.75, 0.30, 0.10)이다. 점수 값은 설명용 (가정)이다."
          steps={[
            { label: "멀 때 점수", expression: "20 × (0.80, 0.30, 0.10)", result: "16, 6, 2", reason: "배율을 곱한 값이 소프트맥스 입력이다." },
            { label: "멀 때 확률", expression: "1 ÷ (1 + e⁻¹⁰ + e⁻¹⁴)", result: "0.99995", reason: "음성과의 점수 차 10이 지수로 눌려 음성의 몫이 사라진다." },
            { label: "가까울 때 점수", expression: "20 × (0.80, 0.75)", result: "16, 15", reason: "차이가 1뿐이라 음성이 확률 일부를 가져간다." },
            { label: "가까울 때 확률", expression: "1 ÷ (1 + e⁻¹ + e⁻¹⁰ + e⁻¹⁴)", result: "0.731", reason: "손실은 −ln 0.731 = 0.313이다." },
            { label: "기울기 비", expression: "0.269 ÷ 0.0000462", result: "약 5,800배", reason: "정답 쪽 기울기는 1 − 확률이라 확률이 1에 붙을수록 사라진다." },
          ]}
          conclusion="멀리 있는 음성 예는 손실도 기울기도 0에 가까워 무작위 음성 예를 아무리 늘려도 그 질문에서 배울 것은 거의 늘지 않는다."
        />
      </section>

      <section id="mine" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 어려운 음성 예를 캐고 정답 같은 것을 거른다</h2>
        <ShortExplainer spec={EM_MINE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그래서 질문마다 기반 모델이 상위로 올리는 문단을 찾아 음성 예로 쓴다. 다만 상위 결과는 정답이 아닌 것이 아니라 정답 표시가 없는 것이어서, 문단 5만 개 중에는 같은 질문에 답이 되는 문단이 따로 있을 수 있고 그런 문단을 밀어내면 모델이 정답을 멀리하도록 배운다.
          </p>
          <p className="leading-7">
            sentence-transformers의 mine_hard_negatives가 이 일을 하고, relative_margin=0.05는 정답 점수에서 정답 점수의 5%를 뺀 값보다 높은 후보를 버린다. 라이브러리 문서는 이 설정이 정답 대비 95% 거르기(NV-Retriever 계열의 TopK-PercPos 95%)에 해당한다고 적으며, 거르기의 근거와 한계는 <Link to="/cs/ai/retrieval-embedding-distillation-pipeline#hard-negatives">검색 임베딩 증류 파이프라인</Link>이 다룬다.
          </p>
        </div>
        <CalculationWalkthrough
          title="손으로 따라가는 문턱"
          question="정답 점수 0.84인 질문의 후보 다섯 개 중 무엇이 음성 예로 남을까?"
          scope="후보 점수 0.83, 0.81, 0.78, 0.74, 0.70은 설명용 (가정)이다."
          steps={[
            { label: "문턱 계산", expression: "0.84 − 0.84 × 0.05", result: "0.798", reason: "이보다 높으면 정답과 구별하기 어려운 후보다." },
            { label: "버림", expression: "0.83, 0.81 > 0.798", result: "2개 제외", reason: "사실은 정답이거나 같은 내용의 문단일 수 있다." },
            { label: "남김", expression: "0.78, 0.74, 0.70 ≤ 0.798", result: "3개", reason: "num_negatives=3과 맞아 모두 쓰인다." },
          ]}
          conclusion="질문마다 문턱이 정답 점수를 따라 움직이니 모든 질문에 고정 숫자를 쓰는 것보다 정답이 높은 질문에서 더 엄격하게 거른다."
        />
        <CodePanel title="어려운 음성 예 캐기: 질문 9만 개 (sentence-transformers 6.x 소스의 서명, 미실행)" code={MINE_CODE} lang="python" />
        <div className={PROSE}>
          <p className="leading-7">
            함수는 처음에 통계 표(정답 점수 평균, 음성 점수 평균, 버려진 후보 비율)를 찍는다는 것을 문서의 실행 예가 보여 주며, 그중 "정답 점수 평균과 음성 점수 평균의 차"와 "충분한 음성 예를 못 찾은 질문 수"를 보면 된다(문서 예의 출력 형태이고 이 과제의 값이 아니다). 못 찾은 질문이 많으면 range_max를 늘리거나 relative_margin을 줄이고, 그만큼 정답 같은 후보가 늘어나는 위험을 감수하는 것이다.
          </p>
          <p className="leading-7">
            결과 파일의 한 줄은 이런 모양이고, 학습 전에 접두어를 붙인다. 사람이 읽을 것은 질문 30개의 음성 예 셋을 직접 보는 일이고, 정답이어도 이상하지 않은 문단이 보이면 문턱을 더 낮춘다.
          </p>
        </div>
        <pre className={PRE}>{`{"anchor": "룩셈부르크시가 수도가 된 까닭은?", "positive": "<정답 문단>", "negative_1": "<0.78 문단>", "negative_2": "<0.74 문단>", "negative_3": "<0.70 문단>"}`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            사람이 판정한 음성 예가 있는 (가) 갈래에서는 이것을 그대로 어려운 음성 예로 쓸 수 있다. MIRACL의 판정 음성 10,794개는 자료 카드에 따르면 단순히 정답이 아닌 상위 결과가 아니라 원어민이 직접 정답이 아니라고 판정한 것이라 거짓 음성 걱정이 적고, 대신 질문마다 몇 개밖에 없어 수가 한정된다.
          </p>
        </div>
      </section>
    </>
  );
}
