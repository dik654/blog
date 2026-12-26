import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";
import MemoryViz from "./viz/MemoryViz";
import WeakCycleViz from "./viz/WeakCycleViz";
import GuardNestViz from "./viz/GuardNestViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DZ_MEMORY } from "./viz/section-flows.shorts";

export default function Memory({ onCodeRef }: { onCodeRef: (key: string, ref: CodeRef) => void }) {
  const open = (key: string) => onCodeRef(key, codeRefs[key]);
  return (
    <section id="memory" data-teach-level="3" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">Rust에서는 누가 누구를 붙잡을지도 설계 대상</h2>
      <div className="not-prose my-8"><ShortExplainer spec={DZ_MEMORY} /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          계산 그래프는 한 Variable이 여러 Function의 입력이 되고 한 Function이 여러 출력을 만드는 다대다 구조다. <code>Rc</code>로 노드를 여러 곳에서 공유하고, <code>RefCell</code>의 내부 가변성으로 gradient와 creator처럼 실행 중에 바뀌는 필드를 다룬다.
        </p>
      </div>
      <WeakCycleViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          모든 연결을 강한 참조로 두면 Variable과 Function이 서로를 붙잡아 참조 카운트가 0이 되지 않는다. 입력은 backward에 필요하니 강한 참조로 보관하고 출력은 <code>Weak</code>으로 두면, 사용자가 출력 Variable을 버릴 때 계산 그래프도 함께 해제될 수 있다.
        </p>
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>실행 모드는 RAII guard가 원래 값까지 되돌린다</h3>
      </div>
      <GuardNestViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          <code>no_grad()</code>는 backpropagation 기록을 잠시 끄고, guard가 스코프를 벗어날 때 이전 설정을 되돌린다. false로 바꿨다가 true로 고정하는 방식과 달리 중첩 호출과 panic에서도 원래 상태가 보존된다. 다만 <code>thread_local!</code>은 같은 스레드 안의 전역 상태라, 라이브러리가 커지면 명시적인 execution context로 옮기는 선택지도 따져 봐야 한다.
        </p>
        <p>
          이 계약은 정상 종료만 시험해서는 모자란다. Recording=true에서 바깥 <code>no_grad</code>, 안쪽 임시 enable, 안쪽 panic을 차례로 일으킨 뒤 각 guard가 직전 값을 되돌리는지, 새 thread가 다른 thread의 mode를 보지 않는지 확인한다. <code>Weak</code> 경계는 output을 drop한 뒤 graph node의 strong count가 0으로 돌아오는지 반복 test해 cycle이 남지 않는지 검증한다.
        </p>
      </div>
      <div className="not-prose my-8"><MemoryViz onOpenCode={open} /></div>
    </section>
  );
}
