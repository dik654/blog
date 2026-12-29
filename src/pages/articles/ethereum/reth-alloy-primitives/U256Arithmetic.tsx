import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefs } from "./codeRefs";
import U256LimbOrderViz from "./viz/U256LimbOrderViz";

export default function U256Arithmetic({ onCodeRef }: { onCodeRef: (key: string, ref: CodeRef) => void }) {
  return (
    <section id="u256-arithmetic" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">큰 정수를 담는 네 자리와 전송 순서</h2>
      <U256LimbOrderViz />
      <div className="not-prose my-5 flex flex-wrap gap-2">
        <CodeViewButton onClick={() => onCodeRef("u256-limbs", codeRefs["u256-limbs"])} />
        <CodeViewButton onClick={() => onCodeRef("u256-overflowing", codeRefs["u256-overflowing"])} />
      </div>
      <ExplainedFormula
        question="64비트 조각 네 개로 나타낸 U256은 얼마일까?"
        idea="한 조각을 2⁶⁴진법의 한 자리로 본다. 낮은 자리부터 각 자릿값을 곱해 더한다. 이 식으로 숫자를 구한다. 전송할 때는 RLP가 정한 순서대로 큰 자리부터 적는다."
        formula={String.raw`x=\sum_{i=0}^{3}\ell_i2^{64i},\qquad 0\leq \ell_i<2^{64}`}
        mobileFormula={"\\begin{aligned}x&=\\sum_{i=0}^{3}\\ell_i2^{64i}\\\\0&\\leq \\ell_i<2^{64}\\end{aligned}"}
        annotatedFormula={String.raw`x=\underbrace{\sum_{i=0}^{3}\ell_i2^{64i}}_{\text{네 자릿값의 합}},\qquad \underbrace{0\leq \ell_i<2^{64}}_{\text{조각 하나는 64비트}}`}
        operations={[
          { expression: String.raw`\sum_{i=0}^{3}\ell_i2^{64i}`, annotation: ["i번째 조각에 2의 64i제곱을 곱해 더한다", "[5,1,0,0] → x = 5 + 2⁶⁴", "RLP 바이트 순서와는 별개인 숫자 해석"] },
          { expression: String.raw`0\leq \ell_i<2^{64}`, annotation: ["조각 하나는 u64이므로 2⁶⁴보다 작음", "전체 값 x는 0부터 2²⁵⁶−1까지"] },
        ]}
        terms={[
          { symbol: "x", name: "U256 값", description: "0부터 2²⁵⁶−1 사이의 부호 없는 정수" },
          { symbol: "\\ell_i", name: "i번째 조각", description: "배열에서 i번째에 놓인 64비트 부호 없는 정수" },
          { symbol: "2^{64i}", name: "자리 가중치", description: "i번째 조각이 담당하는 2⁶⁴진법 자리" },
          { symbol: "i", name: "조각의 위치", description: "낮은 자리부터 놓인 내부 배열의 0·1·2·3" },
        ]}
        assumptions={["64비트 조각을 네 개 쓴다.", "이 식은 숫자의 값을 나타낸다. 메모리의 바이트 순서와 RLP 표현은 따로 정한다.", "합이 2²⁵⁶ 이상이면 함수가 오류를 알리는지, 0부터 다시 세는지, 최댓값을 유지하는지 확인한다."]}
        interpretation="[5,1,0,0]이면 x=5+2⁶⁴이다. 최댓값에 1을 더하면 범위를 넘는다. checked_add는 실패하고 wrapping_add의 결과는 0이다. 값을 쓰는 곳에서 어느 동작이 필요한지 정한다."
      />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          ruint 1.18.0의 덧셈은 낮은 자리에서 생긴 올림을 다음 조각으로 보낸다. EVM의 덧셈은 2²⁵⁶에서 0으로 돌아간다. 잔액을 합하거나 길이를 계산할 때는 범위를 넘으면 멈춰야 하는 경우도 있다. 호출하는 곳에서 <code>checked</code>, <code>wrapping</code>, <code>saturating</code> 중 어느 동작을 골랐는지 확인한다.
        </p>
      </div>
    </section>
  );
}
