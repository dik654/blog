import FewShot from "./prompt-engineering/FewShot";
import { FewShotContextViz } from "./prompt-engineering/viz/FewShotContextViz";
import {
  PromptRequestPathLocator,
  PromptRequestPathMapReturn,
} from "./shared/PromptRequestPathLocator";

export default function PromptFewShotArticle() {
  return (
    <article className="space-y-14">
      <PromptRequestPathLocator current="few-shot" />
      <section id="overview" data-teach-level="big-picture" className="scroll-mt-20 space-y-4">
        <p className="text-sm font-semibold text-primary">예시 한 개부터</p>
        <h2 className="text-3xl font-bold tracking-tight">
          예시 한 개의 모양에서 고르기·순서·비용으로
        </h2>
        <div className="not-prose my-8"><FewShotContextViz /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8 text-foreground/90">
            prompt에 넣은 예시는 지금 요청 안에서만 작동하는 조건이지, model weight를
            바꾸는 학습 데이터가 아니다. 그래서 예시 한 개의 모양부터 잡아 두고,
            여러 개를 어떻게 고르고 어떤 순서로 놓을지, 요청마다 되풀이되는 문맥
            비용은 얼마인지를 차례로 살펴본다.
          </p>
        </div>
      </section>
      <FewShot />
      <PromptRequestPathMapReturn current="few-shot" />
    </article>
  );
}
