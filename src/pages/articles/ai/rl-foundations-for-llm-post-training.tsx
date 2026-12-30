import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import { LlmTrainingLocator, LlmTrainingMapReturn } from "./shared/LlmTrainingLocator";
import RlFoundationsForLlmPostTrainingViz from "./rl-foundations-for-llm-post-training/viz/RlFoundationsForLlmPostTrainingViz";
import OnOffPolicyDataViz from "./rl-foundations-for-llm-post-training/viz/OnOffPolicyDataViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RLF_RETURN, RLF_PG, RLF_CREDIT } from "./rl-foundations-for-llm-post-training/viz/section-flows.shorts";

/**
 * Policy Gradient는 Return의 Credit을 Action 확률 변화로 바꿉니다
 *
 * 작성 규칙은 docs/coverage-batch-playbook.md 를 따른다.
 */
export default function RlFoundationsForLlmPostTrainingArticle() {
  return (
    <div id="overview" className="space-y-16">
      <LlmTrainingLocator
        current="rl"
        question="마지막에 받은 보상 +1은 앞선 토큰 선택에 얼마씩 돌아갈까?"
        fixture="보상이 [0, 0, 0, 0, 1]인 5단계에서 할인율을 γ=0.9로 두고 누적 보상 Gₜ를 끝에서부터 계산한다."
        parentHref="/cs/ai/rlhf#ppo"
        parentLabel="PPO가 정책을 갱신하는 단계"
      />
      <section id="problem" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          정책 기울기는 누적 보상에 따라 행동을 선택할 확률을 어떻게 바꿀까?
        </h2>
        <RlFoundationsForLlmPostTrainingViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            LLM을 강화학습(reinforcement learning, RL)으로 post-training한다는 말은 policy가 만든 trajectory에 붙은 reward를 보고, 그 안에서 고른 token들의 확률을 올리거나 내린다는 뜻이다. 그러려면 reward를 어떻게 누적할지(return), 어느 시점의 선택에 얼마를 돌려줄지(credit assignment)부터 정해야 한다.
          </p>
          <p>
            <Link to="/cs/ai/rlhf#ppo">RLHF 의 PPO 절</Link> 은 policy가 직접 만든 response를 reward·KL로 평가해 clipped update를 한다고 설명했다. 다만 그 update가 정확히 무엇을 미분하고, 몇 시점 전 action에 무엇을 돌려주는지는 거기서 다루지 않았다. 여기서는 그 안쪽을 이루는 RL 이론의 최소 부품 네 가지를 채운다.
          </p>
          <p>
            먼저 reward를 누적하는 방법인 return을 정의하고, 그 return을 만든 데이터가 현재 policy의 것인지(on/off-policy)를 나눈다.
          </p>
          <p>
            이어서 policy gradient theorem으로 return을 policy parameter의 변화로 바꾸는 식을 얻고, 마지막에는 그 변화량을 trajectory의 어느 action에 돌릴지(credit assignment)에 어떤 한계가 있는지 본다.
          </p>
        </div>
        <ContentBoundary article="rl-foundations-for-llm-post-training" />
      </section>

      <section id="return" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          누적 보상은 지금부터 받을 보상을 할인해 더한 값이다
        </h2>
        <ShortExplainer spec={RLF_RETURN} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            강화학습은 agent가 state에서 action을 고르고, reward를 받아 다음 state로 넘어가는 상호작용을 trajectory 길이만큼 되풀이하는 문제다. Return은 어느 시점 t 이후에 받을 reward 전부를 감가율 γ(0 이상 1 미만)로 할인해 숫자 하나로 누적한 값이며, policy가 최대화하려는 목표가 바로 이 return의 기댓값이다.
          </p>
          <p>
            3-step trajectory의 reward가 r1=1, r2=0, r3=2이고 γ=0.9라면, t=3부터 거꾸로 G3=2, G2=0+0.9×2=1.8, G1=1+0.9×1.8=2.62가 나온다. 감가율이 1에 가까울수록 먼 미래의 reward도 지금 action의 return에 크게 반영된다.
          </p>
          <p>
            LLM post-training에서 trajectory는 흔히 response 하나의 token 나열이다. action은 token 선택 하나하나이고, reward는 <Link to="/cs/ai/reward-design-for-verifiable-rl#rlvr">
            verifier 나 reward model
          </Link> 이 매기는 점수다. Return은 그 reward를 token 단위 action에 되돌리는 첫걸음일 뿐이라서, 어떻게 분배할지는 아직 정해지지 않는다.
          </p>
        </div>
        <TermBreakdown
          title="Trajectory를 이루는 최소 어휘"
          items={[
            { term: "Reinforcement Learning (RL)", description: "Agent가 state·action·reward 상호작용을 반복하면서 return을 최대화하는 policy를 찾는 학습 방식이다.", example: "LLM이 token을 골라(action) verifier 점수(reward)를 받는 과정", boundary: "Reward만 정의했다고 RL이 되지는 않는다. 그 reward를 policy 개선 신호로 바꾸는 update 규칙이 함께 있어야 한다." },
            { term: "Return (G_t)", description: "시점 t 이후에 받을 reward를 감가율 γ로 할인해 누적한 값이다.", example: "r1=1, r2=0, r3=2, γ=0.9 → G1=2.62", boundary: "Return만으로는 policy가 바뀌지 않는다. 다음 절의 policy gradient가 이 값을 gradient 방향으로 바꿔 준다." },
          ]}
        />
      </section>

      <section id="on-vs-off-policy" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          현재 정책으로 얻은 표본만 쓸 때와 다른 정책의 표본까지 쓸 때는 무엇이 다를까?
        </h2>
        <OnOffPolicyDataViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            On-policy learning은 update에 쓰는 trajectory를 지금 update하려는 policy가 직접 만들어야 한다. off-policy learning에서는 과거의 자신이나 별도의 behavior policy가 만든 trajectory를 다시 써도 된다. 환경과 한 번 상호작용한 결과를 몇 번까지 재사용할 수 있는지가 여기서 갈린다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            On-policy 방식은 batch를 한 번 쓰고 나면 policy가 이미 바뀌어 있으므로, 그 batch를 버리고 새로 rollout해야 한다. Trajectory 2,048개를 뽑아 몇 epoch update한 뒤 그대로 버리면, 환경 상호작용 한 번에서 얻는 gradient step이 적어 표본 효율이 낮다.
          </p>
          <p>
            Off-policy 방식은 replay buffer에 과거 trajectory를 최대 100만 개까지 쌓아 두고, 새 상호작용 없이도 거기서 minibatch를 계속 뽑아 update한다. 같은 transition 하나를 수백~수천 번 다시 쓸 수 있으니 환경 상호작용당 update 수가 늘어난다. 대가도 있어서, 데이터를 만든 policy와 지금 policy의 차이가 커질수록 update 방향이 왜곡된다.
          </p>
          <p>
            <Link to="/cs/ai/open-r1#grpo-process">GRPO 의 group sampling</Link>
            은 같은 prompt에서 현재 policy로 completion 여러 개를 한 번에 뽑아 그 그룹 안에서 상대 advantage를 계산한다. 이 completion들은 매 update마다 현재 policy로 새로 뽑히므로 on-policy 쪽에 속한다.
          </p>
        </div>
        <TermBreakdown
          title="On-Policy와 Off-Policy의 자리"
          items={[
            { term: "On-Policy Learning", description: "지금 update하려는 policy가 직접 만든 data만 사용한다.", example: "PPO·GRPO의 매 update 직전 rollout", boundary: "Batch를 한 번 쓰면 버려야 하므로 환경 상호작용당 얻는 update 수가 적다." },
            { term: "Off-Policy Learning", description: "다른 policy(과거 또는 별도)가 만든 data를 재사용한다.", example: "Replay buffer에서 뽑은 과거 transition으로 update", boundary: "데이터를 만든 policy와 현재 policy가 멀어질수록 update가 왜곡될 위험이 커진다." },
          ]}
        />
      </section>

      <section id="policy-gradient" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          정책 기울기 정리는 누적 보상과 행동의 로그 확률 기울기를 연결한다
        </h2>
        <ShortExplainer spec={RLF_PG} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Return의 기댓값을 policy parameter θ로 곧장 미분하려고 하면 막힌다. Trajectory를 만드는 action sampling이 이산적이라 미분 경로가 없기 때문이다. Policy gradient theorem은 이 기댓값의 gradient를 다른 기댓값, 곧 실제로 고른 action의 log-probability 기울기를 return으로 가중한 값의 기댓값으로 바꿔 우회한다.
          </p>
          <p>
            이 기댓값을 Monte Carlo trajectory 표본 하나로 추정해 그대로 update에 쓰는 방법이 REINFORCE다. Trajectory를 뽑아 시점마다 return을 계산하고, 그 return으로 가중한 log-probability gradient를 더해 한 번 update한다.
          </p>
        </div>
        <ExplainedFormula
          question="Return의 기댓값을 policy parameter로 어떻게 미분할까?"
          idea="Action sampling은 미분할 수 없다. 하지만 log 미분 항등식을 쓰면 기댓값의 gradient가 gradient의 기댓값으로 바뀌어, trajectory 표본만으로 추정할 수 있는 모양이 된다."
          formula={String.raw`\nabla_\theta J(\theta)=\mathbb{E}_{\tau\sim\pi_\theta}\left[\sum_{t=0}^{T-1}\nabla_\theta\log\pi_\theta(a_t\mid s_t)\,G_t\right]`}
          annotatedFormula={String.raw`\begin{gathered}\nabla_\theta J(\theta)=\underbrace{\mathbb{E}_{\tau\sim\pi_\theta}}_{\text{현재 policy로 뽑은 trajectory 표본 평균}}\Big[\\[8pt]\sum_{t=0}^{T-1}\underbrace{\nabla_\theta\log\pi_\theta(a_t\mid s_t)}_{\text{고른 action의 log-probability 기울기}}\,\underbrace{G_t}_{\text{그 시점 이후 받은 return}}\Big]\end{gathered}`}
          mobileFormula={String.raw`\begin{gathered}\nabla_\theta J(\theta)\\[8pt]=\underbrace{\mathbb{E}_{\tau\sim\pi_\theta}}_{\substack{\text{현재 policy로 뽑은}\\[2pt]\text{trajectory 표본 평균}}}\Big[\\[8pt]\sum_{t=0}^{T-1}\underbrace{\nabla_\theta\log\pi_\theta(a_t\mid s_t)}_{\substack{\text{고른 action의}\\[2pt]\text{log-probability 기울기}}}\\[8pt]\,\underbrace{G_t}_{\substack{\text{그 시점 이후}\\[2pt]\text{받은 return}}}\Big]\end{gathered}`}
          operations={[
            { expression: String.raw`\nabla_\theta\log\pi_\theta(a_t\mid s_t)`, annotation: ["실제로 고른 action의 확률에 log를 씌워 θ로 미분하면", "그 action을 더 고르거나 덜 고르는 방향 벡터가 된다"] },
            { expression: "G_t", annotation: ["그 시점 이후의 감가 누적 reward가", "위 방향 벡터의 크기(가중치)가 된다"] },
            { expression: String.raw`\mathbb{E}_{\tau\sim\pi_\theta}[\cdot]`, annotation: ["현재 policy로 trajectory를 여러 개 뽑아", "표본 평균으로 기댓값을 근사한다"] },
          ]}
          terms={[
            { symbol: String.raw`\theta`, name: "policy parameter", description: "Policy를 정의하는 neural network 등의 학습 가능한 parameter다." },
            { symbol: String.raw`\pi_\theta(a_t\mid s_t)`, name: "policy", description: "현재 state에서 각 action을 고를 확률을 내놓는 함수다." },
            { symbol: "G_t", name: "return", description: "시점 t 이후에 받은 reward를 감가율로 누적한 값이다." },
            { symbol: String.raw`\tau`, name: "trajectory", description: "한 episode 동안의 state·action·reward 나열이다." },
          ]}
          assumptions={["Trajectory는 지금 미분하려는 policy π_θ가 직접 만든 것이어야 한다(on-policy).", "Reward 함수와 환경 전이는 미분할 수 없어도 되고, policy만 미분 가능하면 된다."]}
          interpretation="이 gradient는 실제로 고른 action의 log-probability를 그 뒤에 받은 return만큼 밀어 올리거나 내린다. Return이 크면 그 action을 더 자주 고르게 되고, 작거나 음수면 덜 고르게 된다. 다만 어느 action이 진짜 원인이었는지는 이 식으로 가려지지 않는다."
        />
        <AlgorithmBlock
          title="REINFORCE 한 step"
          input={["Policy π_θ", "환경(state·reward를 돌려주는 상호작용)"]}
          steps={[
            { code: "τ = (s0,a0,r1,…,s_{T-1},a_{T-1},r_T) ~ π_θ 로 trajectory 하나 생성", note: "지금 update하려는 θ로 직접 뽑아야 on-policy 가정이 성립한다." },
            { code: "for t = T-1 downto 0: G_t ← r_{t+1} + γ·G_{t+1}", note: "trajectory 끝에서부터 거꾸로 계산해 시점마다 return을 얻는다." },
            { code: "θ ← θ + α · Σ_t ∇_θ log π_θ(a_t|s_t) · G_t", note: "시점마다 log-probability gradient를 그 시점의 return으로 가중해 한 번에 update한다." },
          ]}
          output="갱신된 θ — 다음 trajectory도 이 새 θ로 다시 뽑아야 on-policy 가정이 유지된다."
          repeatUntil="policy 성능이 수렴하거나 정해진 episode 예산을 소진할 때까지"
        />
        <div id="paper-policy-gradient" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Sutton, McAllester, Singh, Mansour · Policy Gradient Methods for Reinforcement Learning with Function Approximation"
            citeKey={1}
            href="https://proceedings.neurips.cc/paper/1999/hash/464d828b85b0bed98e80ade0a5c43b0f-Abstract.html"
          >
            1999년 NeurIPS 논문은 value function을 근사하면 action 선택이 불연속이라 수렴을 보장하기 어렵다는 문제에서 출발한다. 그래서 policy를 직접 parameterize하고 기대 reward의 gradient로 update하는 policy gradient theorem을 제시했고, 임의의 미분 가능한 함수 근사기에 대한 첫 수렴 증명을 보였다. 결과는 논문이 다룬 일반 MDP 정식화와 tabular·근사 policy 조건에 한정된다.
          </CitationBlock>
        </div>
      </section>

      <section id="credit-assignment" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          여러 행동이 함께 만든 누적 보상에서 각 행동의 기여도를 어떻게 가릴까?
        </h2>
        <ShortExplainer spec={RLF_CREDIT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            trajectory 끝에서 받은 reward(또는 그것을 누적한 return)는 앞선 action들에 얼마씩 돌아가야 할까? 이 몫을 정하는 일이 credit assignment problem이다. REINFORCE의 return G_t는 시점 거리만 보고 γ의 거듭제곱으로 몫을 줄여 나갈 뿐, 각 action이 결과에 실제로 얼마나 기여했는지는 따로 묻지 않는다.
          </p>
          <p>
            5-step trajectory에서 마지막에만 reward +1을 받고 γ=0.9라면 첫 action의 return은 G1=γ⁴≈0.656이다. 같은 γ를 20-step trajectory에 적용하면 첫 action의 return은 γ¹⁹≈0.135까지 줄어든다.
          </p>
          <p>
            Trajectory가 길수록 앞쪽 action에 남는 신호가 옅어지고, 이것이 long-horizon credit assignment가 어려운 이유다. LLM의 긴 reasoning trace나 여러 단계를 거치는 agent trajectory에서 특히 두드러진다.
          </p>
        </div>
        <TermBreakdown
          title="Credit Assignment의 두 층위"
          items={[
            { term: "Credit Assignment", description: "trajectory 끝의 reward를 앞선 action 각각에 나누는 문제다.", example: "return G_t = γ^(T-t)·r_T처럼 시점 거리만큼 할인해 분배", boundary: "이렇게 나누면 시간 거리만 반영되고, action마다의 실제 인과 기여도는 구분되지 않는다." },
            { term: "Long-Horizon Credit Assignment", description: "Trajectory 길이 T가 커질수록 credit assignment가 더 어려워지는 상황이다.", example: "T=5의 G1≈0.656 대 T=20의 G1≈0.135", boundary: "신호가 옅어질 뿐 아니라 Monte Carlo return 추정의 분산도 함께 커진다." },
          ]}
        />
        <ProgressiveDetail
          title="Credit assignment 문제를 완화할 방법이 있을까?"
          preview="Baseline을 빼서 분산을 줄이거나 중간 reward를 더하는 방법을 흔히 쓴다. 이 글은 return 자체의 한계까지만 보이고, 구체적인 완화 방법은 다음 글에서 다룬다."
        >
          <p>
            Return에서 상태별 baseline(평균적으로 기대되는 return)을 뺀 advantage를 쓰면 분산은 줄어든다. 그래도 어느 action이 원인인지 가리기 어렵다는 문제 자체는 남는다. GRPO의 group 상대 advantage도 이런 baseline 절충의 한 형태다.
          </p>
          <p>
            더 직접적인 완화책은 reward를 마지막에 한 번만 주지 않고 중간 단계마다 주는 것이다. Reward를 sparse하게 줄지 dense하게 줄지, 그 reward가 무엇을 검증하는지는{" "}
            <Link to="/cs/ai/reward-design-for-verifiable-rl#sparse-vs-dense">
              다음 글
            </Link>
            의 주제다.
          </p>
        </ProgressiveDetail>
        <div id="paper-rl-textbook" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Sutton, Barto · Reinforcement Learning: An Introduction (2nd ed.)"
            citeKey={2}
            href="https://mitpress.mit.edu/9780262039246/reinforcement-learning/"
          >
            2018년 개정판은 return·policy gradient·credit assignment를 포함한 RL의 표준 정식화와, REINFORCE를 비롯한 기초 알고리즘을 체계적으로 정리한 교과서다. 여기서 쓴 return·credit assignment 정의는 이 교과서의 일반 정식화를 따르되 예시만 LLM trajectory에 맞게 바꿨다.
          </CitationBlock>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            이 credit assignment 문제 위에는 reward 자체를 무엇으로, 어떻게 설계할지라는 질문이 놓인다. 다음 글인{" "}
            <Link to="/cs/ai/reward-design-for-verifiable-rl#overview">
              Reward 설계: verifiable reward·sparse/dense/process·reward
              hacking·shaping
            </Link>
            에서 이어진다.
          </p>
        </div>
      </section>
      <LlmTrainingMapReturn
        title="Return은 마지막 reward를 시간 거리로 나눌 뿐, 어느 token이 실제 원인이었는지는 가려내지 못한다."
        detail="Policy gradient는 action마다의 log-probability를 Gₜ로 가중한다. Horizon이 길수록 앞쪽 action의 신호가 작아지므로, 다음 글에서는 sparse·dense·process reward가 이 credit 경로를 어떻게 바꾸는지 본다."
        nextHref="/cs/ai/reward-design-for-verifiable-rl"
        nextLabel="검증 가능한 reward와 과정 보상 설계"
      />
    </div>
  );
}
