import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import CodePanel from "@/components/ui/code-panel";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RR_JUDGE, RR_LAT, RR_SRC, RR_QUIZ } from "./viz/sections.shorts";

const PROSE = "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "not-prose my-4 overflow-x-auto rounded-md border border-border/60 bg-muted/30 p-3 text-sm leading-6";

const EVAL_CODE = `from sentence_transformers.cross_encoder.evaluation import CrossEncoderRerankingEvaluator

samples = []
for qid, query in dev_queries.items():
    top50 = first_stage_top(query, k=50)            # 맞춘 임베딩 모델이 32,835문단에서 올린 상위 50 (문단 글 목록)
    samples.append({"query": query,
                    "positive": [passages[d] for d in relevant[qid]],   # 사람이 판정한 정답 문단들
                    "documents": top50})

reranking_evaluator = CrossEncoderRerankingEvaluator(
    samples=samples, batch_size=64, name="miracl-ko-dev",
    always_rerank_positives=False)                  # 현실 설정: 첫 검색이 못 찾은 정답은 후보에 안 넣는다`;

const SOURCES = [
  { href: "https://raw.githubusercontent.com/huggingface/sentence-transformers/main/docs/cross_encoder/training_overview.md", label: "sentence-transformers 교차 인코더 학습 개요", note: "2026-12-25 확인. num_labels=1, 자료 모양, 음성 예 캐기, BCE pos_weight, CrossEncoderRerankingEvaluator·always_rerank_positives, 학습 팁과 문서의 출력 예" },
  { href: "https://raw.githubusercontent.com/huggingface/sentence-transformers/main/docs/cross_encoder/loss_overview.md", label: "교차 인코더 손실 개요", note: "2026-12-25 확인. 자료 모양별 손실 표, BCE가 이기기 어렵다는 서술, labeled-pair·labeled-list 변환" },
  { href: "https://raw.githubusercontent.com/huggingface/sentence-transformers/main/sentence_transformers/util/hard_negatives.py", label: "mine_hard_negatives 소스", note: "2026-12-25 확인. 출력 형식 네 종류와 열 이름, relative_margin, cross_encoder 재채점 인자" },
  { href: "https://raw.githubusercontent.com/huggingface/sentence-transformers/main/sentence_transformers/cross_encoder/model.py", label: "CrossEncoder 소스", note: "2026-12-25 확인. rank 함수 서명과 num_labels=1일 때 기본 활성함수가 시그모이드" },
  { href: "https://arxiv.org/abs/1901.04085", label: "BERT 문단 재정렬 논문", note: "2026-12-25 arXiv HTML을 요약 도구로 확인. 질의 64토큰·문단 총 512토큰 입력, 이진 분류층, BM25 상위 1,000개, MS MARCO MRR@10" },
  { href: "https://huggingface.co/BAAI/bge-reranker-v2-m3", label: "bge-reranker-v2-m3 모델 정보", note: "2026-12-25 허깅페이스 API로 라이선스 꼬리표(apache-2.0)만 확인. 모델 카드 본문은 읽지 않음" },
  { href: "https://huggingface.co/FacebookAI/xlm-roberta-base", label: "xlm-roberta-base 모델 정보", note: "2026-12-25 허깅페이스 API로 라이선스 꼬리표(mit)만 확인" },
];

