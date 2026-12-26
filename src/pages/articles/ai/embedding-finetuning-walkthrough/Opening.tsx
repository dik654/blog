import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CodePanel from "@/components/ui/code-panel";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { NEGATIVE_PATH_SHORT } from "./viz/negatives.shorts";
import { EM_EVAL_SHORT } from "./viz/sections.shorts";

const PROSE = "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "not-prose my-4 overflow-x-auto rounded-md border border-border/60 bg-muted/30 p-3 text-sm leading-6";

const EVAL_CODE = `import csv, json, random
from sentence_transformers import SentenceTransformer
from sentence_transformers.sentence_transformer.evaluation import InformationRetrievalEvaluator

# 1) 사람이 쓴 질의와 판정: MIRACL 한국어 개발 묶음 (topics, qrels 파일)
queries = {q: t for q, t in (l.rstrip("\\n").split("\\t") for l in open("topics.miracl-v1.0-ko-dev.tsv"))}
relevant, judged = {}, set()
for qid, _, docid, rel in csv.reader(open("qrels.miracl-v1.0-ko-dev.tsv"), delimiter="\\t"):
    judged.add(docid)                         # 정답 여부와 상관없이 판정된 문단 2,835개
    if rel == "1":
        relevant.setdefault(qid, set()).add(docid)

# 2) 말뭉치는 줄인다: 판정된 조각 전부 + 무작위 방해 조각 3만 개
corpus_all = {}                               # docid -> "제목 본문", miracl-corpus ko 파일을 읽어 채운다
random.seed(0)
distractors = random.sample(sorted(set(corpus_all) - judged), 30_000)
corpus = {d: corpus_all[d] for d in list(judged) + distractors}

ev = InformationRetrievalEvaluator(
    queries=queries, corpus=corpus, relevant_docs=relevant,
    name="miracl-ko-dev", ndcg_at_k=[10], precision_recall_at_k=[10, 100],
    query_prompt="query: ", corpus_prompt="passage: ")

model = SentenceTransformer("intfloat/multilingual-e5-base")
results = ev(model)
print(results[ev.primary_metric])           # 키 모양: "miracl-ko-dev_cosine_ndcg@10"`;

