import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import {
  FT_DATA,
  FT_FORGET,
  FT_GOALS,
  FT_MERGE,
  FT_MITIGATE,
  FT_SELECT,
} from "./fine-tuning-tradeoffs-forgetting-and-merging/viz/sections.shorts";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import TaskArithmeticMergeViz from "./fine-tuning-tradeoffs-forgetting-and-merging/viz/TaskArithmeticMergeViz";
import OverfitCurveViz from "./fine-tuning-tradeoffs-forgetting-and-merging/viz/OverfitCurveViz";
import ReplayBatchViz from "./fine-tuning-tradeoffs-forgetting-and-merging/viz/ReplayBatchViz";
import BasinInterpolationViz from "./fine-tuning-tradeoffs-forgetting-and-merging/viz/BasinInterpolationViz";
import TaskVectorPlaneViz from "./fine-tuning-tradeoffs-forgetting-and-merging/viz/TaskVectorPlaneViz";
import CheckpointUtilityViz from "./fine-tuning-tradeoffs-forgetting-and-merging/viz/CheckpointUtilityViz";

/**
 * ai/fine-tuning-tradeoffs-forgetting-and-merging
 * 작성 규칙: docs/coverage-batch-playbook.md
 */
export default function FineTuningTradeoffsForgettingAndMergingArticle() {
  return (
    <div id="overview" className="space-y-16">
      <section id="goal-taxonomy" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">Fine-tuning의 다섯 갈래: 무엇을 바꾸려 하는가</h2>
        <div className="not-prose my-8"><ShortExplainer spec={FT_GOALS} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            같은 base checkpoint <code>θ=(0,0)</code>에서 출발해 domain 학습은 parameter를
            <code>(+0.6,−0.2)</code>만큼, style 학습은 <code>(−0.1,+0.5)</code>만큼 옮긴 2차원 toy 사례가 있다.
            두 delta를 λ=1로 더한 새 checkpoint는 <code>(+0.5,+0.3)</code>이다.
          </p>
          <h3>읽기 전에 결과를 짐작해 보자</h3>
          <ol>
            <li>두 delta를 좌표별로 더하면 (+0.5,+0.3)이 될까?</li>
            <li>Domain benchmark가 좋아졌다는 사실만으로 base의 일반 능력도 유지됐다고 결론 내려도 될까?</li>
            <li>두 task vector를 더하기만 하면 실제 수십억 차원에서도 두 능력이 늘 함께 보존될까?</li>
          </ol>
          <p>
            첫째만 <strong>그렇다</strong>. Vector 합은 계산 규칙일 뿐이어서, capability
            regression과 task 간섭은 base·domain·style holdout에서 따로 재야 한다.
          </p>
        </div>

        <TaskArithmeticMergeViz />
        <ContentBoundary article="fine-tuning-tradeoffs-forgetting-and-merging" />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Fine-tuning이라는 한 단어에는 서로 다른 목적이 섞여 있다. 지시를 따르게 만들기, 특정 분야 지식 넣기,
            정해진 작업 하나를 잘하게 만들기, 말투 바꾸기, 정책상 어떤 행동을 하거나 하지 않게 만들기는
            필요한 데이터도 forgetting 위험도 제각각이다.
          </p>
          <p>
            <Link to="/cs/ai/lora-finetuning">LoRA·QLoRA 글</Link>이 다룬
            adapter 메커니즘은 이 다섯 목적 어디에나 그대로 쓸 수 있는
            update 방식이다. 그래서 여기서는 메커니즘 대신{" "}
            <strong>무엇을 바꾸려는 fine-tuning인지</strong>부터 가르고,
            그 선택이 데이터 분포·forgetting·model merging 판단으로
            어떻게 이어지는지 따라간다.
          </p>
        </div>
        <TermBreakdown
          title="다섯 가지 fine-tuning 목표 축"
          description="학습 절차가 같아도 무엇을 목표로 거느냐에 따라 데이터를 고르는 기준과 실패로 볼 지표가 달라진다."
          items={[
            {
              term: "Instruction Fine-Tuning",
              description:
                "임의의 지시(instruction)를 알아듣고 그 형식대로 응답하는 일반 능력을 넣는다. Instruction Fine-Tuning Dataset은 (지시, 입력, 응답) 삼중항을 여러 task 유형에 걸쳐 모은 데이터다.",
              example:
                "요약·번역·코드 작성처럼 서로 다른 지시 수만 건을 섞은 데이터셋 하나로 학습한다.",
              boundary:
                "특정 분야 지식이나 특정 회사 정책을 새로 넣지는 않는다.",
            },
            {
              term: "Domain Fine-Tuning",
              description:
                "의료·법률·특정 사내 코드베이스처럼 한 분야의 어휘·사실·문체를 모델에 넣는다.",
              example:
                "판례 원문과 해설 수백만 토큰을 이어서 학습해 법률 용어가 놓이는 문맥을 맞추게 한다.",
              boundary:
                "분야 지식이 늘었다고 지시를 따르는 형식 능력까지 저절로 좋아지지는 않는다.",
            },
            {
              term: "Task Fine-Tuning",
              description:
                "분류·추출·특정 API 호출 형식처럼 출력 형태가 정해진 작업 하나만 잘하게 만든다.",
              example:
                "영수증 이미지에서 금액·날짜만 뽑아 고정된 JSON 스키마로 내보내게 학습한다.",
              boundary:
                "그 task 밖의 자유 형식 대화 능력은 목표에 넣지 않는다.",
            },
            {
              term: "Style Fine-Tuning",
              description:
                "사실이나 능력은 두고 말투·어조·문장 길이 같은 표현 방식을 바꾼다.",
              example:
                "같은 답변 내용을 존댓말·간결체로만 다시 쓰도록 예시 쌍을 학습시킨다.",
              boundary:
                "내용의 정확도를 높이려는 목표가 아니므로 사실 오류를 줄이지는 못한다.",
            },
            {
              term: "Behavior Fine-Tuning",
              description:
                "어떤 요청은 거절하고 어떤 절차는 반드시 따르는 식의, 정책 수준 행동 규칙을 넣는다.",
              example:
                "위험한 요청 앞에서는 거절 문구 다음에 대안을 제시하는 순서를 늘 따르도록 학습한다.",
              boundary:
                "행동 규칙이 늘어난 만큼 다른 요청까지 지나치게 거절하는 부작용이 없는지 함께 확인해야 한다.",
            },
          ]}
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Instruction fine-tuning은 여러 task 유형을 수만 건만 모아도 형식 일반화가 시작되는 경우가 흔하다. Domain fine-tuning은 사정이 달라서,
            그 분야의 어휘 분포를 안정적으로 덮으려면 수억 토큰 이상, continued pretraining 규모의 코퍼스가 필요한 경우가 많다. 목적에 따라 데이터
            규모가 이만큼 벌어지는데, 그 차이가 어떤 tradeoff를 만드는지 이어서 보자.
          </p>
        </div>
      </section>

      <section id="data-tradeoff" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">목적이 다르면 데이터의 분포와 규모도 달라진다</h2>
        <div className="not-prose my-8"><ShortExplainer spec={FT_DATA} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Fine-tuning 데이터를 고를 때는 규모보다 분포에서 답이 갈린다. 학습 데이터가 실제 배포 시점의 입력 분포를 얼마나
            대표하는가(fine-tuning distribution)가 데이터 양보다 먼저 결과를 결정한다.
          </p>
          <p>
            좁고 정제된 데이터 1만 건이 넓고 지저분한 데이터 10만 건을 이기는 일이 흔하다. 이 dataset size vs quality tradeoff는 양을 늘려 얻는
            분포 커버리지 이득이, 함께 늘어나는 노이즈·중복·라벨 오류의 비용보다 큰가로 판단한다.
          </p>
          <p>
            같은 분류 task에서 정제 데이터 2,000건으로 held-out 정확도 91%를 얻었다고 해 보자. 중복과 오라벨이 섞인 원본 20,000건을 그대로
            쓰면 정확도가 87%로 오히려 떨어지는 경우가 흔히 보고된다. 데이터를 10배 늘렸는데 품질 저하가 그 이득을 상쇄한 셈이다.
          </p>
          <OverfitCurveViz />
          <p>
            분포가 좁을수록 커지는 위험이 하나 더 있는데, fine-tuning overfitting이다. 모델이 학습 데이터의 특정 문구·순서·길이 패턴을 외워 버리면
            뜻은 같고 표현만 다른 held-out 입력에서 성능이 갑자기 나빠진다. Epoch을 늘릴수록 train loss는 계속 줄지만 held-out 정확도는 어느 지점부터
            꺾이는 곡선으로 나타난다.
          </p>
        </div>
      </section>

      <section id="forgetting" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">새것을 배우는 동안 옛 능력은 조용히 깎인다</h2>
        <div className="not-prose my-8"><ShortExplainer spec={FT_FORGET} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Catastrophic forgetting은 새 데이터로 fine-tuning하는 동안 parameter가 새 목표 쪽으로 움직이면서, 전에 잘하던 다른 능력의 성능이
            급격히 나빠지는 현상이다. 새 task를 배우는 일과 옛 task를 잊는 일이 같은 gradient step 안에서 함께 일어난다.
          </p>
          <p>
            좁은 domain 데이터로 오래 학습할수록 이 위험은 커진다. 법률 domain 코퍼스로 fine-tuning한 뒤 일반 상식 benchmark
            정확도가 68%에서 61%로, 7%p 떨어지는 식이다. 법률 용어 정확도를 얻은 대가로 다른 능력이 깎인 것이다.
          </p>
          <p>
            이 하락폭에는 capability regression이라는 이름이 붙는다. Forgetting이 현상의 이름이라면, capability regression은 그 결과
            held-out benchmark 점수가 실제로 얼마나 낮아졌는지를 가리키는 측정치 쪽 이름이다.
          </p>
        </div>
        <CitationBlock
          source="McCloskey, M. & Cohen, N. J. · Catastrophic Interference in Connectionist Networks: The Sequential Learning Problem (Psychology of Learning and Motivation, 1989)"
          citeKey={1}
          href="https://doi.org/10.1016/S0079-7421(08)60536-8"
        >
          연결주의 신경망이 새 항목을 순차 학습할 때 이전에 학습한 항목의
          표현이 급격히 무너지는 현상을 처음 정식화한 논문이다. 원
          실험은 소규모 역전파 신경망의 순차 학습 과제로 제한되며, 현재
          LLM fine-tuning 규모에서의 정량적 하락폭까지 그대로
          일반화한다는 주장은 아니다.
        </CitationBlock>
        <ProgressiveDetail
          title="이 현상에 'catastrophic'이라는 이름이 붙은 까닭"
          preview="이전 지식이 서서히 사라지지 않고 어느 시점부터 급격히 무너지기 때문이다. 다만 얼마나 급격한지는 task 유사도와 learning rate에 따라 다르다."
        >
          <p>
            McCloskey와 Cohen의 원 실험은 순서대로 나오는 항목을 작은 신경망에 학습시켰는데, 새 항목 학습이 시작되자마자 이전 항목의 재현율이
            몇 step 만에 무너졌다. 이후 연구들은 새 task와 이전 task의 유사도·learning rate·fine-tuning 길이에 따라 그 급격함이 완만해질 수도
            있다고 함께 보고했다. 이름과 달리 늘 파국은 아니며, 점진적인 완충 장치가 없으면 급격해질 수 있다는 쪽이 정확한 결론이다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="mitigation" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">Forgetting은 재현·완화·측정을 함께 설계해야 잡힌다</h2>
        <div className="not-prose my-8"><ShortExplainer spec={FT_MITIGATE} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Forgetting을 줄이려면 세 가지를 함께 설계해야 한다. 학습 전에 무엇을 지킬지 정하고, 학습 중에는 그것을 건드리는 쪽의 움직임을 억제하며,
            학습 후에는 실제로 지켜졌는지 잰다.
          </p>
          <p>
            세 번째에 해당하는 것이 forgetting evaluation이다. 목표 task와 무관한 held-out general benchmark 점수를 fine-tuning 전후로 비교해
            하락폭을 숫자 하나로 남기는데, 앞 절의 법률 예라면 68%가 61%로 떨어진 폭이 그 값이다.
          </p>
          <ReplayBatchViz />
          <p>
            완화 방법 가운데 가장 직접적인 것은 data replay다. Fine-tuning 배치에 원래의 general instruction 데이터를 일정 비율 섞어, 모델이 새 목표만
            보지 않고 옛 분포도 계속 보게 한다. domain 데이터에 general 데이터를 10% 섞으면 앞의 7%p 하락이 2%p까지 줄어드는 식으로 보고된다.
          </p>
          <p>
            Regularization against drift는 데이터를 섞는 대신 loss
            항에 페널티를 더해 parameter가 base 값에서 너무 멀리 가지
            못하게 막는다. 이동 자체를 제한하는 방식이라 data replay와
            함께 쓸 수 있다. 어떤 parameter를 얼마나 억제할지 정하는
            구체적인 계산은{" "}
            <Link to="/cs/ai/continual-learning-foundations#stability-plasticity">
              continual learning 글
            </Link>
            의 stability–plasticity dilemma에서 Fisher information
            기반 페널티로 이어진다.
          </p>
        </div>
        <TermBreakdown
          title="세 완화 기법이 답하는 서로 다른 질문"
          items={[
            {
              term: "Forgetting Evaluation",
              description:
                "얼마나 잊었는지를 숫자로 남기는 측정이다.",
              example: "법률 fine-tuning 전후 상식 benchmark 68%→61%.",
              boundary: "재기만 할 뿐 학습 방식 자체를 바꾸지는 않는다.",
            },
            {
              term: "Data Replay",
              description: "옛 분포를 배치에 다시 섞어 계속 보게 한다.",
              example: "domain 90% + general 10% 비율로 배치 구성.",
              boundary: "원본 replay 데이터를 보관하고 다시 쓸 권리가 있어야 한다.",
            },
            {
              term: "Regularization Against Drift",
              description:
                "이동 자체를 loss 페널티로 제한한다.",
              example: "base 대비 parameter 변화량에 비례하는 항을 loss에 더함.",
              boundary:
                "페널티가 너무 크면 새 task 학습(plasticity)까지 억제된다.",
            },
          ]}
        />
      </section>

      <section id="merging" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">재학습 없이 벡터 연산으로 합치기</h2>
        <div className="not-prose my-8"><ShortExplainer spec={FT_MERGE} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Model merging은 같은 base에서 목적을 달리해 fine-tuning한 여러 checkpoint를 재학습 없이 하나로 합친다. 가장 단순한 형태는 여러
            checkpoint의 parameter를 좌표별로 평균 내는 weight interpolation이다.
          </p>
          <BasinInterpolationViz />
          <p>
            Weight interpolation이 통하려면 두 checkpoint가 같은
            loss landscape의 이어진 낮은 지대(basin)에 있어야 한다.
            Model Soups는 hyperparameter만 바꿔 fine-tuning한
            checkpoint들이 이 조건을 실제로 자주 만족한다는 것을
            ImageNet 계열 실험으로 보였다.
          </p>
        </div>
        <CitationBlock
          source="Wortsman, M. et al. · Model soups: averaging weights of multiple fine-tuned models improves accuracy without increasing inference time (ICML, 2022)"
          citeKey={2}
          href="https://arxiv.org/abs/2203.05482"
        >
          같은 base에서 hyperparameter만 바꿔 fine-tuning한 checkpoint들의
          weight를 모두 평균 내는 uniform soup와, 검증 점수가 오르는 checkpoint만
          순서대로 더하는 greedy soup를 비교했고, 앙상블과 달리 추론 비용을
          늘리지 않고 정확도를 올렸다. 실험은 이미지 분류 계열 모델과
          논문이 다룬 hyperparameter sweep 범위로 제한된다.
        </CitationBlock>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Task arithmetic은 각 fine-tuned 모델이 base에서 이동한 방향(task vector)만 따로 뽑아 더하고 뺀다. 같은 base에서 나온 checkpoint를 평균하면
            합친 이동을 1/T 길이로 줄인 점(λ=1/T)에 놓여 방향은 같고 길이만 짧다. Task arithmetic은 합친 이동의 길이를 λ로 따로 정하기 때문에
            여러 능력을 동시에 편집할 수 있다.
          </p>
        </div>
        <ExplainedFormula
          question="여러 fine-tuned 모델의 차이를 재학습 없이 weight 하나로 합치려면 어떻게 할까?"
          idea="각 fine-tuned 모델이 base에서 이동한 방향만 벡터로 뽑아 두면, 그 벡터를 더하고 빼는 것만으로 base 위의 행동을 새로 편집할 수 있다."
          formula={String.raw`\theta_{new} = \theta_{pre} + \lambda \sum_{t=1}^{T} \left(\theta_{ft}^{(t)} - \theta_{pre}\right)`}
          annotatedFormula={String.raw`\theta_{new} = \theta_{pre} + \lambda \underbrace{\sum_{t=1}^{T} \underbrace{\left(\theta_{ft}^{(t)} - \theta_{pre}\right)}_{\text{task vector } \tau_t}}_{\text{합친 delta}}`} mobileFormula={String.raw`\begin{gathered}\theta_{new} = \theta_{pre}\\[8pt]{}+ \lambda \underbrace{\sum_{t=1}^{T} \underbrace{\left(\theta_{ft}^{(t)} - \theta_{pre}\right)}_{\text{task vector } \tau_t}}_{\text{합친 delta}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\theta_{ft}^{(t)} - \theta_{pre}`,
              annotation: [
                "task t로만 fine-tuning한 weight에서 base weight를 빼면",
                "그 task가 학습하며 이동한 방향과 크기(task vector)만 남는다",
              ],
            },
            {
              expression: String.raw`\sum_{t=1}^{T} \tau_t`,
              annotation: [
                "서로 다른 task의 방향 벡터를 좌표별로 더해",
                "한 base 위에서 여러 능력을 동시에 편집할 delta를 만든다",
              ],
            },
            {
              expression: String.raw`\lambda`,
              annotation:
                "task마다 따로 두지 않고 합친 delta 전체에 곱하는 세기 계수 하나다",
            },
          ]}
          terms={[
            { symbol: String.raw`\theta_{pre}`, name: "Base weight", description: "여러 fine-tuning이 공유하는 시작 parameter" },
            { symbol: String.raw`\theta_{ft}^{(t)}`, name: "Task t의 fine-tuned weight", description: "task t 데이터로만 fine-tuning을 마친 checkpoint" },
            { symbol: String.raw`\tau_t`, name: "Task vector", description: "task t가 base에서 이동한 방향" },
            { symbol: String.raw`\lambda`, name: "Scaling coefficient", description: "합친 delta를 base에 더하는 세기" },
          ]}
          assumptions={[
            "모든 θ가 같은 architecture와 같은 base parameter에서 시작한 fine-tuning 결과",
            "task vector들이 좌표 공간에서 서로 심하게 간섭하지 않는 상대적으로 독립인 방향",
          ]}
          interpretation="λΣτ_t를 base에 그대로 더하면 재학습 없이 여러 fine-tuning 결과가 checkpoint 하나에 담긴다. 다만 task 수가 늘거나 두 task가 상충하는 방향으로 학습됐다면 이 합이 한쪽 task 성능을 깎을 수 있다는 한계까지 읽어야 한다."
        />
        <TaskVectorPlaneViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            base를 원점 (0, 0)에 두는 2차원 toy 예를 다시 보자. domain fine-tuning이 τ_domain=(0.6, −0.2)로, style fine-tuning이
            τ_style=(−0.1, 0.5)로 이동했다면 λ=1의 새 weight는 θ_new=(0.5, 0.3)이다. Domain 방향과 style 방향이 각각 보존된 채 한 점에서 합쳐진다.
          </p>
        </div>
        <AlgorithmBlock
          title="Task arithmetic으로 여러 fine-tuning 합치기"
          input={[
            "Base checkpoint θ_pre",
            "Task별 fine-tuned checkpoint θ_ft^(1..T)",
            "Scaling coefficient λ (기본값 1.0에서 탐색 시작)",
          ]}
          steps={[
            { code: "for t in 1..T: tau[t] = theta_ft[t] - theta_pre", note: "각 task가 base에서 이동한 방향만 남긴다." },
            { code: "combined = sum(tau[t] for t in 1..T)", note: "방향을 좌표별로 더한다. 모든 checkpoint의 architecture가 같아야 한다." },
            { code: "theta_new = theta_pre + lambda * combined", note: "base에 스케일한 합을 더해 새 weight를 만든다." },
            { code: "score[t] = eval(theta_new, held_out_task[t])", note: "task별 held-out 점수와 forgetting probe를 함께 잰다." },
          ]}
          output="여러 fine-tuning 능력을 합친 checkpoint θ_new와 task별 평가 점수"
          repeatUntil="λ를 grid로 바꿔가며 task 평균 점수가 최대인 지점을 찾을 때까지"
        />
        <CitationBlock
          source="Ilharco, G. et al. · Editing Models with Task Arithmetic (arXiv:2212.04089, 2022)"
          citeKey={3}
          href="https://arxiv.org/abs/2212.04089"
        >
          Fine-tuned weight에서 base weight를 뺀 task vector를 더하거나
          부호를 뒤집어, 여러 task 성능을 한꺼번에 올리거나 특정 행동을
          지우는 model editing을 제시했다. 실험은 논문이 다룬 vision·
          NLP fine-tuning task 조합으로 제한되며, 아무 task 쌍이나 합쳐도
          간섭이 없다는 보장은 아니다.
        </CitationBlock>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            LoRA adapter를 base weight에 합치는 일과 model merging은
            이름이 비슷해도 다른 연산이다.{" "}
            <Link to="/cs/ai/lora-training-and-release#practice">LoRA merge</Link>는
            adapter 분기 하나를 행렬 곱의 분배법칙으로 base에 흡수하는
            동치 변환이라 계산 결과가 같게 유지된다. Model merging은
            서로 다른 fine-tuned 모델 여럿을 평균이나 벡터 합으로 섞어,
            값 자체가 달라진 새 checkpoint를 만든다.
          </p>
        </div>
      </section>

      <section id="checkpoint-ablation" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">합치기 전 마지막 판정: checkpoint 선택과 ablation</h2>
        <div className="not-prose my-8"><ShortExplainer spec={FT_SELECT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            여러 checkpoint를 merge하려면 먼저 fine-tuning 결과마다 어느 checkpoint를 최종 후보로 남길지 정해야 하는데, 이 단계가
            checkpoint selection이다. 목표 task 점수만 보면 forgetting이 심한 checkpoint를 고를 수 있으므로 두 지표를 함께 본다.
          </p>
          <p>
            Fine-tuning ablation은 학습 조건을 하나씩만 빼거나 바꿔, 그 조건이 결과에 실제로 얼마나 기여했는지 확인한다. 데이터 replay
            비율·learning rate schedule·epoch 수를 하나씩 원래 값에서 바꿔 보고, 선택에 쓰는 두 지표가 어떻게 움직이는지 비교한다.
          </p>
        </div>
        <CheckpointUtilityViz />
        <AlgorithmBlock
          title="목표 task 성능과 forgetting을 함께 반영하는 checkpoint 선택"
          input={[
            "학습 중 저장된 checkpoint 목록",
            "목표 task held-out 평가셋",
            "forgetting probe(원래 능력 benchmark)와 base 점수",
          ]}
          steps={[
            { code: "for ckpt in checkpoints: task_score = eval(ckpt, target_task)", note: "checkpoint마다 목표 task 성능을 잰다." },
            { code: "forget_score = base_probe_score - eval(ckpt, probe_benchmark)", note: "probe benchmark 점수의 하락폭으로 forgetting을 잰다." },
            { code: "utility = task_score - alpha * forget_score", note: "두 지표를 목적함수 하나로 합친다. alpha는 forgetting에 대한 민감도다." },
            { code: "best = argmax_over(checkpoints, utility)", note: "utility가 가장 큰 checkpoint를 최종 후보로 남긴다." },
          ]}
          output="목표 task 성능과 forgetting을 함께 반영해 고른 checkpoint 하나"
        />
        <ProgressiveDetail
          title="Ablation 결과를 읽을 때 흔한 과잉 해석"
          preview="한 조건을 뺐더니 utility가 떨어졌다고 해서 그 조건이 유일한 원인이라고 단정할 수는 없다. 다른 조건과의 상호작용이 남아 있을 수 있다."
        >
          <p>
            data replay를 껐더니 utility가 떨어졌다고 해 보자. 그렇다고 replay 비율만 올리면 늘 좋아지는 것은 아니다. Learning rate
            schedule과 replay 비율이 맞물려 바뀌는 상호작용이 있을 수 있기 때문이다. 하나씩 바꾸는 ablation은 그 조건 하나의 한계 효과만 알려 주므로,
            여러 조건을 함께 바꾼 효과는 따로 확인해야 한다.
          </p>
        </ProgressiveDetail>
        <p className="prose prose-neutral max-w-none dark:prose-invert">
          다음 글에서는 fine-tuning 한 번이 아니라 모델을 배포한 뒤 계속
          업데이트하는 상황을 다룬다. stability–plasticity, replay buffer,
          parameter isolation, update cadence는{" "}
          <Link to="/cs/ai/continual-learning-foundations">
            continual learning 글
          </Link>
          에서 이어진다.
        </p>
      </section>
    </div>
  );
}
