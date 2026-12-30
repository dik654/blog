import ShortExplainer from "@/components/viz/ShortExplainer";
import { ENS_PRACTICE } from "./viz/sectionHeads.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import PracticeViz from "./viz/PracticeViz";

export default function Practice() {
  return (
    <section id="practice" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">새 모델은 단독 점수가 아니라 지금 앙상블에 더해 주는 OOF 이득과 운영 비용으로 고른다</h2>
      <ShortExplainer spec={ENS_PRACTICE} />
      <div className="prose max-w-none prose-neutral dark:prose-invert">
        <p>
          가장 재현하기 쉬운 단일 model에서 시작해 후보 하나를 임시로 붙이고, 같은 OOF row에서 loss 차이를 계산한다. 추가 이득이 가장 큰 후보를
          채택하고 같은 일을 되풀이하는 것이 forward selection인데, library가 클 때 실용적이다.
        </p>
        <p>
          같은 model을 여러 번 고르게 두면 고른 횟수가 정수 weight가 된다. 되풀이해 탐색하면 OOF noise에도 맞춰질 수 있으니 ensemble 크기와 stopping
          rule을 제한해야 한다.
        </p>
      </div>

      <ExplainedFormula
        question="지금 앙상블 E에 후보 j를 넣을 실질적인 이유는 어떤 paired quantity로 볼 수 있을까?"
        idea={<>같은 OOF 행에서 지금의 ensemble loss와 후보를 더한 ensemble loss를 빼 개선량을 구하고, 늘어나는 latency·memory와 함께 본다.</>}
        formula={String.raw`\begin{aligned}
          \Delta_j
          &=\widehat R_{\mathrm{OOF}}(E)
            -\widehat R_{\mathrm{OOF}}(E\oplus j) \\
          C_j&=(\Delta p95_j,\Delta M_j,\Delta O_j)
        \end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
          \Delta_j
          &=\underbrace{\widehat R_{\mathrm{OOF}}(E)
            -\widehat R_{\mathrm{OOF}}(E\oplus j)}_{\text{후보를 더해 줄어든 paired OOF loss}} \\
          C_j&=\underbrace{(\Delta p95_j,\Delta M_j,\Delta O_j)}_{\text{추가 latency·memory·운영 비용}}
        \end{aligned}`} mobileFormula={String.raw`\begin{gathered}\Delta_j\\[8pt]=\underbrace{\widehat R_{\mathrm{OOF}}(E) -\widehat R_{\mathrm{OOF}}(E\oplus j)}_{\substack{\text{후보를 더해 줄어든}\\[2pt]\text{paired OOF loss}}}\\[9pt]C_j=\underbrace{(\Delta p95_j,\Delta M_j,\Delta O_j)}_{\text{추가 latency·memory·운영 비용}}\end{gathered}`}
        operations={[
          { expression: String.raw`\widehat R_{\mathrm{OOF}}(E)
            -\widehat R_{\mathrm{OOF}}(E\oplus j)`, annotation: ["같은 OOF row에서 후보를 넣기 전 loss와 넣은 뒤 loss를 뺀다."] },
          { expression: String.raw`(\Delta p95_j,\Delta M_j,\Delta O_j)`, annotation: ["그 품질 이득과 함께 늘어난 p95, memory, 운영 복잡도를 한 묶음으로 견준다."] },
        ]}
        terms={[
          { symbol: "E", name: "current ensemble", description: "이미 채택한 base model과 고정한 결합 규칙." },
          { symbol: "E plus j", name: "candidate extension", description: "후보 j를 같은 결합 규칙으로 임시로 붙인 ensemble." },
          { symbol: "Delta_j", name: "paired marginal gain", description: "같은 OOF row에서 후보를 넣기 전후로 loss가 얼마나 줄었는지 나타낸다." },
          { symbol: "C_j", name: "incremental serving cost", description: "후보 하나가 늘리는 p95 latency·resident memory·운영 복잡도." },
        ]}
        assumptions={[
          "두 ensemble은 같은 OOF manifest·row weight·metric fixture에서 견준다.",
          "gain의 fold·seed·slice 일관성과 최소 실질 개선 δ_min은 미리 정한다.",
          "parallel serving에서는 latency를 단순히 더할 수 없으니 target runtime에서 end-to-end로 잰다.",
        ]}
        interpretation="A의 OOF loss·p95가 .214·8ms이고 C를 더해 .201·15ms가 되면 paired gain은 .013, 추가 p95는 7ms다. hard SLA가 12ms라면 quality가 좋아져도 C는 지금 runtime에서는 빼거나 최적화한 뒤 다시 평가해야 한다. 앙상블은 quality만 매긴 순위표가 아니라 운영의 Pareto 문제다."
      />

      <div className="not-prose my-8"><PracticeViz /></div>

      <div id="paper-ensemble-selection" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">핵심 논문 · Ensemble Selection from Libraries of Models</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          논문이 내놓은 방법은 forward stepwise 추가다. 여러 algorithm과 hyperparameter로 만든 큰 model library에서 validation
          metric을 가장 많이 개선하는 model을 하나씩 넣는데, accuracy·cross entropy·ROC area처럼 목표 metric에 맞춰 고를 수 있다는 점이 핵심이다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          7개 문제와 10개 metric의 실험 결과를 모든 현대 workload의 보장으로 넓혀 읽을 수는 없다. selection set을 다시 써서 생기는 overfit은 별도의 outer
          evidence로 관리한다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://doi.org/10.1145/1015330.1015432" target="_blank" rel="noreferrer">논문 초록과 출판 정보 보기</a>
      </div>

      <div className="prose max-w-none prose-neutral dark:prose-invert">
        <p>
          배포 artifact에는 base model ID, OOF/test prediction checksum, row/class mapping, transform, weight
          또는 meta checkpoint, fold-test aggregation, dependency version을 함께 묶는다.
        </p>
        <p>
          base model 하나가 실패했을 때 요청 전체를 실패시킬지, 줄어든 ensemble로 응답할지도 미리 정한다. quality gain이 반복되지 않거나 운영 비용을
          정당화하지 못하는 마지막 model에서 멈춘다.
        </p>
      </div>
    </section>
  );
}
