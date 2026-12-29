import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import PositionBiasViz from "./llm-as-a-judge/viz/LlmAsAJudgeViz";
import PositionConsistencyViz from "./llm-as-a-judge/viz/PositionConsistencyViz";
import {
  EvaluationTrustPathLocator,
  EvaluationTrustPathMapReturn,
} from "./shared/EvaluationTrustPathLocator";
import ShortExplainer from "@/components/viz/ShortExplainer";
import {
  RUBRIC_HEAD_SHORT,
  BIAS_HEAD_SHORT,
  CALIB_HEAD_SHORT,
} from "./llm-as-a-judge/viz/section-heads.shorts";

/**
 * LLM-as-a-judge 는 rubric 과 순서로 판정이 갈린다
 */
export default function LlmAsAJudgeArticle() {
  return (
    <div id="overview" className="space-y-16">
      <EvaluationTrustPathLocator current="judge" />
      <section id="problem" data-teach-level="big-picture" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          답은 그대로 두고 앞자리만 바꿨는데 승자가 A에서 B로 넘어간다
        </h2>
        <PositionBiasViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            같은 질문에 대한 답변 A와 B를 judge model에 넣어 본다. A를 먼저 보여 준 첫 판정에서
            judge는 A를 승자로 골랐는데, 두 답변의 내용은 그대로 둔 채 순서만 바꿔 B를 앞자리에
            놓자 이번에는 B를 골랐다.
          </p>
          <p className="font-semibold">그림을 넘기기 전에 세 가지를 예측해 보자.</p>
          <ol>
            <li>답변 내용이 같으니 두 판정의 승자도 반드시 같을까?</li>
            <li>첫 위치를 선호하는 judge라면 처음에는 A를, 순서를 바꾸면 B를 고를까?</li>
            <li>두 판정이 엇갈렸는데도 한 답을 최종 승자로 확정해야 할까?</li>
          </ol>
          <p>
            답은 <strong>아니요, 예, 아니요</strong>다. 판정이 어긋난 원인은 답의 품질이 아니라
            배치 위치가 판정에 끼어드는 position bias 쪽에 있다. 그래서 두 순서에서 같은 답이
            이길 때만 승자를 확정하고, 엇갈리면 tie 또는 재판정으로 보낸다.
          </p>
        </div>
        <ContentBoundary article="llm-as-a-judge" />
        <TermBreakdown
          title="판정자의 두 자리"
          description="같은 pairwise·pointwise 질문에 누가 답하느냐가 다르다."
          items={[
            { term: "Human Evaluation", description: "사람이 직접 읽고 점수나 승패를 매기는 평가다.", example: "rater 두 명의 일치율 81%(MT-Bench)", boundary: "신뢰도는 높지만 규모를 키우기 어렵고 비용이 크다." },
            { term: "LLM-as-a-Judge · Judge Model", description: "판정을 또 다른 LLM 에게 맡기는 방법과 그 model 자신을 함께 가리킨다.", example: "GPT-4 judge 가 사람과 85% 일치(MT-Bench)", boundary: "사람만큼 신뢰할 수 있는지는 judge 마다, task 마다 다시 재야 한다." },
          ]}
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            이렇게 사람 대신 model이 점수나 승패를 정하는 방법이 LLM-as-a-judge다.{" "}
            <Link to="/cs/ai/llm-evaluation-criteria-and-methods#pointwise-pairwise-ranking">앞
            글</Link>의 비교 방식에 judge model을 끼워 넣은 뒤, rubric과 순서 교환으로 판정 조건을
            고정하고 사람 평가와 얼마나 맞는지까지 확인한다.
          </p>
        </div>
      </section>

      <section id="rubric" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Evaluation Rubric 은 judge 에게 무엇을 볼지 적어 주는 지시문이다
        </h2>
        <ShortExplainer spec={RUBRIC_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Evaluation rubric 은 정확성·관련성·깊이 같은 어떤 기준을, 어떤 순서와 척도로 볼지
            judge 에게 미리 적어 주는 지시문이다. Rubric 없이 "어느 쪽이 더 나은가요"만 물으면
            judge 는 길이나 어조 같은 표면 특징에 기대기 쉽다.
          </p>
          <p>
            G-Eval 은 rubric 설계 쪽에서 답을 찾았다. 평가 기준을 단계별 질문으로 풀어 쓰고, judge 가
            그 순서대로 생각을 적은 다음(chain-of-thought) 정해진 양식에 점수를 채우게 한다(form-filling).
            요약 품질 평가에서 사람과의 Spearman 상관이 0.514 였고, 이전 자동 metric 들을 앞섰다.
          </p>
          <p>
            다만 rubric 이 있다고 해서 judge 가 그것을 실제로 따르는 것은 아니다. 다음 절의
            position·verbosity·self-preference bias 는 모두 rubric 이 있는 상태에서도 관찰된
            현상이다.
          </p>
        </div>
        <div id="paper-geval" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Liu, Iter, Xu, Wang, Xu, Zhu · G-Eval: NLG Evaluation using GPT-4 with Better Human Alignment"
            citeKey={1}
            href="https://arxiv.org/abs/2303.16634"
          >
            2023 년 논문은 평가 기준을 chain-of-thought 로 전개하고 정해진 양식으로 점수를
            채우게 하는 form-filling rubric 을 GPT-4 judge 에 결합해, 요약 품질 평가에서
            사람과 Spearman 상관 0.514 를 기록했다고 저자가 보고했다. 결과는 논문이
            평가한 요약 task 와 GPT-4 버전에 한정된다.
          </CitationBlock>
        </div>
        <TermBreakdown
          title="Evaluation Rubric"
          items={[
            { term: "Evaluation Rubric", description: "judge 가 볼 기준과 척도, 판단 순서를 미리 적은 지시문이다.", example: "G-Eval 의 CoT + form-filling, Spearman 0.514", boundary: "Rubric 을 줘도 judge 가 표면 특징에 흔들리지 않는다는 보장은 없다." },
          ]}
        />
      </section>

      <section id="position-bias" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Position Bias 는 순서만 바꿔도 같은 답의 판정이 달라지는 편향이다
        </h2>
        <PositionConsistencyViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Judge bias 는 답의 실제 품질과 상관없이 judge 의 판정을 한쪽으로 기울이는 체계적
            오차다. 가장 뚜렷한 것이 position bias 인데, 같은 두 답변을 A·B 순서만 바꿔 다시
            넣어도 judge 의 승자가 바뀐다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            MT-Bench 논문은 같은 답변 쌍의 순서를 바꿔 두 번 판정했다. GPT-4 가 두 판정에서
            같은 답을 고른 비율(consistency)은 65.0%, 판정이 먼저 제시된 답을 선호한 비율(첫 위치
            편향)은 30.0% 였고, 두 비율은 서로 겹치지 않는 경우를 센다. GPT-3.5 는 일관성
            46.2%·첫 위치 편향 50.0%, Claude-v1 은 일관성 23.8%·첫 위치 편향 75.0% 로 더 심했다.
          </p>
          <p>
            그러니 판정은 한 번으로 끝내지 않는다. 같은 쌍을 두 순서 모두로 judge 에게 넣고, 두
            판정이 같은 답을 가리킬 때만 그 결과를 믿으며 엇갈리면 tie 나 재판정으로 처리한다.
          </p>
        </div>
        <div id="paper-mtbench" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Zheng, Chiang, Sheng, et al. · Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena"
            citeKey={2}
            href="https://arxiv.org/abs/2306.05685"
          >
            2023 년 논문은 GPT-4·GPT-3.5·Claude-v1 을 judge 로 세워 순서를 바꾼 반복 판정으로
            position bias(일관성 65.0/46.2/23.8%), 반복 목록 공격으로 verbosity bias(GPT-4
            실패율 8.7%, GPT-3.5·Claude-v1 91.3%), 같은 model 답변 선호 경향으로
            self-enhancement bias(GPT-4 +10%p, Claude-v1 +25%p 승률)를 측정하고, GPT-4 judge
            와 사람의 일치율이 85~95% 라고 보고했다. Self-enhancement 수치는 표본이 적어
            저자 스스로 통계적으로 확정하지 못한다고 밝혔다.
          </CitationBlock>
        </div>
        <AlgorithmBlock
          title="Pairwise judge 호출: 순서를 두 번 바꿔 position bias 상쇄"
          input={["답변 쌍 (a, b)", "judge model 함수 judge(first, second) → 승자"]}
          steps={[
            { code: "verdict1 ← judge(a, b)", note: "a 를 먼저 보여 주는 순서로 한 번 판정한다." },
            { code: "verdict2 ← judge(b, a)", note: "내용은 그대로 두고 제시 순서만 바꿔 다시 판정한다." },
            { code: "if verdict1 == verdict2: winner ← verdict1", note: "두 판정이 같은 답을 가리키면 순서와 무관한 결과로 받아들인다." },
            { code: "else: winner ← tie · flag for re-judge", note: "판정이 엇갈리면 승자를 정하지 않고 tie 로 남기거나 재판정한다." },
          ]}
          output="Position-consistent 승자, 또는 tie/재판정 flag"
        />
        <TermBreakdown
          title="Judge Bias 와 Position Bias"
          items={[
            { term: "Judge Bias", description: "답의 실제 품질과 무관하게 판정을 치우치게 하는 체계적 오차다.", example: "순서·길이·출처 같은 표면 신호에 반응", boundary: "rubric 이 있어도 사라지지 않아 별도로 측정·상쇄해야 한다." },
            { term: "Position Bias", description: "제시 순서를 바꾸면 같은 내용의 판정이 달라지는 편향이다.", example: "Claude-v1 일관성 23.8%, 첫 위치 편향 75.0%", boundary: "한 번의 순서로만 판정하면 이 편향을 확인할 수 없다." },
          ]}
        />
      </section>

      <section id="verbosity-self-preference" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Verbosity Bias 는 긴 답을, Self-Preference Bias 는 제 계열의 답을 편든다
        </h2>
        <ShortExplainer spec={BIAS_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Rubric 이 요구하는 품질과 상관없이 더 길고 장황한 답을 judge 가 우대하는 것이
            verbosity bias, judge 가 자신과 같은 model 계열이 낸 답을 우대하는 것이
            self-preference bias 다. 둘 다 <Link to="#paper-mtbench">앞 절 MT-Bench 실험</Link>
            에서 함께 측정됐다.
          </p>
          <p>
            반복 목록으로 분량만 늘리고 내용은 비슷하게 만든 공격 답변에 GPT-4 judge 는 8.7% 만
            속았지만, GPT-3.5 와 Claude-v1 은 91.3% 의 경우에 그 장황한 답을 더 높게 쳤다.
            Rubric 에 길이 기준이 없어도 분량 자체가 신호로 쓰인 셈이다.
          </p>
          <p>
            Self-preference bias 는 GPT-4 judge 가 자기 계열 답을 평균보다 10%p, Claude-v1 judge 는
            25%p 높은 승률로 골랐다는 관찰에서 나왔다. 다만 저자들은 표본이 적어 이 차이가 우연인지
            진짜 편향인지 통계적으로 확정하지 못한다고 밝혔다. 반면 GPT-3.5 judge 에게서는 자기 선호가 거의 보이지 않았다.
          </p>
        </div>
        <ProgressiveDetail
          title="장황한 답은 왜 유리해질까?"
          preview="Rubric 이 분량을 언급하지 않으면 judge 는 길이를 노력이나 성실함의 대리 신호로 쓰기 쉽고, 그 결과 짧고 정확한 답보다 길고 반복적인 답이 더 꼼꼼해 보인다고 판정하기 쉽다."
        >
          <p>
            사람 평가자도 같은 함정에 빠진다. 다만 judge model 은 rubric 문구 하나로 그 경향이
            쉽게 재현되고 커진다는 점이 다른데, "자세히 설명하라"는 지시가 rubric 에 있으면 분량
            편향이 더 커진다.
          </p>
          <p>
            대응은 두 가지다. rubric 에 "같은 정보량이면 짧은 답을 우대한다"처럼 분량 규칙을 명시하거나,
            길이를 맞춘 답변 쌍으로 verbosity bias 만 따로 재서 판정에서 그 성분을 뺀다.
          </p>
        </ProgressiveDetail>
        <TermBreakdown
          title="Verbosity Bias 와 Self-Preference Bias"
          items={[
            { term: "Verbosity Bias", description: "품질과 무관하게 더 긴 답을 judge 가 우대하는 편향이다.", example: "반복 목록 공격에 GPT-3.5·Claude-v1 91.3% 속음", boundary: "GPT-4 도 8.7% 는 속았으니, 완전히 면역인 judge 는 없다." },
            { term: "Self-Preference Bias", description: "judge 가 자기 계열 model 의 답을 우대하는 편향이다.", example: "GPT-4 judge +10%p, Claude-v1 judge +25%p 승률", boundary: "MT-Bench 저자도 표본 부족으로 통계적 확정은 하지 못했다." },
          ]}
        />
      </section>

      <section id="calibration" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Judge Calibration 은 human agreement 로 judge 를 사람 기준에 맞추는 작업이다
        </h2>
        <ShortExplainer spec={CALIB_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Judge calibration 은 judge 의 판정을 그대로 믿지 않는 데서 출발한다. 사람이 매긴 기준과
            얼마나 일치하는지(agreement rate, 상관계수)를 먼저 재고, 그 결과를 보며 이 judge 를 쓸지,
            rubric 을 고칠지, 비대칭을 어떻게 보정할지 정한다.
          </p>
          <p>
            앞에서 본 숫자들이 바로 calibration 의 결과다. GPT-4 judge 는 MT-Bench 에서 사람과 85%,
            Chatbot Arena 에서 87%(단일 답변 채점은 95%) 일치했고, G-Eval 은 요약에서 사람과
            Spearman 0.514 를 기록했다.
          </p>
          <p>
            같은 MT-Bench 조건에서 잰 사람-사람 일치율 81% 보다 85% 가 높으니, judge 는 적어도 사람
            두 명이 서로 맞는 정도만큼은 믿을 만하다. 87%·95% 는 데이터나 채점 방식이 달라 이 81% 와
            바로 견줄 수 없다. 그렇다고 언제나 옳다는 보장까지 해 주는 숫자는 아니다.
          </p>
          <p>
            Calibration 은 세 조각을 함께 쓴다. Rubric 으로 볼 기준을 고정하고, 순서를 두 번 돌려
            position bias 를 상쇄한 뒤, 사람 labeled sample 로 agreement rate 를 주기적으로 다시
            확인한다. 셋 중 하나만 있으면 judge 의 판정이 특정 task·model 조합에서만 우연히 맞을
            위험이 남는다.
          </p>
        </div>
        <TermBreakdown
          title="Judge Calibration"
          items={[
            { term: "Judge Calibration", description: "Judge 의 판정을 사람 기준과의 agreement rate·상관계수로 검증·보정하는 작업이다.", example: "GPT-4 judge 85~95% 일치, G-Eval Spearman 0.514", boundary: "한 번 잰 agreement rate 가 다른 task·model 조합에서도 유지된다고 가정하면 안 된다." },
          ]}
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            이 두 글은 <Link to="/cs/ai/llm-evaluation-criteria-and-methods#problem">criteria·metric</Link> 을
            정하고, 그것을 <Link to="/cs/ai/llm-evaluation-criteria-and-methods#pointwise-pairwise-ranking">
            pointwise·pairwise·ranking
            </Link> 으로 비교한 다음, reference 가 없을 때는 그 비교를 judge model 에게 맡기고
            calibration 으로 검증하는 순서를 다뤘다. 이 세 조각이 갖춰져야 "평가했다"는 말이
            재현할 수 있는 근거를 갖는다.
          </p>
        </div>
      </section>
      <EvaluationTrustPathMapReturn current="judge" />
    </div>
  );
}
