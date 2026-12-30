import { SpatialRangeViz } from "@/components/articles/calculation-structure-gallery";
import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ImitationLearningAndPolicyGeneralizationViz from "./imitation-learning-and-policy-generalization/viz/ImitationLearningAndPolicyGeneralizationViz";
import { EmbodiedVisionLocator, EmbodiedVisionMapReturn } from "./shared/EmbodiedVisionLocator";
import EmbodiedProcessOverviewViz from "./shared/EmbodiedProcessOverviewViz";
import RandomizationCoverageViz from "./imitation-learning-and-policy-generalization/viz/RandomizationCoverageViz";
import { IL_BC_SHORT, IL_COMPARE_SHORT, IL_SCALE_SHORT, IL_SIM_SHORT } from "./imitation-learning-and-policy-generalization/viz/sections.shorts";

export default function ImitationLearningAndPolicyGeneralizationArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          학습 범위와 실패 범위를 함께 정하는 시연 데이터
        </h2>
        <EmbodiedProcessOverviewViz variant="imitation" />
      <EmbodiedVisionLocator
        current="imitation"
        question="사람의 시연을 그대로 맞힌 정책이 실제 배포에서 왜 처음 보는 상태로 벗어날까?"
        fixture="컵을 오른쪽으로 2cm 옮긴 한 시연을 예측·손실·업데이트·배포 이탈까지 따라간다."
        parentHref="/cs/ai/robot-action-representations"
        parentLabel="정책이 출력할 행동 표현"
      />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Robot policy를 학습시키는 가장 흔한 길은 사람이 남긴 demonstration data를 모사하는 imitation learning(IL)이다. 그 데이터는 무엇이고 behavior cloning은 무엇을 최적화할까? 학습한 policy는 어떤 축으로 일반화하거나 실패하며, simulation에서 real robot으로 넘어갈 때는 무엇이 깨질까?
          </p>
          <p>
            <Link to="/cs/ai/robot-action-representations">앞 글</Link>이 action을 어떤 형태로 표현할지를 다뤘다면, 여기서 볼 것은 그 표현을 학습시키는 데이터와 학습 결과가 통하는 넓이다.
          </p>
        </div>
        <ContentBoundary article="imitation-learning-and-policy-generalization" />
      </section>

      <section id="imitation-and-behavior-cloning" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          행동 복제는 시연한 행동을 정답으로 삼아 배운다
        </h2>
        <ShortExplainer spec={IL_BC_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Robot demonstration data는 사람이 teleoperation이나 직접 시연으로 만든 (observation, action) 쌍의 모음이다. 이 데이터에서 policy를 학습해 사람의 행동을 재현하는 문제 전체를 imitation learning(IL)이라 부르며, 그중 가장 단순한 방법인 behavior cloning(BC)은 각 observation에 대한 action을 supervised learning처럼 직접 맞힌다.
          </p>
          <p>
            1989년 ALVINN은 도로 주행 image를 input으로, 사람 운전자의 steering 방향을 output으로 삼아 이 방식을 이미 썼다. Input은 30×32 camera grid와 8×32 range-finder grid에 road intensity feedback unit 1개를 더한 1,217개 unit이고, output은 45개 steering 방향 unit 중 가장 활성화된 것을 고르는 discrete 표현이었다.
          </p>
          <p>
            이런 시연을 여러 개 모으면 robot action dataset이 된다. 나중에 재사용하려면 image·proprioception 같은 observation과 그에 대응하는 action, 그리고 어떤 robot·task에서 모았는지의 metadata를 함께 저장해야 한다.
          </p>
        </div>

        <ExplainedFormula
          question="Behavior cloning은 demonstration에서 무엇을 최소화해 policy를 학습할까?"
          idea={
            <>
              Demonstration에 있는 (observation, action) 쌍마다 policy가 낸 action과 실제 사람
              action의 차이에 supervised loss로 벌점을 준다.
            </>
          }
          formula={String.raw`L(\theta)=\mathbb{E}_{(o,a)\sim D}\left[\ell(\pi_\theta(o),a)\right]`}
          annotatedFormula={String.raw`\begin{aligned}
(o,a)&\sim \underbrace{D}_{\text{사람 demonstration 데이터셋에서 표본}}\\
\hat a&=\underbrace{\pi_\theta(o)}_{\text{policy가 같은 observation에서 낸 action}}\\
L(\theta)&=\underbrace{\mathbb{E}\,\ell(\hat a,a)}_{\text{모든 쌍에서 예측 action과 사람 action의 오차 평균}}
\end{aligned}`}
          mobileFormula={String.raw`\begin{gathered}(o,a)\sim \underbrace{D}_{\substack{\text{사람 demonstration}\\[2pt]\text{데이터셋에서 표본}}}\\[9pt]\hat a=\underbrace{\pi_\theta(o)}_{\substack{\text{policy가 같은}\\[2pt]\text{observation에서 낸 action}}}\\[9pt]L(\theta)=\underbrace{\mathbb{E}\,\ell(\hat a,a)}_{\substack{\text{모든 쌍에서 예측}\\[2pt]\text{action과 사람 action의}\\[2pt]\text{오차 평균}}}\end{gathered}`}
          operations={[
            { expression: String.raw`(o,a)\sim D`, annotation: ["사람이 남긴 demonstration에서", "observation-action 쌍을 하나 표본"] },
            { expression: String.raw`\pi_\theta(o)`, annotation: ["같은 observation을 policy에 넣어", "예측 action을 얻음"] },
            { expression: String.raw`\mathbb{E}\,\ell(\hat a,a)`, annotation: ["예측과 실제 사람 action의 차이를", "loss로 평균"] },
          ]}
          terms={[
            { symbol: "D", name: "Demonstration dataset", description: "사람이 남긴 (observation, action) 쌍의 모음이다." },
            { symbol: "\\pi_\\theta", name: "학습 대상 policy", description: "observation에서 action을 내는, 파라미터 θ를 갖는 함수다." },
            { symbol: "\\ell", name: "Per-sample loss", description: "action이 discrete면 cross-entropy, continuous면 MSE 같은 오차 함수다." },
          ]}
          assumptions={[
            "Demonstration의 (observation, action) 쌍이 독립적으로 sampling된다고 가정한다.",
            "Demonstration을 남긴 사람의 행동이 재현하고 싶은 좋은 policy라고 가정한다.",
            "학습·배포 시 observation 분포가 같다고 가정한다.",
          ]}
          interpretation="BC는 강화학습처럼 reward를 시행착오로 찾지 않고 이미 있는 demonstration을 그대로 맞히므로 구현이 단순하다. 다만 policy가 낸 action 때문에 demonstration에 없던 상태로 조금만 벗어나도 그 상태에서 무엇을 해야 할지 배운 적이 없다는 문제가 남으며, 이는 뒤 절의 generalization 논의로 이어진다."
        />

        <div id="paper-alvinn" className="scroll-mt-20">
          <CitationBlock
            source="Pomerleau · ALVINN: An Autonomous Land Vehicle in a Neural Network (NeurIPS 1988)"
            citeKey={1}
            type="paper"
            href="https://proceedings.neurips.cc/paper/1988/hash/812b4ba287f5ee0bc9d43bbf5bbe87fb-Abstract.html"
          >
            <p><strong>문제:</strong> 사람 운전자의 시연으로부터 도로를 따라가는 steering을 학습한다.</p>
            <p><strong>핵심 기여:</strong> Camera·range-finder image를 입력으로, discrete steering 방향을 출력으로 하는 3-layer network를 behavior cloning으로 학습한다.</p>
            <p><strong>전제:</strong> 저자가 사용한 simulated·실제 도로 image와 CMU 시험 차량 환경이다.</p>
            <p><strong>근거 범위:</strong> Behavior cloning의 초기 구현과 discrete action head 설계의 근거다.</p>
            <p><strong>비주장:</strong> 이 결과가 임의 도로·기상 조건이나 현대 sensor suite에 그대로 재현된다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="embodied-data-scaling" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          21개 기관의 자료를 모아 로봇 행동 궤적 100만 개를 만든다
        </h2>
        <ShortExplainer spec={IL_SCALE_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Robot demonstration은 사람이 직접 로봇을 움직여 모아야 해서 web text나 image보다 훨씬 비싸다. Embodied data scaling은 여러 기관·여러 robot의 demonstration을 표준 형식으로
            합쳐 하나의 policy가 볼 수 있는 데이터 양을 키우는 흐름이다.
          </p>
          <p>
            Open X-Embodiment는 21개 기관이 모은 22종 robot의 dataset 60개를 RLDS라는 공통 형식으로 합쳐 527개 skill과 160,266개 task,
            100만 개 이상의 trajectory를 표준화했다. 한 실험실이 혼자 모으던 양보다 훨씬 큰 규모다.
          </p>
          <p>
            이 흐름은 <Link to="/cs/ai/vla-embodiment-gap#embodiment-alignment">cross-embodiment
            adaptation</Link>과 다른 축이다. Cross-embodiment adaptation이 이렇게 모은 데이터로 학습한 policy를 새 target robot에 맞추는 절차라면, embodied data scaling은 그 절차에 넣을 원재료 자체가 얼마나 크고 다양해지고 있는지를 말한다.
          </p>
        </div>

        <div id="paper-open-x-scale" className="scroll-mt-20">
          <CitationBlock
            source="Open X-Embodiment · Robotic Learning Datasets and RT-X Models"
            citeKey={2}
            type="paper"
            href="https://arxiv.org/abs/2310.08864"
          >
            <p><strong>문제:</strong> 서로 다른 robot dataset을 표준 형식으로 합쳐 학습·평가 가능한 규모로 키운다.</p>
            <p><strong>핵심 기여:</strong> 21개 기관·22종 robot·60개 dataset을 RLDS 형식으로 통합해 527개 skill, 160,266개 task, 100만 개 이상 trajectory를 공개한다.</p>
            <p><strong>전제:</strong> 참여 dataset의 수집 방식·normalization과 공개 시점 범위다.</p>
            <p><strong>근거 범위:</strong> Embodied data scaling의 규모 수치 근거다.</p>
            <p><strong>비주장:</strong> Trajectory 총량이 특정 robot·task의 coverage나 품질을 보장한다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="policy-generalization-taxonomy" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          익숙한 요소의 새 조합과 학습 분포 밖의 상황에서 실패하는 이유는 다르다
        </h2>
        <ImitationLearningAndPolicyGeneralizationViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Policy generalization은 학습 때 보지 못한 상황에서도 policy가 옳게 행동하는 능력을
            통틀어 가리키는 말이다. 이 능력은 다시 "무엇에 대해 일반화하는가"로 나뉜다.
          </p>
          <p>
            Compositional generalization은 이미 아는 요소들의 새로운 조합에 대응하는 능력이다. Policy가 "컵을 왼쪽에서 집기"와 "병을 오른쪽에서 집기"는
            봤지만 "병을 왼쪽에서 집기"는 못 봤어도, object와 location이라는 같은 두 축 안의 새 조합이라면 맞힐 가능성이 있다.
          </p>
          <p>
            Out-of-distribution(OOD) generalization은 축 자체가 다른 상황을 가리킨다. 학습에
            없던 새 물체 종류, 새 조명, 새 robot처럼 관측·행동 분포 자체가 바뀌면 조합의 문제가
            아니라 아예 본 적 없는 입력을 만나는 셈이다.
          </p>
          <p>
            Policy generalization이라는 말을 쓸 때는 이 둘 중 무엇을 측정했는지 밝혀야 한다. 평균 성공률 하나로는 어떤 축에서 강하고 약한지 구분할 수 없기 때문이다.
          </p>
        </div>

        <TermBreakdown
          title="세 용어가 가리키는 범위를 구분"
          items={[
            {
              term: "Compositional generalization",
              description: "이미 학습에서 본 요소들의 새로운 조합에 대응하는 능력이다.",
              example: "Object 3종·location 4곳 중 학습에 없던 한 조합만 새로 나온다.",
              boundary: "조합 폭이 넓을수록 이 능력만으로는 부족해질 수 있다.",
            },
            {
              term: "Out-of-distribution(OOD) generalization",
              description: "관측·행동 분포 자체가 학습과 달라진 상황에 대응하는 능력이다.",
              example: "학습에 없던 새 object 종류나 새 로봇 embodiment가 등장한다.",
              boundary: "Data를 더 모아도 그 축 자체가 없으면 여전히 처음 보는 입력이다.",
            },
            {
              term: "Policy generalization",
              description: "위 두 축을 포함해 학습 분포 밖 상황 전반에서의 성능을 가리키는 상위 개념이다.",
              example: "Release 평가에서는 두 축을 분리한 slice별 성공률로 보고한다.",
              boundary: "한 숫자로 뭉뚱그리면 어느 축이 약한지 알 수 없다.",
            },
          ]}
        />
      </section>

      <section id="sim-to-real-and-domain-randomization" data-calculation-explained className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          모의 환경의 색과 질감, 조명을 무작위로 바꿔 실제 환경과의 차이를 줄인다
        </h2>
        <ShortExplainer spec={IL_SIM_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Sim-to-real은 simulation에서 학습한 policy를 real robot에 그대로 또는 약간의 조정만으로 옮기는 문제다. Simulation은 저렴하고
            안전하게 많은 rollout을 만들 수 있지만 렌더링·물리·센서 noise가 실제와 다른 sim-to-real gap이 항상 남는다.
          </p>
          <p>
            Domain randomization은 이 gap을 줄이기 위해 simulation의 물체 색상·질감·조명 개수와
            위치, camera 위치와 화각을 매 episode 무작위로 바꿔 학습한다. Tobin et al.은 camera
            위치를 원래 지점에서 가로 10cm·세로 5cm·깊이 10cm인 상자 범위 안에서, 화각은 기준값의 ±5% 안에서 무작위화했다. 10×5×10cm는 세 방향의 허용 폭이지 부피를 계산하는 식이 아니다.
          </p>
          <p>
            이렇게 학습한 detector를 real Fetch robot에 그대로 배포한 실험에서 40번 중 38번(95%), 실제 음식 물체로는 10번 중 9번(90%) 물체를 찾아 집는 데 성공했다. 무작위화 범위가 실제 환경의 변화 폭을 덮지 못하면 이 성공률은 그대로 유지되지 않는다.
          </p>
        </div>

        <AlgorithmBlock
          title="매 episode마다 simulation을 무작위화해 policy를 학습"
          input={[
            "시뮬레이터 sim, 무작위화 파라미터 범위(색상·질감·조명·camera pose·fov)",
            "policy π_θ",
            "학습 episode 수 N",
          ]}
          steps={[
            { code: "for episode in 1..N:", note: "매 episode마다 새로 무작위화한다." },
            { code: "  params ← SAMPLE_RANDOM(color, texture, lights, camera_pose, fov)", note: "각 파라미터를 정해진 범위 안에서 무작위로 뽑는다." },
            { code: "  env ← sim.reset(params)", note: "그 파라미터로 이번 episode의 simulation 환경을 만든다." },
            { code: "  rollout ← COLLECT(π_θ, env)", note: "이 환경에서 policy를 굴려 observation·action·outcome을 모은다." },
            { code: "  θ ← UPDATE(θ, rollout)", note: "모은 데이터로 policy를 갱신한다." },
          ]}
          output="여러 무작위화된 환경 분포 전체에서 동작하도록 학습된 θ"
          repeatUntil="검증 성공률이 목표치에 도달하거나 episode 예산 소진"
        />

        <div id="paper-domain-randomization" className="scroll-mt-20">
          <CitationBlock
            source="Tobin et al. · Domain Randomization for Transferring Deep Neural Networks from Simulation to the Real World"
            citeKey={3}
            type="paper"
            href="https://arxiv.org/abs/1703.06907"
          >
            <p><strong>문제:</strong> Simulation에서 학습한 vision policy를 fine-tuning 없이 real robot에 옮긴다.</p>
            <p><strong>핵심 기여:</strong> 색상·질감·조명·camera pose·fov를 episode마다 무작위화해 학습하고, real Fetch robot에서 40회 중 38회(95%) object 검출·pick 성공을 보고한다.</p>
            <p><strong>전제:</strong> 저자의 simulator·object set·camera randomization 범위다.</p>
            <p><strong>근거 범위:</strong> Domain randomization의 무작위화 항목과 sim-to-real 성공률 수치 근거다.</p>
            <p><strong>비주장:</strong> 이 무작위화 범위가 모든 real 환경의 변화 폭을 덮는다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
      <SpatialRangeViz />
</section>

      <section id="comparison-and-boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">네 개념은 서로 다른 실패를 막을 뿐 서로를 대체하지 않는다</h2>

        <ShortExplainer spec={IL_COMPARE_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Demonstration 품질, dataset 규모, generalization 축, sim-to-real 격리는 서로 다른 실패를 막는 장치다. 데이터를 더 모은다고 compositional gap이 자동으로 없어지지 않고, domain randomization을 세게 건다고 아예 새로운 object category(OOD)까지 항상 해결되지는 않는다.
          </p>
        </div>

        <TermBreakdown
          title="무엇을 늘리면 어떤 실패가 줄어드는가"
          items={[
            {
              term: "Behavior cloning 품질",
              description: "Demonstration이 깨끗할수록 학습 목표 자체의 잡음이 줄어든다.",
              example: "일관된 teleoperation과 성공 trajectory 위주로 dataset을 정리한다.",
              boundary: "Policy가 조금만 벗어난 상태는 여전히 배운 적 없는 채로 남는다.",
            },
            {
              term: "Embodied data scaling",
              description: "더 많은 robot·task를 더하면 policy가 접하는 조합의 폭이 넓어진다.",
              example: "Open X-Embodiment처럼 100만 trajectory 규모로 합친다.",
              boundary: "Trajectory 수가 많아도 특정 실패 상태의 coverage를 보장하지 않는다.",
            },
            {
              term: "Generalization 축 구분",
              description: "Compositional gap은 데이터로, OOD는 축 자체 추가로 줄어든다.",
              example: "Release 평가에서 두 실패를 별도 slice로 보고한다.",
              boundary: "두 축을 구분하지 않으면 실패 원인을 잘못 진단한다.",
            },
            {
              term: "Sim-to-real domain randomization",
              description: "무작위화 범위를 넓히면 실제 환경 변화에 덜 취약해진다.",
              example: "색상·질감·조명·camera를 episode마다 무작위화한다.",
              boundary: "무작위화 범위가 실제 변화 폭보다 좁으면 gap이 남는다.",
            },
          ]}
        />

        <RandomizationCoverageViz />

        <ProgressiveDetail
          title="데이터를 늘렸는데도 실패가 남는 두 사례"
          preview="Scaling은 compositional gap을 줄이는 데는 잘 듣지만 새 축 자체를 만들어 주지는 않는다."
        >
          <p>
            Open X-Embodiment 규모로 학습해도 평가 robot이 gripper 형태가 아예 다르면 이는
            embodiment라는 새 축의 OOD이지 조합 부족이 아니다. 마찬가지로 domain randomization
            범위를 색상·조명까지만 넓히고 표면 마찰이나 조명 반사처럼 다른 물리량을 무작위화하지
            않으면, 그 축에서는 randomization을 하지 않은 것과 같은 결과가 나온다.
          </p>
          <p>
            그래서 release 전에는 어떤 축을 무작위화했고 어떤 축은 그대로 두었는지, 그리고 평가
            상황이 그중 어느 축을 건드리는지 함께 기록해야 실패를 정확히 진단할 수 있다.
          </p>
        </ProgressiveDetail>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            다음 글에서는 이 generalization 축들이 navigation이라는 구체적 task에서 waypoint,
            trajectory memory, process·outcome reward로 어떻게 나타나는지를 본다.{" "}
            <Link to="/cs/ai/vision-language-navigation">Vision-Language Navigation</Link>에서 이어진다.
          </p>
        </div>
      </section>
      <EmbodiedVisionMapReturn
        title="Behavior cloning은 시연 분포 안의 행동을 배우지만, 정책이 만든 새 상태까지 자동으로 덮지는 않는다."
        detail="학습 손실·조합 일반화·OOD·sim-to-real은 서로 다른 실패 축이다. 다음 글은 이 축들이 실제 이동 과제의 경유점·기억·보상으로 어떻게 나타나는지 본다."
        nextHref="/cs/ai/vision-language-navigation"
        nextLabel="언어 지시로 이동하기"
      />
    </div>
  );
}
