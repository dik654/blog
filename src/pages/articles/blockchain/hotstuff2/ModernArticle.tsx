import ShortExplainer from "@/components/viz/ShortExplainer";
import { COST } from "./viz/sectionHeads.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import LockWaitViz from "./viz/LockWaitViz";
import VoteRouteViz from "./viz/VoteRouteViz";
import { Hotstuff2CommitViz, Hotstuff2EntryDecisionViz, Hotstuff2EntryViz, Hotstuff2FailureTable } from "./viz/ModernHotstuff2Viz";

export default function ModernHotstuff2Article() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">HotStuff-2 · HotStuff 다음의 질문</p>
          <h2 className="text-3xl font-bold tracking-tight">합의 단계를 줄여도 뷰마다 Δ를 기다려야 할까?</h2>
        </header>
        <Hotstuff2CommitViz />

        <p className="text-lg leading-8 text-foreground/90">
          앞 글의 HotStuff에서는 바로 앞 부모를 가리키는 QC가 세 번 이어져야 가장 오래된 블록을 확정했다. HotStuff-2는 한 뷰(view)에서 같은 블록을 두 번 확인해 이 과정을 줄인다. Alice의 송금을 담은 B20이 첫 인증서와 이중 인증서를 거쳐 다음 뷰에서 확정되는 과정을 살펴보자.
        </p>

        <aside className="border-l-2 border-primary bg-primary/5 p-5 text-sm leading-6">
          <strong>기다림을 줄이는 조건</strong> HotStuff-2에서 빠른 경로를 쓰려면 직전 뷰의 이중 인증서가 필요하다. 이 증거가 없으면 기존의 안전 규칙을 지키면서 모든 정상 복제본의 잠금 보고가 도착할 시간을 기다린다.
        </aside>
      </section>

      <section id="two-phase" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">01 · 두 번의 정족수 확인</p>
          <h2 className="mt-2 text-2xl font-bold">첫 인증서로는 블록을 확인하고 이중 인증서로는 첫 인증서를 확인한다</h2>
        </header>
        <VoteRouteViz />


        <p>
          뷰 20에서 주 노드가 B20을 제안해 첫 번째 표를 모은다. 서로 다른 복제본 3대가 표를 보내면 첫 인증서 C20(B20)을 만든다. 주 노드는 이 인증서를 prepare 메시지로 모두에게 보낸다. 인증서를 검증한 복제본은 B20에 잠기고 C20(B20)을 확인한 두 번째 표를 뷰 21의 주 노드에게 보낸다.
        </p>
        <p>
          두 번째 표를 3개 모으면 이중 인증서 C20(C20(B20))이 생긴다. 직전 뷰에서 B20이 두 번 모두 정족수를 채웠다는 증거다. 뷰 21의 주 노드는 이 증거를 받으면 Δ만큼 따로 기다리지 않고 B20을 잇는 B21을 제안할 수 있다. 복제본은 제안에 든 이중 인증서가 가리키는 B20을 확정한다.
        </p>
        <ExplainedFormula
          question="n=3t+1일 때 블록 인증서와 이중 인증서에 각각 몇 표가 필요할까?"
          idea={<>두 단계 모두 서로 다른 복제본 2t+1곳이 보낸 표가 필요하다. 두 정족수는 적어도 t+1곳에서 겹친다. 겹친 곳에서 최대 t곳이 잘못 동작해도 정상 복제본이 하나 이상 남는다.</>}
          formula={String.raw`|Q_1|\ge 2t+1,\quad |Q_2|\ge 2t+1`}
          mobileFormula={String.raw`\begin{gathered}|Q_1|\ge 2t+1,\quad\\|Q_2|\ge 2t+1\end{gathered}`}
          annotatedFormula={String.raw`\underbrace{|Q_1|\ge 2t+1}_{\text{블록에 대한 첫 표}}\qquad\underbrace{|Q_2|\ge 2t+1}_{\text{인증서에 대한 두 번째 표}}`}
          operations={[
            { expression: "n=3t+1", annotation: ["전체 복제본 수와 허용하는 비잔틴 장애 수의 관계를 나타낸다.", "n=4이면 t=1이다."] },
            { expression: "2t+1=3", annotation: ["B20의 첫 인증서는 서로 다른 복제본의 표 3개로 만든다.", "이중 인증서에는 두 번째 표 3개가 필요하다."] },
            { expression: String.raw`|Q_a\cap Q_b|\ge t+1`, annotation: ["크기가 각각 2t+1인 두 집합은 최소 t+1곳에서 겹친다.", "t=1인 예에서는 두 곳이 겹치고 그중 적어도 한 곳은 정상 복제본이다."] },
          ]}
          terms={[
            { symbol: "Q₁", name: "첫 번째 표 집합", description: "같은 B20과 뷰 20을 인증하는 서로 다른 복제본들의 표다." },
            { symbol: "Q₂", name: "두 번째 표 집합", description: "검증한 C20(B20)을 다시 인증하는 서로 다른 복제본들의 표다." },
            { symbol: "t", name: "비잔틴 장애의 상한", description: "3t+1대 가운데 임의로 잘못 동작할 수 있는 최대 복제본 수다." },
          ]}
          assumptions={[
            "위원회 구성을 고정하고 같은 복제본이 중복해 보낸 표는 한 번만 센다.",
            "표가 가리키는 뷰와 블록 해시, 인증서가 유효한 범위를 모두 검증한다.",
            "복제본은 같은 뷰의 같은 단계에서 서로 충돌하는 두 값에 모두 투표하지 않는다.",
            "인증서만으로 블록 본문을 저장했거나 애플리케이션이 실행을 마쳤다고 볼 수 없다.",
          ]}
          interpretation="n=4, t=1이면 첫 표 3개로 C20(B20)을 만든다. 두 번째 표 3개로는 C20(C20(B20))을 만든다. 두 인증서에 필요한 표 수는 같아도 각 표로 확인한 대상은 다르다."
        />
        <div id="paper-hotstuff2-steady">
          <CitationBlock source="HotStuff-2 §4 · View Protocol" citeKey={1} href="https://eprint.iacr.org/2023/397.pdf#page=4">
            <p><strong>문제:</strong> 부분 동기 네트워크에서 통신량을 선형으로 유지하면서 한 뷰에서 합의를 두 단계로 진행해야 한다.</p>
            <p><strong>기여:</strong> 블록 인증서와 이중 인증서를 정의하고 잠금을 갱신해 다음 주 노드로 두 번째 표(vote2)를 보내는 절차를 정했다.</p>
            <p><strong>전제:</strong> 인증된 복제본 3t+1대와 최대 t개의 비잔틴 장애를 가정한다. 임계 서명과 부분 동기 모델을 사용한다.</p>
            <p><strong>근거 범위:</strong> 논문 그림 1(Figure 1)의 정상 상태에서 한 뷰를 진행하는 절차와 정족수 규칙을 다룬다.</p>
            <p><strong>말하지 않는 것:</strong> 인증서 두 개가 있다고 해서 블록 본문 저장과 상태 실행까지 자동으로 끝나는 것은 아니다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="view-sync" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">02 · 새 뷰를 시작하는 두 가지 방법</p>
          <h2 className="mt-2 text-2xl font-bold">직전 뷰의 증거가 없으면 표를 세고도 더 기다린다</h2>
        </header>
        <Hotstuff2EntryViz />


        <p>
          느린 경로에서는 주 노드가 잠금 보고 2t+1개로 상태 인증서를 만들어 뿌리지 않는다. 그 묶음을 복제본마다 보내면 한 뷰에 전달할 양이 O(n²)으로 늘어난다. HotStuff-2의 주 노드는 Ppc + Δ만큼 기다려 정상 복제본의 잠금 보고를 모두 받는다. 그중 가장 높은 인증서 하나만 골라 제안에 담는다.
        </p>
        <LockWaitViz />
        <p>
          페이스메이커(pacemaker)가 정상 복제본들을 같은 뷰에 모을 때 허용하는 진입 시각의 차이가 Ppc다. 논문에서 예로 든 RareSync와 Lewis-Pye 계열은 Ppc = 2Δ로 둔다. GST 전에는 이 시간 안에 메시지가 도착한다는 보장이 없어 진행이 멈출 수 있다. 어느 경우든 제안의 인증서가 자신의 잠금(lock)보다 낮다면 복제본은 투표하지 않는다.
        </p>
        <Hotstuff2EntryDecisionViz />
        <div id="paper-hotstuff2-pacemaker">
          <CitationBlock source="HotStuff-2 §4 · Pacemaker and view entry" citeKey={2} href="https://eprint.iacr.org/2023/397.pdf#page=5">
            <p><strong>문제:</strong> 이전 주 노드가 멈춰도 아직 드러나지 않은 높은 잠금을 놓치지 않아야 한다. 정상 주 노드가 계속 이어질 때는 Δ를 매번 다 기다리지 않고 진행해야 한다.</p>
            <p><strong>기여:</strong> 직전 뷰의 이중 인증서를 쓰는 빠른 경로와 Ppc+Δ를 기다리는 느린 경로를 구분했다.</p>
            <p><strong>전제:</strong> GST 뒤 메시지 지연의 상한 Δ와 페이스메이커가 보장하는 뷰 진입 시각의 최대 차이 Ppc를 사용한다.</p>
            <p><strong>근거 범위:</strong> 논문 그림 2(Figure 2)의 페이스메이커와 §4.1의 지연 및 통신량 분석에 해당한다.</p>
            <p><strong>말하지 않는 것:</strong> 먼저 도착한 잠금 보고 2t+1개만으로 모든 정상 복제본 중 가장 높은 잠금을 알 수 있다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="release" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">03 · 확인 경계</p>
          <h2 className="mt-2 text-2xl font-bold">두 경로의 비용을 따로 재고 마지막에 블록 실행을 확인한다</h2>
        </header>
        <ShortExplainer spec={COST} />

        <p>
          두 단계라는 말만으로 실제 지연을 알 수는 없다. 정상 주 노드가 이어져 직전 뷰의 이중 인증서를 받는 경우와 이전 주 노드가 실패해 Ppc+Δ를 기다리는 경우를 나눠 잰다. 메시지 수와 인증자 수, 블록 본문의 바이트 수, 서명 검증과 시간 초과 인증서(timeout certificate)에 드는 비용도 따로 기록한다.
        </p>
        <p>
          복제본은 재시작하면 가장 높은 인증서와 이중 인증서, 현재 잠금과 뷰, 마지막 실행 위치를 복구한다. 인증서만 남고 B20의 본문이나 부모 블록이 없다면 해시를 따라 빠진 블록을 받은 뒤에 실행한다. 클라이언트에게 응답하기 전에는 상태를 같은 순서로 바꿨을 때 같은 결과가 나오는지도 확인한다.
        </p>
        <h3 className="text-xl font-semibold">혼동하기 쉬운 네 가지 조건</h3>
        <Hotstuff2FailureTable />
        <div id="paper-hotstuff2">
          <CitationBlock source="HotStuff-2: Optimal Two-Phase Responsive BFT · ePrint 2023/397" citeKey={3} href="https://eprint.iacr.org/2023/397">
            <p><strong>문제:</strong> 조건이 좋을 때 두 단계만큼의 지연으로 응답하고 정상 경로의 통신량은 선형으로 유지해야 한다. 실제 지연에 맞춰 진행하면서 최악의 통신량은 제곱 수준으로 제한해야 한다.</p>
            <p><strong>기여:</strong> 두 단계 합의와 직전 뷰의 이중 인증서가 있는지에 따라 동작하는 페이스메이커를 하나의 프로토콜로 제시했다.</p>
            <p><strong>전제:</strong> 부분 동기 네트워크와 인증된 복제본 3t+1대, 임계 서명과 논문이 정의한 페이스메이커를 사용한다.</p>
            <p><strong>근거 범위:</strong> 논문의 프로토콜과 안전성 및 진행성 증명, 통신량에 관한 점근적 분석을 다룬다.</p>
            <p><strong>말하지 않는 것:</strong> 모든 뷰가 기다림 없이 진행되거나 다른 사람이 만든 구현의 성능과 복구 능력까지 검증됐다고 볼 수는 없다.</p>
          </CitationBlock>
        </div>
      </section>
    </article>
  );
}
