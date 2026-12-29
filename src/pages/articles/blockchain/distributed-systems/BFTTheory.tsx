import { Link } from "react-router-dom";
import ByzantineViz from "./viz/ByzantineViz";

export default function BFTTheory() {
  return (
    <section id="bft-theory" className="scroll-mt-20">
      <header className="space-y-4">
        <p className="text-sm font-bold text-primary">04 · 임의 행동</p>
        <h2 className="text-2xl font-bold">한 노드가 상대마다 다른 값을 보낼 수도 있다</h2>
      </header>
      <ByzantineViz />

      <p className="max-w-3xl text-lg leading-8 text-foreground/90">
          멈춘 노드는 더 이상 메시지를 보내지 않는다. 비잔틴 노드는 같은 단계에서도 상대마다 다른 값을 보낼 수 있다. 서명이 있는데도 합의 규칙이 따로 필요한 이유는 무엇일까?
        </p>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>서명이 남기는 증거</h3>
        <p>
          중단 고장을 겪는 프로세스는 멈추기 전까지 규칙을 따른다. 비잔틴 프로세스는 잘못된 상태를 제안하거나 일부 상대에게만 답하지 않거나 모순되는 메시지를 보내는 등 임의로 행동할 수 있다. 디지털 서명으로 발신자와 내용의 무결성을 확인하면 나중에 모순을 입증할 수 있다. 발신자가 한 값만 보냈다고 보장할 수는 없다.
        </p>

        <h3>필요한 인원수는 시간과 인증 조건에 따라 달라진다</h3>
        <p>
          자주 나오는 식 <code>n ≥ 3f + 1</code>은 모든 비잔틴 시스템에 통하는 상수가 아니다. Lamport·Shostak·Pease의 원 논문에서도 발신자를 위조할 수 없는 서명 메시지와 일반 메시지를 구분한다. 동기·부분 동기·비동기 중 무엇을 가정하는지, 어떻게 인증하는지, 어느 수준의 안전성과 진행성이 필요한지에 따라 조건이 달라진다.
        </p>
        <p>
          여기서는 장애가 난 참여자가 어디까지 행동할 수 있는지만 정한다. 두 결정의 증거가 어떻게 겹쳐야 하고 다음 라운드에서 어떤 표를 잠가야 하는지는 <Link to="/cs/blockchain/bft-theory">비잔틴 합의</Link>에서 계산한다.
        </p>
      </div>

      <aside id="paper-lamport-byzantine" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">원 논문 · 비잔틴 장군 문제</p>
        <p className="mt-2 text-sm font-semibold">The Byzantine Generals Problem</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          일부 참여자가 모순되는 정보를 보내도 정직한 참여자가 같은 명령을 따르는 것이 목표다. 원 논문은 일반 메시지와 위조할 수 없는 서명 메시지를 나눈 뒤 각 모델의 알고리즘과 한계를 제시한다. 이 결과만으로 부분 동기 블록체인의 진행성이나 경제적 공격 비용을 판단해서는 안 된다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://lamport.azurewebsites.net/pubs/byz.pdf" target="_blank" rel="noreferrer">Lamport·Shostak·Pease 원문 보기</a>
      </aside>
    </section>
  );
}
