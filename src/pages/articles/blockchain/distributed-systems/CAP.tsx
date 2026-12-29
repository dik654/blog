import ExplainedFormula from "@/components/ui/explained-formula";
import CAPViz from "./viz/CAPViz";

export default function CAP() {
  return (
    <section id="cap" className="scroll-mt-20">
      <header className="space-y-4">
        <p className="text-sm font-bold text-primary">03 · 분할 한계</p>
        <h2 className="text-2xl font-bold">CAP는 통신이 끊겼을 때 두 약속이 충돌하는 이유를 설명한다</h2>
      </header>
      <CAPViz />

      <p className="max-w-3xl text-lg leading-8 text-foreground/90">
          서로 연락할 수 없는 두 복제본 중 한쪽에서 쓰기를 마쳤다. 그 뒤 다른 쪽이 읽기 요청을 받았다면 무엇을 답할 수 있을까? 요청이 오간 순서부터 살펴보자.
        </p>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>CAP에 쓰인 세 단어는 어디까지 보장할까?</h3>
        <p>
          Gilbert와 Lynch의 모델에서 일관성(consistency)은 실제 시간의 선후를 지키며 모든 연산이 복제본 하나에서 한순간에 하나씩 실행된 듯 보이는 선형화 가능성(<strong>linearizability</strong>)을 뜻한다. 가용성(availability)은 정상 노드가 받은 모든 요청에 언젠가 오류가 아닌 응답을 돌려주는 성질이다.
        </p>
        <p>
          분할 내성(partition tolerance)은 노드 집합 사이에서 메시지가 계속 사라지는 실행도 모델에 포함한다는 뜻이다. 별도로 켜는 기능은 아니다.
        </p>
      </div>

      <ExplainedFormula
        question="통신이 끊기면 왜 선형화 가능성과 모든 요청에 대한 응답을 함께 보장할 수 없을까?"
        idea="복제본 사이의 통신이 끊겨 B가 A에서 끝난 쓰기를 알 수 없다고 하자. B가 예전 값을 답하면 최신 값을 읽을 수 있다는 약속을 어긴다. 확인하려고 계속 기다리거나 오류를 돌려주면 응답에 관한 약속을 어긴다."
        formula={String.raw`P \Longrightarrow \neg(C_{lin} \land A_{resp})`}
        mobileFormula={String.raw`P \Longrightarrow \neg(C_{lin} \land A_{resp})`}
        annotatedFormula={String.raw`\underbrace{P}_{\text{복제본 사이 분할}} \Longrightarrow \underbrace{\neg(C_{lin} \land A_{resp})}_{\text{두 약속의 동시 보장 불가}}`}
        operations={[
          { expression: String.raw`P \Longrightarrow`, annotation: ["A와 B 사이에서 메시지가 사라진다.", "A가 x=1을 쓰고 성공 응답까지 보냈다."] },
          { expression: String.raw`\neg(C_{lin} \land A_{resp})`, annotation: ["B가 0을 답하면 선형화 가능성을 어김", "계속 기다리거나 오류를 답하면 가용성을 잃음"] },
        ]}
        terms={[
          { symbol: "P", name: "Partition execution", description: "복제본 집합 사이 메시지 손실이 지속되는 실행" },
          { symbol: "C_{lin}", name: "Linearizability", description: "실제 시간의 선후 관계를 보존하는 단일 연산 순서" },
          { symbol: "A_{resp}", name: "Response availability", description: "고장 나지 않은 노드가 받은 모든 요청에 결국 오류가 아닌 응답을 돌려주는 성질" },
        ]}
        assumptions={[
          "분할 양쪽에 있는 정상 노드가 각각 클라이언트의 요청을 받는다.",
          "일관성과 가용성에는 Gilbert–Lynch 논문의 강한 정의를 적용한다.",
        ]}
        interpretation="메시지가 실제로 끊긴 실행에서는 두 정의를 함께 만족할 수 없다는 뜻이다. 평소에도 늘 일관성과 속도 중 하나를 포기해야 한다고 해석할 수는 없다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>CP와 AP 두 글자로 제품을 분류하기 어려운 이유</h3>
        <p>
          CAP에서 말하는 가용성은 99.99% 같은 운영 서비스 수준 협약(SLA)과 다르며 평소의 지연 시간도 직접 설명하지 않는다. 실제 시스템에서는 키와 연산에 따라 읽기와 쓰기 정책이 다를 수 있고 분할이 끝난 뒤 충돌을 조정할 수도 있다. 다만 앞의 실행에서는 선형화 가능성과 모든 요청에 오류 없이 답한다는 약속을 함께 지킬 수 없다.
        </p>
      </div>

      <aside id="paper-gilbert-lynch-cap" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">원 논문 · CAP의 정의</p>
        <p className="mt-2 text-sm font-semibold">Brewer&apos;s Conjecture and the Feasibility of Consistent, Available, Partition-Tolerant Web Services</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Gilbert와 Lynch는 비동기 네트워크에서 원자적 읽기·쓰기 객체(atomic read/write object), 모든 요청에 대한 응답, 임의의 메시지 손실을 각각 정의하고 세 성질을 함께 만족할 수 없음을 보였다. 이를 모든 종류의 일관성이나 평소의 지연 시간에 관한 결론으로 일반화할 수는 없다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://www.comp.nus.edu.sg/~gilbert/pubs/BrewersConjecture-SigAct.pdf" target="_blank" rel="noreferrer">Gilbert–Lynch 원문 보기</a>
      </aside>
    </section>
  );
}
