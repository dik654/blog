import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FeedbackContractViz from "./viz/FeedbackContractViz";
import { OVERVIEW_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        어떤 피드백을 받느냐에 따라 학습 방법이 달라진다
      </h2>
      <ShortExplainer spec={OVERVIEW_HEAD_SHORT} />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="text-lg leading-8">
          같은 질문에 사실을 차근차근 설명한 답과 그럴듯하게 꾸며 낸 답이 모두 나올 수 있다. 다음 토큰이 나올 확률만으로는 제품이 어느 답을 내놓아야 할지 정하기 어렵다.
        </p>
        <p className="text-lg leading-8">
          사전 학습으로 글의 분포를 익혀도 사용자의 의도와 사실성, 유용성, 안전성 사이에서 무엇을 우선할지는 정해지지 않는다. 사후 학습에서는 사람이 직접 보고 판단할 수 있는 행동으로 목표를 구체화한다. 그 판단을 기록해 모델의 응답 방식을 바꾼다.
        </p>
        <p className="leading-7">
          여기서 <strong>정책(policy)</strong>은 질문과 지금까지 생성한 토큰을 보고 다음 토큰의 확률을 내는 언어 모델이다. 지도 미세 조정(SFT)에서는 사람이 쓰거나 고른 모범 답안의 토큰이 나올 확률을 높인다. 선호도 최적화에서는 여러 응답 가운데 어느 쪽을 더 좋게 평가했는지 학습에 반영할 수 있다.
        </p>
        <p className="leading-7">
          RLHF와 DPO를 비교할 때 세 가지를 묻는다. 어떤 평가를 모았는가? 그 평가로 손실을 어떻게 계산하는가? 학습 중에 새 응답을 생성하는가?
        </p>
        <p>
          <a href="https://arxiv.org/abs/2203.02155" target="_blank" rel="noreferrer">InstructGPT</a>에서는 사람이 보여 준 답으로 SFT를 진행하고, 응답에 매긴 순위로 보상 모델을 학습했다. 그런 다음 PPO로 현재 정책을 갱신했다.
        </p>
        <p>
          DPO와 ORPO, KTO는 미리 수집한 평가 자료를 이용해 선호를 학습하는 목적 함수를 제시했다. <Link to="/cs/ai/constitutional-ai#constitutional-ai">Constitutional AI</Link>에서는 자연어로 원칙을 적고 AI가 응답을 비평하게 해 판단 기준을 드러냈다.
        </p>
        <p>
          각 방법이 바꾸는 단계가 다르다. 자료를 어떤 형식으로 모으는지, 점수는 누가 매기는지, 학습 중에 응답을 새로 뽑는지, 결과는 어떻게 평가하는지 비교한다.
        </p>
        <p>
          사람 labeler 대신 AI judge가 같은 판단을 내리면 이 pipeline은 RLAIF(Reinforcement Learning from AI Feedback)라고 부르는
          변형이 된다. Reward model 학습과 PPO update 구조는 그대로 두고 preference label의 출처만 사람에서 AI로 바꾼 것이다. label 품질이
          judge model과 constitution 자체의 신뢰도에 종속되는 이유다.
        </p>
      </div>

      <FeedbackContractViz />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>피드백으로 목표 달성 여부를 어디까지 가늠할 수 있을까?</h3>
        <p>
          응답을 짝지어 비교할 때는 “A가 B보다 낫다”는 판단을 기록한다. 이진 평가에서는 각 응답을 승인했는지 기록한다. 원칙을 문서로 정해 두어도 원칙끼리 충돌할 때의 우선순위와 평가자의 해석이 판단에 영향을 준다.
        </p>
        <p>
          모델이 배우는 신호는 이런 절차로 관측한 값이다. 그 값으로 사람의 가치관 전체를 나타내기는 어렵다. 학습 손실이 줄었을 때 실제로 응답이 사람의 의도에 더 잘 맞는지는 따로 확인한다.
        </p>
        <p>
          held-out preference win rate 하나로 끝내지 않고 base capability regression, 사실성, over-refusal, calibration과
          adversarial prompt를 각각 측정한다. 특히 model judge를 쓴다면 policy와 judge가 같은 style shortcut을 공유할 수 있으므로 blind
          pairwise human audit을 독립된 evaluation layer로 남겨야 한다.
        </p>
      </div>

      <div
        id="paper-instructgpt"
        className="not-prose mt-8 scroll-mt-24 border-l border-border/80 pl-4"
      >
        <p className="text-xs font-bold text-primary">논문 해설 · InstructGPT</p>
        <h3 className="mt-2 text-base font-bold text-foreground">
          세 종류의 데이터를 한 학습 과정으로 잇는다
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          연구진은 평가자가 쓴 예시로 SFT를 진행했다. 같은 질문에 나온 여러 답의 순위로 보상 모델을 학습한 뒤, 모델이 준 점수와 KL 벌점을 함께 써서 PPO로 정책을 갱신했다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          이 결과는 논문에서 사용한 모델과 평가자 집단, 평가 방식에서 얻었다. 선호도가 사람의 가치관 전체를 측정한다거나 정책을 갱신하는 방법이 PPO 하나뿐이라고 볼 수 없다.
        </p>
      </div>

      <div
        id="paper-rlaif"
        className="not-prose mt-8 scroll-mt-24 border-l border-border/80 pl-4"
      >
        <p className="text-xs font-bold text-primary">논문 해설 · RLAIF</p>
        <h3 className="mt-2 text-base font-bold text-foreground">
          RLAIF에서는 보상 모델에 쓸 라벨을 AI가 붙인다
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Lee et al.(2023)은 사람 preference label 대신 off-the-shelf LLM이 같은 pairwise 질문에 답하게 했다. 이렇게 학습한 reward
          model도 사람 feedback 기준과 비슷한 win rate를 얻었다고 보고했다. 관측 조건은 논문이 실험한 model·prompt·태스크까지다. 그 밖으로 모든
          judge model이 사람 labeler를 대체할 수 있다고 읽으면 어긋난다.
        </p>
      </div>
    </section>
  );
}
