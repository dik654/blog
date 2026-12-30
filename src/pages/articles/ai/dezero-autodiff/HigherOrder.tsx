import type { CodeRef } from "@/components/code/types";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefs } from "./codeRefs";
import HigherOrderViz from "./viz/HigherOrderViz";
import CreateGraphViz from "./viz/CreateGraphViz";

export default function HigherOrder({ onCodeRef }: { onCodeRef: (key: string, ref: CodeRef) => void }) {
  const open = (key: string) => onCodeRef(key, codeRefs[key]);
  return (
    <section id="higher-order" data-teach-level="2" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">backward까지 기록하면 한 번 더 미분된다</h2>
      <CreateGraphViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          일반 학습에서는 파라미터의 1차 gradient만 있으면 되므로 backward 중에 한 연산까지 그래프로 남길 이유가 없다. 2차 미분이 필요하면 <code>backward(create_graph=true)</code>로, gradient를 계산한 Mul·Add 같은 연산도 새 계산 그래프에 기록해야 한다.
        </p>
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          이 설계가 성립하려면 gradient를 단순 배열이 아니라 Variable로 저장해야 한다. 첫 번째 backward로 얻은 <code>x.grad</code>가 creator chain을 붙들고 있어야, gradient를 비운 뒤 그 Variable에서 backward를 다시 불러 2차 미분을 얻을 수 있다.
        </p>
      </div>
      <ExplainedFormula
        question="x³의 2차 미분을 얻으려면 첫 backward에서 무엇을 기록해야 할까?"
        idea={<>첫 backward의 결과 3x²를 그냥 숫자로 만들면 다시 미분할 creator가 없다. Gradient 계산 자체를 Mul·Pow 같은 Variable 연산으로 기록해야 첫 gradient가 두 번째 backward의 출력이 된다.</>}
        formula={String.raw`\begin{aligned}
y&=x^3,\\
g_1=\frac{dy}{dx}&=3x^2,\\
g_2=\frac{dg_1}{dx}&=6x,\\
x=2&\Rightarrow g_1=12,\quad g_2=12.
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}y&=\underbrace{x^3,}_{\text{forward 출력}}\\g_1=\frac{dy}{dx}&=\underbrace{3x^2,}_{\text{기록된 1차 gradient}}\\g_2=\frac{dg_1}{dx}&=\underbrace{6x,}_{\text{1차 gradient를 다시 미분}}\\x=2&\Rightarrow \underbrace{g_1=12,\quad g_2=12.}_{\text{값만 우연히 같음}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}y=\underbrace{x^3,}_{\text{forward 출력}}\\[9pt]g_1=\frac{dy}{dx}=\underbrace{3x^2,}_{\text{기록된 1차 gradient}}\\[9pt]g_2=\frac{dg_1}{dx}=\underbrace{6x,}_{\substack{\text{1차 gradient를}\\[2pt]\text{다시 미분}}}\\[9pt]x=2\Rightarrow \underbrace{g_1=12,\quad g_2=12.}_{\text{값만 우연히 같음}}\end{gathered}`}
        operations={[
          { expression: String.raw`3x^2`, annotation: ["create_graph=true로 backward 안의", "Mul·Pow도 graph에 기록해 g₁이", "creator chain을 가진 Variable이 된다"] },
          { expression: String.raw`6x`, annotation: ["x.grad를 비운 뒤 g₁에서 backward를", "다시 호출해 2차 미분을 얻는다"] },
          { expression: String.raw`g_1=12,\quad g_2=12`, annotation: ["x=2면 3·4=12, 6·2=12로 같지만", "식은 다르니 여러 x에서 확인"] },
        ]}
        terms={[
          { symbol: "g₁", name: "first derivative Variable", description: "create_graph=true인 backward가 creator chain과 함께 만든 gradient." },
          { symbol: "g₂", name: "second derivative", description: "g₁에서 다시 backward해 얻은 x에 대한 gradient." },
          { symbol: "create_graph", name: "recording switch", description: "Backward 내부 연산을 다음 미분용 graph에 기록할지 정하는 스위치." },
        ]}
        assumptions={[
          "x³는 x=2 근방에서 두 번 미분 가능하고, 같은 x Variable identity를 쓴다.",
          "두 번째 backward 전에 x의 기존 gradient를 비워 1차와 2차 결과를 섞지 않는다.",
          "create_graph로 생긴 graph와 saved value가 살아 있는 동안은 memory가 더 든다.",
        ]}
        interpretation="x=2에서는 1차와 2차 값이 우연히 모두 12지만 식은 3x²와 6x로 다르다. 값 하나만 비교하지 않고 여러 x에서 analytic·finite-difference 결과를 확인해야 한다."
      />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>그래프 생성은 필요한 구간에서만</h3>
        <p>
          <code>create_graph=true</code>는 메모리와 계산량을 늘리므로 일반적인 1차 gradient 학습의 기본값으로 두지 않는다. Newton method, gradient penalty, meta-learning처럼 미분값을 다시 미분해야 하는 구간에서만 켜고, 나머지 구간은 기록을 끄는 편이 안전하다.
        </p>
      </div>
      <div className="not-prose my-8"><HigherOrderViz onOpenCode={open} /></div>
    </section>
  );
}
