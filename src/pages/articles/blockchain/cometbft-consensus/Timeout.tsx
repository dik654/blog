import ExplainedFormula from "@/components/ui/explained-formula";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";
import TimeoutBudgetViz from "./viz/TimeoutBudgetViz";

export default function Timeout({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="timeout" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">Timeout이 정하는 것은 기다림의 상한</h2>
      <TimeoutBudgetViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          Round 0의 proposer A가 늦으면 Propose timeout이 node를 Prevote로 넘긴다. 하지만 timer는 B41을 고르지도 Commit을 만들지도
          않는다. 어느 block에 signed power가 모이는지는 VoteSet이 정한다. Timer에는 H/R/S가 적혀 있어서, 처리할 때 node가 이미 더 앞선
          좌표에 있으면 버린다.
        </p>
      </div>
      <div className="not-prose my-4 flex flex-wrap gap-3">
        <CodeViewButton label="handleTimeout()" onClick={() => onCodeRef("handle-timeout", codeRefs["handle-timeout"])} />
      </div>
      <ExplainedFormula
        question="Round가 거듭될수록 정상 message를 기다릴 예산을 어떻게 늘릴까?"
        idea={<>처음 timeout에 round마다 delta를 더하기만 해도, network delay가 안정된 뒤에는 언젠가 기다리는 시간이 실제 delay를 넘어선다. Base와 delta는 step마다 따로 둔다.</>}
        formula={String.raw`T_s(r)=T_{s,0}+r\,\Delta_s`}
        annotatedFormula={String.raw`T_s(r)=\underbrace{T_{s,0}}_{\text{step의 첫 대기 예산}}+\underbrace{r\,\Delta_s}_{\text{round마다 늘린 예산}}`}
        operations={[
          { expression: String.raw`T_{s,0}`, annotation: ["Propose·Prevote·Precommit마다","따로 둔 round 0의 대기 예산"] },
          { expression: String.raw`r\,\Delta_s`, annotation: ["round가 하나 오를 때마다 Δ_s를 더 기다려","GST 뒤 안정된 delay를 결국 넘고","honest proposer와 vote가 한 round에 모임"] },
        ]}
        terms={[
          { symbol: "s", name: "Consensus step", description: "Propose·Prevote·Precommit 가운데 timer가 걸린 step" },
          { symbol: "r", name: "Round", description: "현재 round 번호" },
          { symbol: "T_{s,0}", name: "Base timeout", description: "Step s에서 처음 잡는 waiting budget" },
          { symbol: String.raw`\Delta_s`, name: "Round delta", description: "Round가 하나 늘 때 더하는 waiting budget" },
        ]}
        assumptions={["Event는 예약한 height·round·step을 처리할 때의 current state와 다시 대조한다.", "Partial synchrony에서 GST 뒤에는 message·processing delay에 상한이 생긴다고 가정한다.", "실제 config 함수와 단위는 배포한 release·configuration에서 확인한다."]}
        interpretation="T가 마침내 안정된 delay보다 커지면 honest proposer와 vote가 같은 round에 모일 기회가 생긴다. 이 식은 liveness를 위한 대기 정책일 뿐, 이것만으로 block safety나 특정 p95 latency가 보장되지는 않는다."
      />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>식의 뜻까지만 확인한다</h3>
        <p>
          Timeout이 짧으면 정상 message까지 늦었다고 보고 round가 자주 바뀌고, 너무 길면 faulty proposer를 오래 기다리게 된다. 배포값을
          고르려면 network delay와 round churn을 재 봐야 하는데, 그 비교와 운영 기준은 실무 글에서 따로 다룬다.
        </p>
      </div>
    </section>
  );
}
