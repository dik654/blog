import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import {
  CL_DILEMMA,
  CL_MODES,
  CL_STRATEGIES,
  CL_TTA,
} from "./continual-learning-foundations/viz/sections.shorts";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ReplayBufferForgettingViz from "./continual-learning-foundations/viz/ReplayBufferForgettingViz";
import EwcPullbackViz from "./continual-learning-foundations/viz/EwcPullbackViz";
import ProgressiveColumnsViz from "./continual-learning-foundations/viz/ProgressiveColumnsViz";
import CadenceStalenessViz from "./continual-learning-foundations/viz/CadenceStalenessViz";

/**
 * ai/continual-learning-foundations
 * 작성 규칙: docs/coverage-batch-playbook.md
 */
export default function ContinualLearningFoundationsArticle() {
  return (
    <div id="overview" className="space-y-16">
      <section id="learning-modes" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">언제, 어떻게 갱신하느냐로 갈리는 학습 방식</h2>
        <div className="not-prose my-8"><ShortExplainer spec={CL_MODES} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Task A를 정확도 90%까지 익힌 모델이 Task B를 배운다고 하자.
            Task A 표본을 하나도 다시 보여 주지 않으면 정확도가 55%로
            떨어지고, A 표본을 replay buffer에 1% 남기면 78%, 10%면
            85%, 50%면 87%가 남는다. 이 수치는 forgetting과 저장 비용의
            관계를 보려고 정한 고정 예시이며 특정 논문의 실측치가 아니다.
          </p>
          <h3>읽기 전에 결과를 짐작해 보자</h3>
          <ol>
            <li>Continual learning이라면 들어오는 모든 sample로 즉시 parameter를 갱신해야 할까?</li>
            <li>Buffer를 10%에서 50%로 다섯 배 늘리면 Task A 정확도의 회복폭도 다섯 배가 될까?</li>
            <li>Label 없는 test-time adaptation으로 성능이 회복되면 새 class를 영구히 학습했다고 봐도 될까?</li>
          </ol>
          <p>
            셋 다 <strong>아니다</strong>. Continual learning은 반복 갱신 전체를 뜻하는
            상위 개념이고, online update는 그 가운데 한 방식일 뿐이다.
            이 예시에서 buffer를 10%에서 50%로 늘려도 더 회복하는 몫은 2%p뿐이다.
            Test-time adaptation의 일시적인 적응도 새 지식을 영구히 저장하는 일과는 구분해야 한다.
          </p>
        </div>
        <ReplayBufferForgettingViz />
        <ContentBoundary article="continual-learning-foundations" />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <Link to="/cs/ai/fine-tuning-tradeoffs-forgetting-and-merging">
              이전 글
            </Link>
            은 fine-tuning 한 번의 목적과 forgetting을 다뤘다. 그런데 실제로
            배포한 모델은 한 번으로 끝나지 않고 계속 갱신된다.{" "}
            <strong>Continual learning</strong>은 task 경계를 정해 두지 않고 배포
            기간 내내 새 데이터를 반영하는 반복 갱신 전체를 가리킨다.
          </p>
          <p>
            그 반복 안에서도 데이터를 한 번에 모아 학습하는지, 들어오는
            대로 반영하는지, 새 데이터 조각을 주기적으로 이어 붙이는지에
            따라 forgetting 위험과 필요한 인프라가 달라진다.
          </p>
        </div>
        <TermBreakdown
          title="학습 데이터를 다루는 네 가지 방식"
          description="네 이름은 모두 '데이터를 언제 반영하는가'라는 같은 질문에 내놓는 서로 다른 답이다."
          items={[
            {
              term: "Offline Learning",
              description:
                "가진 데이터셋 전체를 한 번에 모아 학습을 마친 뒤 배포한다.",
              example: "수집을 끝낸 100만 건 데이터로 한 번 학습해 고정된 모델을 내보낸다.",
              boundary: "배포한 뒤 들어오는 새 데이터는 다음 학습 사이클까지 반영되지 않는다.",
            },
            {
              term: "Online Learning",
              description:
                "데이터가 들어오는 즉시 하나씩 또는 작은 배치 단위로 parameter를 갱신한다.",
              example: "사용자 클릭이 들어올 때마다 그 샘플로 곧바로 한 step 학습한다.",
              boundary: "한 번 본 데이터를 나중의 학습에 다시 쓰지 않는 경우가 많아 노이즈에 약하다.",
            },
            {
              term: "Incremental Learning",
              description:
                "학습을 마친 모델에 새로 모인 데이터 조각(batch)을 이어 붙여 갱신한다.",
              example: "매주 새로 쌓인 데이터 10만 건으로 지난주 모델을 이어서 학습한다.",
              boundary: "온라인 학습처럼 샘플마다 갱신하지 않고 일정 단위로 묶어 갱신한다.",
            },
            {
              term: "Continual Learning",
              description:
                "위 세 방식 가운데 무엇을 쓰든, task 하나로 끝나지 않고 배포 기간 내내 새 task·새 분포를 계속 반영하는 상위 개념이다.",
              example: "이번 달에는 상품 분류를, 다음 달에는 신규 카테고리 분류를 이어서 학습한다.",
              boundary: "이름이 강조하는 것은 갱신 빈도가 아니라 task·분포가 계속 바뀐다는 점이다.",
            },
          ]}
        />
        <CitationBlock
          source="De Lange, M. et al. · A continual learning survey: Defying forgetting in classification tasks (IEEE TPAMI, 2021)"
          citeKey={1}
          href="https://arxiv.org/abs/1909.08383"
        >
          Continual learning 방법을 replay·regularization-based·parameter
          isolation 계열로 정리하고 stability–plasticity tradeoff를
          분석 틀로 제시한 뒤, 11개 방법과 4개 baseline을 여러 classification
          benchmark에서 비교했다. 실험은 논문이 다룬 classification
          task와 벤치마크 범위로 제한된다.
        </CitationBlock>
      </section>

      <section id="stability-plasticity" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">새 지식을 받아들일수록 옛 지식은 흔들린다</h2>
        <div className="not-prose my-8"><ShortExplainer spec={CL_DILEMMA} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Stability–plasticity dilemma는 continual learning 전체가 안고 가야 하는 근본 긴장이다. 새 데이터를 잘 반영하는
            능력(plasticity)을 높이면 이전 지식을 지키는 능력(stability)이 떨어지고, 안정성을 높이면 새 정보가 느리게 반영된다.
          </p>
          <p>
            <Link to="/cs/ai/fine-tuning-tradeoffs-forgetting-and-merging#forgetting">
              앞 글의 catastrophic forgetting
            </Link>
            은 이 dilemma에서 stability가 무너진 한 사례다. Continual
            learning에서는 forgetting을 한 번의 사고로 넘기지 않고, 갱신할
            때마다 다시 관리해야 하는 상시 tradeoff로 본다.
          </p>
          <p>
            이 tradeoff를 다루는 길은 세 갈래다. 이전 데이터를 다시
            보여 주거나, parameter 이동을 억제하거나, 새 task가 들어갈
            자리를 아예 따로 마련한다. 다음 절에서 차례로 살핀다.
          </p>
        </div>
      </section>

      <section id="strategies" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">Stability를 지키는 세 갈래 길</h2>
        <div className="not-prose my-8"><ShortExplainer spec={CL_STRATEGIES} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            가장 직접적인 전략은 experience replay다. 이전에 본 데이터 일부를 replay buffer라는 고정 크기 저장소에 남겨 두었다가, 새 데이터를 학습할 때
            이 buffer에서 표본을 뽑아 섞어서 이전 분포를 계속 보게 한다.
          </p>
          <p>
            Buffer 크기와 forgetting 사이에는 뚜렷한 관계가 있다. task A를 90% 정확도로 익힌 뒤 task B를 배울 때, buffer가 없으면 task A
            정확도는 55%까지 떨어지지만 task A 데이터를 1%만 남겨도 78%, 10%면 85%로 회복된다. 50%까지 늘려도 87%에 그쳐, 저장 비용에
            견준 이득이 줄어드는 지점이 있다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Regularization-based continual learning은 데이터를 저장하는 대신, 이전 task에 중요했던 parameter일수록 그 값에서 멀어지지 못하게
            loss 페널티를 건다. 대표 방법인 Elastic Weight Consolidation(EWC)은 parameter의 중요도를 Fisher information으로 근사한다.
          </p>
        </div>
        <ExplainedFormula
          question="Task A를 잊지 않고 task B를 배우려면 어떤 parameter를 얼마나 세게 지켜야 할까?"
          idea="Task A를 막 학습한 시점에 각 parameter가 그 성능에 얼마나 민감한지를 Fisher information으로 재 두고, task B를 학습할 때는 민감했던 parameter일수록 원래 값에서 멀어지지 못하게 페널티를 건다."
          formula={String.raw`L(\theta) = L_B(\theta) + \sum_i \frac{\lambda}{2} F_i \left(\theta_i - \theta^{*}_{A,i}\right)^2`}
          annotatedFormula={String.raw`L(\theta) = \underbrace{L_B(\theta)}_{\text{task B loss}} + \underbrace{\sum_i \underbrace{\frac{\lambda}{2} F_i}_{\text{parameter } i \text{ 중요도}} \underbrace{\left(\theta_i - \theta^{*}_{A,i}\right)^2}_{\text{task A 최적값에서 이동한 정도}}}_{\text{stability penalty}}`} mobileFormula={String.raw`\begin{gathered}L(\theta) = \underbrace{L_B(\theta)}_{\text{task B loss}}\\[8pt]{}+ \underbrace{\sum_i \underbrace{\frac{\lambda}{2} F_i}_{\substack{\text{parameter } i\\[2pt]\text{중요도}}} \underbrace{\left(\theta_i - \theta^{*}_{A,i}\right)^2}_{\substack{\text{task A}\\[2pt]\text{최적값에서}\\[2pt]\text{이동한 정도}}}}_{\text{stability penalty}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`F_i`,
              annotation: [
                "Task A를 학습한 뒤 log-likelihood의 곡률(이차 미분)로 근사한",
                "parameter i가 task A 성능에 얼마나 중요했는지를 나타내는 척도다",
              ],
            },
            {
              expression: String.raw`(\theta_i - \theta^{*}_{A,i})^2`,
              annotation: [
                "현재 값이 task A를 막 끝냈을 때의 최적값에서",
                "얼마나 멀어졌는지를 제곱으로 잰다",
              ],
            },
            {
              expression: String.raw`\lambda`,
              annotation: "Stability(옛 task 보존)와 plasticity(새 task 학습) 사이의 절충을 정하는 전역 계수",
            },
          ]}
          terms={[
            { symbol: String.raw`L_B(\theta)`, name: "Task B loss", description: "현재 학습 중인 task B에 대한 표준 학습 loss" },
            { symbol: String.raw`F_i`, name: "Fisher information", description: "parameter i가 이전 task A에 얼마나 중요했는지의 근사치" },
            { symbol: String.raw`\theta^{*}_{A,i}`, name: "Task A 최적 parameter", description: "task A 학습 직후 parameter i의 값" },
            { symbol: String.raw`\lambda`, name: "Stability 계수", description: "페널티 전체의 세기" },
          ]}
          assumptions={[
            "Fisher information을 diagonal로 근사해 parameter 사이의 상관은 무시한다",
            "Task A와 task B는 경계가 분명한 채 순서대로 주어진다",
          ]}
          interpretation="F_i가 큰 parameter는 페널티 가중치가 커서 task B를 학습해도 거의 움직이지 못하고, F_i가 작은 parameter는 새 task에 자유롭게 맞춰진다. 한 모델 안에서 parameter마다 stability와 plasticity를 다르게 나눠 주는 셈이다. 다만 task 수가 늘수록 페널티가 겹쳐 쌓여 plasticity 자체가 줄어드는 한계가 있다."
        />
        <EwcPullbackViz />
        <AlgorithmBlock
          title="Task A 이후 EWC로 task B를 학습하는 절차"
          input={[
            "Task A 학습을 마친 parameter θ*_A",
            "Task A held-out 표본으로 추정한 Fisher information F",
            "Task B 학습 데이터와 stability 계수 λ",
          ]}
          steps={[
            { code: "F = estimate_fisher(theta_A_star, task_A_samples)", note: "Task A 표본에서 parameter별 log-likelihood 곡률을 근사한다." },
            { code: "for batch in task_B: penalty = sum(lambda/2 * F * (theta - theta_A_star) ** 2)", note: "Parameter별 중요도(F)로 가중한 이동 페널티를 계산한다." },
            { code: "loss = L_B(theta, batch) + penalty", note: "새 task loss에 stability penalty를 더한다." },
            { code: "theta = theta - lr * grad(loss, theta)", note: "F가 큰 parameter는 gradient가 상쇄돼 거의 움직이지 않는다." },
          ]}
          output="Task A 성능을 크게 잃지 않으면서 task B를 반영한 parameter θ"
          repeatUntil="Task B validation loss가 수렴할 때까지"
        />
        <CitationBlock
          source="Kirkpatrick, J. et al. · Overcoming catastrophic forgetting in neural networks (arXiv:1612.00796, 2017)"
          citeKey={2}
          href="https://arxiv.org/abs/1612.00796"
        >
          중요한 parameter의 학습 속도를 선택적으로 늦추는 Elastic Weight
          Consolidation을 제시하고 MNIST 순차 분류와 Atari 게임 순차 학습에서
          검증했다. 실험은 논문이 다룬 task 순서·수 범위로 제한되며,
          task 수가 크게 늘어난 경우까지 같은 정도로 일반화한다는 주장은
          아니다.
        </CitationBlock>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Parameter isolation은 간섭 자체를 없애려 한다. Task마다 서로 다른 parameter 부분집합을 쓰게 하거나, dynamic architecture
            expansion으로 새 task용 module·layer를 모델에 덧붙인다. Progressive Networks는 이전 task의 column을 그대로 얼린 채
            새 column을 더하고, 이전 column의 feature는 lateral connection으로만 참조하게 했다.
          </p>
        </div>
        <ProgressiveColumnsViz />
        <CitationBlock
          source="Rusu, A. A. et al. · Progressive Neural Networks (arXiv:1606.04671, 2016)"
          citeKey={3}
          href="https://arxiv.org/abs/1606.04671"
        >
          Task마다 새 network column을 추가하고 이전 column은 동결한 채
          lateral connection으로만 이전 feature를 참조하게 해, forgetting을
          구조로 막으면서 지식 전이도 노렸다. 실험은 Atari·3D maze
          강화학습 계열 task로 제한되며, column 수가 계속 늘어날 때의 추론
          비용 증가는 논문이 다루는 claim 밖이다.
        </CitationBlock>
        <TermBreakdown
          title="세 전략이 stability를 지키는 서로 다른 방식"
          items={[
            {
              term: "Experience Replay / Replay Buffer",
              description: "이전 데이터 표본을 저장해 두었다가 새 학습에 함께 섞는다.",
              example: "Task A 데이터의 10%를 buffer에 남겨 task B와 함께 학습.",
              boundary: "원본 데이터를 저장하고 다시 쓸 수 있어야 하며, buffer가 커질수록 저장 비용이 든다.",
            },
            {
              term: "Regularization-Based Continual Learning",
              description: "중요한 parameter의 이동을 loss 페널티로 억제한다.",
              example: "EWC의 Fisher information 가중 페널티.",
              boundary: "Task 수가 늘수록 페널티가 겹쳐 쌓여 plasticity까지 줄어든다.",
            },
            {
              term: "Parameter Isolation / Dynamic Architecture Expansion",
              description: "Task마다 다른 parameter나 module을 써서 간섭을 아예 없앤다.",
              example: "Task마다 새 network column을 추가하는 Progressive Networks.",
              boundary: "Task 수만큼 parameter·연산량이 늘어나는 대가가 있다.",
            },
          ]}
        />
      </section>

      <section id="adaptation" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">재학습 없이 배포 중의 입력 변화에 대응하기</h2>
        <div className="not-prose my-8"><ShortExplainer spec={CL_TTA} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞 절의 세 전략은 모두 새 task의 데이터를 모아 다시 학습하는 것을
            전제로 한다. Test-time adaptation은 그런 재학습 없이, label도 없이,
            배포 중 들어오는 입력만 보고 모델 일부를 그때그때 조정한다.
          </p>
          <p>
            흔히 조정하는 것은 parameter 전체가 아니라 batch normalization
            층의 통계와 scale·shift 같은 소수의 값이다. 입력 분포가 학습 때와
            달라지면(distribution shift) 통계는 들어온 배치에서 다시 추정하고,
            TENT 같은 방법은 더 나아가 scale·shift parameter를 예측 스스로의
            불확실성(entropy)이 줄어드는 방향의 gradient로 갱신한다.
          </p>
          <p>
            이 조정을 한 배치에서 끝내지 않고 배포 기간 내내 이어 가면
            online adaptation이라고 부른다. 이미지 손상으로 정확도가
            76%에서 61%까지 떨어진 상황이라면, test-time adaptation을
            몇 배치만 적용해 70% 안팎까지 회복하는 식이다. 이 수치도
            크기를 가늠해 보는 예시이며 특정 논문의 실측치가 아니다.
          </p>
        </div>
        <AlgorithmBlock
          title="Label 없이 배포 중 입력 변화에 적응하는 test-time adaptation loop"
          input={[
            "배포된 모델 θ_deploy",
            "Label 없는 test 입력 배치",
            "조정 대상 parameter 부분집합(흔히 batch norm의 scale·shift)",
          ]}
          steps={[
            { code: "stats = update_running_stats(batch_features)", note: "Label 없이 계산할 수 있는 배치 평균·분산만 갱신한다." },
            { code: "pred = model(batch, stats)", note: "갱신한 통계로 예측한다." },
            { code: "loss = entropy(pred)", note: "Label이 없으니 예측 스스로의 불확실성을 신호로 쓴다." },
            { code: "theta_subset -= lr * grad(loss, theta_subset)", note: "전체가 아닌 소수 parameter만 갱신해 원래 능력에서 크게 벗어나지 않게 한다." },
          ]}
          output="다음 배치 예측에 반영되는, 살짝 조정한 통계·parameter"
        />
        <ProgressiveDetail
          title="Test-time adaptation이 continual learning을 대신하지 못하는 까닭"
          preview="통계와 소수 parameter만 조정하니 반영할 수 있는 변화가 작다. 새 class나 큰 지식 변화에는 여전히 재학습이 필요하다."
        >
          <p>
            Test-time adaptation이 조정하는 parameter 부분집합은 대개 전체의 1% 미만이다. 조명이나 화질이 달라진 정도의 작은 분포 변화에는 효과가 있지만,
            완전히 새로운 class를 알아보게 하거나 근본 지식을 더하는 일에는 여전히 앞에서 본 replay·regularization·parameter isolation
            같은 학습 기반 갱신이 필요하다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="cadence-freshness" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">갱신 주기가 길수록 모델의 답은 조용히 낡는다</h2>
        <CadenceStalenessViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Model update cadence는 모델을 얼마나 자주 재학습하고 다시 배포할지
            정하는 운영 주기다. 주기가 길수록 세상이 바뀐 만큼 모델이 아는
            사실도 실제와 어긋나는데, 이것이 knowledge freshness 문제다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            가격이나 재고처럼 하루 단위로 바뀌는 정보를 다루는 서비스가
            주 단위로만 재학습하면, 최대 6일치 변화가 빠진 채 서빙된다.
            매일 재학습하면 freshness는 좋아지지만 <Link to="/cs/ai/continued-pretraining#forgetting-release">
              이전 글의 adaptation gain–forgetting frontier
            </Link>
            에서 본 것처럼 cycle마다 gain과 forgetting을 다시 확인해야 해서
            운영 비용이 늘어난다.
          </p>
          <p>
            결국 cadence를 정하는 일은 얼마나 자주 갱신할지와 어떤 전략
            (replay·regularization·isolation)으로 stability와 plasticity를
            절충할지를 함께 거는 결정이다. Test-time adaptation은 그사이에
            조명·화질처럼 입력 분포가 달라진 영향을 덜어 줄 뿐, 바뀐 가격
            같은 새 지식을 넣지는 못하므로 freshness 손실은 재학습 주기가
            감당해야 한다.
          </p>
        </div>
      </section>
    </div>
  );
}
