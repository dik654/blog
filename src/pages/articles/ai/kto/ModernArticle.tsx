import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation-block";
import KTOObjective from "../alignment-methods/KTO";
import AlignmentPipelineViz from "../alignment-methods/viz/AlignmentPipelineViz";
import { LlmTrainingLocator, LlmTrainingMapReturn } from "../shared/LlmTrainingLocator";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { KTO_LOG, KTO_EVAL } from "./viz/section-flows.shorts";

export default function ModernArticle() {
  return (
    <article className="space-y-16">
      <LlmTrainingLocator
        current="kto"
        question="짝이 없는 response별 좋아요·싫어요는 어떻게 policy update가 될까?"
        fixture="노출된 응답 하나에 thumbs-up이나 thumbs-down이 붙은 기록을, policy/reference log-ratio와 KL 기준점의 양쪽에 놓아 본다."
        parentHref="/cs/ai/dpo#pair-contract"
        parentLabel="같은 prompt의 두 응답을 비교하는 DPO"
      />
      <section id="overview" className="scroll-mt-20 space-y-7">
        <header className="space-y-3"><p className="text-sm font-semibold text-primary">한 response에 붙은 좋아요 하나부터</p><h2 className="text-3xl font-bold tracking-tight">KTO는 pair를 억지로 만들지 않고, binary feedback을 기준점의 양쪽에서 배운다</h2></header>
        <AlignmentPipelineViz mode="kto" />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8"><strong>Binary feedback</strong>은 response 하나에 desirable이나 undesirable label을 붙인 기록이다. 같은 prompt의 두 답이 함께 있어야 하는 pairwise preference와는 생김새가 다르다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">KTO는 현재 policy가 reference보다 그 response를 얼마나 더 선호하는지를 log-ratio로 계산한다. 그리고 batch에서 추정한 KL을 <strong>reference point</strong>로 두고, desirable은 그 기준보다 위로, undesirable은 아래로 움직이도록 utility의 방향을 나눈다.</p>
        </div>
        <ContentBoundary article="kto" />
      </section>

      <section id="binary-feedback" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert"><h2>좋아요·싫어요 log가 곧 품질 label은 아니다</h2></div>
        <ShortExplainer spec={KTO_LOG} />
        <TermBreakdown title="Binary log를 학습 data로 바꾸기 전에 분리할 항목"
          items={[
            { term: "Exposure", description: "사용자가 response를 실제로 보았는지 기록한다.", example: "스크롤하기 전에 떠났다면 무응답을 dislike로 바꾸지 않는다.", boundary: "노출되지 않은 example은 선호를 판정한 것이 아니다." },
            { term: "Desirable", description: "사용자가 긍정적으로 평가한 response다.", example: "문제를 해결한 뒤 thumbs-up을 직접 누른 event다.", boundary: "사용자마다 다른 click 성향을 만족도와 같은 것으로 보지 않는다." },
            { term: "Undesirable", description: "명시적으로 부정 평가를 받은 response다.", example: "틀린 명령을 알려 주어 thumbs-down이 붙은 event다.", boundary: "Timeout·network error를 response 품질 label에 섞지 않는다." },
            { term: "Class weight", description: "좋아요와 싫어요의 수가 크게 다를 때 loss에 기여하는 비중을 조절한다.", example: "90:10인 log라면 raw count와 balanced result를 함께 보고한다.", boundary: "가중치를 준다고 label noise나 exposure bias가 고쳐지지는 않는다." },
          ]} />
      </section>

      <KTOObjective />

      <section id="evaluation" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert"><h2>Pair 수집 비용이 줄어도 logging 계약은 더 엄격해진다</h2></div>
        <ShortExplainer spec={KTO_EVAL} />
        <div className="prose prose-neutral max-w-none dark:prose-invert"><p className="leading-8">
            Feedback propensity와 class balance는 user·surface·position별로 기록하고, reference revision과 KL estimate는 time split에서 고정한다. Offline utility가 좋아졌더라도 pairwise human audit, 사실성, over-refusal, capability regression은 별도 holdout에서 다시 확인한다.
          </p></div>
        <div id="paper-kto-implementation" className="scroll-mt-20"><CitationBlock source="Ethayarajh et al. · KTO" citeKey={2} type="paper" href="https://arxiv.org/abs/2402.01306"><p><strong>문제:</strong> 같은 prompt의 pair보다 따로따로 쌓인 like/dislike가 많은 현실의 feedback을 쓴다.</p><p><strong>핵심 기여:</strong> Policy/reference log-ratio를 KL reference point 양쪽의 비대칭 utility로 학습한다.</p><p><strong>전제:</strong> Binary label의 품질, reference policy, 안정적인 KL 추정이 있어야 한다.</p><p><strong>근거 범위:</strong> 논문의 1B–30B model·dataset·class imbalance 조건이다.</p><p><strong>비주장:</strong> Binary feedback이 pairwise preference보다 늘 더 깨끗하거나 낫다는 뜻은 아니다.</p></CitationBlock></div>
      </section>
      <LlmTrainingMapReturn
        title="KTO는 pair 대신 response별 binary label을 쓰지만, 노출·무응답·장애는 품질 label과 갈라 놓아야 한다."
        detail="Desirable과 undesirable은 policy/reference log-ratio를 KL 기준점에서 서로 다른 방향으로 움직인다. 다음 글에서는 생성·검수·학습 결과를 다시 데이터로 되돌리는 순환을 본다."
        nextHref="/cs/ai/synthetic-data-and-data-flywheel"
        nextLabel="생성한 데이터를 검수해 다음 학습으로 되돌리기"
      />
    </article>
  );
}
