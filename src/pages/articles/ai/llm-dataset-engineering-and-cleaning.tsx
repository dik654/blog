import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LlmTrainingLocator, LlmTrainingMapReturn } from "./shared/LlmTrainingLocator";
import LlmDatasetEngineeringAndCleaningViz from "./llm-dataset-engineering-and-cleaning/viz/LlmDatasetEngineeringAndCleaningViz";
import DocumentTraceViz from "./llm-dataset-engineering-and-cleaning/viz/DocumentTraceViz";
import MinHashSketchViz from "./llm-dataset-engineering-and-cleaning/viz/MinHashSketchViz";
import MinHashErrorViz from "./llm-dataset-engineering-and-cleaning/viz/MinHashErrorViz";
import OverlapThresholdViz from "./llm-dataset-engineering-and-cleaning/viz/OverlapThresholdViz";
import LabelSourceViz from "./llm-dataset-engineering-and-cleaning/viz/LabelSourceViz";
import MixtureEpochViz from "./llm-dataset-engineering-and-cleaning/viz/MixtureEpochViz";
import {
  DEDUP_HEAD_SHORT,
  MIXTURE_HEAD_SHORT,
  PAPER_SCOPE_HEAD_SHORT,
  QUALITY_HEAD_SHORT,
} from "./llm-dataset-engineering-and-cleaning/viz/sectionHeads.shorts";

/**
 * 데이터셋 엔지니어링은 필터링·dedup·mixture로 학습 데이터 품질을 만든다
 *
 * 작성 규칙은 docs/coverage-batch-playbook.md 를 따른다.
 */
