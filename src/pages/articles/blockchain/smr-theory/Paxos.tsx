import PaxosViz from "./viz/PaxosViz";
import PaxosAdoptViz from "./viz/PaxosAdoptViz";

export default function Paxos() {
  return (
    <section id="paxos" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">Paxos의 새 제안은 언제 이전 값을 이어받을까?</h2>
      <PaxosViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          수락자(acceptor)는 지금까지 약속한 가장 큰 제안 번호와 이미 수락한 제안 및 값을 보존한다. 제안자(proposer)가 준비 요청(Prepare)에 대한 응답으로 정족수를 채운다. 응답 중에 수락한 값이 하나라도 있으면 그중 번호가 가장 큰 제안의 값을 고른다. 하나도 없을 때는 새 값을 고를 수 있다. 그 뒤 수락 요청(Accept)을 정족수만큼 기록하면 값이 선택된다(chosen).
        </p>
      </div>
      <PaxosAdoptViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>수락한 제안 중 번호가 가장 큰 것을 고르는 이유</h3>
        <p>
          이미 값 v가 선택됐다면 그 값을 수락한 정족수와 새 준비 요청에 답한 정족수에 공통으로 속한 수락자가 적어도 하나 있다. 새 제안자는 그 수락자의 기록을 보고 v를 이어받거나 더 높은 번호의 제안들이 차례로 이어받은 v를 선택한다.
        </p>
        <p>
          약속(Promise)은 더 낮은 번호의 제안이 뒤늦게 수락되는 일을 막는다. 같은 자리에 서로 다른 값이 선택되지 않는 이유다. 이로써 일치를 증명하는 핵심은 설명할 수 있어도 제안자가 계속 활동해 합의가 진행된다는 점까지 증명할 수는 없다.
        </p>
        <p>
          Multi-Paxos에서는 리더가 안정적으로 일할 때 반복하는 준비 요청의 비용을 줄이고 자리마다 수락 요청을 보낸다. 실제 SMR에서는 로그 중간의 빈자리와 리더 복구, 수락자 상태를 지속적으로 저장하는 일, 결정값을 학습자에게 전달하는 일, 참여자 변경과 클라이언트 요청 중복 제거도 다뤄야 한다.
        </p>
      </div>
      <div id="paper-paxos-made-simple" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">논문 읽기 · Paxos</p>
        <p className="mt-2 text-sm font-semibold">Paxos Made Simple</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">논문은 값 하나를 고르는 수락자의 규칙과 상태 머신이 합의를 차례로 반복하는 구조를 설명한다. 리더 유지와 저장 엔진, 참여자 재구성과 운영 환경의 지연까지 해결한 완제품 라이브러리를 제공하지는 않는다.</p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://www.microsoft.com/en-us/research/publication/paxos-made-simple/" target="_blank" rel="noreferrer">Microsoft Research 원문 보기</a>
      </div>
    </section>
  );
}
