import Overview from "./rlhf/Overview";
import RewardModel from "./rlhf/RewardModel";
import PPO from "./rlhf/PPO";
import { LlmTrainingLocator, LlmTrainingMapReturn } from "./shared/LlmTrainingLocator";

export default function RLHFArticle() {
  return (
    <div className="space-y-16">
      <LlmTrainingLocator
        current="rlhf"
        question="한 질문에 답한 두 응답 중 하나를 고르면 보상과 정책이 어떻게 바뀔까?"
        fixture="응답 A와 B를 비교한 결과로 보상 모델이 점수를 매기는 법을 배운다. 이어서 현재 정책이 새로 만든 응답으로 PPO가 정책을 갱신하는 과정을 살핀다."
        parentHref="/cs/ai/supervised-fine-tuning#evaluation"
        parentLabel="모범 응답을 학습한 뒤의 행동 평가"
      />
      <Overview />
      <RewardModel />
      <PPO />
      <LlmTrainingMapReturn
        title="RLHF는 선호 label을 policy에 바로 넣지 않고 reward model과 online rollout을 거쳐 전달한다."
        detail="Reward model은 pairwise feedback을 scalar proxy로 압축하고, PPO는 현재 policy가 만든 response를 그 proxy와 KL 제약으로 갱신한다. 다음 글에서는 마지막 reward가 앞선 token 선택에 돌아가는 수학을 따로 풀어 본다."
        nextHref="/cs/ai/rl-foundations-for-llm-post-training"
        nextLabel="Reward를 token 선택의 gradient로 바꾸기"
      />
    </div>
  );
}
