import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RR_DATA, RR_NEG } from "./viz/sections.shorts";
import CodePanel from "@/components/ui/code-panel";

const PROSE = "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "not-prose my-4 overflow-x-auto rounded-md border border-border/60 bg-muted/30 p-3 text-sm leading-6";

const MINE_CODE = `from datasets import Dataset
from sentence_transformers import SentenceTransformer
from sentence_transformers.util import mine_hard_negatives

retriever = SentenceTransformer("<앞 글에서 맞춘 임베딩 모델 폴더>")   # 서비스에서 후보를 올릴 바로 그 모델
pairs = Dataset.from_list(kept_pairs)        # 열 이름 query, passage: 개발 판정 문서를 뺀 정답 1,410쌍

train_rows = mine_hard_negatives(
    dataset=pairs, model=retriever,
    corpus=list(passages.values()),          # 후보를 캘 문단 전체. 안 주면 정답 열만 후보가 된다
    range_min=0, range_max=50,               # 첫 검색 상위 50 안에서: 리랭커가 서비스에서 볼 범위
    relative_margin=0.05,                    # 정답 점수의 95%보다 높은 후보는 정답일 수 있어 버린다
    num_negatives=5, sampling_strategy="top",
    output_format="labeled-pair",            # query, passage, label 세 열. 정답 1, 음성 0
    query_prompt="query: ", corpus_prompt="passage: ", batch_size=128)`;

