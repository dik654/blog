import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";
import TrainingViz from "./viz/TrainingViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DZ_TRAINING } from "./viz/section-flows.shorts";
import LogSumExpViz from "./viz/LogSumExpViz";
import ResumeTimelineViz from "./viz/ResumeTimelineViz";

export default function Training({ onCodeRef }: { onCodeRef: (key: string, ref: CodeRef) => void }) {
  const open = (key: string) => onCodeRef(key, codeRefs[key]);
  return (
    <section id="training" data-teach-level="3" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">학습 루프는 loss를 구해 상태를 한 번만 바꾼다</h2>
      <div className="not-prose my-8"><ShortExplainer spec={DZ_TRAINING} /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          한 step은 batch forward, loss 계산, gradient 초기화, backward, optimizer update 순서다. gradient를 쌓아 큰 effective batch를 만들 생각이 아니라면 이전 step의 gradient는 반드시 비워야 한다. 평가 구간에서는 그래프 기록과 dropout을 끄고 파라미터 update도 하지 않는다.
        </p>
      </div>
      <LogSumExpViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Mean squared error는 기존 Sub, Pow, Sum, Div 연산을 조합하면 만들 수 있어 자동 미분의 composability가 드러난다. softmax cross-entropy는 logits에서 행별 최댓값을 빼는 log-sum-exp trick을 쓰고 forward와 backward를 한 Function으로 묶으면 수치 안정성과 메모리 사용을 함께 다루기 쉽다.
        </p>
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>loss 값만 보지 않는 단계별 검증</h3>
        <p>
          작은 고정 batch에서 loss가 주는지 보고, 연산마다 analytic gradient를 finite difference와 견준다. 그다음 seed, optimizer step, train/eval mode를 저장해 같은 조건에서 결과가 재현되는지 확인하면, 학습 실패가 데이터 탓인지 자동 미분이나 상태 관리 탓인지 빨리 갈라진다.
        </p>
      </div>
      <ResumeTimelineViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Resume test에서는 연속 20 step과, 12 step 뒤 checkpoint를 저장해 새 process에서 8 step을 이어간 결과를 나란히 놓는다. Parameter뿐 아니라 안정적인 parameter ID, optimizer <code>m</code>·<code>v</code>, step, RNG state, data cursor까지 복원한다.
        </p>
        <p>
          두 실행의 sample 순서·loss·최종 weight가 허용 오차 안에서 같은지 확인한다. Weight만 같은 파일은 inference artifact는 될 수 있어도 학습 재개 checkpoint라고 할 수는 없다.
        </p>
        <p>
          학습을 다시 시작하는 데 weight만으로는 모자란 셈이다. Optimizer와 난수, 데이터 위치까지 되돌려야 끊지 않은 실행과 같은 조건에서 비교할 수 있다.
        </p>
        <p>
          Release fixture에는 정상 고정 batch만이 아니라 gradient가 없는 parameter, parameter registry 순서 변경, NaN loss, 중간 checkpoint truncate, train/eval mode 누락도 넣는다.
        </p>
        <p>
          Baseline과 candidate는 같은 data·seed·precision에서 forward, analytic/finite-difference gradient, update receipt, resume 결과를 비교한다. 계약 하나라도 깨지면 이전 artifact와 manifest로 되돌린다. 작은 toy loss가 줄었다고 framework 전체의 수치 안정성이나 실제 model 품질이 보장되지는 않는다.
        </p>
      </div>
      <div className="not-prose my-8"><TrainingViz onOpenCode={open} /></div>
    </section>
  );
}
