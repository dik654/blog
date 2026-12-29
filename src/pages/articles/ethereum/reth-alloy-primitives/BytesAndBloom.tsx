import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefs } from "./codeRefs";
import BloomBitsViz from "./viz/BloomBitsViz";

export default function BytesAndBloom({ onCodeRef }: { onCodeRef: (key: string, ref: CodeRef) => void }) {
  return (
    <section id="bytes-bloom" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">로그를 찾을 때 세 비트가 알려 주는 것</h2>
      <BloomBitsViz />
      <div className="not-prose my-5 flex flex-wrap gap-2">
        <CodeViewButton onClick={() => onCodeRef("bloom-accrue", codeRefs["bloom-accrue"])} />
        <CodeViewButton onClick={() => onCodeRef("bloom-contains", codeRefs["bloom-contains"])} />
      </div>
      <ExplainedFormula
        question="블룸 필터에서 없는 항목을 후보로 볼 확률은 얼마일까?"
        idea="m비트의 필터에 n개 항목을 넣으면서 항목마다 k곳을 표시한다. 한 비트가 아직 0일 확률을 지수식으로 근사하면 조회한 k곳이 모두 1일 확률도 추정할 수 있다. 이더리움 로그 필터의 크기와 위치 수는 정해져 있다. 이 식은 원리를 이해하고 시험 자료를 고를 때 쓴다."
        formula={String.raw`p_{fp}\approx\left(1-e^{-kn/m}\right)^k`}
        mobileFormula={"p_{fp}\\approx\\left(1-e^{-kn/m}\\right)^k"}
        annotatedFormula={String.raw`p_{fp}\approx\left(1-\underbrace{e^{-kn/m}}_{\text{한 비트가 아직 0일 확률}}\right)^{k}`}
        operations={[
          { expression: String.raw`e^{-kn/m}`, annotation: ["n개 항목이 각각 k개 위치를 켠 뒤에도","특정 비트가 0으로 남을 확률의 지수 근사","m=2048, k=3, n=100이 예시"] },
          { expression: String.raw`\left(1-e^{-kn/m}\right)^k`, annotation: ["없는 항목의 k개 비트가 모두 1일 확률 ≈0.25%","0이 있으면 없고 모두 1이면 후보로 남아","영수증이나 로그에서 다시 확인한다"] },
        ]}
        terms={[
          { symbol: "p_{fp}", name: "잘못 고를 확률", description: "실제 항목이 없지만 후보로 통과할 근사 확률" },
          { symbol: "m", name: "필터의 비트 수", description: "이더리움 로그 블룸 필터는 2,048비트" },
          { symbol: "n", name: "삽입 항목 수", description: "필터에 넣은 주소와 주제의 수" },
          { symbol: "k", name: "비트 위치 수", description: "한 항목을 넣거나 찾을 때 해시 결과로 고르는 위치 수" },
        ]}
        assumptions={["위치가 서로 독립이고 고르게 뽑힌다고 가정한 근삿값이다.", "m, n, k는 개수이고 확률은 단위가 없다. 실제 위치는 이더리움의 규칙으로 정한다.", "후보로 남은 항목은 영수증이나 로그 원문을 확인한다."]}
        interpretation="m=2048, k=3, n=100이면 없는 항목도 약 0.25%의 확률로 후보가 된다. 정상적으로 채운 필터에서 한 곳이라도 0이면 해당 항목은 없다. 모두 1이어도 실제 로그에 있는지 확인해야 한다."
      />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          CREATE에서는 32바이트 결과의 끝 20바이트를 썼다. 로그의 블룸 필터에서는 주소나 주제를 Keccak-256으로 계산한 뒤 11비트씩 읽어 세 곳을 고른다. 입력과 결과를 읽는 방식이 다르다.
          </p>
          <p>
          세 곳 중 하나라도 0이면 찾는 항목은 없다. 셋이 모두 1이어도 다른 항목 때문에 켜진 것일 수 있다. 그래서 실제 로그를 다시 읽는다.
        </p>
      </div>
    </section>
  );
}
