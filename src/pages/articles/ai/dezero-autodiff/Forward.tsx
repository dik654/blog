import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";
import ForwardViz from "./viz/ForwardViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DZ_FORWARD } from "./viz/section-flows.shorts";

export default function Forward({ onCodeRef }: { onCodeRef: (key: string, ref: CodeRef) => void }) {
  const open = (key: string) => onCodeRef(key, codeRefs[key]);
  return (
    <section id="forward" data-teach-level="0" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">순전파는 답을 내면서 돌아올 길을 적는다</h2>
      <div className="not-prose my-8"><ShortExplainer spec={DZ_FORWARD} /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          <code>Func::call()</code>은 입력 Variable에서 데이터를 읽어 <code>Function::forward()</code>를 실행하고 결과를 새 Variable로 감싼다. 여기까지는 일반 수치 계산과 같다. backpropagation이 켜져 있으면 입력과 출력, creator와 generation도 함께 기록한다.
        </p>
        <p>
          Function trait에는 forward와 backward가 한 쌍으로 정의된다. Add나 Mul 같은 연산은 자기 국소 미분만 알면 되고, 여러 Function을 이은 전체 미분은 계산 그래프가 맡는다. 덕분에 새 연산을 더해도 전역 그래프 로직은 손댈 필요가 없다.
        </p>
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>generation 하나로 정하는 실행 순서</h3>
        <p>
          출력의 generation은 입력 중 가장 큰 값보다 하나 크게 두고, backward에서는 generation이 큰 Function부터 처리한다. 이 정수는 계산 그래프 전체를 매번 위상 정렬하는 대신 쓰는 우선순위로, 분기가 있는 그래프에서도 출력에 가까운 연산부터 안정적으로 실행하게 해 준다.
        </p>
      </div>
      <div className="not-prose my-8"><ForwardViz onOpenCode={open} /></div>
    </section>
  );
}
