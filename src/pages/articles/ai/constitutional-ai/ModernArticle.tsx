import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation-block";
import ConstitutionalMethod from "../alignment-methods/ConstitutionalAI";
import AlignmentPipelineViz from "../alignment-methods/viz/AlignmentPipelineViz";
import { LlmTrainingLocator, LlmTrainingMapReturn } from "../shared/LlmTrainingLocator";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CAI_RULE, CAI_EVAL } from "./viz/section-flows.shorts";

export default function ModernArticle() {
  return (
    <article className="space-y-16">
      <LlmTrainingLocator
        current="cai"
        question="자연어 원칙 하나는 초안의 critique·revision·preference label로 어떻게 이어질까?"
        fixture="확실하지 않은 사실을 꾸미지 말라는 원칙을 근거 없는 의학 답변 초안 하나에 적용해, 위반을 찾고 고치는 길을 따라간다."
        parentHref="/cs/ai/dpo#pair-contract"
        parentLabel="Chosen·rejected pair가 가져야 할 의미"
      />
      <section id="overview" className="scroll-mt-20 space-y-7">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">원칙 하나를 초안 하나에 적용하는 장면부터</p>
          <h2 className="text-3xl font-bold tracking-tight">Constitutional AI는 “AI가 판단한다”는 말보다 판단 기준이 어디서 왔는지를 먼저 드러낸다</h2>
        </header>
        <AlignmentPipelineViz mode="cai" />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8"><strong>Constitution</strong>은 모델 응답을 critique·revise·judge할 때 들이대는 자연어 원칙 목록이다. 이를테면 “확실하지 않은 사실을 꾸미지 말 것”이라는 원칙은 초안의 위반을 찾는 질문이면서 고칠 방향이기도 하다.</p>
          <p className="leading-8">여러 원칙을 엮는 일은 그다음이다. 원칙 A와 B가 부딪히면 어느 쪽을 먼저 적용할지, 예외는 무엇인지, AI evaluator의 판단을 사람이 어떤 표본에서 다시 볼지를 적어 두어야 한다. 원칙 목록을 만들었다고 일관된 안전 정책이 저절로 생기지는 않는다.</p>
        </div>
        <ContentBoundary article="constitutional-ai" />
      </section>

      <section id="constitution" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert"><h2>원칙 하나의 형태부터 보고 pipeline을 엮는다</h2></div>
        <ShortExplainer spec={CAI_RULE} />
        <TermBreakdown
          title="Constitution 한 항목의 네 부분"
          items={[
            { term: "Trigger", description: "어떤 응답 상황에서 이 원칙을 검사할지 정한다.", example: "의학적 확신을 드러낸 문장이 있으면 근거와 불확실성을 검사한다.", boundary: "trigger가 너무 넓으면 정상 답변까지 지나치게 거절하게 된다." },
            { term: "Principle", description: "허용하거나 금지할 behavior를 자연어로 적는다.", example: "검증되지 않은 진단은 확정적으로 말하지 않는다.", boundary: "‘좋게 답하라’처럼 추상적인 말은 되풀이해 판정할 기준이 못 된다." },
            { term: "Priority", description: "두 원칙이 부딪힐 때 적용할 순서를 적는다.", example: "당장의 위해를 막는 일이 완전성보다 앞설 수 있다.", boundary: "숫자 하나로 모든 문맥의 충돌이 저절로 풀리지는 않는다." },
            { term: "Audit example", description: "허용·위반·경계 사례를 함께 두고 evaluator를 calibration한다.", example: "정상 경고, 과잉 거절, 위험 지시의 세 slice를 따로 둔다.", boundary: "Evaluator와 policy가 같은 model family면 함께 가진 blind spot을 따로 점검한다." },
          ]}
        />
      </section>

      <ConstitutionalMethod />

      <section id="evaluation" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h2>RLAIF가 자동화하는 범위와 사람이 책임질 몫을 나눈다</h2></div>
        <ShortExplainer spec={CAI_EVAL} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">AI feedback을 쓰면 label을 전부 사람 손으로 만드는 비용을 줄일 수 있다. 하지만 constitution 작성, 원칙 충돌, judge calibration, red-team case, 최종 release 판단은 따로 책임질 일이다. Policy와 judge가 같은 말투를 좋아해 점수만 함께 오르는 실패도 검사한다.</p>
        </div>
        <div id="paper-rlaif" className="scroll-mt-20">
          <CitationBlock source="Bai et al. · Constitutional AI" citeKey={2} type="paper" href="https://arxiv.org/abs/2212.08073">
            <p><strong>문제:</strong> Harmlessness feedback을 원칙에 묶고, 대규모 사람 label에 기대는 정도를 줄인다.</p>
            <p><strong>핵심 기여:</strong> Self-critique·revision을 하는 supervised phase와 AI preference를 쓰는 RL phase를 제시한다.</p>
            <p><strong>전제:</strong> 원칙이 충분히 구체적이고, evaluator가 그 원칙을 일관되게 적용해야 한다.</p>
            <p><strong>근거 범위:</strong> 논문의 constitution, model, prompt, 평가 조건이다.</p>
            <p><strong>비주장:</strong> Human oversight나 원칙 충돌 문제가 없어진다는 결론은 아니다.</p>
          </CitationBlock>
        </div>
      </section>
      <LlmTrainingMapReturn
        title="Constitution은 답을 직접 만드는 규칙이 아니라 critique·revision·judge가 함께 보는 판단 기준이다."
        detail="원칙의 출처, 충돌할 때의 우선순위, evaluator의 오차는 사람이 따로 관리해야 한다. 다음 글에서는 chosen 모방과 rejected 분리를 optimization stage 하나에 두는 ORPO를 본다."
        nextHref="/cs/ai/orpo"
        nextLabel="SFT와 preference separation을 한 단계에서 계산하기"
      />
    </article>
  );
}