/** 본문 대응: judge → latency → sources → prediction-questions. */
export default function Judge() {
  return (
    <>
      <section id="judge" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 같은 후보에서 재정렬 전후를 잰다</h2>
        <ShortExplainer spec={RR_JUDGE} />
        <div className={PROSE}>
          <p className="leading-7">
            리랭커의 점수는 후보 목록을 먼저 정해야 뜻이 생긴다. 개발 질의 213개마다 맞춘 임베딩 모델이 평가 말뭉치(32,835문단)에서 올린 상위 50을 후보로 두고, 첫 검색의 순서와 리랭커가 다시 세운 순서를 같은 정답 판정으로 잰다. 이 일은 sentence-transformers의 CrossEncoderRerankingEvaluator가 하며, 질의·정답 목록·후보 목록을 한 묶음으로 받는다.
          </p>
          <p className="leading-7">
            함정은 always_rerank_positives의 기본값이다. 문서에 따르면 기본값은 후보에 정답이 빠져 있어도 정답을 후보에 넣어 다시 세우므로 최댓값이 100이 되는 다소 비현실적인 점수이고, False로 두면 첫 검색이 정말 찾은 정답만 다룬다. 서비스를 따라 하려면 False다.
          </p>
        </div>
        <CodePanel title="평가기 만들기 (문서 예를 정답이 여럿인 과제로 바꿈, 예상 형태 · 미실행)" code={EVAL_CODE} lang="python" />
        <div className={PROSE}>
          <p className="leading-7">
            결과에서 먼저 읽을 것은 출력의 모양이다. 문서에 실린 출력 예는 영어 GooAQ 1,000질의에서 첫 검색(Base)과 재정렬(Reranked)을 나란히 보여 주는데, 이 줄의 값은 이 과제의 값이 아니다.
          </p>
        </div>
        <pre className={PRE}>{`(문서의 출력 예, 영어 GooAQ 1,000질의, always_rerank_positives=False. 이 과제의 값이 아님)
Queries:  1000   Positives: Min 1.0, Mean 1.0, Max 1.0   Negatives: Min 49.0, Mean 49.1, Max 50.0
          Base  -> Reranked
MAP:      53.28 -> 66.12
MRR@10:   52.40 -> 65.61
NDCG@10:  59.12 -> 70.10`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            이 과제의 결과표는 행이 첫 검색만, 공개 리랭커, 맞춘 리랭커 셋이고 열이 nDCG@10, MRR@10, 후보 재현율@50이다(학습을 돌리지 않아 칸을 비워 둔다). 후보 재현율은 모든 행에서 같아야 하며, 다르게 나오면 후보 목록이 달라진 것이니 비교가 깨진 것이다.
          </p>
          <p className="leading-7">
            개발 질의가 213개라서 3점 차이는 짝지은 비교로 읽어야 한다(질의별 차이의 표준편차가 0.2라는 가정이면 오차가 약 1.4점인 계산이 <Link to="/cs/ai/embedding-finetuning-walkthrough#judge">앞 글 8절</Link>에 있다). 평균만 보지 말고 좋아진 질의와 나빠진 질의를 서른 개씩 읽으면, 리랭커가 숫자 질문에 약한지 긴 질문에 강한지 같은 유형이 드러난다.
          </p>
        </div>
      </section>

      <section id="latency" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 후보를 몇 개까지 읽힐까</h2>
        <ShortExplainer spec={RR_LAT} />
        <div className={PROSE}>
          <p className="leading-7">
            리랭커는 후보마다 모델을 한 번씩 돌린다. 질의와 문단을 이어 붙인 쌍 하나가 약 137토큰(질의 20, 문단 평균 114, 특수 토큰 3은 설명용 (가정))이라면 후보 수가 곧 읽는 토큰의 수이고, 연산량은 대략 인코더 매개변수의 두 배에 토큰 수를 곱한 값이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="견적 · 후보 수에 따른 재정렬 지연"
          question="후보를 20개, 50개, 100개 읽힐 때 질의 하나의 재정렬 시간은 어떻게 달라질까?"
          scope="인코더 층 매개변수는 8,600만(전체 278,044,162개에서 임베딩 표 250,002 × 768을 뺀 값)이고 유효 연산 속도는 초당 20조(가정)다. 어텐션·패딩·배치 효율은 뺀다."
          steps={[
            { label: "쌍 하나의 토큰", expression: "20 + 114 + 3", result: "137토큰", reason: "문단 평균 길이는 앞 글의 공개 파일 표본이다." },
            { label: "후보 50개의 토큰", expression: "50 × 137", result: "6,850토큰", reason: "후보 수가 곧 읽는 토큰 수를 정한다." },
            { label: "연산량", expression: "2 × 86,000,000 × 6,850", result: "약 1.18조 번", reason: "토큰 하나가 인코더를 지날 때 매개변수마다 곱셈과 덧셈이 한 번씩 든다." },
            { label: "시간", expression: "1.18조 ÷ 20조", result: "약 59ms", reason: "후보 20개는 약 24ms, 100개는 약 118ms로 후보 수에 비례한다." },
          ]}
          conclusion="후보를 두 배로 읽히면 시간도 두 배다. 지연 예산이 100ms(이 글의 가정)면 후보 50개는 들어가고 100개는 넘친다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            후보 수는 두 곡선이 만나는 곳에서 정한다. 첫 검색의 재현율이 후보 수에 따라 오르는 곡선과, 후보 수에 비례해 오르는 지연이다. 재현율@20, 50, 100을 질의 213개로 직접 재면, 50에서 100으로 늘릴 때 재현율이 몇 점 오르는지가 지연 59ms를 더 쓸 값이 있는지를 알려 준다.
          </p>
          <p className="leading-7">
            리랭커를 쓰지 않는 쪽이 맞을 때도 있다. 첫 검색 후보의 순서가 이미 거의 맞는데 지연 예산이 빠듯하거나, 후보 재현율이 낮아 리랭커가 만질 정답이 없을 때다. 임베딩을 새로 맞췄다면 리랭커의 음성 예도 새 후보로 다시 캐야 하니, 맞추는 순서는 임베딩 다음에 리랭커다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={RR_SRC} />
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-25에 직접 열었다. GPU가 없는 환경에서 작성해 학습과 평가는 돌리지 않았으므로 시간은 식과 (가정)이고, 코드는 문서·소스의 이름과 인자를 바꿔 쓴 예상 형태다. 손 계산은 numpy로 다시 확인했다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">{s.label}</a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <ProgressiveDetail title="확인하지 못한 것" preview="LambdaLoss 등 순위 손실의 정의, 문서 출력 예의 모델, 모델 카드 본문, 6.3.0 설치판과의 차이">
          <div className={PROSE}>
            <p className="leading-7">
              LambdaLoss·ListNetLoss의 식과 내부 동작은 열지 않았고 문서가 손실 표에 적은 짝만 옮겼다. 문서의 출력 예가 어떤 리랭커의 결과인지(문서의 어느 학습 예인지), BM25가 아닌 임베딩 후보인지는 문서 문장으로만 읽은 것이다. 소스는 main 브랜치를 읽어서 설치판(6.3.0)과 다를 수 있다.
            </p>
            <p className="leading-7">
              공개 리랭커의 모델 카드 본문과 이용 조건, 그 모델이 이 과제의 평가셋을 학습에 썼는지는 확인하지 못했다. BERT 재정렬 논문은 요약 도구로 읽은 영어 자료다. 후보 재현율 0.90, 지연 예산 100ms, 초당 20조 연산은 모두 설명용 가정이며, 한국어 토큰 수는 앞 글의 표본 값을 가져왔다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 조건을 바꾸면 결과는 어떻게 달라질까</h2>
        <ShortExplainer spec={RR_QUIZ} />
        <div className={PROSE}>
          <p className="leading-7">후보를 100개 읽히면 질의 하나의 재정렬 시간은 얼마일까? (답: 100개에 137토큰을 곱한 13,700토큰이 약 2.36조 번이라 약 118ms, 6절)</p>
          <p className="leading-7">정답 1,410쌍에 음성을 4개씩 붙이면 학습 줄 수와 한 에폭 스텝은 얼마일까? (답: 7,050줄, ⌈7,050 ÷ 64⌉ = 111스텝, 2절)</p>
          <p className="leading-7">정답 로짓 1.0에 음성 로짓이 0.5 하나뿐이면 가중 BCE는 얼마일까? (답: 정답 가중이 1이면 0.313 + 0.974 = 1.287, 4절)</p>
        </div>
      </section>
    </>
  );
}
