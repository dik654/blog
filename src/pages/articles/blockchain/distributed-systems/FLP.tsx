import { Link } from "react-router-dom";
import FLPViz from "./viz/FLPViz";

export default function FLP() {
  return (
    <section id="flp" className="scroll-mt-20">
      <header className="space-y-4">
        <p className="text-sm font-bold text-primary">02 · 종료 한계</p>
        <h2 className="text-2xl font-bold">FLP에 따르면 끝나지 않는 실행이 하나는 있다</h2>
      </header>
      <FLPViz />

      <p className="max-w-3xl text-lg leading-8 text-foreground/90">
          완전 비동기 환경에서 결정적 합의는 허용된 모든 실행에서 끝날까? 결정을 하나로 좁힐 사건을 늦춰 미결정 상태를 이어 가는 과정에 증명의 핵심이 있다.
        </p>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>어떤 조건에서 종료를 보장할 수 없을까?</h3>
        <p>
          FLP(Fischer–Lynch–Paterson) 정리는 프로세스의 상대 속도와 메시지 지연에 상한이 없는 완전 비동기 메시지 시스템을 다룬다. 프로세스는 결정적으로 동작하고 그중 최대 하나가 예고 없이 멈출 수 있다. 메시지는 정확하게 전달된다. 이때 합의 프로토콜이 일치(agreement)와 유효성(validity)을 만족해도 허용된 모든 실행의 종료(termination)까지 보장할 수는 없다.
        </p>
        <p>
          원 논문에서는 통신에 유리한 가정을 뒀다. 메시지가 손상되거나 중복되는 경우와 비잔틴 고장을 뺐다. 그래도 느린 프로세스와 멈춘 프로세스를 구별할 수 없어 끝나지 않는 실행을 구성할 수 있다.
        </p>

        <h3>아직 0과 1을 모두 결정할 수 있는 상태</h3>
        <p>
          각 프로세스의 상태와 아직 도착하지 않은 메시지를 합쳐 전체 구성(configuration)이라고 한다. 앞으로 0만 결정할 수 있으면 0-valent, 1만 가능하면 1-valent다. 둘 다 가능하면 <strong>bivalent</strong>다. 증명에서는 우선 두 값이 모두 가능한 초기 구성이 있음을 보인다. 그런 뒤 결과가 하나로 좁혀지는 결정적 사건(critical event)을 당장 일으키지 않고 두 값이 모두 가능한 다음 구성으로 넘어가는 선택을 반복한다.
        </p>
        <p>
          끝나지 않는 실행이 하나라도 허용되면 <em>모든 실행에서 종료</em>를 약속할 수 없다. “현실의 모든 합의가 멈춘다”는 뜻은 아니다. 실제 프로토콜에서는 부분 동기나 무작위성, 실패 감지기처럼 원래 모델에 없던 조건을 더한다.
        </p>
        <p>
          안전성 규칙과 리더 교체가 실제 기록에 어떤 영향을 주는지는 <Link to="/cs/blockchain/smr-theory">상태 머신 복제</Link>에서 살핀다. 비잔틴 장애가 있어도 합의를 진행할 조건은 <Link to="/cs/blockchain/bft-theory">비잔틴 합의</Link>에서 다룬다.
        </p>
      </div>

      <aside id="paper-flp-consensus" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">원 논문 · 불가능성의 범위</p>
        <p className="mt-2 text-sm font-semibold">Impossibility of Distributed Consensus with One Faulty Process</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Fischer·Lynch·Paterson은 완전 비동기 메시지 시스템에서 프로세스 하나의 중단을 허용할 때를 다뤘다. 부분적으로 올바른 결정적 합의 프로토콜에도 결정을 내리지 못하는 허용 실행(admissible run)이 있음을 보였다. 이 결론을 확률적 프로토콜이나 부분 동기 모델까지 넓힐 수는 없다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://groups.csail.mit.edu/tds/papers/Lynch/jacm85.pdf" target="_blank" rel="noreferrer">FLP 원문 보기</a>
      </aside>
    </section>
  );
}