/** 본문 대응: data → negatives. 숫자는 ../reranker-finetuning.tsx 머리 주석. */
export default function Data() {
  return (
    <>
      <section id="data" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 질의, 문단, 라벨 세 칸</h2>
        <ShortExplainer spec={RR_DATA} />
        <div className={PROSE}>
          <p className="leading-7">
            임베딩 모델은 (질의, 정답) 한 쌍만 있어도 같은 배치의 남의 정답을 음성 예로 빌려 배울 수 있었지만, 리랭커는 쌍 하나에 점수 하나를 내는 모델이라 "이 쌍은 맞다, 이 쌍은 아니다"를 직접 보여 줘야 한다. 그러니 오답 문단이 자료 안에 미리 들어 있어야 하고, 어떤 모양으로 담느냐가 쓸 수 있는 손실을 정한다.
          </p>
          <p className="leading-7">
            sentence-transformers(6.3.0, 2026-12-25 문서)의 자료 안내는 세 모양을 손실과 짝지어 보인다. 정답 쌍에서 시작하면 mine_hard_negatives의 출력 형식 하나를 바꾸는 것만으로 세 모양을 다 만들 수 있어 실용적이다.
          </p>
        </div>
        <div className="not-prose my-6">
          <table className="w-full border-collapse text-sm wrap-anywhere sm:text-base">
            <caption className="pb-2 text-left text-sm text-muted-foreground">리랭커 학습 자료의 세 모양 (출력 형식 이름은 mine_hard_negatives 소스, 손실 짝은 손실 개요 문서 기준)</caption>
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">출력 형식</th>
                <th className="py-2 pr-3">한 줄의 모양</th>
                <th className="py-2">짝이 되는 손실</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">labeled-pair</td><td className="py-2 pr-3">질의, 문단 하나, 라벨 0 또는 1</td><td className="py-2">BinaryCrossEntropyLoss</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">labeled-list</td><td className="py-2 pr-3">질의, 문단 목록, 라벨 목록</td><td className="py-2">LambdaLoss 같은 순위 손실</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">n-tuple</td><td className="py-2 pr-3">질의, 정답, 음성 1 … 음성 n (라벨 없음)</td><td className="py-2">MultipleNegativesRankingLoss</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            가장 단순한 labeled-pair는 파일 한 줄이 아래처럼 생겼다. 한 질의가 정답 줄 하나와 음성 줄 다섯 개로 늘어나고, 모델 입력에서는 토크나이저가 질의와 문단을 한 시퀀스로 이어 붙인다(질의 열 이름은 입력 자료의 열 이름을 따른다).
          </p>
        </div>
        <pre className={PRE}>{`{"query": "룩셈부르크시가 수도가 된 까닭은?", "passage": "<정답 문단>", "label": 1}
{"query": "룩셈부르크시가 수도가 된 까닭은?", "passage": "<헷갈리는 문단 1>", "label": 0}
... (음성 다섯 줄까지)`}</pre>
        <CalculationWalkthrough
          title="견적 · 자료 줄 수와 스텝 수"
          question="정답 쌍 1,410개에 음성을 5개씩 붙이면 줄은 몇 개이고 배치 64로는 몇 스텝일까? 합성 쌍 9만 개를 쓰면 어떨까?"
          scope="정답 1,410쌍과 합성 9만 쌍은 앞 글의 공유 숫자이고, 스텝당 0.4초는 설명용 (가정)이다."
          steps={[
            { label: "줄 수", expression: "1,410 × (1 + 5)", result: "8,460줄", reason: "정답 한 줄과 음성 다섯 줄이 한 묶음이다." },
            { label: "한 에폭 스텝", expression: "⌈8,460 ÷ 64⌉", result: "133스텝", reason: "배치마다 64줄을 읽는다." },
            { label: "합성 쌍 줄 수", expression: "90,000 × 6", result: "540,000줄", reason: "같은 규칙으로 정답 1에 음성 5를 붙인 값이다." },
            { label: "합성 쌍 스텝과 시간", expression: "⌈540,000 ÷ 64⌉ = 8,438, 8,438 × 0.4초", result: "약 56분", reason: "스텝당 0.4초는 (가정)이라 직접 재야 한다." },
          ]}
          conclusion="사람 판정 쌍만으로는 몇 분이면 끝나는 작은 자료이고, 합성 쌍을 더해도 한 시간 안쪽이다. 시간보다 자료의 질이 먼저 한계가 된다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            두 갈래의 쌍을 어떻게 얻고 합성한 질문을 어떻게 거르는지는 <Link to="/cs/ai/embedding-finetuning-walkthrough#synth">검색 임베딩 맞추기</Link>가 같은 숫자로 따라갔으니, 여기서는 쌍이 이미 있다고 보고 음성 예부터 이어 간다.
          </p>
        </div>
      </section>

      <section id="negatives" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 음성 예는 어디서 캐야 할까</h2>
        <ShortExplainer spec={RR_NEG} />
        <div className={PROSE}>
          <p className="leading-7">
            첫 검색이 실제로 올려 보내는 후보에서 캔다. 서비스에서 리랭커가 만나는 입력은 무작위 문단이 아니라 임베딩 검색이 상위로 올린 50개이고, 그 안의 오답은 대개 질의와 주제가 겹쳐 그럴듯하다. 무작위 오답만 본 리랭커는 그런 후보 앞에서 구별하는 법을 배운 적이 없는 셈이다. sentence-transformers 문서도 교차 인코더가 강한 어려운 음성 예에 특히 잘 반응하고 구별을 엄격하게 배운다고 적는다.
          </p>
          <p className="leading-7">
            그러려면 후보를 캐는 모델이 서비스에 올릴 첫 검색 모델이어야 한다. 기반 임베딩 모델로 캔 음성 예를 쓰고 맞춘 임베딩 모델 뒤에 붙이면, 학습 때 본 후보의 분포와 서비스에서 마주칠 분포가 어긋난다. 그래서 임베딩을 먼저 맞추고, 그 모델로 후보를 캔 다음, 리랭커를 맞추는 순서가 된다.
          </p>
        </div>
        <CodePanel title="후보에서 음성 예 캐기 (sentence-transformers 6.x 소스의 서명, 예상 형태 · 미실행)" code={MINE_CODE} lang="python" />
        <div className={PROSE}>
          <p className="leading-7">
            함정은 거짓 음성이다. 임베딩 때는 정답으로 표시되지 않은 상위 후보가 실은 정답이어도 밀어내는 힘이 배치 전체의 한 항에 그쳤지만, 리랭커는 그 쌍에 라벨 0을 직접 달고 배운다. 정답인 문단에 0을 주면 "이 질의에는 이런 문단이 아니다"를 점수로 학습하는 셈이다. 위 코드의 relative_margin은 임베딩 글에서 쓴 것과 같은 문턱(정답 점수의 95%)이며, 원리는 <Link to="/cs/ai/retrieval-embedding-distillation-pipeline#hard-negatives">검색 임베딩 증류 파이프라인</Link>이 다룬다.
          </p>
          <p className="leading-7">
            함수는 cross_encoder 인자도 받아서, 임베딩 점수 대신 교차 인코더 점수로 후보를 다시 채점해 문턱을 적용할 수도 있다(소스 설명). 이미 공개된 리랭커로 걸러 내면 정답에 가까운 후보를 더 잘 가려낼 수 있지만, 그 모델의 이용 조건과 그 모델이 내 평가셋에 쓴 자료를 이미 봤는지는 따로 확인해야 한다.
          </p>
          <p className="leading-7">
            어느 쪽이든 학습 전에 질의 30개의 음성 다섯 줄을 눈으로 읽어 보자. 정답이어도 이상하지 않은 문단이 하나라도 보이면 문턱을 낮추거나 다시 캔다. 합성 질의 쌍을 쓴다면 질의마다 음성이 첫 검색의 몇 위에서 왔는지도 같이 적어 둔다.
          </p>
        </div>
      </section>
    </>
  );
}
