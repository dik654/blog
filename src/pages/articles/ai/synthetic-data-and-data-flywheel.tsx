import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import {
  FLYWHEEL_HEAD_SHORT,
  PAPER_SCOPE_HEAD_SHORT,
  SOURCES_HEAD_SHORT,
  VERIFIER_HEAD_SHORT,
} from "./synthetic-data-and-data-flywheel/viz/sectionHeads.shorts";
import SyntheticDataAndDataFlywheelViz from "./synthetic-data-and-data-flywheel/viz/SyntheticDataAndDataFlywheelViz";
import SelfInstructGateViz from "./synthetic-data-and-data-flywheel/viz/SelfInstructGateViz";
import EvolInstructBranchViz from "./synthetic-data-and-data-flywheel/viz/EvolInstructBranchViz";
import RftFunnelViz from "./synthetic-data-and-data-flywheel/viz/RftFunnelViz";
import PassAtKViz from "./synthetic-data-and-data-flywheel/viz/PassAtKViz";
import DifficultyRouteViz from "./synthetic-data-and-data-flywheel/viz/DifficultyRouteViz";
import MiningRoutesViz from "./synthetic-data-and-data-flywheel/viz/MiningRoutesViz";
import FlywheelFatesViz from "./synthetic-data-and-data-flywheel/viz/FlywheelFatesViz";
import { LlmTrainingLocator, LlmTrainingMapReturn } from "./shared/LlmTrainingLocator";

/**
 * 합성 데이터와 data flywheel: self-instruct·verifier filtering·trajectory mining
 *
 * 작성 규칙은 docs/coverage-batch-playbook.md 를 따른다.
 */
