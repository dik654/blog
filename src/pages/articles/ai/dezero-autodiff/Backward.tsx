import type { CodeRef } from "@/components/code/types";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefs } from "./codeRefs";
import BackwardViz from "./viz/BackwardViz";
import BranchAccumulateViz from "./viz/BranchAccumulateViz";

export default function Backward({ onCodeRef }: { onCodeRef: (key: string, ref: CodeRef) => void }) {
  const open = (key: string) => onCodeRef(key, codeRefs[key]);
  return (
    <section id="backward" data-teach-level="1" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">역전파는 순서와 gradient 누적이 맞아야 한다</h2>
      <BranchAccumulateViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          출력 Variable의 gradient를 1로 두고 creator를 따라가면, 각 Function의 <code>backward()</code>가 출력 gradient를 입력 gradient로 바꾼다. 처리할 Function은 generation 기준으로 꺼내므로, 필요한 gradient가 아직 계산되지 않은 연산을 먼저 실행하는 일을 피할 수 있다.
        </p>
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          같은 Variable이 여러 연산에 쓰였다면 역전파 경로도 갈라졌다가 다시 합쳐진다. 이때 새 gradient로 기존 값을 덮어쓰면 한 경로의 기여가 사라지므로 <code>prev + gx</code>로 더해야 한다. gradient accumulation은 덤으로 붙는 기능이 아니라 chain rule이 맞으려면 꼭 필요한 조건이다.
        </p>
      </div>
      <ExplainedFormula
        question="같은 x가 두 갈래로 쓰였다면 x의 gradient를 왜 덮어쓰지 않고 더할까?"
        idea={<>전체 출력은 두 branch 출력의 합이라서, x를 조금 움직이면 각 branch가 만드는 변화량도 더해진다. Graph에서 다시 만난 두 cotangent를 합친 다음 앞쪽 creator로 보내야 chain rule과 같은 결과가 나온다.</>}
        formula={String.raw`\begin{aligned}
y&=x^2+x^2,\\
\frac{\partial y}{\partial x}
&=\frac{\partial x^2}{\partial x}+\frac{\partial x^2}{\partial x}\\
&=2x+2x,\\
x=3&\Rightarrow \frac{\partial y}{\partial x}=12.
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}y&=\underbrace{x^2}_{\text{branch 1}}+\underbrace{x^2}_{\text{branch 2}},\\\frac{\partial y}{\partial x}&=\underbrace{\frac{\partial x^2}{\partial x}}_{\text{branch 1 기여}}+\underbrace{\frac{\partial x^2}{\partial x}}_{\text{branch 2 기여}}\\&=\underbrace{2x+2x,}_{\text{두 cotangent 합산}}\\x=3&\Rightarrow \underbrace{\frac{\partial y}{\partial x}=12.}_{\text{6+6, 덮어쓰면 6}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}y=\underbrace{x^2}_{\text{branch 1}}+\underbrace{x^2}_{\text{branch 2}},\\[9pt]\frac{\partial y}{\partial x}=\underbrace{\frac{\partial x^2}{\partial x}}_{\substack{\text{branch 1}\\[2pt]\text{기여}}}+\underbrace{\frac{\partial x^2}{\partial x}}_{\substack{\text{branch 2}\\[2pt]\text{기여}}}\\[9pt]=\underbrace{2x+2x,}_{\text{두 cotangent 합산}}\\[9pt]x=3\Rightarrow \underbrace{\frac{\partial y}{\partial x}=12.}_{\text{6+6, 덮어쓰면 6}}\end{gathered}`}
        operations={[
          { expression: String.raw`x^2+x^2`, annotation: ["같은 Variable x가 두 제곱 branch에", "함께 쓰여 역전파 경로가 둘로 갈린다"] },
          { expression: String.raw`\frac{\partial x^2}{\partial x}+\frac{\partial x^2}{\partial x}`, annotation: ["Add의 backward가 seed 1을 두 입력에", "그대로 보내 branch마다 따로 미분"] },
          { expression: String.raw`2x+2x`, annotation: ["x에서 다시 만난 두 기여를 prev+gx로", "더한 뒤에야 앞쪽 creator로 보낸다"] },
          { expression: String.raw`\frac{\partial y}{\partial x}=12`, annotation: ["x=3이면 branch마다 6씩 보내 12이고,", "마지막 6만 남기면 틀린 gradient"] },
        ]}
        terms={[
          { symbol: "x", name: "shared input", description: "두 제곱 branch가 함께 참조하는 입력 Variable." },
          { symbol: "y", name: "scalar output", description: "Backward를 시작하는 하나의 출력." },
          { symbol: "∂y/∂x", name: "accumulated gradient", description: "x에서 시작하는 모든 downstream 경로의 미분 기여를 합친 값." },
        ]}
        assumptions={[
          "두 branch 모두 같은 forward의 x에 의존하고, output seed gradient는 1이다.",
          "Addition의 local backward는 upstream gradient를 두 입력에 그대로 넘긴다.",
          "같은 Variable에 들어오는 contribution은 creator를 처리하기 전에 합친다.",
        ]}
        interpretation="x=3에서 branch 하나가 6을 보내므로 두 branch를 합친 gradient는 12다. 마지막 6만 남는 구현은 shape가 맞아도 수학적으로 틀렸다."
      />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>중간 gradient를 언제까지 남길까</h3>
        <p>
          메모리를 줄이려면 역전파가 끝난 중간 출력의 gradient를 비울 수 있다. 하지만 사용자가 gradient를 들여다보거나 고차 미분을 할 때는 남겨야 한다. <code>retain_grad</code> 같은 옵션으로 수명 정책을 나누면 기본 학습은 가볍게 두면서 디버깅과 연구 기능도 살릴 수 있다. 다만 아래 구현 보기의 <code>backward</code> 발췌는 <code>retain_grad</code>를 인자로 받기만 하고 gradient를 비우는 줄이 없으며, 처리한 입력의 creator를 다시 대기열에 넣는 줄도 빠져 있어 전체 구현으로 읽으면 안 된다.
        </p>
        <p>
          Release 전에는 이 예제 말고도 branch 순서를 바꾼 graph, 같은 Function이 여러 generation에 걸쳐 합쳐지는 graph, output 둘 이상을 시작점으로 둔 graph를 finite-difference gradient와 비교한다. 값만 맞는지 보지 않고 처리 순서, 누적 횟수, 비워진 중간 gradient까지 기록해 두어야 실패를 재현할 수 있다.
        </p>
      </div>
      <div className="not-prose my-8"><BackwardViz onOpenCode={open} /></div>
    </section>
  );
}
