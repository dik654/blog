import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { EM_JUDGE_SHORT, EM_INDEX_SHORT } from "./viz/sections.shorts";

const PROSE = "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES = [
  { href: "https://raw.githubusercontent.com/huggingface/sentence-transformers/main/docs/sentence_transformer/training_overview.md", label: "sentence-transformers 학습 개요", note: "2026-12-25 확인. 학습 예(학습률 2e-5, 예열 0.1, 중복 없는 배치 추출기), 열 순서가 뜻을 가지는 자료 형식, 6.x import 경로" },
  { href: "https://raw.githubusercontent.com/huggingface/sentence-transformers/main/sentence_transformers/util/hard_negatives.py", label: "mine_hard_negatives 소스", note: "2026-12-25 확인. 서명, relative_margin 정의, 정답 대비 95% 거르기에 해당한다는 설명, n-tuple 열 이름, corpus 인자" },
  { href: "https://raw.githubusercontent.com/huggingface/sentence-transformers/main/sentence_transformers/sentence_transformer/evaluation/information_retrieval.py", label: "InformationRetrievalEvaluator 소스", note: "2026-12-25 확인. 인자, 지표 이름, 판정된 문서를 표본에 넣는 예" },
  { href: "https://huggingface.co/datasets/miracl/miracl", label: "MIRACL 자료 카드와 파일", note: "2026-12-25 확인. Apache-2.0, 한국어 학습 868·개발 213 질의, 판정 음성도 원어민, topics·qrels 파일을 직접 열어 건수와 겹침을 셈" },
  { href: "https://huggingface.co/datasets/miracl/miracl-corpus", label: "MIRACL 말뭉치 카드", note: "2026-12-25 확인. 한국어 문단 1,486,752개, 문서 437,373편, 2019-02 위키 덤프, docid 모양" },
  { href: "https://huggingface.co/intfloat/multilingual-e5-base", label: "multilingual-e5-base 모델 카드와 API", note: "2026-12-25 확인. MIT, 278,044,162개, 최대 길이 512, query/passage 접두어, 지도 학습 단계에 MIRACL 학습 분할 사용" },
  { href: "https://arxiv.org/abs/2004.04906", label: "DPR 논문(표 3)", note: "2026-12-25 확인(arXiv HTML). 배치 안 음성 예 7·31·127개와 BM25 음성 예 추가의 상위 20 정확도" },
  { href: "https://arxiv.org/abs/2112.07577", label: "GPL 논문(표 2·3절)", note: "2026-12-25 확인(arXiv HTML). 조각당 질문 3개, 교차 인코더 점수 차 학습, 문서 규모별 nDCG@10" },
];

