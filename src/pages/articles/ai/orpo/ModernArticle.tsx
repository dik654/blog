import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation-block";
import ORPOObjective from "../alignment-methods/ORPO";
import AlignmentPipelineViz from "../alignment-methods/viz/AlignmentPipelineViz";
import { LlmTrainingLocator, LlmTrainingMapReturn } from "../shared/LlmTrainingLocator";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ORPO_PAIR, ORPO_EVAL } from "./viz/section-flows.shorts";

export default function ModernArticle() {
  return (
    <article className="space-y-16">
      <LlmTrainingLocator
        current="orpo"
        question="Chosen을 모방하는 loss와 rejected에서 멀어지는 loss는 한 단계에서 어떻게 합쳐질까?"
        fixture="같은 prompt의 chosen·rejected pair 하나를 두고, chosen NLL과 두 응답의 odds-ratio 항이 각각 어디에 작용하는지 따라간다."
        parentHref="/cs/ai/supervised-fine-tuning#response-loss"
        parentLabel="Chosen response의 token likelihood를 높이는 SFT"
      />
      <section id="overview" className="scroll-mt-20 space-y-7">
        <header className="space-y-3"><p className="text-sm font-semibold text-primary">Chosen을 따라가는 힘과 rejected에서 멀어지는 힘</p><h2 className="text-3xl font-bold tracking-tight">ORPO는 SFT와 preference를 없애지 않고 같은 training stage에서 함께 쓴다</h2></header>
        <AlignmentPipelineViz mode="orpo" />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8"><strong>SFT term</strong>은 chosen response의 token likelihood를 높인다. 그런데 chosen을 모방하기만 해서는 같은 prompt의 rejected response를 명시적으로 낮추지는 않는다. ORPO가 여기에 <strong>odds-ratio preference term</strong>을 더해 두 response의 상대 간격을 벌리는 이유다.</p>
          <p className="leading-8">“Monolithic”은 data 수집과 검증까지 한 덩어리가 된다는 뜻이 아니다. 별도의 reference model 없이 chosen 모방과 pair 분리를 한 optimization stage에 둔다는 뜻이다.</p>
        </div>
        <p className="font-semibold">그림을 보기 전에 세 가지를 예측해 보자.</p>
        <ol className="list-decimal space-y-2 pl-6"><li>Chosen response의 likelihood만 높이면 rejected와의 상대 간격도 반드시 벌어질까?</li><li>ORPO에는 같은 prompt의 chosen·rejected 쌍이 필요할까?</li><li>Reference-free라는 말은 preference pair도 필요 없다는 뜻일까?</li></ol>
        <p>답은 차례로 <strong>아니요, 예, 아니요</strong>이다. ORPO는 chosen 모방 항과 두 응답의 odds 비율 항을 한 단계에서 합치지만, pair의 품질이라는 한계는 그대로 남는다.</p>
        <ContentBoundary article="orpo" />
      </section>

      <section id="pair-contract" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert"><h2>ORPO에도 pair가 필요하다</h2></div>
        <ShortExplainer spec={ORPO_PAIR} />
        <div className="prose prose-neutral max-w-none dark:prose-invert"><p className="leading-8">Reference-free와 pair-free를 혼동하면 안 된다. ORPO의 example 하나에는 같은 prompt의 chosen과 rejected가 모두 들어간다.</p></div>
        <TermBreakdown title="한 stage에서 서로 다른 두 signal"
          items={[
            { term: "Chosen NLL", description: "Chosen response 자체를 잘 생성하도록 token loss를 줄인다.", example: "Domain vocabulary와 답변 형식을 직접 배운다.", boundary: "이것만으로 rejected와의 상대 간격을 따로 만들지는 않는다." },
            { term: "Chosen odds", description: "Chosen sequence probability를 p/(1−p) 꼴의 odds로 읽는다.", example: "Chosen odds가 커지면 preference margin이 늘어난다.", boundary: "긴 sequence의 작은 probability는 log-space에서 안정적으로 다룬다." },
            { term: "Rejected odds", description: "같은 prompt에서 덜 선호된 response의 odds다.", example: "Chosen log-odds에서 rejected log-odds를 뺀다.", boundary: "쉬운 rejected만 두면 length·style shortcut이 생긴다." },
            { term: "λ", description: "Imitation loss와 preference separation의 상대 크기를 정한다.", example: "λ sweep에서 quality·margin·regression을 함께 본다.", boundary: "model 규모와 data가 다른 곳에는 논문의 default를 그대로 쓰지 않는다." },
          ]} />
      </section>

      <ORPOObjective />

      <section id="evaluation" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert"><h2>Reference forward를 아낀 양과 전체 training 비용은 다르다</h2></div>
        <ShortExplainer spec={ORPO_EVAL} />
        <div className="prose prose-neutral max-w-none dark:prose-invert"><p className="leading-8">Reference model forward가 없어져도 학습하는 policy의 optimizer state·activation·checkpointing 비용은 남는다. 그래서 같은 base·pair·token budget에서 peak memory, step time, chosen quality, rejected margin, safety regression을 함께 잰다.</p></div>
        <div id="paper-orpo-implementation" className="scroll-mt-20"><CitationBlock source="Hong et al. · ORPO" citeKey={2} type="paper" href="https://arxiv.org/abs/2403.07691"><p><strong>문제:</strong> SFT 뒤에 reference 기반 preference stage를 따로 돌리는 복잡성을 줄인다.</p><p><strong>핵심 기여:</strong> Chosen NLL과 odds-ratio preference term을 objective 하나에 담는다.</p><p><strong>전제:</strong> 같은 prompt의 chosen·rejected pair가 있고 sequence likelihood를 안정적으로 계산할 수 있어야 한다.</p><p><strong>근거 범위:</strong> 논문이 다룬 model 규모·dataset·benchmark 범위다.</p><p><strong>비주장:</strong> 큰 model이라면 언제나 더 싸거나 낫다는 결론은 아니다.</p></CitationBlock></div>
      </section>
      <LlmTrainingMapReturn
        title="ORPO의 reference-free는 reference model forward가 없다는 뜻이지, preference pair가 없다는 뜻이 아니다."
        detail="Chosen NLL은 모방을 맡고 odds-ratio 항은 pair 분리를 맡는다. 다음 글에서는 같은 prompt의 pair 없이 response 하나의 좋아요·싫어요를 기준점과 비교하는 KTO를 본다."
        nextHref="/cs/ai/kto"
        nextLabel="독립적인 좋아요·싫어요를 utility로 바꾸기"
      />
    </article>
  );
}
