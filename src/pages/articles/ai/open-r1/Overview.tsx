import ContentBoundary from "@/components/articles/content-boundary";
import { Link } from "react-router-dom";
import ReproductionScopeViz from "./viz/ReproductionScopeViz";

export default function Overview() {
  return (
    <section id="overview" data-teach-level="big-picture" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        Open-R1은 weight보다 공개된 학습 과정을 다시 짠다
      </h2>

      <ReproductionScopeViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          DeepSeek-R1은 weight와 technical report를 공개했지만 원 training data와 전체 code, 모든 hyperparameter는 빠져 있어, 완전한 재현 package와는 거리가 있다.
        </p>
        <p className="leading-8">
          Hugging Face의 Open-R1은 그 빈칸을 synthetic data generation, SFT, GRPO, LightEval 기반 평가로 다시 채운다. 목표는 특정 checkpoint를 베끼는 데 있지 않고, 실험 조건을 바꿔도 결과를 다시 검증할 수 있게 만드는 데 있다.
        </p>
        <p className="leading-8">
          여기서 <strong>checkpoint</strong>는 특정 시점의 model parameter와 tokenizer, config를 묶은 저장본이다. <strong>Recipe</strong>는 그 저장본을 만든 data, code, sampling, training, evaluation 절차다.
        </p>
        <p className="leading-8">
          checkpoint가 같고 score가 비슷하다고 원래 recipe까지 재현한 것은 아니다. 거꾸로 weight가 똑같지 않더라도 공개 조건에서 같은 학습 현상과 성능 범위를 되풀이했다면 recipe의 일부는 재현한 셈이다.
        </p>
        <p className="leading-8">
          “R1을 재현했다”는 말만으로는 부족하다. Teacher trace를 작은 model에 SFT한 distillation과, cold-start 없이 base model에 RL을 적용한 R1-Zero-like 경로는 서로 다른 claim이다.
        </p>
        <p className="leading-8">
          여러 단계를 이어 붙인 최종 R1 recipe는 또 다른 항목이다. Open-R1 저장소가 distillation, pure RL, multi-stage를 서로 다른 목표로 나누는 까닭이다.
        </p>
      </div>

      <div
        id="paper-deepseek-r1"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">
          핵심 논문 · DeepSeek-R1 Technical Report
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          논문은 SFT 없이 base model에 RL을 적용한 R1-Zero 경로와, cold-start data에 여러 RL stage를 결합한 R1 경로를 구분한다. 큰 model의 reasoning trace를 작은 dense model로 옮기는 distillation 경로도 따로 내놓는다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          공개 benchmark와 checkpoint는 이 세 경로가 가능하다는 것을 보여 주지만, 원 training data와 implementation detail 전부가 거기에 들어 있지는 않다.
        </p>
        <a
          className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
          href="https://arxiv.org/abs/2501.12948"
          target="_blank"
          rel="noreferrer"
        >
          논문의 세 training 경로와 실험 범위 보기
        </a>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>이 글이 답하려는 질문</h3>
        <p className="leading-8">
          이 글은 “GRPO를 쓰면 reasoning이 생긴다”는 결과 요약에서 멈추지 않는다. 어떤 checkpoint가 completion을 만들고, verifier가 무엇에 보상하며, 그 data가 어느 update에 들어가는지를 따라간다.
        </p>
        <p className="leading-8">
          Preference alignment의 일반적인 feedback과 policy 경계는{" "}
          <Link to="/cs/ai/rlhf">RLHF 정본 글</Link>에서 먼저 볼 수 있다. 여기서는 정답을 자동으로 확인할 수 있는 RLVR(Reinforcement Learning with Verifiable Rewards)와 Open-R1의 재현 계약에 집중한다.
        </p>

        <h3>Distillation과 on-policy RL은 data가 생기는 시점부터 다르다</h3>
        <p className="leading-8">
          Distillation SFT에서는 teacher가 만든 trace dataset을 고정해 두고 student가 그 token sequence를 흉내 낸다. On-policy RL은 다르다. 지금의 student policy가 completion을 만들고, verifier의 reward가 바로 다음 update의 신호가 된다.
        </p>
        <p className="leading-8">
          Policy가 달라지면 rollout distribution도 함께 바뀌므로, 고정한 dataset을 학습할 때보다 sampler, trainer, verifier의 version을 맞추는 일이 더 중요하다.
        </p>

        <h3>결과는 model 하나가 아니라 recipe ledger로 남긴다</h3>
        <p className="leading-8">
          Base checkpoint와 dataset revision만 저장해서는 모자란다. Chat template, rollout engine, reward code, optimizer config, evaluation protocol을 같은 ledger에 함께 남긴다.
        </p>
        <p className="leading-8">
          이제 SFT의 token supervision에서 출발해 GRPO objective, verifier의 맹점, synthetic data lineage, sampling evaluation의 순서로 내려간다.
        </p>
      </div>
      <ContentBoundary article="open-r1" />
    </section>
  );
}
