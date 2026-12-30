import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import {
  RagContextAssemblyLocator,
  RagContextAssemblyReturn,
} from "./rag-context-assembly-and-evaluation/RagContextAssemblyLocator";
import RagContextAssemblyAndEvaluationViz from "./rag-context-assembly-and-evaluation/viz/RagContextAssemblyAndEvaluationViz";
import ContextPrecisionWalkViz from "./rag-context-assembly-and-evaluation/viz/ContextPrecisionWalkViz";
import FirstFailureChainViz from "./rag-context-assembly-and-evaluation/viz/FirstFailureChainViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ASSEMBLY_SHORT } from "./rag-context-assembly-and-evaluation/viz/assembly.shorts";
import { BASIS_SHORT } from "./rag-context-assembly-and-evaluation/viz/basis.shorts";
import {
  RagExperimentBoundsViz,
  RagMetricsMapViz,
} from "./rag-context-assembly-and-evaluation/viz/RagEvaluationEvidenceViz";

/**
 * RAG 문맥 조립과 평가
 *
 * 앞 글의 q-732를 그대로 이어 받아 후보 → 문맥 → 답변 → 평가 기록을 한 번만 추적합니다.
 */
export default function RagContextAssemblyAndEvaluationArticle() {
  return (
    <div id="overview" className="space-y-16">
      <section id="problem" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          검색된 근거가 있다고 답이 근거를 쓰는 것은 아니다
        </h2>
        <RagContextAssemblyAndEvaluationViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞 글에서 q-732는 모호한 원문을 복원하고 두 하위 질문으로 나눈 뒤 d-17과 d-04를 찾았다. 이제 두 문서를 제한된 문맥에 넣고 답을 만들었는데, 답변에는 어느 근거에도 없는 세 번째 주장이 섞였다.
          </p>
          <p>
            여기서 답할 질문은 하나다. <strong>근거를 찾은 뒤 답이 나오기까지 어느 단계에서 정보가 빠지거나 새 주장이 생겼는지는 어떻게 확인할까?</strong>
            이를 위해 근거 선택, 문맥 조립, 검색 측 지표, 답변 측 지표, 단계별 추적 기록을 차례로 잇는다.
          </p>
          <p>
            후보를 찾고 순위를 좁히는 과정은{" "}
            <Link to="/cs/ai/retrieval-ranking-funnel#retrieval-ranking-return">
              검색과 재정렬
            </Link>
            이, 질문을 바꿔 다시 검색하는 과정은{" "}
            <Link to="/cs/ai/query-transformation-and-adaptive-retrieval#query-transformation-return">
              질의 변환과 재검색
            </Link>
            이 맡는다. 여기서는 그 출력 뒤만 다룬다.
          </p>
        </div>
        <ContentBoundary article="rag-context-assembly-and-evaluation" />
        <RagContextAssemblyLocator />
      </section>

      <section id="context-assembly" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          선택은 무엇을 남길지를, 조립은 어떻게 건넬지를 정한다
        </h2>
      <ShortExplainer spec={ASSEMBLY_SHORT} />
        <AlgorithmBlock
          title="q-732의 문맥을 만드는 절차"
          input={[
            "전체 문맥 창 4,096토큰",
            "시스템·대화 1,024토큰",
            "출력 예약 1,024토큰",
            "후보 d-17·d-04·d-22·d-31",
          ]}
          steps={[
            {
              code: "evidence_budget = 4096 - 1024 - 1024",
              note: "먼저 근거에 실제로 쓸 수 있는 2,048토큰을 계산한다.",
            },
            {
              code: "selected = choose_relevant(candidates, budget=2048)",
              note: "질문의 설정 위치와 보안 영향을 직접 지지하는 d-17·d-04만 남긴다.",
            },
            {
              code: "context = pack(selected, source_id=true, delimiter=true)",
              note: "조각마다 출처 ID와 경계를 붙여 어느 문서가 어떤 주장을 지지하는지 남긴다.",
            },
            {
              code: "prompt = question + context + citation_rule",
              note: "질문, 조립한 근거, 인용 규칙을 생성 모델에 함께 넘긴다.",
            },
          ]}
          output="1,200토큰의 최종 문맥과 출처 목록 [d-17, d-04]"
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <strong>Evidence selection</strong>은 후보 가운데 어떤 조각을 예산 안에 남길지 정한다. 순위만 자르기, 중복 제거, 다양성 점수, 출처별 한도처럼 여러 정책을 쓸 수 있지만, 어느 정책도 모든 질의에 저절로 맞지는 않는다. q-732에서는 질문의 두 요구를 각각 지지하는 문서를 남겼다는 사후 relevance 판정을 가정했다.
          </p>
          <p>
            <strong>Context packing</strong>은 고른 조각을 생성 모델이 받을 문자열 하나로 직렬화한다. 문서 ID, 제목, 구분자, 인용 규칙을 남겨야 답의 주장과 원문을 다시 이을 수 있다. 내용을 줄이거나 다시 쓰는 compression은 별도의 결정이며{" "}
            <Link to="/cs/ai/context-window-optimization#compression">
              문맥 창 최적화
            </Link>
            에서 다룬다.
          </p>
          <p>
            <strong>Context ordering</strong>은 고른 조각의 위치를 정한다. Lost in the Middle 연구의 20문서 실험에서 GPT-3.5-Turbo는 정답 문서가 첫 위치일 때 75.8%, 가운데인 10번째 위치일 때 53.8%를 기록했다. 특정 모델과 실험의 결과일 뿐이며 “중요한 문서를 늘 양끝에 놓으면 된다”는 보편 규칙은 아니다. 모델, 문맥 길이, 질의 형태마다 다시 측정해야 한다.
          </p>
        </div>
        <TermBreakdown
          title="선택·조립·순서의 경계"
          description="세 결정은 이어지지만 실패의 원인과 고칠 지점이 다르다."
          items={[
            {
              term: "Evidence selection",
              description: "문맥 예산 안에 남길 근거 조각의 부분집합을 정한다.",
              example: "d-17·d-04를 남기고 일반 안내 d-22·d-31을 제외",
              boundary: "조각 내용은 고쳐 쓰지 않고 넣을지 말지만 정한다.",
            },
            {
              term: "Context packing",
              description: "고른 조각을 출처 ID·구분자와 함께 직렬화한다.",
              example: "[d-17] 설정 경로 다음 [d-04] 보안 주의를 배치",
              boundary: "출처 경계가 사라지면 주장마다의 근거를 거꾸로 추적하기 어렵다.",
            },
            {
              term: "Context ordering",
              description: "모델이 받을 조각의 위치를 정한다.",
              example: "먼저 물은 설정 방법을 앞에, 보안 영향을 뒤에 배치",
              boundary: "위치 편향은 실험 조건에 따라 달라지므로 고정 법칙으로 쓰지 않는다.",
            },
          ]}
        />
      </section>

      <section id="metrics" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          문맥이 충분한지와 답이 문맥을 썼는지는 따로 잰다
        </h2>
        <RagMetricsMapViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            2023년 RAGAS 논문은 <strong>faithfulness, answer relevance,
            context relevance</strong> 세 가지 reference-free 지표를 제안했다. 지금의 Ragas v0.4.3 문서에는 context precision, context recall 등 지표가 더 있는데, 이 둘을 원 논문의 같은 세 지표처럼 소개하면 시점과 정의가 섞인다.
          </p>
          <p>
            RAGAS 논문의 WikiEval 비교에서 사람 판정과의 pairwise agreement는 faithfulness 0.95, answer relevance 0.78, context relevance 0.70이었다. WikiEval에서의 agreement일 뿐 다른 언어와 도메인에서 보장되는 정확도는 아니다.
          </p>
        </div>

        <ExplainedFormula
          question="답변의 각 주장이 최종 문맥에서 지지되는 비율은 얼마일까?"
          idea={
            <p>
              답변을 독립된 주장으로 나누고, 주장마다 최종 문맥에서 추론할 수 있는지 판정한 뒤 지지된 주장의 비율을 계산한다.
            </p>
          }
          formula={String.raw`F=\dfrac{|V|}{|S|}=\dfrac{2}{3}\approx0.67`}
          annotatedFormula={String.raw`F=\dfrac{\overbrace{|V|}^{\text{문맥이 지지한 주장}}}{\underbrace{|S|}_{\text{답변의 전체 주장}}}=\dfrac{2}{3}`}
          operations={[
            {
              expression: String.raw`S=\{s_1,s_2,s_3\}`,
              annotation: ["q-732의 답을", "세 주장으로 분해"],
            },
            {
              expression: String.raw`V=\{s_1,s_2\}`,
              annotation: ["d-17·d-04가 지지한", "두 주장만 선택"],
            },
            {
              expression: String.raw`F=|V|/|S|=2/3`,
              annotation: ["지지된 주장 수를", "전체 주장 수로 나눔"],
            },
          ]}
          terms={[
            { symbol: "S", name: "Statement set", description: "답변에서 나눈 독립 주장 전체다." },
            { symbol: "V", name: "Verified statements", description: "최종 문맥이 지지한다고 판정한 주장이다." },
          ]}
          assumptions={[
            "주장 분해와 지지 판정의 결과가 맞다고 가정한 설명용 계산이다.",
            "실제 평가는 judge 모델·prompt·반복 실행에 따라 달라질 수 있다.",
          ]}
          interpretation="설정 위치와 공용 기기 주의는 지지되지만 ‘다시는 로그인할 필요가 없다’는 문장은 지지되지 않는다. 원 논문의 이름은 faithfulness이고, 흔히 groundedness라고도 부른다."
        />

        <ContextPrecisionWalkViz />
        <ExplainedFormula
          question="관련 근거가 검색 순위 앞쪽에 놓였는지는 어떻게 계산할까?"
          idea={
            <p>
              관련 항목이 나온 순위마다 누적 precision을 계산해 평균을 낸다. 지금 Ragas 문서의 context precision은 이 평균 정밀도 꼴을 쓴다.
            </p>
          }
          formula={String.raw`CP@K=\dfrac{\sum_{k=1}^{K}(P@k\times v_k)}{\sum_{k=1}^{K}v_k}`}
          annotatedFormula={String.raw`CP@K=\dfrac{\sum_{k=1}^{K}\overbrace{(P@k\times v_k)}^{\text{관련 항목 위치의 누적 precision}}}{\underbrace{\sum_{k=1}^{K}v_k}_{\text{top K 안의 관련 항목 수}}}`} mobileFormula={String.raw`\begin{gathered}CP@K\\[8pt]=\dfrac{\sum_{k=1}^{K}\overbrace{(P@k\times v_k)}^{\substack{\text{관련 항목 위치의}\\[2pt]\text{누적 precision}}}}{\underbrace{\sum_{k=1}^{K}v_k}_{\text{top K 안의 관련 항목 수}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`v=[0,1,0,1]`,
              annotation: ["원 후보 네 건에서", "d-17·d-04만 관련"],
            },
            {
              expression: String.raw`\begin{gathered}P@2=1/2,\\[8pt]P@4=2/4\end{gathered}`,
              annotation: ["관련 항목이 나온", "두 위치의 누적 precision"],
            },
            {
              expression: String.raw`\begin{gathered}CP@4=(0.5+0.5)/2\\[8pt]=0.5\end{gathered}`,
              annotation: ["원 후보 순위의 점수", "선택 뒤 [1,1]은 1.0"],
            },
          ]}
          terms={[
            { symbol: "K", name: "Cutoff", description: "평가에 넣은 검색 결과의 수다." },
            { symbol: "v_k", name: "Relevance indicator", description: "k번째 결과가 관련 있으면 1, 아니면 0이다." },
            { symbol: "P@k", name: "Precision at k", description: "k번째까지 쌓인 관련 결과의 비율이다." },
          ]}
          assumptions={[
            "d-17·d-04만 q-732에 관련 있다는 사후 판정을 쓴다.",
            "reference를 쓰는 버전과 답변을 쓰는 without-reference 버전은 relevance 판정의 입력이 다르다.",
          ]}
          interpretation="원래 후보 순서 [d-22,d-17,d-31,d-04]의 context precision은 0.5다. 관련 근거만 남긴 최종 문맥 [d-17,d-04]는 1.0이지만, 이 값만으로 답변이 옳다는 것까지 보장되지는 않는다."
        />

        <ExplainedFormula
          question="참조 답에 필요한 근거를 빠짐없이 찾았는지는 어떻게 잴까?"
          idea={
            <p>
              참조 답을 필요한 주장으로 나눈 뒤 검색 문맥이 지지하는 주장의 비율을 계산한다. 그래서 LLM 기반 context recall에는 reference가 필요하다.
            </p>
          }
          formula={String.raw`CR=\dfrac{\text{문맥이 지지한 참조 주장 수}}{\text{참조 주장 전체 수}}=\dfrac{2}{2}=1`}
          annotatedFormula={String.raw`CR=\dfrac{\overbrace{2}^{\text{설정 위치·보안 영향}}}{\underbrace{2}_{\text{참조 답의 필요 주장}}}=1`}
          operations={[
            {
              expression: String.raw`R=\{r_{setting},r_{security}\}`,
              annotation: ["참조 답을", "두 필요 주장으로 분해"],
            },
            {
              expression: String.raw`support(r_{setting})=d17`,
              annotation: ["설정 위치는", "d-17이 지지"],
            },
            {
              expression: String.raw`support(r_{security})=d04`,
              annotation: ["보안 영향은", "d-04가 지지"],
            },
          ]}
          terms={[
            { symbol: "R", name: "Reference claims", description: "정답에 필요하다고 미리 정한 주장의 집합이다." },
          ]}
          assumptions={[
            "참조 답이 필요한 두 주장을 빠짐없이 담았다고 가정한다.",
            "주장을 얼마나 잘게 나누느냐에 따라 분모와 점수도 달라질 수 있다.",
          ]}
          interpretation="context recall은 1.0인데 faithfulness가 0.67이니, 필요한 근거는 모두 도착했지만 답변이 그 근거에 없는 문장을 더한 것이다."
        />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            answer relevance는 답변에서 나올 법한 질문을 거꾸로 만들어 원래 질문과 embedding 유사도를 견준다. q-732 예에서는 그 judge와 embedding을 실제로 돌리지 않았으므로 점수를 만들지 않고 <strong>미측정</strong>으로 남긴다. 재지 않은 값을 보기 좋은 막대로 채우면 진단 근거가 오히려 약해지기 때문이다.
          </p>
        </div>
      </section>

      <section id="failure-attribution" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          지표는 신호일 뿐이고, 첫 실패는 단계별 기록으로 확인한다
        </h2>
        <FirstFailureChainViz />
        <AlgorithmBlock
          title="q-732의 첫 실패 찾기"
          input={[
            "필요 문서 존재 여부",
            "후보·최종 문맥의 문서 ID",
            "답변 주장별 지지 문서 ID",
            "지표 계산에 사용한 reference와 judge 버전",
          ]}
          steps={[
            {
              code: "assert corpus_contains(d17, d04)",
              note: "원문이 저장소에 없었던 ingestion failure부터 뺀다.",
            },
            {
              code: "assert candidates_contains(d17, d04)",
              note: "두 문서가 후보에 있으니 retrieval failure는 아니다.",
            },
            {
              code: "assert final_context_contains(d17, d04)",
              note: "두 문서가 최종 문맥에도 있으니 selection·ranking 단계에서 빠지지도 않았다.",
            },
            {
              code: "first_failure = unsupported(claim_3)",
              note: "답변에서 처음으로 지지되지 않는 주장이 생겼으므로 generation failure로 귀속한다.",
            },
          ]}
          output="owner=generation, case=q-732/claim-3, evidence=[d-17,d-04]"
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            context recall이 낮으면 검색 누락을, faithfulness가 낮으면 답변의 미지지 주장을 의심하게 된다. 그러나 임계값 하나만으로는 원인을 확정할 수 없다. judge의 오판, 잘못된 reference, ingestion 누락도 같은 숫자를 만들 수 있기 때문이다.
          </p>
          <p>
            그러므로 요청마다 corpus 버전, 변환한 질문, 후보 ID와 순위, 고른 문맥 ID, 답변의 주장, 주장별 지지 문서, judge·prompt 버전을 함께 남겨야 한다. 이 기록에서 상태가 처음 달라진 지점이 고칠 담당을 정한다.
          </p>
          <p>
            미지지 주장을 곧바로 “환각”이라고 단정하지는 않는다. 최종 문맥 밖의 사실을 허용하는 제품 정책인지, 참조 답에 빠진 것이 없는지, 외부 사실 검증이 필요한지를 따로 평가해야 한다. LLM 판정기의 일반적인 한계는{" "}
            <Link to="/cs/ai/llm-as-a-judge#problem">LLM-as-a-judge</Link>에서 이어서 다룬다.
          </p>
        </div>
        <TermBreakdown
          title="첫 실패가 가리키는 수정 지점"
          description="최종 오답이 같아도, 처음 끊긴 상태에 따라 담당 계층이 달라진다."
          items={[
            {
              term: "Retrieval failure",
              description: "필요한 문서가 corpus에는 있는데 후보 집합에 들어오지 못했다.",
              example: "d-04가 corpus에는 있으나 후보 ID 목록에는 없음",
              boundary: "문서가 corpus에도 없다면 앞단의 ingestion failure다.",
            },
            {
              term: "Selection·ranking failure",
              description: "후보에는 있었지만 최종 문맥에서 빠졌다.",
              example: "d-04가 후보 12위였고 top-8 이후 제거됨",
              boundary: "후보에 없었다면 reranker를 고쳐도 복구할 수 없다.",
            },
            {
              term: "Generation failure",
              description: "필요한 근거가 최종 문맥에 있는데 답변이 쓰지 않았거나 근거 밖의 주장을 냈다.",
              example: "d-17·d-04가 있는데 claim-3만 미지지",
              boundary: "낮은 judge 점수만으로 확정하지 않고 실제 문서와 주장의 ID를 확인한다.",
            },
          ]}
        />
      </section>

      <section id="ablation-oracle" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          검색을 빼거나 완벽한 검색으로 바꾸면 개선 여유의 경계가 보인다
        </h2>
        <RagExperimentBoundsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <strong>Retrieval ablation</strong>은 검색을 끈 같은 계열의 모델과 RAG를 견줘, 검색이 더한 차이를 본다. Lewis et al.의 Natural Questions 표에서 closed-book T5-11B+SSM은 EM 36.6, RAG-Sequence는 44.5로 7.9%p 차이가 났다.
          </p>
          <p>
            <strong>Oracle retrieval</strong>은 정답에 필요한 문맥을 안다고 가정하고 생성기에 넣는다. CRUX의 DUC 표에서 DR+RankFirst의 최종 coverage인 Cov(y)는 44.6, oracle retrieval은 64.6으로 20.0%p 차이가 났다. DR+RankFirst는 같은 표에서 Cov(y)를 기준으로 고른 값이며, LSR+RankFirst의 44.3보다 조금 높다.
          </p>
          <p>
            두 결과는 데이터셋과 지표가 서로 달라 한 그래프에서 성능 순위를 견줄 수 없다. ablation은 지금의 RAG가 낸 기여를, oracle 비교는 그 실험에서 검색·재정렬이 남긴 여유를 보여 주는 별개의 실험이다.
          </p>
        </div>
        <RagContextAssemblyReturn />
      </section>

      <section id="official-basis" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">근거 문서</h2>
      <ShortExplainer spec={BASIS_SHORT} />
        <div id="paper-ragas" className="not-prose mt-8 scroll-mt-24">
          <CitationBlock
            type="paper"
            citeKey={1}
            source="Es et al. · RAGAS: Automated Evaluation of Retrieval Augmented Generation"
            href="https://arxiv.org/abs/2309.15217"
          >
            faithfulness·answer relevance·context relevance 세 지표를 제안하고, WikiEval pairwise 비교에서 사람 판정과의 agreement 0.95·0.78·0.70을 보고한다. context precision·recall은 원 논문의 지표가 아니다.
          </CitationBlock>
        </div>
        <div id="paper-ragas-precision" className="not-prose mt-8 scroll-mt-24">
          <CitationBlock
            type="paper"
            citeKey={2}
            source="Ragas v0.4.3 문서 · Context Precision"
            href="https://docs.ragas.io/en/v0.4.3/concepts/metrics/available_metrics/context_precision/"
          >
            순위 k까지의 precision을 관련 항목의 위치에서 더해 top K 안의 관련 항목 수로 나누는 계산과, reference 유무에 따른 변형을 설명한다.
          </CitationBlock>
        </div>
        <div id="paper-ragas-recall" className="not-prose mt-8 scroll-mt-24">
          <CitationBlock
            type="paper"
            citeKey={3}
            source="Ragas v0.4.3 문서 · Context Recall"
            href="https://docs.ragas.io/en/v0.4.3/concepts/metrics/available_metrics/context_recall/"
          >
            참조 답을 claim으로 나누고 검색 문맥이 지지하는 비율을 계산하며, context recall에는 reference가 필요하다고 밝힌다.
          </CitationBlock>
        </div>
        <div id="paper-lost-middle" className="not-prose mt-8 scroll-mt-24">
          <CitationBlock
            type="paper"
            citeKey={4}
            source="Liu et al. · Lost in the Middle"
            href="https://arxiv.org/abs/2307.03172"
          >
            문서 20개의 multi-document QA 실험에서 GPT-3.5-Turbo의 정답 문서 위치가 첫 번째일 때 75.8%, 가운데인 index 9일 때 53.8%였다고 보고한다.
          </CitationBlock>
        </div>
        <div id="paper-rag-original" className="not-prose mt-8 scroll-mt-24">
          <CitationBlock
            type="paper"
            citeKey={5}
            source="Lewis et al. · Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks"
            href="https://arxiv.org/abs/2005.11401"
          >
            Natural Questions에서 closed-book T5-11B+SSM EM 36.6과 RAG-Sequence EM 44.5를 보고한다. 7.9%p 차이는 그 모델과 데이터셋에서의 결과다.
          </CitationBlock>
        </div>
        <div id="paper-crux" className="not-prose mt-8 scroll-mt-24">
          <CitationBlock
            type="paper"
            citeKey={6}
            source="Ju et al. · Controlled Retrieval-augmented Context Evaluation for Long-form RAG"
            href="https://arxiv.org/abs/2506.20051"
          >
            CRUX DUC 표에서 DR+RankFirst의 Cov(y) 44.6과 oracle retrieval의 Cov(y) 64.6을 보고한다. 요약 과제에서 저자가 보고한 결과이며, 다른 RAG 과제의 일반적인 상한으로 넓혀 읽지 않는다.
          </CitationBlock>
        </div>
      </section>
    </div>
  );
}
