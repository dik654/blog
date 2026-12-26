import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PR_COT_SHORT } from "../prompt-reasoning/viz/cot.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import VoteTallyViz from "../prompt-reasoning/viz/VoteTallyViz";
import FaithfulnessProbeViz from "../prompt-reasoning/viz/FaithfulnessProbeViz";

export default function ChainOfThought() {
  return (
    <>
    <section id="chain-of-thought" data-teach-level="mechanism" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        Chain-of-Thought가 유도하는 중간 reasoning은 정답 증명서가 아니다
      </h2>
      <div className="not-prose my-8"><ShortExplainer spec={PR_COT_SHORT} /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          산술 word problem이나 여러 조건을 엮는 symbolic task는 최종 answer를
          한 번에 내기보다 중간 식과 상태를 순서대로 만들 때 더 잘 풀리기도
          한다. <strong>Chain-of-Thought(CoT) prompting</strong>은 worked
          reasoning demonstration이나 단계별 instruction으로 이런 intermediate
          sequence를 끌어내는 방법이다. 반면 단순 사실 검색에서는 긴 reasoning보다
          source retrieval과 citation 검사가 더 직접적인 verifier일 수 있다.
        </p>
      </div>

      <TermBreakdown
        title="Reasoning에서 먼저 나눌 세 대상"
        description="중간 문장, 최종 답, 외부 판정을 갈라 놓아야 조합할 때 역할이 섞이지 않는다."
        items={[
          {
            term: "Reasoning path",
            description: "문제에서 answer까지 model이 만든 중간 식·상태·자연어 단계다.",
            example: "거리=속력×시간을 고르고 단위를 맞춘 뒤 숫자를 대입하는 풀이 하나가 그 예다.",
            boundary: "읽기 좋은 path라고 해서 실제 내부 causal trace이거나 정답 증명서인 것은 아니다.",
          },
          {
            term: "Answer marginalization",
            description: "여러 path의 문장은 섞지 않고, path마다 뽑은 최종 answer의 빈도를 합치는 추정이다.",
            example: "42가 4표, 40이 2표, 41이 1표면 동률이 없으니 tie rule 없이 최다 득표인 42를 고른다.",
            boundary: "같은 잘못된 전제를 공유하면 agreement가 커도 모두 틀릴 수 있다.",
          },
          {
            term: "External verifier",
            description: "Model의 설명 밖에서 계산·단위·source span·tool permission을 판정하는 절차다.",
            example: "산술은 executable test, 검색은 citation span, action은 runtime authorization으로 확인한다.",
            boundary: "Verifier가 검사하지 않는 사실성·정책 항목까지 저절로 보장되지는 않는다.",
          },
        ]}
      />

      <ContentBoundary article="prompt-reasoning" />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          CoT를 쓸 때는 answer accuracy와 explanation faithfulness를 나눠 봐야
          한다. Model이 출력한 reasoning은 answer와 함께 생성된 자연어 output일 뿐,
          내부 계산의 완전한 causal trace라는 보장이 없다. 그래서 계산은 executable
          code나 unit test로, 검색은 source span으로, 계획은 실제 environment
          observation으로 검증하는 편이 안전하다.
        </p>
        <div id="paper-chain-of-thought" className="not-prose scroll-mt-24">
          <CitationBlock source="Chain-of-Thought Prompting Elicits Reasoning in Large Language Models" citeKey={1} href="https://arxiv.org/abs/2201.11903">
            원 논문은 few-shot worked reasoning이 arithmetic·commonsense·symbolic
            benchmark에서 성능을 높인 결과를 보고했다. 해당 model scale·example·
            task·decoding 조건에서 얻은 empirical result이므로, 모든 task의 일반 법칙이나
            reasoning faithfulness 보장으로 읽을 수는 없다.
          </CitationBlock>
        </div>
      </div>

    </section>

    <section id="self-consistency" data-teach-level="mechanism" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">여러 답을 세어 하나를 고르는 self-consistency</h2>
      <div className="not-prose my-8"><VoteTallyViz /></div>

      <ExplainedFormula
        question="여러 reasoning path가 서로 다른 최종 답을 낼 때 self-consistency는 무엇을 계산할까?"
        idea={<p>
          같은 question에서 K개의 path와 answer를 sampling한 뒤, answer y를 낸 sample 수를 합산해 가장 많이 지지받은 값을 고른다. Reasoning
          문장을 평균내는 것이 아니라 최종 answer에 대해 sample marginalization을 근사하는 것이다.
        </p>}
        formula={String.raw`\hat y=\arg\max_{y}\sum_{k=1}^{K}\mathbf{1}\!\left[a_k=y\right]`}
        annotatedFormula={String.raw`\begin{aligned}
v_k(y)&=\underbrace{\mathbf 1[a_k=y]}_{\text{k번째 answer가 y이면 1}}\\[3pt]
c(y)&=\underbrace{\sum_{k=1}^{K}v_k(y)}_{\text{K개 path의 표를 합산}}\\[3pt]
\hat y&=\underbrace{\arg\max_y c(y)}_{\text{표가 가장 많은 answer 선택}}
\end{aligned}`}
        operations={[
          {
            expression: String.raw`\mathbf 1[a_k=y]`,
            annotation: ["각 path의 answer가", "후보 y와 같은지 0 또는 1로 바꾼다"],
          },
          {
            expression: String.raw`\sum_{k=1}^{K}\mathbf 1[a_k=y]`,
            annotation: ["K개 indicator를 더해", "후보 y의 표 수를 센다"],
          },
          {
            expression: String.raw`\arg\max_y`,
            annotation: ["후보별 표 수를 비교해", "가장 큰 answer를 고른다"],
          },
        ]}
        terms={[
          { symbol: "K", name: "sample count", description: "같은 question에서 서로 다른 decoding path를 만든 횟수다." },
          { symbol: "a_k", name: "sampled answer", description: "k번째 reasoning path에서 뽑은 최종 answer다." },
          { symbol: "\\mathbf{1}[a_k=y]", name: "indicator", description: "k번째 answer가 후보 y와 같으면 1, 아니면 0이다." },
          { symbol: "\\hat y", name: "selected answer", description: "sample frequency가 가장 큰 answer이며 tie rule은 따로 정해야 한다." },
        ]}
        assumptions={[
          "Answer extraction과 equivalence rule을 먼저 고정한다. '42'와 '42.0'을 같은 답으로 볼지 명시해야 한다.",
          "Sampling temperature·top-p·K·model·prompt를 고정하고 token·latency 비용을 함께 기록한다.",
          "Sample이 서로 독립이라거나 다수 answer가 정답이라는 보장이 없으므로 외부 verifier와 abstention 기준을 둔다.",
        ]}
        interpretation="7개 answer가 42, 42, 40, 42, 41, 42, 40이면 frequency가 4인 42를 고른다. 그런데 네 path가 같은 잘못된 premise를 공유할 수 있으므로 agreement는 correctness certificate가 아니다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <div id="paper-self-consistency" className="not-prose scroll-mt-24">
          <CitationBlock source="Self-Consistency Improves Chain of Thought Reasoning" citeKey={2} href="https://arxiv.org/abs/2203.11171">
            Self-consistency는 greedy path 하나 대신 여러 path를 sampling해 answer를
            합치는 decoding 전략이다. 논문의 benchmark 향상은 그 sample 수와
            decoding 조건에 한정되며, K배에 가까운 compute 비용과 correlated error를
            함께 평가해야 한다.
          </CitationBlock>
        </div>
      </div>

    </section>

    <section id="faithfulness" data-teach-level="mechanism" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">설명이 진짜 이유를 말하는지는 따로 잰다</h2>
      <div className="not-prose my-8"><FaithfulnessProbeViz /></div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <div id="paper-cot-faithfulness" className="not-prose scroll-mt-24">
          <CitationBlock source="Language Models Don't Always Say What They Think" citeKey={3} href="https://arxiv.org/abs/2305.04388">
            이 연구는 multiple-choice task에 biasing feature를 넣어 answer가 바뀐
            경우에 CoT가 그 영향을 언급하는지 쟀고, unfaithful explanation 사례를
            보고했다. 모든 CoT가 거짓이라는 결론이 아니라, 자연어 explanation
            하나만으로는 causal faithfulness를 인증할 수 없다는 근거다.
          </CitationBlock>
        </div>
      </div>
    </section>
    </>
  );
}