export default function SyntheticDataAndDataFlywheelArticle() {
  return (
    <div id="overview" className="space-y-16">
      <LlmTrainingLocator
        current="synthetic"
        question="모델이 만든 예시를 어떻게 검토하고 학습해 다음에 만들 예시의 바탕으로 쓸까?"
        fixture="사람이 쓴 예시 175개로 후보를 만든다. 후보를 걸러 학습한 뒤 성공하거나 실패한 과정을 다음 예시를 만드는 데 쓴다."
        parentHref="/cs/ai/llm-dataset-engineering-and-cleaning#mixture"
        parentLabel="학습 분포를 만드는 데이터 선택과 혼합"
      />
      <section id="problem" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          사람이 못 채우는 학습 데이터 공백을 모델이 채우는 합성 데이터
        </h2>
        <SyntheticDataAndDataFlywheelViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            사람이 직접 쓴 예시 대신 LLM 자신이나 더 강한 teacher model이 만든 instruction·response·reasoning trace를 학습 데이터로 쓰는 것이
            synthetic data generation이다. 사람이 라벨을 다는 속도로는 수십만 개 규모의 다양한 instruction을 감당할 수 없으니, 생성·검증·재학습이
            자동으로 도는 절차가 그 자리를 대신한다.
          </p>
          <p>
            그 절차는 다섯 단계로 나뉜다. 앞의 두 단계는 teacher-generated·self-generated 데이터를 어떻게 만드는지(Self-Instruct·Evol-
            Instruct), 만든 후보를 verifier·model로 어떻게 거르는지(best-of-N 생성과 quality thresholding)를 다룬다.
          </p>
          <p>
            그다음에는 남은 문제를 난이도로 어떻게 줄 세우는지(difficulty estimation과 curriculum sampling), 모델이 틀리는 사례를 어떻게 먼저
            모으는지(hard-example mining), 이 모든 단계가 순환 고리 하나(data flywheel)로 어떻게 이어지는지를 차례로 본다.
          </p>
          <p>
            어떤 손실 함수를 써서 교사 모델의 출력을 학생 모델에 전달하는지는{" "}
            <Link to="/cs/ai/knowledge-distillation#overview">지식 증류</Link> 글에서,
            풀이 과정을 검증기와 GRPO로 다시 학습하는 절차는{" "}
            <Link to="/cs/ai/open-r1#data-pipeline">Open-R1</Link> 글에서 다룬다. 여기서는 그 앞
            단계, 곧 학습에 쓸 후보 데이터를 어떻게 만들고 거르고 다음 라운드로 되먹임하는지에만
            집중한다.
          </p>
        </div>
        <ContentBoundary article="synthetic-data-and-data-flywheel" />
      </section>

      <section id="generation-sources" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          교사 모델에서 받은 예시와 모델이 직접 만든 예시
        </h2>
        <ShortExplainer spec={SOURCES_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            생성 주체로 나누면 synthetic data generation은 두 갈래다. teacher-generated data는 학습 대상보다 강한
            별도 model, 흔히 더 큰 proprietary model이 만든 output을 가져다 쓴다. self-generated data는 학습 대상 자신이나
            같은 계열의 model이 만든 output을 다시 그 model의 학습에 넣는다.
          </p>
        </div>
        <SelfInstructGateViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            self-generated data를 만드는 대표 절차가 Self-Instruct다. 사람이 직접 쓴 seed task 175개에서 출발해 instruction
            generation·classification task 식별·instance generation·filtering 네 단계를 되풀이한다.
          </p>
          <p>
            라운드마다 새로 만든 instruction은 기존 instruction과의 ROUGE-L 유사도가 0.7 미만일 때만 task pool에 다시 들어간다. 그렇게
            175개였던 seed가 마지막에는 instruction 52,445개와 input-output instance 82,439개로 불어난다.
          </p>
        </div>
        <EvolInstructBranchViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            같은 self-generated 계열이지만 Evol-Instruct는 난이도를 직접 손댄다. Alpaca의 instruction 52,000개를 seed로 놓고,
            In-Depth Evolving으로 제약 추가·deepening· concretizing·추론 단계 증가·입력 확장 다섯 방법 중 하나를 적용해 한 instruction을 더
            어렵게 다시 쓰거나, In-Breadth Evolving으로 같은 영역의 더 드문 새 instruction을 만든다.
          </p>
          <p>
            정보 이득이 없거나 모델이 답을 만들지 못하는 진화 결과는 Elimination Evolving으로
            걸러 낸다.
          </p>
          <p>
            이 진화를 4 epoch 되풀이하면 seed 52,000개가 instruction 250,000개로 늘고,
            그중 70,000개를 뽑아 학습한 WizardLM-13B는 사람 평가에서 Alpaca·Vicuna보다
            승률이 높았다. 두 절차는 모두 학습 자료를 만드는 방법이다.
            생성한 문자열을 어떤 손실 함수로 학생 모델에 전달하는지는{" "}
            <Link to="/cs/ai/knowledge-distillation#soft-target">지식 증류</Link> 글에서 다룬다.
          </p>
        </div>
        <TermBreakdown
          title="생성 소스를 이루는 다섯 개념"
          description="누가 만들었는지와 어떤 절차로 늘렸는지는 서로 다른 축이다."
          items={[
            { term: "Synthetic Data Generation", description: "사람이 아니라 model이 만든 학습 데이터를 쓰는 방법 전체를 가리킨다.", example: "175개 seed task에서 52,445개 instruction으로 확장.", boundary: "만들었다는 사실만으로는 품질이 보장되지 않아 뒤이은 필터링이 필요하다." },
            { term: "Teacher-Generated Data", description: "학습 대상보다 강한 별도 model이 만든 output을 가져다 쓴다.", example: "더 큰 model의 reasoning trace를 student SFT target으로 사용.", boundary: "Teacher의 style·오류까지 student가 그대로 물려받을 수 있다." },
            { term: "Self-Generated Data", description: "학습 대상 자신이나 같은 계열 model이 만든 output을 다시 학습에 쓴다.", example: "Self-Instruct·Evol-Instruct가 만든 instruction.", boundary: "필터링 없이 그대로 재학습하면 원래 model의 편향이 반복·증폭된다." },
            { term: "Self-Instruct", description: "175개 seed task를 GPT로 확장하는 4단계 bootstrap 절차다.", example: "ROUGE-L<0.7 필터를 통과한 instruction만 pool에 재투입.", boundary: "classification·non-classification 판별과 similarity 필터가 정확해야 다양성이 유지된다." },
            { term: "Evol-Instruct", description: "제약 추가·추론 단계 증가 같은 In-Depth Evolving으로 난이도를 높인다.", example: "52,000개 Alpaca seed를 4 epoch 진화해 250,000개로 확장.", boundary: "Elimination Evolving 기준이 느슨하면 저품질 진화 결과가 섞여 든다." },
          ]}
        />
      </section>

      <section id="verifier-filtering" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          검증기와 모델이 후보 N개에서 답을 고르는 기준
        </h2>
        <ShortExplainer spec={VERIFIER_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            같은 문제에서 서로 독립인 후보를 N개 만든 뒤, 정답 여부를 판정하는 verifier나 판단을 대신하는 model로 하나씩 채점해 기준을 넘는 것만
            학습 데이터로 남기는 것이 best-of-N data generation이다. 후보를 많이 만들수록 그중 하나가 정답일 확률은 올라가지만 채점·필터링
            비용도 함께 늘어난다.
          </p>
          <p>
            수학 계산이나 코드 테스트 통과처럼 정답 여부를 규칙으로 확인할 수 있으면 그 규칙으로 후보를 거르는데, 이렇게 거른 것이 verifier-filtered
            data다. 정답 규칙이 없는 열린 작업에서는 다른 LLM을 judge로 세워 점수를 매기며, 이것이 model-filtered data다.
          </p>
          <p>
            Verifier는 결정적이라 재현할 수 있지만 규칙을 만들 수 있는 영역에서만 쓸 수 있다. model filtering은 어떤 작업에도 쓸 수 있는 대신 judge
            자체의 오차를 물려받는다.
          </p>
        </div>
        <RftFunnelViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Yuan 등의 rejection sampling fine-tuning(RFT)이 이 절차를 숫자로 보여 준다. 문제 하나당 온도 0.7로 n=100개의
            reasoning path를 만든다(논문은 이 값을 k로 적지만, 여기서는 아래 pass@k 식에 맞춰 생성 개수를 n으로 쓴다). 그중 정답과 어긋나거나 계산이 틀린 경로는 verifier로 지우고, 같은 방정식 리스트를 쓰는 중복 경로는 하나만 남기는 식이다. 이렇게
            거른 약 10만 개 샘플로 다시 학습한 LLaMA-7B는 GSM8K 정확도가 35.9%에서 49.3%로 올랐다.
          </p>
          <p>
            verifier·model 점수의 상위 몇 퍼센트만 남길지 정하는 기준선이 quality thresholding이다. 문제당 후보 100개 중 verifier를 통과하고 중복을 뺀 것만 놓고 그 안에서 점수 상위
            20%만 남기는 식으로 기준을 조이면, 남는 데이터는 줄어도 평균 품질은 올라간다.
          </p>
          <p>
            <Link to="/cs/ai/search-based-reasoning-and-test-time-compute#best-of-n">
              추론 시점 best-of-N
            </Link>{" "}
            글은 verifier 점수가 가장 높은 후보 하나를 답으로 고르는, 그 자리에서 쓸 답 하나를
            정하는 병목을 다룬다. 여기서 말하는 best-of-N data generation은 생성·채점 구조는 같아도
            병목은 다른 곳에 있는 셈이다. threshold를 넘는 후보 여러 개를 나중에 학습에 쓸 데이터로 남겨야 해서,
            채점한 후보 전체를 저장하고 dedup하는 데이터 관리 비용이 새로 든다.
          </p>
        </div>
        <PassAtKViz />
        <ExplainedFormula
          question="문제당 만든 후보 n개 중 k개를 뽑으면, 하나라도 verifier를 통과할 확률은 k에 따라 어떻게 커질까?"
          idea="문제마다 정답 후보가 c개라는 것을 이미 안다면, n개 중 k개를 뽑아 전부 오답일 확률을 1에서 뺀 값이 적어도 하나가 정답일 확률이다."
          formula={String.raw`\text{pass@}k := \mathbb{E}_{\text{Problems}}\!\left[\,1-\dfrac{\binom{n-c}{k}}{\binom{n}{k}}\,\right]`}
          annotatedFormula={String.raw`\text{pass@}k := \mathbb{E}_{\text{Problems}}\!\left[\,1-\underbrace{\dfrac{\binom{n-c}{k}}{\binom{n}{k}}}_{\text{k개 모두 오답일 확률}}\,\right]`}
          mobileFormula={String.raw`\begin{gathered}\text{pass@}k := \mathbb{E}_{\text{Problems}}\\[8pt]\!\left[\,1-\underbrace{\dfrac{\binom{n-c}{k}}{\binom{n}{k}}}_{\text{k개 모두 오답일 확률}}\,\right]\end{gathered}`}
          operations={[
            { expression: String.raw`n`, annotation: ["문제 하나당 실제로 생성한 후보 총 개수로", "RFT 실험에서는 n=100까지 씀"] },
            { expression: String.raw`c`, annotation: ["n개 후보 중 verifier가 정답으로 확인한 개수로", "difficulty estimation의 pass rate 계산과 같은 값"] },
            { expression: String.raw`\binom{n-c}{k}/\binom{n}{k}`, annotation: ["오답 (n-c)개 중에서만 k개를 뽑을 경우의 수를", "전체 n개 중 k개를 뽑는 경우의 수로 나눈 비율"] },
          ]}
          terms={[
            { symbol: "n", name: "생성 후보 수", description: "문제 하나당 만든 candidate 총 개수" },
            { symbol: "c", name: "정답 후보 수", description: "verifier가 맞다고 판정한 candidate 개수" },
            { symbol: "k", name: "채점·보존 예산", description: "실제로 채점하거나 남길 후보 수(k ≤ n)" },
          ]}
          assumptions={["Verifier가 각 후보의 정답 여부를 오류 없이 판정한다고 가정한다.", "n개 후보는 서로 독립적으로 생성됐다고 가정한다."]}
          interpretation="n과 c를 고정하고 k를 키우면 적어도 하나가 verifier를 통과할 확률은 단조 증가하지만 채점·저장 비용도 그만큼 커진다. 이 식이 알려 주는 것은 통과 확률뿐이고 필터링 뒤에 남는 데이터 양은 아니다."
        />
        <TermBreakdown
          title="Best-of-N 생성과 필터링을 이루는 네 개념"
          items={[
            { term: "Best-of-N Data Generation", description: "같은 문제에서 후보 N개를 만들어 채점할 pool을 마련한다.", example: "GSM8K 문제당 n=100개 reasoning path 생성.", boundary: "N을 키울수록 통과 확률은 오르지만 채점 비용도 같이 오른다." },
            { term: "Verifier-Filtered Data", description: "정답 규칙으로 후보를 판정해 거른 데이터다.", example: "계산 결과 불일치·방정식 중복을 규칙으로 제거.", boundary: "규칙을 만들 수 없는 열린 작업에는 쓸 수 없다." },
            { term: "Model-Filtered Data", description: "다른 LLM을 judge로 세워 점수를 매겨 거른 데이터다.", example: "정답 규칙이 없는 대화 응답을 judge model 점수로 채점.", boundary: "judge model 자체의 편향·오차를 그대로 물려받는다." },
            { term: "Quality Thresholding", description: "verifier·model 점수의 상위 몇 퍼센트만 남길지 정하는 기준선이다.", example: "채점 통과 후보 중 상위 20%만 학습 데이터로 유지.", boundary: "기준을 너무 조이면 남는 데이터가 줄어 다양성이 떨어진다." },
          ]}
        />
      </section>

      <section id="difficulty-curriculum" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          통과율로 난이도를 추정하고 학습 순서를 정한다
        </h2>
        <DifficultyRouteViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            한 문제에 후보를 여러 개 만들었을 때 몇 개가 verifier를 통과했는지, 즉 pass rate로 난이도를 재는 것이 difficulty estimation이다.
            pass rate가 낮을수록 지금 모델에게 어려운 문제인데, 이 값은 앞 절의 best-of-N 채점에서 이미 구한 c/n과 같다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            문제당 후보를 n=8개 만들었다고 해 보자. 8개가 모두 정답인 문제(pass rate 100%)는 지금 모델에게 이미 쉽다. 하나도 못 맞힌 문제(pass rate
            0%)는 verifier 신호가 아예 없어 어느 후보를 남겨도 학습에 쓸 근거가 없다. 3개가 정답인 문제(pass rate 37.5%)는 정답과 오답이 함께 있어 두
            부류의 차이를 학습에 담을 수 있는 중간 난이도다.
          </p>
          <p>
            pass rate가 0%거나 100%인 극단의 문제를 curriculum에서 빼는 단계가 difficulty filtering이다. 남은 문제에는
            curriculum sampling을 적용해, 중간 난이도일수록 더 자주 뽑히도록 가중치를 주고 학습 순서를 정한다.
          </p>
          <p>
            첫 라운드의 pass rate는 best-of-N 채점 결과를 그대로 쓰지만, 모델이 바뀐 다음 라운드부터는
            새 checkpoint로 다시 n개를 돌려야 하므로 difficulty estimation에도 라운드마다 추론 비용이 따로 든다.{" "}
            <Link to="/cs/ai/train-validation-test#overview">
              평가용 held-out set
            </Link>
            으로 모델의 전체 성능을 재는 일과 curriculum sampling에 넣을 문제 pool의 난이도를
            재는 일은 목적이 다른 별개의 측정이다.
          </p>
        </div>
        <ProgressiveDetail
          title="Pass rate 0%인 문제를 버리지 않고 다음 라운드로 넘기면 안 될까?"
          preview="Verifier 신호가 전혀 없는 문제는 지금 학습에는 못 쓰지만, 모델이 더 강해진 다음 라운드에서는 신호가 생길 수 있으니 버리지 말고 대기열에 남겨 두는 편이 안전하다."
        >
          <p>
            0%였던 문제를 폐기하면 정말 풀 수 없는 문제인지, 지금 모델이 아직 못 미치는 문제인지 가릴 수 없다. 다음 라운드 seed pool에 남겨 두었다가 모델이
            나아진 뒤 다시 채점하면, 그때는 pass rate가 0%를 넘어 curriculum에 들어올 수 있다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="trajectory-mining" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          모델이 자주 틀리는 예시부터 모은다
        </h2>
        <MiningRoutesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            verifier나 judge가 실패로 판정한 output을 따로 모으는 절차가 failure mining이고, 그중에서도 pass
            rate가 낮은 문제를 먼저 더 많이 모으는 전략이 hard-example mining이다. 둘 다 difficulty estimation에서 이미 구해 둔 낮은 pass rate를 수집 대상을
            고르는 신호로 다시 쓴다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Success trajectory mining은 거꾸로 verifier를 통과한 성공 reasoning trace를 모아 SFT target으로 삼는다. failure
            trajectory mining은 실패한 시도의 trace를 중간 추론 단계까지 통째로 보존하는데, 어디서 갈렸는지 분석하거나 다음 학습 신호로 다시 쓰기
            위해서다.
          </p>
          <p>
            Luo 등의 Arena Learning은 이 수집을 배틀 형식으로 구현했다. WizardArena 파이프라인이 여러 model에게 같은 질문에 답하게 하고 승패를 판정한 뒤,
            대상 model이 진 사례에서 "그 모델의 약점을 드러내는" 데이터만 골라 다음 SFT·RL 라운드의 학습 데이터로 다시 쓴다.
          </p>
          <p>
            Success trajectory mining만 되풀이하면 이미 잘 푸는 문제의 정답 패턴만 쌓여 잘하는 영역만 더 강해진다. failure·hard-
            example mining이 다음 라운드 seed로 들어가야 생성 단계가 지금 모델이 못 푸는 문제 쪽을 다시 향하고, 그래야 학습 데이터의 난이도 분포 자체가 바뀐다.
            다음 절의 data flywheel은 바로 이 재투입에서 돌기 시작한다.
          </p>
        </div>
        <TermBreakdown
          title="Trajectory mining을 이루는 네 개념"
          items={[
            { term: "Failure Mining", description: "verifier·judge가 실패로 판정한 output을 모은다.", example: "GSM8K 채점에서 오답으로 확인된 reasoning path 수집.", boundary: "실패 output을 그대로 SFT target으로 쓸 수는 없다." },
            { term: "Hard-Example Mining", description: "pass rate가 낮은 문제를 먼저, 더 많이 모은다.", example: "pass rate 37.5% 이하 문제만 다음 라운드 seed 후보로 승격.", boundary: "우선순위를 너무 좁히면 모은 데이터의 주제 다양성이 줄어든다." },
            { term: "Success Trajectory Mining", description: "verifier를 통과한 성공 reasoning trace를 SFT target으로 모은다.", example: "정답과 일치하는 reasoning path만 다음 SFT 데이터로 채택.", boundary: "성공 사례만 쌓으면 이미 잘하는 문제만 반복 강화된다." },
            { term: "Failure Trajectory Mining", description: "실패한 시도의 중간 추론 단계까지 남겨 분석·재활용한다.", example: "WizardArena에서 진 대화의 전체 turn을 보존해 다음 학습에 재사용.", boundary: "중간 단계를 남겨도 왜 틀렸는지가 저절로 설명되지는 않는다." },
          ]}
        />
      </section>

      <section id="flywheel-loop" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          실패 사례를 다음 학습 자료를 만드는 데 다시 쓴다
        </h2>
        <ShortExplainer spec={FLYWHEEL_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            데이터를 만들고 거르고, 그 데이터로 모델을 학습한 뒤, 학습한 모델이 낸 실패·성공 trajectory를 다음 라운드의 seed로 되돌리는 순환이 data
            flywheel이다. NVIDIA는 이를 "AI 상호작용에서 수집한 데이터로 모델을 계속 다듬어 더 나은 결과와 더 가치 있는 데이터를 만드는 self-improving
            loop"라고 정의한다.
          </p>
          <p>
            이 순환에 다시 넣는 관측치 전체를 feedback data라 하며 verifier 판정 결과·hard-example·battle 승패가 모두 여기에 든다. 재투입 경로를 가리키는
            더 일반적인 말은 data feedback loop인데, 추천 시스템의 클릭 로그처럼 생성형 데이터가 아닌 경우에도 똑같이 쓰는 말이다. 그중 model이 스스로 만든 데이터로 도는 경우를
            콕 집어 data flywheel이라 부른다.
          </p>
        </div>
        <FlywheelFatesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Arena Learning은 이 순환으로 WizardLM-2를 개선했다. 한 라운드의 배틀에서 진 사례를 모아 다음 SFT·RL 데이터로 학습하면, 다음 배틀에서는
            이전 약점이 메워진 자리에 새 약점이 드러나고 그것이 다시 다음 라운드의 데이터가 된다.
          </p>
          <p>
            Loop가 늘 저절로 도는 것은 아니다. 초기 모델이 너무 약하면 모든 문제의 pass
            rate가 0%에 가까워 verifier 신호가 없고, difficulty filtering이 문제를
            전부 걸러 curriculum에는 데이터가 남지 않게 된다. 반대로 teacher 없이 모델
            혼자 도는 loop는 원래의 편향을 라운드마다 키울 수 있어,{" "}
            <Link to="/cs/ai/knowledge-distillation#release-gate">지식 증류</Link> 글의
            student-only 검증 같은 독립적인 정지 기준이 필요하다.
          </p>
        </div>
        <AlgorithmBlock
          title="Data flywheel 한 바퀴: seed pool에서 다음 seed pool까지"
          input={[
            "Seed pool(첫 라운드는 사람이 쓴 seed task, 이후는 이전 라운드의 실패·성공 trajectory)",
            "생성 모델(teacher 또는 현재 policy)과 verifier 또는 judge model",
            "difficulty threshold, quality threshold",
          ]}
          steps={[
            { code: "candidates ← generate(seed_pool, N)", note: "Self-Instruct·Evol-Instruct처럼 teacher-generated 또는 self-generated 방식으로 문제당 후보 N개를 만든다." },
            { code: "scored ← verify_or_judge(candidates)", note: "Verifier(규칙 판정)나 model(judge 점수)로 후보를 하나씩 채점한다." },
            { code: "kept ← quality_threshold(scored, top_k_percent)", note: "채점 상위 몇 퍼센트만 남겨 verifier-filtered·model-filtered 데이터를 확정한다." },
            { code: "p̂ ← pass_rate(scored); curriculum ← curriculum_sample(kept, p̂)", note: "p̂는 거르기 전, 채점한 후보 전체로 잰 c/n이다. Difficulty filtering으로 p̂∈{0,1} 문제를 빼고, 남은 문제는 난이도 가중치로 뽑는다." },
            { code: "model ← train(model, curriculum)", note: "SFT나 RL로 curriculum 데이터를 학습에 반영한다." },
            { code: "failures, successes ← mine_trajectories(model, eval_pool)", note: "갱신한 model을 다시 채점해 hard-example·failure trajectory와 success trajectory를 나눠 모은다." },
            { code: "seed_pool ← failures ∪ successes", note: "모은 trajectory가 다음 라운드의 seed_pool이 되면서 loop가 한 바퀴 닫힌다." },
          ]}
          output="라운드마다 갱신되는 model checkpoint와, 그 checkpoint의 약점을 반영한 다음 seed pool"
          repeatUntil="성능 개선 폭이 threshold 이하로 줄어들거나, curriculum에 남는 문제(0<p̂<1)가 사라질 때까지"
        />
      </section>

      <section id="paper-scope" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          데이터 생성 논문 두 편과 필터링·자료 갱신 사례 네 편
        </h2>
        <ShortExplainer spec={PAPER_SCOPE_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Self-Instruct·Evol-Instruct의 수치는 두 논문의 본문과 실험 절에서 그대로
            가져왔다.
          </p>
          <p>
            Best-of-N 필터링과 pass@k 식은 각각 RFT 논문과 Codex 논문의 저자 자기보고 수치다. data flywheel의 공식 정의와 배틀 기반 사례는
            NVIDIA 용어집과 Arena Learning 논문을 근거로 삼았다.
          </p>
        </div>
        <div id="paper-self-instruct" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Wang, Kordi, Mishra, Liu, Smith, Khashabi, Hajishirzi · Self-Instruct: Aligning Language Models with Self-Generated Instructions (2022)"
            citeKey={1}
            href="https://arxiv.org/abs/2212.10560"
          >
            사람이 쓴 seed task 175개에서 instruction generation·classification 판별·instance
            generation·filtering 네 단계를 되풀이해 instruction 52,445개와 instance 82,439개를
            만들고, 이 데이터로 GPT-3를 fine-tune해 Super-NaturalInstructions에서 33%p의 절대
            향상을 보고한다.
          </CitationBlock>
        </div>
        <div id="paper-evol-instruct" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Xu, Sun, Zheng, Geng, Zhao, Lin, Jiang · WizardLM: Empowering Large Language Models to Follow Complex Instructions (2023)"
            citeKey={2}
            href="https://arxiv.org/abs/2304.12244"
          >
            Alpaca의 instruction 52,000개를 seed로 In-Depth·In-Breadth Evolving을 4 epoch
            되풀이해 250,000개로 늘리고, Elimination Evolving으로 저품질 결과를 지운다.
            이 데이터로 학습한 WizardLM-13B는 사람 평가에서 Alpaca·Vicuna보다 높은 승률을
            보고한다.
          </CitationBlock>
        </div>
        <div id="paper-rft" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Yuan, Yuan, Li, Dong, Lu, Tan, Zhou, Zhou · Scaling Relationship on Learning Mathematical Reasoning with Large Language Models (2023)"
            citeKey={3}
            href="https://arxiv.org/abs/2308.01825"
          >
            문제당 n=100개(논문 표기 k=100)의 reasoning path를 만들어 정답 불일치·계산 오류는 verifier로,
            방정식 리스트가 같은 중복은 따로 지우는 rejection sampling fine-tuning을 제안하며,
            LLaMA-7B의 GSM8K 정확도를 35.9%에서 49.3%로 끌어올렸다고 보고한다.
          </CitationBlock>
        </div>
        <div id="paper-codex-passk" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Chen, Tworek, Jun, Yuan, Pinto et al. · Evaluating Large Language Models Trained on Code (2021)"
            citeKey={4}
            href="https://arxiv.org/abs/2107.03374"
          >
            문제당 n=200개 샘플을 만들고 정답 개수 c를 확인한 뒤 조합으로 계산하는 pass@k
            불편추정량을 제안해, k개만 뽑아 추정할 때 분산이 커지는 문제를 푼다.
          </CitationBlock>
        </div>
        <div id="paper-nvidia-flywheel" className="not-prose my-8 scroll-mt-24">
          <CitationBlock source="NVIDIA · Data Flywheel (공식 용어집)" citeKey={5} href="https://www.nvidia.com/en-us/glossary/data-flywheel/">
            AI data flywheel을 "AI 상호작용이나 프로세스에서 수집한 데이터로 모델을 계속
            다듬어 더 나은 결과와 더 가치 있는 데이터를 만드는 self-improving loop"로
            정의한다.
          </CitationBlock>
        </div>
        <div id="paper-arena-learning" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Luo, Suo, Lu, Xu, Chen, Yang, Weng, Cheng, Tao, Zhu, Lin, Jiang · Arena Learning: Build Data Flywheel for LLMs Post-training via Simulated Chatbot Arena (2024)"
            citeKey={6}
            href="https://arxiv.org/abs/2407.10627"
          >
            여러 model이 같은 질문에 답하고 승패를 매기는 WizardArena 배틀로 대상 model의
            약점을 드러내는 사례만 골라 다음 SFT·RL 라운드 데이터로 다시 쓰는 data flywheel을
            제안하고, 이 절차를 WizardLM-2 개선에 썼다고 보고한다.
          </CitationBlock>
        </div>
        <p className="prose prose-neutral max-w-none dark:prose-invert">
          생성한 reasoning trace를 verifier·GRPO로 학습하는 절차는{" "}
          <Link to="/cs/ai/open-r1#data-pipeline">Open-R1</Link> 글에서, teacher output을 어떤
          loss로 student에 전달하는지는{" "}
          <Link to="/cs/ai/knowledge-distillation#overview">지식 증류</Link> 글에서 이어 읽을 수 있다.
        </p>
      </section>
      <LlmTrainingMapReturn
        title="Data flywheel은 생성만으로 완성되지 않는다. 후보를 검수하고 실패를 다음 seed로 되돌려야 순환이 닫힌다."
        detail="같은 모델의 출력을 그대로 재학습하면 오류와 편향도 증폭될 수 있으므로 verifier·독립 평가·정지 조건이 필요하다. 학습 데이터에서 post-training 방법까지 이어진 한 경로는 여기서 끝난다."
        nextHref="/cs/ai/llm-training-stages"
        nextLabel="전체 학습 단계 지도에서 다시 보기"
      />
    </div>
  );
}
