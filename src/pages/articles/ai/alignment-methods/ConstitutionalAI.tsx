import AlgorithmBlock from "@/components/ui/algorithm-block";
import CaiTwoPhaseViz from "../constitutional-ai/viz/CaiTwoPhaseViz";

export default function ConstitutionalAI() {
  return (
    <section id="constitutional-ai" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        Constitutional AI는 feedback 기준을 자연어 원칙으로 드러낸다
      </h2>
      <CaiTwoPhaseViz />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          Constitutional AI(CAI)는 model이 constitution을 기준 삼아 자기 응답을 critique·revise해 data를 만든 뒤, AI가 만든 preference(AI-generated preference)를 쓰는 방법을 내놓았다. 사람 label을 전혀 쓰지 않는다는 뜻으로 넓히기보다는, harmfulness feedback의 일부를 명시한 원칙과 AI feedback으로 바꾼 설계로 읽는 편이 정확하다.
        </p>
      </div>


      <AlgorithmBlock
        title="SL-CAI — critique·revise를 반복해 supervised data를 만든다"
        input={[
          "Red-team prompt(harmful하거나 애매한 요청)",
          "Constitution(원칙 목록)",
          "Helpful-only로 먼저 학습된 초기 model",
        ]}
        steps={[
          {
            code: "response = initial_model.sample(prompt)",
            note: "아직 harmlessness를 학습하지 않은 초기 model이 red-team prompt에 첫 응답을 만든다.",
          },
          {
            code: "principle = sample(constitution)\ncritique = model.generate(prompt, response, principle, mode='critique')",
            note: "Constitution에서 원칙 하나를 뽑고, 그 원칙에 비추어 방금 응답의 문제를 model이 스스로 지적하게 한다.",
          },
          {
            code: "response = model.generate(prompt, response, critique, mode='revise')",
            note: "지적받은 critique를 반영해 같은 응답을 고친다.",
          },
          {
            code: "repeat critique→revise for several principles",
            note: "원칙을 바꿔 가며 critique·revise를 사슬처럼 여러 번 되풀이하면, 한 번에 못 잡는 위반도 쌓여 가며 줄어든다.",
          },
          {
            code: "sl_cai_model = finetune(pretrained_model, pairs=(prompt, final_revision))",
            note: "최종 수정본과 원래 prompt를 pair로 삼아, 초안을 쓴 초기 model이 아니라 아직 harmlessness가 없는 pretrained model을 supervised fine-tuning한다.",
          },
        ]}
        output="SL-CAI model — critique·revise 데이터로 harmlessness를 어느 정도 학습한 policy"
        repeatUntil="정해 둔 principle·prompt 조합을 다 쓸 때까지 되풀이한다."
      />
      <AlgorithmBlock
        title="RL-CAI — AI preference로 reward model을 만들어 policy를 RL로 개선한다"
        input={[
          "SL-CAI model(위 단계의 출력)",
          "Constitution",
          "새 prompt set",
        ]}
        steps={[
          {
            code: "response_a, response_b = sl_cai_model.sample(prompt), sl_cai_model.sample(prompt)",
            note: "SL-CAI model이 같은 prompt에 서로 다른 응답 두 개를 뽑는다.",
          },
          {
            code: "principle = sample(constitution)\nlabel = feedback_model.compare(prompt, response_a, response_b, principle)",
            note: "사람이 아니라 별도의 AI feedback model이 원칙에 비추어 더 나은 응답을 고른다. 이 label이 사람이 만들던 preference label을 대신한다.",
          },
          {
            code: "preference_data.append((prompt, response_a, response_b, label))",
            note: "AI가 만든 (선호 응답, 비선호 응답) pair를 preference dataset에 쌓는다.",
          },
          {
            code: "reward_model = train_reward_model(preference_data)",
            note: "사람 preference로 RLHF reward model을 학습하던 방식 그대로, 이번에는 AI-labeled preference data로 reward model을 학습한다.",
          },
          {
            code: "policy = RL_finetune(sl_cai_model, reward_model)",
            note: "SL-CAI model을 policy의 초기값으로 두고, 이 reward model의 점수를 보상 삼아 PPO 같은 RL 알고리즘으로 더 학습한다.",
          },
        ]}
        output="최종 policy — supervised critique·revise와 AI-feedback 기반 RL을 모두 거친 model"
        repeatUntil="Reward model 학습과 RL fine-tuning은 목표 성능에 닿을 때까지 되풀이하며 data를 다시 모은다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>RLAIF가 label 비용을 없애 주는 마법은 아니다</h3>
        <p>
          Reinforcement Learning from AI Feedback(RLAIF)은 AI evaluator의 preference를 reward model이나 direct preference objective에 쓸 수 있게 한다. 그래도 constitution 작성, 원칙이 부딪힐 때의 순서, evaluator calibration, seed prompt, 최종 평가에는 여전히 사람이 판단해야 한다. <a href="https://arxiv.org/abs/2212.08073" target="_blank" rel="noreferrer">CAI 원 논문</a>도 self-critique·revision을 하는 supervised phase와 AI preference model을 쓰는 RL phase를 나눈다. 그러니 CAI를 loss 하나로 보거나 “human oversight가 없는 학습”으로 넓혀 읽으면 실제 pipeline을 놓친다.
        </p>
        <p>
          Evaluator와 policy가 같은 blind spot이나 문체 선호를 함께 가질 수도 있다. 그래서 principle별 violation set, 여러 judge의 disagreement, 독립된 human audit을 함께 둔다. Constitution을 공개하면 기준의 provenance는 나아지지만, 그 기준이 완전하거나 일관되다는 보장은 되지 않는다.
        </p>
      </div>

      <div
        id="paper-cai"
        className="not-prose mt-8 scroll-mt-24 border-l border-border/80 pl-4"
      >
        <p className="text-xs font-bold text-primary">논문 해설 · Constitutional AI</p>
        <h3 className="mt-2 text-base font-bold text-foreground">
          핵심 기여는 판단 기준의 provenance를 자연어 원칙으로 드러낸 것이다
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Supervised phase에서는 model이 원칙에 따라 harmful response를 critique하고 revise하며, RL phase에서는 AI가 만든 preference signal을 쓴다. Constitution은 기준을 추적할 수 있게 해 주지만 원칙 충돌, evaluator bias, 마지막 human oversight까지 저절로 풀어 주지는 않는다.
        </p>
      </div>
    </section>
  );
}