export default function LlmDatasetEngineeringAndCleaningArticle() {
  return (
    <div id="overview" className="space-y-16">
      <LlmTrainingLocator
        current="data"
        question="웹 문서 하나는 어떤 검사와 혼합을 거쳐 실제 pretraining batch가 될까?"
        fixture="저품질·중복·평가 문항이 섞인 가상의 문서 여덟 개를 source 선택·filtering·dedup·contamination 검사·mixture 순서로 따라간다."
        parentHref="/cs/ai/llm-training-stages#pretraining"
        parentLabel="Pretraining이 소비하는 데이터 분포"
      />
      <section id="problem" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          원본을 그대로 쓰지 않고 여러 단계로 다시 만드는 LLM 데이터셋
        </h2>
        <LlmDatasetEngineeringAndCleaningViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            웹 크롤 원본을 그대로 모델에 넣으면 저품질 텍스트와 중복 문서, 평가 benchmark와
            겹치는 문항까지 함께 섞여 들어가 학습도 평가도 믿을 수 없게 된다. 그래서
            pretraining용 corpus는 source를 고르는 데서 시작하는 여러 단계를 거쳐, 하나의
            dataset engineering 파이프라인으로 다시 만든다.
          </p>
          <p>
            원본 문서가 각 단계를 지날 때 무엇이 왜 걸러지는지 순서대로 따라가 보자. 다음 절의 그림은 가상의 문서 여덟 개를 추적한다. Source를 고르고 filtering·정규화로
            품질을 만든 뒤, dedup·contamination 검사로 겹치는 문서와 평가 유출을 걷어낸다. 거기에 annotation으로 label을 붙이고
            mixture·curriculum으로 학습 배치를 정하니, 거쳐 가는 단계는 다섯이다.
          </p>
          <p>
            <Link to="/cs/ai/llm-training-stages#pretraining">Pretraining objective</Link> 글은
            다음 token 확률을 높이는 loss 자체를 다루고, 그 loss가 보는 데이터 분포가 어떻게
            만들어지는지는 여기로 넘긴다. 그래서 아래에서는 그 분포, 즉 corpus 자체를 만드는
            공학에만 집중한다.
          </p>
        </div>
        <ContentBoundary article="llm-dataset-engineering-and-cleaning" />
      </section>

      <section id="pipeline" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Dataset engineering: source부터 curriculum까지 잇는 파이프라인
        </h2>
        <DocumentTraceViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Pretraining에 쓸 corpus를 만드는 작업 전체를 dataset engineering이라 하고, 그 작업이 순서대로 이어지는 단계 목록은 data generation
            pipeline이라 부른다. 한 문서가 이 pipeline에 들어오는 저장소는 data source인데, 웹 크롤·코드 저장소·책·논문 같은 원본이 여기에 든다.
          </p>
          <p>
            Data curation은 여러 source를 목적에 맞게 고르고 비중을 다듬는 일이다. source를 통째로 넣거나 빼는 판단이라, 다음 절의 문서 단위
            filtering보다 선택의 단위가 거칠다.
          </p>
          <p>
            Gao et al.의 The Pile은 서로 다른 도메인 subset 22개를 일부러 섞어 만든 825GiB 코퍼스다. 웹 크롤에 적게 나오는 학술 논문·코드·책
            같은 도메인을 더 많이 넣어야 모델이 그 도메인에서도 성능을 낸다는 점을 보인 초기 사례다.
          </p>
          <p>
            AI2의 Dolma는 이 pipeline을 실제로 구현했다. 웹, 학술논문, 코드, 책, SNS,
            백과사전을 source mixing으로 모은 뒤 quality filtering, dedup, PII 및 유해
            콘텐츠 필터링을 차례로 적용해 3조 token 규모의 공개 코퍼스를 만들었다.
          </p>
        </div>
        <AlgorithmBlock
          title="Raw corpus를 pretraining용 dataset으로 만드는 절차"
          input={[
            "raw_documents: source별 원본 문서 모음",
            "benchmark_texts: contamination 검사에 쓸 평가 문항",
            "domain_targets: 도메인별 목표 mixture 비율",
          ]}
          steps={[
            { code: "filtered = quality_filter(raw_documents)", note: "언어 식별·휴리스틱 규칙에 걸린 저품질 문서는 통째로 지운다." },
            { code: "cleaned = normalize(filtered)", note: "인코딩·공백·기호를 표준 형식으로 통일해 뒤의 비교를 안정시킨다." },
            { code: "deduped = deduplicate(cleaned)", note: "exact·near-duplicate·semantic 세 층위에서 겹치는 문서를 지운다." },
            { code: "clean = remove_contaminated(deduped, benchmark_texts)", note: "benchmark 문항과 n-gram·substring이 겹치는 문서를 걸러낸다." },
            { code: "labeled = annotate(clean)", note: "사람·모델·weak supervision·pseudo-label 가운데 하나로 학습에 쓸 label을 붙인다." },
            { code: "mixture = resample(labeled, domain_targets)", note: "도메인별 목표 비율에 맞춰 업·다운샘플링 가중치를 정한다." },
            { code: "curriculum = order(mixture, difficulty_schedule)", note: "학습 스텝에는 쉬운 데이터부터 어려운 데이터 순서로 놓는다." },
          ]}
          output="dataset: pretraining loop가 그대로 소비하는 순서 있는 학습 corpus"
        />
      </section>

      <section id="quality" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          문서를 지우고 고치고 통일하는 quality 기준
        </h2>
        <ShortExplainer spec={QUALITY_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            문서 하나가 학습에 남을 가치가 있는지 판단하는 기준이 data quality다. 그 기준에 못 미치는 문서를 통째로 들어내면 data filtering이고, 남은
            문서 안의 깨진 인코딩·boilerplate 같은 결함을 고치는 일은 data cleaning이라 부른다.
          </p>
          <p>
            Cleaning 결과를 대소문자·유니코드·공백 같은 표준 형식으로 맞추면 data normalization이다. 여기서 더 나아가 같은 대상을 가리키는 여러 표기를 표준 형태
            하나로 되돌리면 data canonicalization인데, URL의 http/https나 전각·반각 숫자 같은 표기가 그 대상이다.
          </p>
          <p>
            Penedo et al.의 RefinedWeb은 "제대로 필터링하고 dedup한 웹 데이터만으로도" The Pile처럼 사람이 큐레이션한 코퍼스를 능가하는 모델을 만들 수
            있음을 보였다. filtering·cleaning은 건너뛰어도 되는 전처리가 아니라 최종 성능을 가르는 단계인 셈이다.
          </p>
          <p>
            Zhou et al.의 LIMA는 반대 방향에서 같은 말을 한다. 65B 모델을 정교하게 고른 1,000개 prompt-response 쌍만으로 instruction tuning했는데도
            GPT-4 응답과 대등한 평가를 받았다. 저자들은 데이터의 양보다 quality와 다양성이 결과를 더 많이 좌우한다는 "superficial alignment
            hypothesis"로 이를 설명한다.
          </p>
        </div>
        <TermBreakdown
          title="Quality 파이프라인의 네 층위"
          description="같은 '정제'라는 말 아래 있지만 움직이는 단위가 서로 다르다."
          items={[
            { term: "Data Quality", description: "문서 하나가 학습에 남을 가치가 있는지 판단하는 기준이다.", example: "언어 판별 confidence, perplexity, 문장 반복 비율 같은 지표.", boundary: "기준 자체가 모호하면 filtering 결과도 도메인마다 들쭉날쭉해진다." },
            { term: "Data Filtering", description: "기준에 못 미치는 문서를 통째로 코퍼스에서 뺀다.", example: "언어 판별 실패, 스팸 키워드 과다 문서를 삭제.", boundary: "기준이 너무 엄격하면 소수 도메인 데이터까지 함께 사라진다." },
            { term: "Data Cleaning", description: "남은 문서 안의 결함(깨진 인코딩·boilerplate)을 고친다.", example: "HTML 태그·네비게이션 문구 제거, mojibake 복구.", boundary: "규칙 기반 cleaning은 예상 못 한 형식에서 오히려 텍스트를 훼손할 수 있다." },
            { term: "Data Normalization · Canonicalization", description: "형식을 표준화하고(normalization), 같은 대상의 여러 표기를 하나로 되돌린다(canonicalization).", example: "전각 숫자 '１２３'을 '123'으로, http/https URL을 한 표준으로 통일.", boundary: "지나친 canonicalization은 원문이 의도한 표기 차이(코드 대소문자 등)까지 지울 수 있다." },
          ]}
        />
      </section>

      <section id="dedup-contamination" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Dedup은 내부 중복, contamination 검사는 benchmark 겹침
        </h2>
        <ShortExplainer spec={DEDUP_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            같거나 거의 같은 문서를 코퍼스에서 지우는 일이 data deduplication이다. 글자까지 똑같은 문서(exact duplicate)만이 아니라 광고 배너 한 줄만
            다른 문서까지 잡아내면 near-duplicate detection이고, 표현은 달라도 뜻이 같은 문서를 embedding 유사도로 걸러내면 semantic
            deduplication이다.
          </p>
        </div>
        <MinHashSketchViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Near-duplicate detection의 표준 도구는 Broder가 제안한 MinHash다. 문서를 k개 단어의 연속 부분열(shingle) 집합으로 바꾸고, 그 집합에
            해시 함수 여러 개를 적용해 함수마다 최솟값만 남기면 sketch가 된다. 두 문서의 sketch가 같은 해시 함수에서 일치한 비율이 Jaccard
            유사도의 추정치다.
          </p>
        </div>
        <MinHashErrorViz />
        <ExplainedFormula
          question="해시 함수를 몇 개 써야 MinHash 추정치를 얼마나 믿을 수 있을까?"
          idea="해시 함수 하나의 일치 여부는 참값 J를 평균으로 갖는 독립 시행이라, 시행 횟수 K가 늘수록 평균의 분산이 K에 반비례해 줄어든다."
          formula={String.raw`\mathrm{Var}[\hat{J}] = \frac{J(1-J)}{K}`}
          annotatedFormula={String.raw`\mathrm{Var}[\hat{J}] = \underbrace{\frac{J(1-J)}{K}}_{\text{시행 K개 평균의 분산}}`}
          operations={[
            { expression: String.raw`J(1-J)`, annotation: ["참 Jaccard 유사도 J가 0.5에 가까울수록", "한 번의 해시 일치 시행이 갖는 분산이 커짐"] },
            { expression: String.raw`\frac{\cdot}{K}`, annotation: ["해시 함수(permutation) 개수 K로 나눠", "여러 시행 평균의 분산을 줄임"] },
          ]}
          terms={[
            { symbol: "J", name: "참 Jaccard 유사도", description: "두 문서의 shingle 집합 교집합 크기를 합집합 크기로 나눈 값." },
            { symbol: "K", name: "해시 함수 개수", description: "MinHash sketch를 만들 때 쓰는 독립 해시 함수(또는 permutation) 개수." },
            { symbol: String.raw`\hat{J}`, name: "MinHash 추정치", description: "K개 해시 함수 중 두 sketch가 일치한 비율로 만든 J의 unbiased estimator." },
          ]}
          assumptions={["K개 해시 함수가 서로 독립이라고 가정한다.", "shingle 크기 k는 문서 언어·길이에 맞춰 고정값으로 미리 정한다."]}
          interpretation="표준편차는 √(J(1-J)/K)라서 K의 제곱근에 반비례한다. J≈0.8인 near-duplicate 후보에서 K=128이면 표준편차가 약 0.035인데, K를 4배인 512로 늘려도 약 0.018로 절반 가까이 줄 뿐이다. K를 늘려도 오차가 0이 되지는 않으니 near-duplicate 판정에는 늘 threshold와 오차 범위를 함께 적어야 한다."
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Benchmark의 test 문항이 학습 데이터에 이미 들어 있는 상태를 data contamination이라 한다. 거의 같은 문구가 들어 있어도 마찬가지인데,
            모델이 외운 답을 냈는데 평가하는 쪽은 일반화로 착각하게 된다. 학습 데이터와 benchmark 사이의 중복을 n-gram이나 substring 겹침으로
            찾는 절차는 contamination detection이라 부른다.
          </p>
          <p>
            이 절차의 임계값은 모델 세대마다 달랐다. GPT-2는 evaluation set의 8-gram이 학습 데이터에 있는지 봤고, GPT-3는 13-gram 겹침을 기준으로
            삼았다. GPT-4는 단어 단위 n-gram 대신 50글자 substring 일치를 썼으며, Llama-2는 단어 대신 token 단위 10-gram(최대 4개 위치 skip
            허용)을 쓴다.
          </p>
        </div>
        <OverlapThresholdViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            임계값이 짧으면(8-gram) 우연한 일치까지 contamination으로 잡아 false positive가 늘고, 길면(13-gram) 진짜 유출을 놓치는 일이 늘 수
            있다. 게다가 어느 임계값을 써도 문장을 바꿔 쓴 rephrasing 유출은 정확 일치 방식으로 잡히지 않는다는 한계가 남는다.
          </p>
        </div>
        <ProgressiveDetail
          title="Data contamination과 train/val/test selection feedback은 다른 문제다"
          preview="Benchmark가 학습 데이터에 새어 들어간 일과 연구자가 test 점수를 보고 설계를 고친 일은 둘 다 '오염'이라 불리지만 생기는 자리가 다르다."
        >
          <p>
            <Link to="/cs/ai/train-validation-test#selection-feedback">Test-set reuse
            contamination</Link>은 연구자가 test 결과를 본 뒤 model이나 threshold, prompt를
            바꾸는 바람에 그 test가 독립적인 최종 평가 노릇을 못 하게 되는 상황을 가리킨다.
          </p>
          <p>
            여기서 말하는 data contamination은 그보다 앞선 시점, 곧 corpus를 만드는 단계에서 benchmark 원문이 학습 데이터에 섞여 드는 문제다. 앞의 오염은 평가를
            되풀이해 관찰하는 절차에서 생기고 이쪽은 corpus를 구성할 때 생기므로, 이름이 같은 오염이라도 고치는 자리가 다르다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="annotation" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          label을 누가 붙이느냐: human annotation과 model annotation
        </h2>
        <LabelSourceViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            원본 데이터에 label·rating·rationale 같은 부가 정보를 붙이는 작업 전체가 data annotation이다. 사람이 직접 붙이면 human
            annotation, 더 큰 모델이 대신 붙이면 model annotation이라 한다.
          </p>
          <p>
            Gilardi et al.은 트윗 2,382개에 관련성·입장·주제 같은 5개 annotation task를 시켜 비교했다. ChatGPT의 zero-shot 정확도는
            5개 중 4개 task에서 crowd-worker를 앞섰고, 비용은 건당 0.003달러 미만이라 MTurk보다 약 20배 저렴한 셈이었다고 한다. 다만 트윗 기반 5개 task에
            한정된 결과여서 모든 annotation 작업으로 일반화할 수는 없다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            정답 label 없이 약한 규칙(labeling function) 여러 개를 결합해 label을 추정하는 방법이 weak supervision이다. Ratner et
            al.의 Snorkel은 정확도가 제각각인 labeling function들의 출력을 노이즈 모델로 묶었는데, 전문가가 손으로 레이블링할 때보다 2.8배 빠르게
            모델을 만들면서도 대규모 수동 레이블 데이터셋과의 차이가 평균 3.6%p 이내였다.
          </p>
          <p>
            Pseudo-labeling은 학습 중인 모델 자신의 confident 예측을 label로 다시 쓴다. Lee가 제안한 초기 형태에서는 unlabeled 샘플에 모델이
            가장 높은 확률을 준 class를 그대로 정답처럼 삼아 supervised loss에 섞어 학습한다.
          </p>
        </div>
        <TermBreakdown
          title="누가, 어떤 전제로 label을 만드는가"
          items={[
            { term: "Human Annotation", description: "사람이 직접 판단해 label을 붙인다.", example: "가이드라인을 읽은 crowd-worker가 텍스트에 감정 label 부여.", boundary: "가이드라인이 모호하면 annotator 간 일치도가 낮아진다." },
            { term: "Model Annotation", description: "더 큰 모델이 label·rationale을 만든다.", example: "ChatGPT가 트윗의 입장(stance)을 zero-shot으로 분류.", boundary: "특정 task·도메인에서만 확인한 결과라 다른 task로 그대로 일반화할 수 없다." },
            { term: "Weak Supervision", description: "정답 없이 약한 규칙 여러 개를 결합해 label을 추정한다.", example: "키워드 매칭·휴리스틱 여러 개를 Snorkel의 노이즈 모델로 결합.", boundary: "labeling function끼리 서로 상관돼 있으면 노이즈 모델의 가정이 깨진다." },
            { term: "Pseudo-Labeling", description: "모델 자신의 confident 예측을 학습 label로 다시 쓴다.", example: "unlabeled 이미지에 모델이 매긴 최댓값 class를 pseudo-label로 채택.", boundary: "초기 모델의 오류가 pseudo-label을 타고 그대로 강화되는 confirmation bias 위험이 있다." },
          ]}
        />
      </section>

      <section id="mixture" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Mixture 비율과 curriculum 순서, 그리고 diversity 검증
        </h2>
        <ShortExplainer spec={MIXTURE_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            web·code·academic 같은 여러 domain의 데이터를 각각 얼마의 비율로 섞어 학습에 넣을지 정하는 것이 data mixture이고, 그 데이터를 어떤
            순서로 모델에 보여 줄지 정하는 것이 data curriculum이다.
          </p>
        </div>
        <MixtureEpochViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            GPT-3의 학습 데이터 구성을 보면 mixture 비율과 원본 비중이 서로 다르다. 필터링한 Common Crawl은 토큰 수로 전체의 약 82%를 차지하지만 학습
            mixture에서는 weight 60%만 받아 300B token 학습 동안 0.44 epoch밖에 돌지 않는다. 반대로 Wikipedia는 전체의 1%도 안 되는데 3%
            weight를 받아 3.4 epoch을 돈다. 같은 문서를 여러 번 보도록 오버샘플링한 셈이다.
          </p>
          <p>
            Xie et al.의 DoReMi는 사람이 손으로 정하던 mixture 비율을 최적화로 구한다.
            280M 프록시 모델로 도메인별 가중치를 정해 30배 더 큰 모델에 적용했더니 few-shot
            downstream accuracy가 6.5%p 올랐고, 같은 성능에 이르는 학습 step 수는
            2.6배 줄었다.
          </p>
          <p>
            Bengio et al.은 curriculum learning을 제안하면서, 쉬운 예제부터 어려운 예제 순으로 학습을 배치하면 수렴 속도와 도달하는 local minimum의
            품질이 함께 좋아진다고 보고했다. 비볼록 목적함수를 최적화하는 continuation method의 한 사례로 설명되는 결과다.
          </p>
          <p>
            Mixture와 curriculum으로 만든 코퍼스가 목표를 실제로 채웠는지는 세 가지로 확인한다. 주제·문체·난이도가 얼마나 다양한지 보는 것이 data
            diversity, 목표 domain·언어·task 분포를 빠짐없이 담았는지가 data coverage, 그 분포가 한쪽으로 쏠리지 않았는지가 data
            balance다.
          </p>
          <p>
            저자들은 LIMA가 1,000개라는 적은 개수로도 성능을 낸 까닭을, curation이 좁은
            데이터셋 안에서도 이 세 기준을 지켰기 때문이라고 설명한다.
          </p>
        </div>
        <TermBreakdown
          title="구성 결정과 그 결정을 평가하는 기준"
          description="Mixture·curriculum은 코퍼스를 만들 때의 결정이고, diversity·coverage·balance는 그 결정을 뒤에 재는 기준이다."
          items={[
            { term: "Data Mixture", description: "domain별 데이터를 섞는 비율을 정하는 결정이다.", example: "GPT-3의 Common Crawl 60%·WebText2 22%·Books 16%·Wikipedia 3% weight(논문 표의 반올림 값이라 합이 101%).", boundary: "원본 토큰 비중과 mixture weight는 다른 수라 서로 바꿔 읽으면 안 된다." },
            { term: "Data Curriculum", description: "정해진 mixture를 어떤 순서로 보여 줄지 정하는 결정이다.", example: "쉬운 문장부터 긴 문서 순서로 학습 step에 배치.", boundary: "쉬움·어려움의 정의가 분명하지 않으면 curriculum 효과를 재현하기 어렵다." },
            { term: "Data Diversity", description: "코퍼스 안에 있는 주제·문체·난이도의 폭이다.", example: "같은 뜻이라도 격식체·구어체·코드 주석처럼 서로 다른 문체를 함께 포함.", boundary: "다양성이 높아도 목표 domain을 놓치면 coverage 문제는 따로 남는다." },
            { term: "Data Coverage", description: "목표로 삼은 domain·언어·task 분포를 얼마나 빠짐없이 담았는지다.", example: "저자원 언어·희귀 프로그래밍 언어가 최소 비율 이상 포함됐는지 확인.", boundary: "coverage를 채워도 각 영역 안의 balance가 깨지면 특정 하위 주제에 쏠릴 수 있다." },
            { term: "Data Balance", description: "확보한 분포가 한쪽으로 쏠리지 않고 비율이 맞는지다.", example: "영어 문서가 99%를 차지하지 않도록 언어별 상한·하한을 둠.", boundary: "balance만 맞추면 특정 영역 안의 품질 차이는 따로 점검해야 한다." },
          ]}
        />
      </section>

      <section id="paper-scope" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">근거 논문이 보인 것과 보이지 않은 것</h2>
        <ShortExplainer spec={PAPER_SCOPE_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            여기 나온 수치는 모두 아래 공식 논문의 저자 자기보고이고, 새로 측정한 값은
            하나도 없다. 각 논문의 실험 범위를 벗어난 일반화는 본문에서 끌어올리지 않았다.
          </p>
        </div>

        <div id="paper-the-pile" className="scroll-mt-20">
          <CitationBlock source="Gao et al. · The Pile: An 800GB Dataset of Diverse Text for Language Modeling (2020)" citeKey={1} href="https://arxiv.org/abs/2101.00027">
            언어모델이 학술·전문 도메인에서 약하다는 문제에서 출발해, 서로 다른 고품질
            subset 22개를 일부러 섞은 825GiB 코퍼스를 공개했다. Common Crawl만으로 학습한
            모델보다 이 코퍼스로 학습한 모델이 여러 도메인에서 낫다는 것을 보였지만, 데이터가
            완전하거나 윤리적으로 중립이라고 보장한다는 뜻은 아니다.
          </CitationBlock>
        </div>

        <div id="paper-refinedweb" className="scroll-mt-20">
          <CitationBlock source="Penedo et al. · The RefinedWeb Dataset for Falcon LLM (2023)" citeKey={2} href="https://arxiv.org/abs/2306.01116">
            사람이 큐레이션한 코퍼스가 대규모 학습에 꼭 필요하다는 통념에 의문을 던지고, 제대로
            필터링·dedup한 웹 데이터만으로 The Pile 기반 모델을 능가하는 결과를 보였다.
            CommonCrawl에서 뽑은 5조 token 중 공개한 RefinedWeb은 6,000억 token이며, Figure 2
            기준으로 언어 식별 뒤 약 48%, 품질 필터 뒤 약 23%가 남는다. 웹 데이터만 쓰는 것이 모든
            상황에서 최적이라거나 curation이 전혀 필요 없다는 뜻은 아니다.
          </CitationBlock>
        </div>

        <div id="paper-dolma" className="scroll-mt-20">
          <CitationBlock source="Soldaini et al. · Dolma: an Open Corpus of Three Trillion Tokens for Language Model Pretraining Research (2024)" citeKey={3} href="https://arxiv.org/abs/2402.00159">
            상용 모델이 학습 데이터를 공개하지 않아 데이터가 성능에 주는 영향을 과학적으로
            연구하기 어렵다는 문제의식에서, source mixing·quality filtering·dedup·PII/유해
            콘텐츠 필터링을 문서화한 3조 token 규모의 영어 코퍼스를 공개했다. 특정 벤치마크
            성능이나 최종 모델의 평가 결과를 직접 주장하지는 않는다.
          </CitationBlock>
        </div>

        <div id="paper-broder-minhash" className="scroll-mt-20">
          <CitationBlock source="Broder · Identifying and Filtering Near-Duplicate Documents (CPM 1997/2000)" citeKey={4} href="https://cs.brown.edu/courses/cs253/papers/nearduplicate.pdf">
            웹 크롤링에서 미러 사이트·템플릿 페이지가 만드는 near-duplicate 문서가 검색 인덱싱을
            방해하는 문제에서, 문서를 shingle 집합으로 바꾸고 여러 해시 함수의 최솟값만 남기는
            MinHash sketch로 Jaccard 유사도를 선형 시간에 추정하는 방법을 내놓았다. 텍스트
            기반 웹 문서를 전제하며, 이미지·멀티미디어 near-duplicate는 범위 밖이다.
          </CitationBlock>
        </div>

        <div id="paper-contamination-survey" className="scroll-mt-20">
          <CitationBlock source="Comprehensive Survey of Contamination Detection Methods in Large Language Models (2024)" citeKey={5} href="https://arxiv.org/abs/2404.00699">
            벤치마크 점수가 상업적 가치와 직결되면서 contamination detection이 더 필요해졌다는
            문제의식으로, 2025년 초까지의 논문 100편 이상·기법 50개 이상을 open-data·closed-data
            접근으로 분류했다. GPT-2의 8-gram, GPT-3의 13-gram, GPT-4의 50글자 substring,
            Llama-2의 10-token n-gram(최대 4 skip)처럼 모델마다 다른 임계값도 정리했다.
            이 survey가 새로운 contamination을 직접 측정한 것은 아니고, 인용한 원 보고를 모은
            것이다.
          </CitationBlock>
        </div>

        <div id="paper-doremi" className="scroll-mt-20">
          <CitationBlock source="Xie et al. · DoReMi: Optimizing Data Mixtures Speeds Up Language Model Pretraining (2023)" citeKey={6} href="https://arxiv.org/abs/2305.10429">
            도메인 mixture 비율을 정할 표준 방법이 없다는 문제에서, group distributionally
            robust optimization으로 작은 프록시 모델(280M)의 도메인 가중치를 구해 30배 큰
            모델에 적용하는 DoReMi를 제안했다. Downstream task 정보 없이도 few-shot accuracy
            6.5%p 개선과 2.6배 적은 step으로 같은 성능 도달을 보고했지만, The Pile·GLaM
            데이터셋과 특정 파라미터 비율 조건에서 얻은 결과다.
          </CitationBlock>
        </div>

        <div id="paper-lima" className="scroll-mt-20">
          <CitationBlock source="Zhou et al. · LIMA: Less Is More for Alignment (2023)" citeKey={7} href="https://arxiv.org/abs/2305.11206">
            사전학습과 instruction tuning 중 무엇이 성능을 더 좌우하는지 분명하지 않다는 문제에서,
            65B LLaMA에 엄선한 prompt-response 쌍 1,000개만 supervised로 학습시켜 GPT-4·Bard와
            대등하거나 더 나은 평가를 받았다. 강화학습 없이도 가능함을 보였지만, 다른
            모델 크기·아키텍처로 일반화된다고까지 보장하지는 않는다.
          </CitationBlock>
        </div>

        <div id="paper-curriculum-learning" className="scroll-mt-20">
          <CitationBlock source="Bengio, Louradour, Collobert, Weston · Curriculum Learning (ICML 2009)" citeKey={8} href="https://dl.acm.org/doi/10.1145/1553374.1553380">
            사람과 동물이 쉬운 예제에서 어려운 예제 순으로 더 잘 배운다는 관찰을 딥러닝의 비볼록
            목적함수 학습에 formalize했다. 예제를 이 순서로 놓으면 수렴 속도와 도달하는
            local minimum의 일반화 품질이 함께 좋아진다고 보고했지만, 논문이
            실험한 모델·과제 범위 안에서의 결과다.
          </CitationBlock>
        </div>

        <div id="paper-snorkel" className="scroll-mt-20">
          <CitationBlock source="Ratner et al. · Snorkel: Rapid Training Data Creation with Weak Supervision (VLDB 2017)" citeKey={9} href="https://arxiv.org/abs/1711.10160">
            수동 레이블링이 머신러닝 배포의 가장 큰 병목이라는 문제에서, 정확도가 서로 다른
            labeling function 여러 개의 출력을 노이즈 모델로 결합하는 data programming을
            엔드투엔드로 구현했다. 전문가가 손으로 레이블링할 때보다 2.8배 빠른 모델 구축, 공개
            데이터셋에서 평균 45.5% 성능 개선을 보고했지만, labeling function을 설계하는 일까지
            필요 없다는 뜻은 아니다.
          </CitationBlock>
        </div>

        <div id="paper-pseudo-label" className="scroll-mt-20">
          <CitationBlock source="Lee · Pseudo-Label: The Simple and Efficient Semi-Supervised Learning Method for Deep Neural Networks (ICML Workshop 2013)" citeKey={10} href="http://deeplearning.net/wp-content/uploads/2013/03/pseudo_label_final.pdf">
            비지도 사전학습 없이도 딥러닝에서 semi-supervised 학습을 할 수 있는지 물으며,
            unlabeled 샘플에 모델이 매긴 최댓값 class를 그대로 label처럼 써서 supervised
            loss에 섞는 방법을 제안했다. MNIST 규모 실험의 결과이고, 대규모 텍스트
            코퍼스로의 확장은 이 논문이 다루지 않는다.
          </CitationBlock>
        </div>

        <div id="paper-chatgpt-annotator" className="scroll-mt-20">
          <CitationBlock source="Gilardi, Alizadeh, Kubli · ChatGPT Outperforms Crowd-Workers for Text-Annotation Tasks (PNAS 2023)" citeKey={11} href="https://arxiv.org/abs/2303.15056">
            수동 annotation의 시간·비용 문제에서, 트윗 2,382개에 5개 annotation task를 시켜
            ChatGPT와 crowd-worker를 비교했다. Zero-shot 정확도는 4개 task에서 crowd-worker를
            앞섰고 비용은 MTurk보다 약 20배 쌌지만, 트윗 기반 5개 task라는 범위의
            결과이며 모든 annotation 작업으로의 일반화를 주장하지 않는다.
          </CitationBlock>
        </div>
      </section>
      <LlmTrainingMapReturn
        title="Pretraining batch는 원본의 복사본이 아니라 선택·제거·혼합 규칙이 만든 분포다."
        detail="이 규칙이 model이 볼 사례와 반복 빈도를 바꾸므로, loss가 같아도 학습 결과는 달라진다. 다음 글에서는 정제한 demonstration에서 response token만 정답으로 채점하는 SFT를 본다."
        nextHref="/cs/ai/supervised-fine-tuning"
        nextLabel="Demonstration을 response-token loss로 바꾸기"
      />
    </div>
  );
}