/** 본문 대응: S(overview) → B(base-eval). 숫자는 ../embedding-finetuning-walkthrough.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 질의 로그가 한 줄도 없는데 검색 모델을 맞춰야 한다면</h2>
        <ShortExplainer spec={NEGATIVE_PATH_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            한국어 위키백과 문단 150만 개를 검색해 주는 서비스를 만든다고 하자(공개 자료로 꾸민 가상 과제다). 범용 임베딩 모델을 그대로 올렸더니 구어체 질문에는 엉뚱한 문단이 올라오는데, 사용자가 아직 없어 질의 기록도 정답 표시도 없다.
          </p>
          <p className="leading-7">
            라벨이 없다면 문단에서 질문을 거꾸로 만들어 학습 쌍을 얻을 수 있다. 다만 합성한 질문으로 학습하고 합성한 질문으로 재면 점수가 부풀기 때문에, 먼저 사람이 쓴 질문과 정답 판정으로 평가를 고정하고 그 점수를 올리는 순서로 간다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            눈여겨볼 곳은 음성 예 고르기다. 정답이 아닌 조각이라고 다 쓸모 있는 것은 아니어서, 이미 멀리 있는 조각은 가르칠 것이 없고 너무 가까운 조각은 사실 정답일 수 있다.
          </p>
          <p className="leading-7">
            손실식과 배치 안 음성 예는 <Link to="/cs/ai/embedding-model-fine-tuning#objective">임베딩 미세조정</Link>이, 기준 점수 근처의 후보를 거르는 마진 규칙의 근거는 <Link to="/cs/ai/retrieval-embedding-distillation-pipeline#hard-negatives">검색 임베딩 증류 파이프라인</Link>이 푼다. 합성 질의를 만드는 일반 설계는 <Link to="/cs/ai/synthetic-training-data-recipes">합성 학습 자료</Link>에 있고, 여기서는 그 위에서 파일 한 줄, 명령, 견적을 따라가며 한 건을 끝낸다.
          </p>
          <p className="leading-7">
            합격 기준은 미리 적는다(이 글의 예시 값이다). 사람 질의 시험셋에서 nDCG@10이 기반 모델보다 3점 이상 높고 어휘 검색(BM25)보다도 높으며, 다른 주제의 일반 검색 표본에서는 하락이 2점 이내여야 한다.
          </p>
        </div>
        <ContentBoundary article="embedding-finetuning-walkthrough" />
      </section>

      <section id="base-eval" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 점수를 재는 자를 먼저 만든다</h2>
        <ShortExplainer spec={EM_EVAL_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            평가에 쓸 자료는 다국어 검색 벤치마크 MIRACL의 한국어 묶음이다. 자료 카드는 라이선스를 Apache-2.0으로 적고(2026-12-25 확인), 질의는 원어민이 쓰고 정답 여부도 원어민이 판정했으며 판정된 음성 조각도 사람이 붙인 것이라고 설명한다. 말뭉치는 2019년 2월 한국어 위키 덤프에서 뽑은 문단 1,486,752개, 문서 437,373편이다.
          </p>
          <p className="leading-7">
            파일은 세 가지고 모양이 단순해서 직접 열어 보기 쉽다. 질의 파일은 번호와 질문을 탭으로 나눈 줄이고, 판정 파일은 질의 번호, Q0, 문단 번호, 정답 여부(1 또는 0)이며, 문단 번호의 # 앞이 문서 번호라 같은 문서에서 나온 문단을 묶을 수 있다.
          </p>
        </div>
        <pre className={PRE}>{`topics.miracl-v1.0-ko-dev.tsv   4	룩셈부르크의 수도는 어디인가?
qrels.miracl-v1.0-ko-dev.tsv    2	Q0	317339#6	1        # 질의 2의 문단 317339#6은 정답
miracl-corpus ko, docs-N.jsonl.gz   {"docid": "5#1", "title": "...", "text": "..."}`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            공개 파일을 직접 세어 보면 학습 질의는 868개에 정답 문단 1,973개(질의당 평균 2.27개, 정답이 하나뿐인 질의 429개)와 사람이 판정한 음성 10,794개이고, 개발 질의는 213개에 정답 547개와 음성 2,510개다. 질의가 많지 않아서 개발 묶음의 nDCG@10은 질의 몇 개에 따라 크게 흔들리므로, 비교할 때는 같은 213개로 모든 방법을 재야 한다.
          </p>
          <p className="leading-7">
            학습과 개발이 새는 곳도 있다. 두 묶음의 판정 문단이 속한 문서 가운데 776편이 겹치고, 학습 정답 107개가 개발 정답과 같은 문단이며, 개발 질의 213개 중 56개는 정답 하나가 학습 정답에도 들어 있다. 그래서 학습 쌍은 개발 판정 문단이 속한 문서 1,994편을 통째로 뺀다.
          </p>
          <p className="leading-7">
            이 규칙을 적용하면 학습 정답 쌍이 1,973개에서 1,410개(질의 698개)로 줄어든다. 질문을 만드는 문단 표본에서도 같은 1,994편을 뺀다.
          </p>
          <p className="leading-7">
            평가 말뭉치는 150만 개를 전부 쓰지 않고 줄인다. 개발 질의에 판정된 문단 2,835개를 모두 넣고 무작위 방해 문단 3만 개를 더한 32,835개로 하는데, sentence-transformers 문서의 평가 예가 판정된 문서를 빠짐없이 표본에 넣는 것과 같은 방식이다. 절댓값은 150만 개 전체에서 잰 값보다 높게 나오므로 이 글에서는 방법끼리 비교하는 데만 쓴다.
          </p>
        </div>
        <CodePanel title="평가자: 질의 213개, 말뭉치 32,835개 (문서 코드를 바꿔 씀, 미실행)" code={EVAL_CODE} lang="python" />
        <div className={PROSE}>
          <p className="leading-7">
            기반 모델은 multilingual-e5-base다. 라이선스는 MIT, 12층에 임베딩 768차원, 매개변수 278,044,162개, 최대 길이 512이고, 모델 카드는 질의에는 "query: ", 문서에는 "passage: "를 한국어에도 붙이라고 적었다. 위 평가자에 query_prompt와 corpus_prompt를 넣은 것이 이 때문이며, 접두어가 학습과 색인과 질의 세 곳에서 같아야 한다는 계약은 <Link to="/cs/ai/embedding-serving-contract">임베딩 서빙 계약</Link>이 다룬다.
          </p>
          <p className="leading-7">
            같은 카드의 학습 자료 표에 MIRACL 학습 분할(16개 언어 약 4만 쌍)이 들어 있다는 점도 짚어야 한다. 카드는 라벨 자료에서 학습 분할만 썼다고 적으니 개발 묶음은 깨끗하지만, 이 모델에 MIRACL 학습 쌍을 다시 먹이는 (가) 갈래는 새로 가르치는 것이 거의 없을 수 있다. 그래서 이 글의 중심은 내 말뭉치에서 질문을 합성하는 (나) 갈래이고, (가)는 비교용으로 곁에 둔다.
          </p>
        </div>
      </section>
    </>
  );
}
