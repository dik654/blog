import RLApproach from "./qwen-korean-reasoning-posttraining/RLApproach";
import ContentBoundary from "@/components/articles/content-boundary";
import RLApproachViz from "./qwen-korean-reasoning-posttraining/viz/RLApproachViz";
import { QwenCandidateReturn, QwenPosttrainingLocator } from "./shared/QwenKoreanPathLocator";

export default function QwenKoreanReasoningPosttrainingArticle() {
  return (
    <article className="space-y-12">
      <QwenPosttrainingLocator />
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">규칙으로 고치지 않고 policy를 다시 학습하는 실험</h2>
        <div className="not-prose mb-6">
          <RLApproachViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Qwen의 표면 언어를 규칙으로 고치는 방법이 아니라,
            <strong>한국어 reasoning demonstration과 reward로 policy weight를
            업데이트하는 실험</strong>을 읽는다. SFT warm start, group-relative
            advantage, deterministic checker와 frozen judge의 충돌, reward receipt를
            따로 떼어 놓아야 “한국어가 늘었다”와 “문제 해결 능력이 좋아졌다”가 섞이지 않는다.
          </p>
          <p>
            현상 taxonomy와 가장 작은 개입을 고르는 의사결정은
            <a href="/cs/ai/qwen-korean-consistency"> Qwen 한국어 일관성 글</a>에서
            먼저 확인할 수 있다.
          </p>
          <p>
            여기서도 “9,600원을 세 사람이 나누고 ‘서울’을 중국어로 번역해 달라”는 질문을
            쓴다. 다만 논문 데이터의 실제 한 행은 아니고, SFT와 RL의 역할을 앞 글과
            같은 사례로 설명하려고 만든 독자용 예시다.
          </p>
        </div>
        <ContentBoundary article="qwen-korean-reasoning-posttraining" />
      </section>
      <RLApproach />
      <QwenCandidateReturn kind="정책 재학습" />
    </article>
  );
}
