import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation-block";
import DPOObjective from "../alignment-methods/DPO";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LlmTrainingLocator, LlmTrainingMapReturn } from "../shared/LlmTrainingLocator";
import LogRatioMarginViz from "./viz/LogRatioMarginViz";
import { EVALUATION_HEAD_SHORT, OVERVIEW_HEAD_SHORT, PAIR_CONTRACT_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function ModernArticle() {
  return (
    <article className="space-y-16">
      <LlmTrainingLocator
        current="dpo"
        question="같은 질문의 chosen·rejected 두 응답은 어떻게 policy의 직접 학습 신호가 될까?"
        fixture="같은 prompt에 답한 A·B 중 A가 chosen인 한 pair에서 policy와 reference의 네 log-probability를 비교한다."
        parentHref="/cs/ai/reward-design-for-verifiable-rl#names"
        parentLabel="선호·정답·검증 점수를 구분하는 자리"
      />
      <section id="overview" className="scroll-mt-20 space-y-7">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">Direct Preference Optimization(DPO)은 하나의 prompt와 두 response에서 시작한다</p>
          <h2 className="text-3xl font-bold tracking-tight">DPO는 pair의 선호를 policy log-ratio로 옮긴다</h2>
        </header>
        <ShortExplainer spec={OVERVIEW_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            먼저 <strong>pairwise preference</strong>부터 고정한다. 같은 prompt에 답 A와 답 B를 보여 주고, 평가자가 더 낫다고 고른 답을 <strong className="whitespace-nowrap">선택 답(chosen)</strong>, 나머지 답을 <strong className="whitespace-nowrap">비선택 답(rejected)</strong>이라 부른다. 이 label은 chosen이 절대적으로 옳다는 증명이라기보다 “이 비교에서는 A를 더 선호했다”는 관측이다.
          </p>
          <p className="leading-8">
            DPO는 이 pair를 별도 scalar reward model에 먼저 압축하지 않는다. Trainable policy가 chosen과 rejected에 주는 확률을 고정된 <strong>reference policy</strong>와 각각 비교하고, chosen 쪽의 상대 상승분이 rejected보다 커지도록 학습한다. <Link to="/cs/ai/rlhf">RLHF 글</Link>의 online rollout·reward model·PPO와 갈리는 지점이 여기다.
          </p>
        </div>
        <ContentBoundary article="dpo" />
      </section>

      <section id="pair-contract" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h2>Pair를 loss에 넣기 전에 네 항목을 한 줄씩 검사한다</h2>
        </div>
        <ShortExplainer spec={PAIR_CONTRACT_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            긴 tuple을 한 문장에 나열하지 않고, 각 항목이 무엇을 소유하고 무엇을 보장하지 않는지 나누어 본다.
          </p>
        </div>
        <TermBreakdown
          title="DPO example의 형태"
          items={[
            { term: "Prompt · x", description: "Chosen과 rejected가 공유하는 질문·대화 prefix이다.", example: "동일한 system prompt와 chat template까지 같은 pair여야 한다.", boundary: "서로 다른 질문의 두 답을 비교 pair로 만들지 않는다." },
            { term: "Chosen · y⁺", description: "Evaluator가 이 pair에서 더 낫다고 고른 response이다.", example: "근거를 밝히고 불확실성을 표시한 답 A가 chosen이 될 수 있다.", boundary: "Chosen label은 모든 평가 축에서 완전한 정답이라는 뜻이 아니다." },
            { term: "Rejected · y⁻", description: "같은 prompt에서 상대적으로 덜 선호된 response이다.", example: "그럴듯한 사실을 꾸며 낸 답 B가 rejected가 될 수 있다.", boundary: "나쁜 답만 모으면 쉬운 shortcut을 배우므로 난이도와 길이를 점검한다." },
            { term: "Reference · πref", description: "현재 policy가 어느 방향으로 얼마나 이동했는지 재는 고정 checkpoint이다.", example: "보통 같은 tokenizer·template을 쓰는 SFT checkpoint이다.", boundary: "Reference에 가깝다는 사실이 안전성이나 사실성을 보장하지는 않는다." },
          ]}
        />
        <LogRatioMarginViz />
      </section>

      <DPOObjective />

      <section id="evaluation" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h2>마지막에는 pair accuracy 대신 배포 behavior를 다시 본다</h2>
        </div>
        <ShortExplainer spec={EVALUATION_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            reference revision·chat template·β·sequence log-prob 집계 방식은 한 실험 기록(receipt)에 남긴다. 그 뒤 평가는 길이·문체
            shortcut, pair 밖 prompt, 사실성, over-refusal, jailbreak, base capability regression을 서로 다른 slice로 나눠
            본다.
          </p>
          <p className="leading-8">
            DPO가 PPO보다 운영하기 단순하다는 말은 online generation cluster와 reward serving이 빠진다는 뜻이다. 그래도 preference data
            수집·정제, reference forward, independent human audit, 실패 시 rollback은 그대로 남는다.
          </p>
        </div>
        <div id="paper-dpo-implementation" className="scroll-mt-20">
          <CitationBlock source="Hugging Face TRL · DPO Trainer" citeKey={2} type="code" href="https://huggingface.co/docs/trl/dpo_trainer">
            <p><strong>문제:</strong> Pairwise objective를 실제 tokenizer·reference·batch 설정으로 옮겨야 한다.</p>
            <p><strong>핵심 기여:</strong> DPO loss와 reference handling을 구현하는 공개 trainer interface이다.</p>
            <p><strong>전제:</strong> 사용한 TRL revision, loss variant, chat template, data formatting을 고정한다.</p>
            <p><strong>근거 범위:</strong> 구현 선택과 configuration surface를 확인하는 근거이다.</p>
            <p><strong>비주장:</strong> 특정 default가 모든 model과 dataset에서 최적이라는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
      </section>
      <LlmTrainingMapReturn
        title="DPO는 chosen·rejected의 절대 점수보다 reference 대비 상대 log-ratio 차이를 직접 키운다."
        detail="별도 reward model과 online rollout은 빠지지만 pair label의 오류와 support 밖 행동은 그대로 남는다. 다음 글에서는 사람이 모든 pair를 만들지 않고 자연어 원칙으로 critique·revision·preference를 만드는 경로를 본다."
        nextHref="/cs/ai/constitutional-ai"
        nextLabel="자연어 원칙이 critique와 선호 신호가 되는 과정"
      />
    </article>
  );
}