/** 본문 대응: judge → index → sources → prediction-questions. */
export default function Judge() {
  return (
    <>
      <section id="judge" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 213개 질의로 읽을 수 있는 차이</h2>
        <ShortExplainer spec={EM_JUDGE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            결과표는 행이 BM25, 기반 모델, (가), (나), (가)+(나) 다섯이고 열이 개발 nDCG@10, 재현율@100, 일반 표본의 nDCG@10이다(학습을 돌리지 않아 칸을 비워 둔다). 음성 예 방식의 비교는 작은 표 하나로, 배치 안 음성 예만 쓴 것, 상위 결과를 거르지 않고 캔 것, 문턱으로 거른 것을 같은 (나) 자료와 설정으로 나란히 재서 거르기의 값을 따로 본다.
          </p>
          <p className="leading-7">
            "3점 높다"가 믿을 만한지는 질의 수가 정한다. 질의별 nDCG@10의 표준편차를 0.3(가정)으로 보면 평균의 표준오차는 0.3 ÷ √213 ≈ 0.021, 곧 2점쯤이라 서로 다른 두 평균의 차를 3점으로 읽기에는 모자란다. 같은 213개로 두 모델의 질의별 차이를 구해 그 평균을 보면(짝지은 비교) 차이의 표준편차 0.2(가정)로 오차가 0.2 ÷ √213 ≈ 0.014, 약 1.4점이 되어 3점은 오차의 2배 조금 넘는 수준이다.
          </p>
          <p className="leading-7">
            일반 표본은 한국어 질의로 만들기 어려우니 MIRACL 영어 개발 묶음(질의 799개, 자료 카드)을 같은 평가자로 한 번 재서 다른 언어에서 얼마나 잃었는지를 본다. 한국어에 맞춘 모델이 영어를 2점 넘게 잃으면 합격선에 걸리는데, 영어를 안 쓸 서비스라면 이 기준 자체를 바꿔도 되고 이유를 적어 두면 된다.
          </p>
          <p className="leading-7">
            기대치를 가늠할 공개 결과도 있다. 한 검색 모델 연구에서 질문-문단 쌍 1,000개만으로도 BM25를 넘었고(영어 위키, BERT-base), 배치 안 음성 예를 7개에서 127개로 늘리면 상위 20 정확도가 69.1에서 73.0이 되며 BM25 음성 예를 하나 더하면 77.3~78.0이었다(저자 평가, 자연 질문 개발셋).
          </p>
          <p className="leading-7">
            합성 질문 쪽은 한 연구가 문서 5만 개 규모에서 포화한다고 보고했다. 다만 그 방법은 교차 인코더의 점수 차를 맞히는 다른 손실을 썼고, 질문만 합성한 비교 방법은 추가 학습 없는 기준선(39.0)을 못 넘는 값(35.5~38.7)이 나왔다(저자 평가, 뉴스 검색 한 벤치마크).
          </p>
          <p className="leading-7">
            이 두 값은 이 과제를 예측해 주지 않고, 합성 질문만으로는 오히려 나빠질 수 있다는 점을 알려 준다. 그러니 합성 쌍을 만들었다는 사실보다 개발 질의에서 기반 모델을 넘었는지를 먼저 봐야 한다. 읽을 것은 개발 질의 30개의 상위 5 결과를 학습 전후로 나란히 놓고, 좋아진 질의와 나빠진 질의가 어떤 유형(숫자 질문, 긴 질문, 약어)인지다.
          </p>
        </div>
      </section>

      <section id="index" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 모델을 바꾸면 색인을 통째로 새로 만든다</h2>
        <ShortExplainer spec={EM_INDEX_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            임베딩 모델을 바꾸면 문서 벡터가 전부 다른 값이 되고, 새 모델의 질의 벡터를 옛 색인에 대면 의미 없는 점수가 나올 뿐이다. 문서 전부를 새 모델로 다시 계산해야 해서 이 비용이 학습 비용보다 큰 경우가 많다. 판 묶기와 배포 전환의 일반론은 <Link to="/cs/ai/embedding-serving-contract">임베딩 서빙 계약</Link>이 다룬다.
          </p>
        </div>
        <CalculationWalkthrough
          title="견적 · 색인 재생성"
          question="한국어 문단 150만 개를 새 모델로 다시 색인하면 시간과 저장은 얼마일까?"
          scope="초당 500문단은 (가정)이고 실제 처리량으로 바꾼다. 벡터는 32비트 768차원이고 색인 구조의 추가 비용은 뺀다."
          steps={[
            { label: "문단 수", expression: "MIRACL 한국어 말뭉치", result: "1,486,752개", reason: "자료 카드의 값이다." },
            { label: "시간", expression: "1,486,752 ÷ 500", result: "약 2,974초(50분)", reason: "문단이 길수록 느리고 정렬해 묶으면 빨라진다." },
            { label: "벡터 저장", expression: "1,486,752 × 768 × 4 B", result: "약 4.57GB(4.25GiB)", reason: "옛 색인과 새 색인을 함께 두는 전환 기간에는 두 배다." },
          ]}
          conclusion="전환 기간까지 포함해 저장 약 8.5GiB와 50분 안팎(가정)의 계산이 학습 20분과 같은 줄에 올라와야 비용 판단이 된다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            그래서 모델 폴더에는 가중치뿐 아니라 접두어 규칙, 최대 길이 256과 512 중 무엇으로 색인했는지, 학습 자료의 판을 같이 적어 두고, 색인의 이름에 그 모델 판을 넣어 질의와 색인이 어긋난 채로 켜지지 않게 한다. 이 글은 여기서 멈추고, 질의 뒤에 붙는 재정렬은 리랭커 글로 이어진다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-25에 직접 열었다. 학습과 평가는 이 서버에 GPU가 없어 돌리지 않았고, 시간과 메모리는 식과 (가정)이다. 건수, 겹침, 문단 토큰 수는 공개 파일을 직접 센 값이며 누구나 다시 얻을 수 있다.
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
        <ProgressiveDetail title="확인하지 못한 것" preview="문단 토큰 수의 표본 편향, 질문 합성 모델의 약관, 6.x 소스와 설치판의 차이">
          <div className={PROSE}>
            <p className="leading-7">
              문단 토큰 수는 한 조각 파일의 앞 5,000개라 문서가 이어진 순서의 표본이고 무작위가 아니다. 소스는 main 가지를 읽었고 설치판(6.3.0)과 다를 수 있으며, 질문을 합성하는 모델의 약관은 모델을 고르지 않았으므로 확인하지 못했다.
            </p>
            <p className="leading-7">
              multilingual-e5-base가 MIRACL 한국어 개발 질의를 학습에 썼는지는 카드가 학습 분할만 썼다고 적은 것으로만 판단했고 사전학습 단계의 자료까지는 확인하지 못했다. 위키백과 문단의 이용 조건(CC BY-SA)이 학습한 모델에 미치는 영향은 다루지 않았다(법률 조언이 아니다).
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">정답 점수가 0.90이고 relative_margin이 0.05라면 어떤 후보가 음성 예로 남을까? (답: 0.855 이하, 6절)</p>
          <p className="leading-7">문단 8만 개에서 질문 4개씩 만들어 70%가 남으면 학습 쌍은 몇 개일까? (답: 8만 개에 4를 곱하고 남는 비율 0.7을 곱한 224,000개, 3절)</p>
          <p className="leading-7">한국어 문단 150만 개를 1,024차원 32비트로 색인하면 벡터 저장은 얼마일까? (답: 색인된 벡터 1,486,752개에 차원 1,024와 4바이트를 곱한 약 6.09GB, 9절)</p>
        </div>
      </section>
    </>
  );
}
