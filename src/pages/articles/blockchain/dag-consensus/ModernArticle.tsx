import ShortExplainer from "@/components/viz/ShortExplainer";
import { TOTAL } from "./viz/sectionHeads.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import {
  DAGArrivalOrderCounterexampleViz,
  DAGOrderingPseudocodeViz,
  DAGStateBoundaryViz,
  DAGTransactionTraceViz,
} from "./viz/ModernDAGConsensusViz";
import { DagAnchorVoteViz, DagCausalLineViz, DagParentOverlapViz } from "./viz/DagGraphViz";

function BoundaryNote({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border border-border bg-card p-4">
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      <div className="mt-2 text-sm leading-6 text-muted-foreground">{children}</div>
    </div>
  );
}

export default function ModernDAGConsensusArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">DAG 합의</p>
          <h2 className="text-3xl font-bold tracking-tight">동시에 받은 거래는 어떻게 한 줄로 실행할까?</h2>
        </header>
        <DAGTransactionTraceViz />

        <p className="text-lg leading-8 text-foreground/90">
          검증자 A·B·C·D 네 명이 서로를 기다리지 않고 거래를 퍼뜨린다고 하자. Alice의 거래 T1은 A가 만든 블록 A1에 들어간다. Narwhal은 나중에 A1의 데이터를 가져올 수 있다는 증거를 만든다. Bullshark는 DAG의 연결을 읽어 기준이 될 블록인 앵커를 어디까지 결정했는지 판단한다. 모든 검증자가 같은 규칙으로 앵커의 과거 기록을 정렬하면 비로소 T1의 차례가 정해진다.
        </p>
        <aside className="border-l-2 border-primary bg-primary/5 p-5 text-sm leading-6">
          <strong>거래 한 건의 차례</strong> Narwhal이 여러 거래를 동시에 인증하고 Bullshark가 공통 앵커를 정한다. 그다음 검증자들은 앵커의 과거 기록을 같은 규칙으로 정렬해 실행 순서를 맞춘다.
        </aside>



        <p>
          DAG는 방향이 있고 순환이 없는 그래프다. 이 예에서 꼭짓점(vertex)은 인증된 블록이다. 다음 라운드의 블록이 이전 라운드의 인증서를 가리키는 참조가 간선(edge)이 된다. 한 블록에서 출발해 참조를 따라 과거로 거슬러 가며 만나는 모든 블록이 그 블록의 인과적 과거다.
        </p>
        <p>
          DAG만으로 전체 순서가 정해지지는 않는다. 서로를 가리키지 않는 A1과 B1은 어느 쪽이 먼저 와도 그래프 규칙에 맞는다. 동시에 도착한 데이터 사이의 인과관계를 DAG에 기록하면 합의 규칙에 따라 공통 앵커를 고르고 누구나 같은 순서를 계산할 수 있다.
        </p>
      </section>

      <section id="narwhal" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">01 · Narwhal</p>
          <h2 className="mt-2 text-2xl font-bold">데이터를 먼저 인증하고 DAG에는 작은 참조만 쌓는다</h2>
        </header>
        <DagParentOverlapViz />

        <p>
          A의 작업자(worker)는 T1을 담은 거래 묶음을 다른 검증자들의 작업자에게 보낸다. A의 대표(primary)는 작업자가 만든 묶음의 해시와 이전 라운드의 인증서를 모아 A1을 제안한다. 서로 다른 검증자 2f+1명이 유효한 A1에 서명하면 인증서 Cert(A1)이 생긴다. n=4, f=1이면 서명 세 개가 필요하다.
        </p>
        <p>
          인증서에 서명한 검증자 중 적어도 f+1명은 정상이다. Narwhal의 정상 검증자는 필요한 데이터를 보관했다가 요청이 오면 제공한다. 그래서 Cert(A1)은 나중에 A1과 그 인과적 과거를 가져올 수 있다는 근거가 된다. 다만 지금 이 검증자가 거래 원문(payload)을 이미 갖고 있다고 보장하지는 않는다. 영구 보관이나 애플리케이션 규칙상 유효성도 따로 확인해야 한다.
        </p>


        <p>
          다음 라운드의 블록은 이전 라운드의 인증서 중 적어도 n−f=2f+1개를 부모로 참조한다. A2가 A1·B1·C1을 고르고 B2가 B1·C1·D1을 골라도 두 집합은 겹친다. 공통 부모가 있으면 검증자들의 DAG가 완전히 갈라지는 일을 막는 데 도움이 된다.
        </p>

        <ExplainedFormula
          question="n=3f+1일 때 크기가 q=2f+1인 두 부모 집합은 최소 몇 개가 겹칠까?"
          idea={<>두 집합의 크기를 더했을 때 전체 검증자 수를 초과한 만큼은 반드시 겹친다. n=4, f=1, q=3이면 두 집합에 공통으로 들어가는 부모가 적어도 두 개다.</>}
          formula={String.raw`|P_x\cap P_y|\ge 2q-n=f+1`}
          mobileFormula={String.raw`\begin{gathered}|P_x\cap P_y|\ge\\2q-n=f+1\end{gathered}`}
          annotatedFormula={String.raw`\underbrace{|P_x\cap P_y|}_{\text{공통 부모}}\ge \underbrace{2q-n}_{\text{전체 수를 넘는 중복}}=\underbrace{f+1}_{\text{장애 한도보다 하나 큼}}`}
          operations={[
            { expression: String.raw`2q-n`, annotation: ["두 집합의 원소 수를 더하고", "전체 후보 수 n을 빼면 최소 몇 개가 겹치는지 알 수 있다.", "n=4, q=3이면 6−4=2다."] },
            { expression: String.raw`f+1`, annotation: ["공통 부모 수는 비잔틴 장애의 한도 f보다 크다.", "이 계산만으로 실행 순서까지 정해지지는 않는다."] },
          ]}
          terms={[
            { symbol: "P_x,P_y", name: "부모 집합", description: "같은 라운드의 인증 블록 둘이 각각 참조하는 직전 라운드의 인증서 집합이다." },
            { symbol: "q", name: "부모 임계값", description: "한 블록이 요구하는 직전 라운드의 서로 다른 인증서 수다. 이 예에서는 2f+1개다." },
            { symbol: "f", name: "비잔틴 장애 한도", description: "고정된 검증자 집합에서 허용한다고 가정한 비잔틴 검증자의 최대 인원이다." },
          ]}
          assumptions={[
            "검증자는 n=3f+1명으로 고정하고 투표권은 모두 같다고 가정한다.",
            "서명과 라운드, 작성자와 부모 참조가 유효해야 하며 중복 서명은 한 번만 센다.",
            "각 블록이 직전 라운드의 서로 다른 인증서를 적어도 2f+1개 참조한다.",
            "두 집합에 공통 부모가 있으면 연결을 유지하는 데 도움이 된다. 이것만으로 앵커를 확정하거나 실행 순서를 보장할 수는 없다.",
          ]}
          interpretation="A2의 부모가 {A1,B1,C1}이고 B2의 부모가 {B1,C1,D1}이면 B1과 C1이 겹친다. 그래도 A1과 D1 중 어느 쪽이 먼저인지 정하려면 별도의 순서 규칙이 필요하다."
        />

        <div id="paper-narwhal-tusk">
          <CitationBlock source="Danezis et al. — Narwhal and Tusk v4" citeKey={1} href="https://arxiv.org/abs/2105.11827v4">
            <p><strong>문제:</strong> 거래 원문을 퍼뜨리는 일이 합의를 진행하는 주 노드 한 곳에 몰리지 않게 해야 한다.</p>
            <p><strong>이 글에서 확인한 부분:</strong> §3에 나오는 서명 2f+1개의 인증서와 이전 라운드의 부모 n−f개 참조, 인증서의 인과적 과거와 데이터를 가져올 수 있는 조건을 살폈다.</p>
            <p><strong>경계:</strong> 논문의 작업자와 대표, 인증된 검증자 집합과 장애 모델을 가정한다. 논문에서 측정한 성능으로 다른 장비의 처리량을 예측하지 않는다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="bullshark" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">02 · Bullshark</p>
          <h2 className="mt-2 text-2xl font-bold">DAG에서 앵커를 가리키는 간선이 한 표가 된다</h2>
        </header>
        <DagAnchorVoteViz />

        <p>
          정상 경로는 저자들이 별도로 설명한 부분 동기식 Bullshark를 기준으로 살펴본다. 이 버전은 짝수 라운드마다 미리 정한 검증자의 블록을 앵커로 삼는다. 2라운드의 앵커가 A2라면 3라운드 블록에서 A2를 가리키는 간선 하나를 A2에 대한 한 표로 센다.
        </p>


        <p>
          한 검증자가 자신의 DAG에서 A2를 가리키는 블록을 서로 다른 작성자에게서 f+1개 이상 확인하면 A2를 직접 확정한다. n=4, f=1이면 B3와 C3에서 오는 두 간선으로 충분하다. 더 높은 앵커를 결정할 때는 그 앵커에서 이전 앵커로 내려가는 경로를 확인해 중간 앵커를 확정하거나 안전하게 건너뛴다.
        </p>
        <p>
          전체 비동기 Bullshark는 네 라운드를 한 묶음(wave)으로 삼고 정상 경로의 리더와 대체 경로의 리더, 무작위성을 함께 쓴다. “모든 Bullshark는 두 라운드와 f+1표만 쓴다”고 일반화할 수 없다. 여기서 f+1 규칙은 부분 동기식 버전에서 순서를 정하는 과정에 적용한다.
        </p>

        <DAGOrderingPseudocodeViz />
        <p className="text-sm leading-6 text-muted-foreground">
          위 의사코드는 이 사례에서 결정을 내리는 기준을 보여 준다. 논문의 알고리즘 전체를 구현하려면 이전 앵커의 간접 결정과 한 작성자가 서로 다른 블록을 내는 경우, 오래된 자료 정리와 재시작 때 필요한 상태도 처리해야 한다.
        </p>

        <div id="paper-bullshark-partial">
          <CitationBlock source="Spiegelman et al. — Bullshark: The Partially Synchronous Version v1" citeKey={2} href="https://arxiv.org/abs/2209.05633v1">
            <p><strong>문제:</strong> DAG에서 순서를 정하는 규칙을 따로 설명해 일반 독자도 따라갈 수 있게 한다.</p>
            <p><strong>이 글에서 확인한 부분:</strong> 짝수 라운드의 앵커와 다음 라운드 간선을 표로 세는 방법, f+1표로 확정하는 규칙과 이후 앵커에서 이어지는 경로로 간접 결정하는 방법을 확인했다.</p>
            <p><strong>경계:</strong> 부분 동기식 버전을 다룬다. 전체 비동기 Bullshark의 라운드 묶음과 대체 경로, 공정성과 오래된 자료 정리는 원 논문에서 따로 확인해야 한다.</p>
          </CitationBlock>
        </div>
        <div id="paper-bullshark">
          <CitationBlock source="Spiegelman et al. — Bullshark v3" citeKey={3} href="https://arxiv.org/abs/2201.05677v3">
            <p><strong>문제:</strong> 같은 DAG를 해석하면서 동기 구간에서는 빠르게 처리하고 비동기 구간에서는 안전성과 진행성을 지켜야 한다.</p>
            <p><strong>이 글에서 확인한 부분:</strong> 네 라운드의 묶음과 정상 및 대체 경로의 리더, 확정된 리더의 인과적 과거를 항상 같은 순서로 전달하는 구조를 살폈다.</p>
            <p><strong>경계:</strong> 이 글의 간단한 f+1 사례는 앞의 부분 동기식 논문에서 가져왔다. 두 논문이 다룬 변형은 구분해서 읽어야 한다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="linearization" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">03 · 선형화</p>
          <h2 className="mt-2 text-2xl font-bold">앵커를 결정하면 모두 그 과거 기록을 같은 순서로 펼친다</h2>
        </header>
        <DAGArrivalOrderCounterexampleViz />



        <DagCausalLineViz />

        <p>
          A1과 B1 사이에 간선이 없다면 둘은 동시에 유효할 수 있다. 한 검증자가 A1을 먼저 받아도 다른 검증자에게는 B1이 먼저 올 수 있다. 이처럼 도착 순서는 합의 기준으로 쓸 수 없다. 앵커 A2를 결정하면 각 검증자는 A2에서 도달할 수 있는 미처리 블록을 모은다. 프로토콜과 구현이 정한 규칙을 적용해야 모두 같은 순서를 얻는다. 동률을 어떻게 푸는지 알려면 구현별 자료구조까지 확인해야 한다.
        </p>
        <p>
          순서를 정해도 거래 원문이 메모리에 저절로 생기지는 않는다. A1의 거래 묶음이 빠졌다면 Cert(A1)의 서명자에게 요청하고 검증한 뒤에야 T1을 실행할 수 있다. 그래서 앵커를 확정한 시각, 필요한 원문을 모두 받은 시각, 상태 루트(state root)를 만든 시각을 따로 기록한다.
        </p>

        <DAGStateBoundaryViz />

        <div className="grid gap-4 md:grid-cols-2">
          <BoundaryNote title="원문이 늦게 오는 경우">
            앵커와 확정된 순서는 유지하고 아직 실행하지 못한 앞부분부터 기다린다. 인증서를 무시하거나 다음 거래부터 실행하면 검증자마다 상태가 달라질 수 있다.
          </BoundaryNote>
          <BoundaryNote title="같은 작성자가 서로 다른 블록을 보낸 경우">
            같은 라운드에 같은 작성자가 보낸 서로 다른 요약값을 구분해 검증하고 프로토콜의 선택 규칙을 적용한다. 맵 자료구조에서 항목을 읽는 순서나 먼저 도착한 블록으로 임의로 정해서는 안 된다.
          </BoundaryNote>
        </div>
      </section>

      <section id="comparison" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">04 · 정리</p>
          <h2 className="mt-2 text-2xl font-bold">거래를 빨리 퍼뜨려도 실행 순서를 따로 정해야 하는 이유</h2>
        </header>
        <ShortExplainer spec={TOTAL} />

        <p>
          Narwhal에서는 여러 작업자가 거래 원문을 동시에 퍼뜨린다. 대표와 순서를 정하는 계층은 작은 인증서 참조만 다룬다. 덕분에 주 노드 한 대가 모든 원문을 받아 다시 보내는 부담을 줄일 수 있다. 다만 인증 블록 수나 DAG의 폭을 초당 확정 거래 수(TPS)로 읽을 수는 없다.
        </p>
        <p>
          Bullshark는 이미 쌓인 간선을 표로 해석해 공통 앵커를 결정한다. 그다음 서로 독립인 블록까지 포함한 인과적 과거를 같은 규칙으로 한 줄로 정렬한다. 빠진 원문을 회수하고 애플리케이션이 거래를 실행해야 처리가 끝난다. 따라서 전체 지연은 묶음 대기와 인증, 앵커 결정과 누락 데이터 회수, 실행에 걸린 시간을 모두 포함한다.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <BoundaryNote title="다음 글 · Narwhal 심층">
            작업자와 대표가 주고받은 메시지에서 묶음의 요약값과 헤더, 인증서를 찾고 빠진 묶음을 가져온 뒤 오래된 자료를 정리하는 절차를 따라간다.
          </BoundaryNote>
          <BoundaryNote title="다음 글 · Bullshark 심층">
            직접 확정과 간접 확정, 건너뛰기, 라운드 묶음과 리더의 경로를 구현 상태와 대조한다. 부분 그래프를 항상 같은 순서로 펼치는 규칙도 살펴본다.
          </BoundaryNote>
        </div>
        <p>
          “DAG 합의”에서 <strong>Narwhal은 거래 데이터의 전파를 인증하고 Bullshark는 앵커를 결정한다. 상태 머신은 확정된 부분 그래프를 정렬하고 실행한다.</strong> 어느 단계가 멈췄는지 살피면 인증서가 부족한 경우와 앵커를 결정하지 못한 경우, 원문이 아직 도착하지 않은 경우와 실행 중 생긴 문제를 구분할 수 있다.
        </p>
      </section>
    </article>
  );
}
