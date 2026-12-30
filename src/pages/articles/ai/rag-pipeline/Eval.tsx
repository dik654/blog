import ExplainedFormula from "@/components/ui/explained-formula";
import EvalViz from "./viz/EvalViz";
import RecallOrderViz from "./viz/RecallOrderViz";
import CitationLinkViz from "./viz/CitationLinkViz";

export default function Eval() {
  return (
    <section id="evaluation" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">단계별 평가</h2>
      <div className="not-prose my-8"><EvalViz /></div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p><strong>Recall@k</strong>은 필요한 문서 가운데 top-k가 몇 개를 건졌는지를 본다. <strong>NDCG@k</strong>는 관련성이 높은 문서를 앞에 놓았는지를 평가하는데, 높은 순위에 더 큰 가치를 주고 이상적인 순서의 DCG로 나눠 0과 1 사이로 맞춘다. Candidate recall이 낮으면 generation 실험을 멈추고 retrieval부터 고쳐야 한다.</p>
      </div>
      <RecallOrderViz />
      <ExplainedFormula
        question="질문 하나에 정답 문서가 여럿이면 top-k가 얼마나 건졌는지는 어떻게 셈할까?"
        idea={<>정답 문서 집합과 검색된 top-k의 교집합을 전체 정답 수로 나눈다. 하나만 gold로 두면 다른 정답 문서를 false negative로 잘못 셀 수 있다.</>}
        formula={String.raw`\operatorname{Recall@k}(q)=\frac{|R_q\cap C_{q,k}|}{|R_q|}`}
        annotatedFormula={String.raw`\operatorname{Recall@k}(q)=\frac{\underbrace{|R_q\cap C_{q,k}|}_{\text{top-k가 회수한 정답}}}{\underbrace{|R_q|}_{\text{전체 정답 수}}}`} mobileFormula={String.raw`\operatorname{Recall@k}(q)=\frac{\underbrace{|R_q\cap C_{q,k}|}_{\substack{\text{top-k가 회수한}\\[2pt]\text{정답}}}}{\underbrace{|R_q|}_{\text{전체 정답 수}}}`}
        operations={[
          { expression: String.raw`|R_q\cap C_{q,k}|`, annotation: ["정답 문서 집합과 top-k 결과가 겹친 수","예: top-10 안에 정답 3개"] },
          { expression: String.raw`|R_q|`, annotation: ["gold 하나가 아니라 정답 전체 수로 나눔","정답 4개면 3/4 = 0.75, 순서는 무시"] },
        ]}
        terms={[
          { symbol: "R_q", name: "relevant set", description: "질문 q를 뒷받침하는 label 문서 전체다." },
          { symbol: "C_q,k", name: "top-k candidates", description: "Retriever가 k위까지 돌려준 문서 집합이다." },
          { symbol: "|·|", name: "set size", description: "중복을 뺀 원소의 수다." },
        ]}
        assumptions={["Relevance label과 retrieval corpus는 같은 revision이다.", "query마다 positive 여러 개를 보존하며, ACL 밖의 문서는 정답 집합에서도 뺀다.", "Recall은 순서나 문서 내용이 충분한지를 직접 평가하지 않는다."]}
        interpretation="정답 문서가 4개인데 top-10에 3개가 있으면 Recall@10은 0.75다. 그 3개가 맨 앞에 몰려 있든 뒤에 있든 값이 같으니 순서는 NDCG로 따로 본다."
      />
      <div id="reading-ndcg" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">평가 논문 · Cumulated Gain-based Evaluation</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Järvelin과 Kekäläinen은 relevant냐 아니냐의 이분법을 넘어, graded relevance와 결과 순위를 함께 반영하는 cumulative gain 계열을 제안했다. NDCG는 ideal ordering으로 나눠 query마다의 scale을 맞추지만, label이 빠짐없는지나 사용자 행동, online utility까지 저절로 보장하지는 않는다.
          </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://doi.org/10.1145/582415.582418" target="_blank" rel="noreferrer">Gain·discount·normalization의 원 연구 보기</a>
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
            context 단계에서는 answer-span coverage와 불필요한 문맥의 비율을 재야 한다. answer 단계에서는 정확성, 근거 일치(faithfulness), no-answer 거절을 따로 본다. citation에서 따질 것은 링크가 달렸느냐가 아니라, 인용한 source가 그 주장을 실제로 지지하는지, 필요한 주장에 인용이 빠지지 않았는지다.
          </p>
      </div>
      <CitationLinkViz />
      <ExplainedFormula
        question="인용이 많은 것과, 인용이 정확하고 빠짐없는 것은 어떻게 가를까?"
        idea={<>답을 검증할 수 있는 atomic claim으로 쪼개고 citation마다 support를 판정한다. precision은 붙인 인용 가운데 맞는 비율이고, recall은 근거가 필요한 주장 가운데 올바른 인용이 달린 비율이다.</>}
        formula={String.raw`\begin{aligned}
P_{\mathrm{cite}}&=\frac{|E_{\mathrm{valid}}|}{|E_{\mathrm{all}}|}\\
R_{\mathrm{cite}}&=\frac{|U_{\mathrm{supported}}|}{|U_{\mathrm{verifiable}}|}
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
P_{\mathrm{cite}}&=\frac{\underbrace{|E_{\mathrm{valid}}|}_{\text{주장을 지지한 인용}}}{\underbrace{|E_{\mathrm{all}}|}_{\text{붙인 인용 전체}}}\\
R_{\mathrm{cite}}&=\frac{\underbrace{|U_{\mathrm{supported}}|}_{\text{인용이 맞게 붙은 주장}}}{\underbrace{|U_{\mathrm{verifiable}}|}_{\text{근거가 필요한 주장}}}
\end{aligned}`}
        operations={[
          { expression: String.raw`\frac{|E_{\mathrm{valid}}|}{|E_{\mathrm{all}}|}`, annotation: ["붙인 인용 중 실제로 주장을 지지한 비율","인용 5개 중 4개가 지지하면 0.8"] },
          { expression: String.raw`\frac{|U_{\mathrm{supported}}|}{|U_{\mathrm{verifiable}}|}`, annotation: ["근거가 필요한 주장 중 올바른 인용이","연결된 비율, 6개 중 3개면 0.5","precision이 높아도 빠진 근거를 드러냄"] },
        ]}
        terms={[
          { symbol: "E_all", name: "all citation links", description: "답이 주장에 달아 놓은 citation 전체다." },
          { symbol: "E_valid", name: "valid support links", description: "source가 그 주장을 실제로 뒷받침하고 revision과 ACL도 유효한 citation이다." },
          { symbol: "U_verifiable", name: "verifiable claims", description: "외부 근거가 필요한 atomic claim의 집합이다." },
          { symbol: "U_supported", name: "supported claims", description: "올바른 citation이 하나 이상 달린 claim이다." },
        ]}
        assumptions={["claim을 나누는 법과 entailment rubric을 미리 고정하고 human audit 표본을 둔다.", "같은 틀린 citation을 여러 번 달아도 valid support가 되지 않는다.", "citation precision·recall이 답의 전체 유용성·문체·안전성을 대신하지는 않는다."]}
        interpretation="인용 5개 가운데 4개가 주장을 지지하면 precision은 0.8이다. 근거가 필요한 주장 6개 가운데 3개에만 올바른 인용이 달렸다면 recall은 0.5라서, 인용은 대체로 맞지만 많이 빠진 답이다."
      />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          평가셋에는 단순한 질문만이 아니라 근거 여러 개를 이어야 하는 질문과 정답이 없는 질문을 넣고, 낡았거나 서로 충돌하는 출처, ACL 위반, prompt injection 사례도 함께 담는다.
        </p>
        <p>
          LLM-as-judge는 빠르지만 judge·prompt·순서에 민감하다. 그래서 ID와 span을 직접 검사하는 절차와, 사람이 답을 모른 채 확인하는 표본 감사를 함께 둔다. source, parser, embedding, index, retriever, prompt, model의 version을 trace에 남겨야 회귀가 어느 단계에서 시작됐는지 찾는다.
        </p>
      </div>
      <div id="reading-ragas" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">평가 논문 · Ragas</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Ragas는 RAG를 retrieval context와 LLM generation으로 나누고, ground-truth annotation에만 기대지 않는 자동 평가 metric 묶음을 제안했다. 핵심은 여러 failure dimension을 떼어 놓은 데 있다. 다만 reference-free evaluator가 사람의 판정과 늘 일치한다거나 security·ACL·latency를 대신한다는 뜻은 아니다.
          </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://arxiv.org/abs/2309.15217" target="_blank" rel="noreferrer">Metric 설계와 평가 범위 보기</a>
      </div>
    </section>
  );
}
