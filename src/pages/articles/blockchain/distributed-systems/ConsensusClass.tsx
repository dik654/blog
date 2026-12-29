import ConsensusClassViz from "./viz/ConsensusClassViz";

export default function ConsensusClass() {
  return (
    <section id="consensus-class" className="scroll-mt-20">
      <header className="space-y-4">
        <p className="text-sm font-bold text-primary">05 · 진행 조건</p>
        <h2 className="text-2xl font-bold">통신이 안정된 뒤에는 얼마나 기다려야 할까?</h2>
      </header>
      <ConsensusClassViz />

      <p className="max-w-3xl text-lg leading-8 text-foreground/90">
          FLP에서 다룬 완전 비동기 모델에 어떤 조건을 더해야 합의를 진행할 수 있을까? 부분 동기의 한 형태에서는 네트워크가 언젠가 안정되지만 그 시점을 미리 모른다고 가정한다. 대기 시간을 늘리다 보면 안정된 구간을 만날 수 있다.
        </p>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>GST 전후로 달라지는 약속</h3>
        <p>
          Dwork·Lynch·Stockmeyer는 동기와 비동기 사이에 두 가지 형태의 부분 동기를 정의했다. 하나는 전달과 처리 시간의 상한이 있지만 프로토콜이 그 값을 미리 모르는 경우다. 다른 하나는 상한을 알지만 그 상한이 성립하기 시작하는 시각인 <strong>GST(Global Stabilization Time)</strong>를 모르는 경우다.
        </p>
        <p>
          일반적인 부분 동기 합의에서는 GST 전에도 충돌하는 결정을 막는 안전성 규칙을 지킨다. GST 뒤에 정직한 리더와 충분히 통신할 수 있으면 진행성을 얻는다. 대기 시간이 만료되는 일은 다음 라운드로 넘어갈 계기일 뿐이다. 이전 라운드에서 늦게 도착한 메시지를 거절하려면 라운드 번호와 결정 증거가 따로 필요하다.
        </p>

        <h3>어떤 조건을 더했는지 밝힌다</h3>
        <div className="not-prose my-6 grid gap-px bg-border p-px sm:grid-cols-2">
          {[
            ["부분 동기", "GST 뒤에는 지연 시간에 상한이 생긴다고 가정한다."],
            ["무작위성", "스케줄러가 다음 선택을 완전히 예측할 수 없게 한다."],
            ["실패 감지기", "누구를 의심하는지에 관해 정확성과 완전성 조건을 더한다."],
            ["더 약한 문제", "정확한 합의가 필요했던 문제의 목표를 근사 합의 등으로 낮춘다."],
          ].map(([title, body]) => (
            <div key={title} className="bg-background p-4">
              <p className="text-sm font-bold">{title}</p>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
        <p>
          “FLP를 해결했다”라고만 하면 전제가 보이지 않는다. “원래 모델에 이 조건을 더해 이 범위의 진행성을 얻었다”라고 하면 프로토콜 이름이 달라도 같은 기준으로 보장과 한계를 비교할 수 있다.
        </p>
      </div>

      <aside id="paper-dls-partial-synchrony" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">원 논문 · 부분 동기</p>
        <p className="mt-2 text-sm font-semibold">Consensus in the Presence of Partial Synchrony</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Dwork·Lynch·Stockmeyer는 알 수 없는 상한이 존재하는 경우와 이미 아는 상한이 어느 시각 이후부터 성립하지만 그 시각을 모르는 경우를 구분했다. 여러 고장 모델에서 합의 프로토콜과 하한을 제시했다. 실제 인터넷에서 GST가 언제인지, 타임아웃을 얼마로 정할지는 알려 주지 않는다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://research.ibm.com/publications/consensus-in-the-presence-of-partial-synchrony" target="_blank" rel="noreferrer">DLS 초록과 원문 링크 보기</a>
      </aside>

      <aside id="paper-chandra-toueg-failure-detectors" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">원 논문 · 실패 감지기</p>
        <p className="mt-2 text-sm font-semibold">Unreliable Failure Detectors for Reliable Distributed Systems</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Chandra와 Toueg는 중단 고장이 있는 비동기 시스템에서 프로세스에 대한 의심을 완전성(completeness)과 정확성(accuracy)으로 표현했다. 운영 중의 상태 검사로 고장을 완벽하게 판별할 수 있거나 비잔틴 행동을 알아낼 수 있다는 뜻은 아니다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://www.cs.cornell.edu/home/rvr/papers/UnreliableFD.pdf" target="_blank" rel="noreferrer">Chandra–Toueg 원문 보기</a>
      </aside>
    </section>
  );
}
