import ShortExplainer from "@/components/viz/ShortExplainer";
import { RESUME } from "./viz/sectionHeads.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import { HotstuffChainViz, HotstuffFailureTable, HotstuffRecoveryViz, HotstuffSafeVoteViz } from "./viz/ModernHotstuffViz";
import NewViewCountViz from "./viz/NewViewCountViz";
import ThreeChainLinkViz from "./viz/ThreeChainLinkViz";

export default function ModernHotstuffArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">HotStuff · PBFT 다음의 질문</p>
          <h2 className="text-3xl font-bold tracking-tight">주 노드가 자주 바뀌어도 이전 합의를 간단히 이어받을 수 있을까?</h2>
        </header>
        <HotstuffChainViz />

        <p className="text-lg leading-8 text-foreground/90">
          PBFT에서는 주 노드가 바뀌면 새 주 노드가 여러 복제본의 준비 증거로 순번표를 다시 만든다. HotStuff에서는 블록마다 충분한 표를 모았다는 증거인 정족수 증서(QC)를 다음 블록으로 넘긴다. PBFT에서 살펴본 Alice의 송금을 B10에 넣었다고 하자. 그림에서 B11과 B12, B13이 각각 앞선 블록의 QC를 어떻게 이어받는지 볼 수 있다.
        </p>

        <aside className="border-l-2 border-primary bg-primary/5 p-5 text-sm leading-6">
          <strong>B10의 확정 조건</strong> QC 하나로 알 수 있는 것은 블록이 충분한 표를 받았다는 사실이다. Chained HotStuff에서 B10을 확정하려면 B11·B12·B13의 QC가 각각 바로 앞 부모를 가리켜 세 연결이 이어져야 한다.
        </aside>
      </section>

      <section id="qc-chain" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">01 · QC 사슬</p>
          <h2 className="mt-2 text-2xl font-bold">잠금은 투표할 수 있는 가지를 제한한다</h2>
        </header>
        <HotstuffSafeVoteViz />

        <p>
          제안에는 새 블록과 부모, 그 부모를 뒷받침하는 QC가 담긴다. 복제본은 제안이 현재 잠금(lock)으로 지키는 가지를 연장하면 투표할 수 있다. 충돌하는 가지라면 제안에 든 QC가 현재 잠금의 근거인 lockedQC보다 높은 뷰(view)를 증명해야 한다. 뷰 번호만 높거나 서명과 블록 해시가 맞지 않는 QC로는 이 조건을 통과할 수 없다.
        </p>
        <ExplainedFormula
          question="복제본은 어떤 두 경우에 제안 b에 투표할 수 있을까?"
          idea={<>현재 잠긴 가지를 연장하는 제안이면 된다. 다른 가지를 택하려면 현재 잠금보다 높은 뷰의 유효한 QC로 제안을 뒷받침해야 한다.</>}
          formula={"safe(b,q)=extends(b,locked)\\lor view(q)>view(lockedQC)"}
          mobileFormula={String.raw`\begin{gathered}
            safe(b,q)=\\
            extends(b,locked)\\
            \lor\,view(q)>\\
            view(lockedQC)
          \end{gathered}`}
          annotatedFormula={String.raw`\begin{gathered}
            \underbrace{safe(b,q)}_{\text{투표 가능}}=\underbrace{extends(b,locked)}_{\text{현재 가지 연장}}\\[4pt]
            \lor\underbrace{view(q)>view(lockedQC)}_{\text{더 높은 유효 QC}}
          \end{gathered}`}
          operations={[
            { expression: "extends(b,locked)=1", annotation: ["B12가 잠금으로 지키던 B11의 자식이면", "같은 가지를 연장하므로 투표할 수 있다."] },
            { expression: "view(q)>view(lockedQC)", annotation: ["다른 가지라면 제안을 뒷받침하는 QC의 뷰가", "현재 잠금의 근거인 QC의 뷰보다 높아야 한다."] },
            { expression: "E\\lor H", annotation: ["두 조건 중 하나를 충족해도 QC의 서명과", "블록 해시, 조상 관계를 따로 검증해야 한다."] },
          ]}
          terms={[
            { symbol: "b", name: "제안 블록", description: "현재 뷰에서 주 노드가 제안한 블록이다." },
            { symbol: "q", name: "justify QC", description: "제안한 블록의 부모나 더 안전한 가지를 뒷받침하는 정족수 증서다." },
            { symbol: "locked", name: "잠긴 블록", description: "복제본이 다른 가지에 다시 투표해 충돌하는 일을 막으려고 현재 지키는 블록이다." },
            { symbol: "lockedQC", name: "잠금의 근거인 QC", description: "복제본이 현재 잠금을 유지하는 근거다." },
          ]}
          assumptions={[
            "같은 위원회와 뷰, 블록 해시를 가리키는 유효한 표를 서로 다른 복제본 2f+1곳에서 모아 QC를 만든다.",
            "복제본은 같은 뷰의 같은 단계에서 두 번 투표하지 않으며 블록의 조상 관계를 검증한다.",
            "전체 복제본 3f+1대 중 최대 f대에서 비잔틴 장애가 일어날 수 있다.",
            "투표 규칙을 지켜 QC를 만들었어도 블록 본문을 저장했는지, 애플리케이션이 실행을 마쳤는지는 알 수 없다.",
          ]}
          interpretation="lockedQC가 뷰 11의 증서라면 같은 가지를 연장하는 B12에 투표할 수 있다. 충돌하는 가지는 뷰 12 이상의 유효한 QC가 있어야 검토한다. 제안에 숫자 12만 적혀 있다면 근거가 부족하다."
        />

        <p>
          n=4, f=1일 때 같은 블록과 뷰를 가리키는 유효한 표 3개로 QC를 만든다. 임계 서명(threshold signature)을 쓰면 표들을 짧은 서명 하나로 나타낼 수 있다. 그래도 누가 투표했는지, 어느 위원회와 뷰의 표인지, 어떤 블록 해시를 가리키는지 검증해야 한다.
        </p>
        <ThreeChainLinkViz />
        <p>
          Chained HotStuff에서는 연속된 블록마다 앞선 QC를 실어 여러 논리 단계를 겹쳐 처리한다. B11이 QC10을, B12가 QC11을, B13이 QC12를 담아 각각 바로 앞 부모와 연결되면 B10을 확정한다. B12가 B11을 건너뛰고 QC10을 담으면 높이가 연속이어도 세 연결로 이뤄진 사슬(three-chain)이 성립하지 않는다.</p><p>B13이 부모 B12 대신 형제 블록의 QC를 가져왔다고 하자. Algorithm 3(Chained HotStuff)은 b*.parent = b″까지 확인하므로 B10을 확정하지 못한다. 반면 사건에 따라 동작하는 Algorithm 4의 확정 조건은 b″.parent = b′와 b′.parent = b만 본다. 형제 블록 쪽 사슬이 바로 앞 부모로 이어지면 이 사슬을 근거로 B10을 확정할 수 있다.
        </p>
        <div id="paper-hotstuff-chain">
          <CitationBlock source="HotStuff v6 §4–5 — safeNode and Chained HotStuff" citeKey={1} href="https://arxiv.org/html/1803.05069v6#S4">
            <p><strong>문제:</strong> 잠금의 안전성을 지키면서 주 노드의 교체와 여러 합의 단계를 단순한 사슬로 표현해야 한다.</p>
            <p><strong>기여:</strong> safeNode 판정과 QC, one/two/three-chain, 사슬을 이용한 확정 규칙을 정의했다.</p>
            <p><strong>전제:</strong> 인증된 복제본 3f+1대와 임계 서명, 유효한 QC와 블록의 조상 관계를 사용한다.</p>
            <p><strong>근거 범위:</strong> arXiv v6의 Basic HotStuff와 Chained HotStuff 알고리즘(Algorithm 3)을 다룬다. 형제 블록의 QC 사례는 Algorithm 3의 결정 조건(decide)을 기준으로 삼았다. §6에서 사건별로 처리하는 Algorithm 4의 확정 조건(commit)과는 차이가 있다.</p>
            <p><strong>말하지 않는 것:</strong> 높이가 연속인 블록 세 개만 보고 확정해도 된다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="pacemaker" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">02 · 주 노드 교체</p>
          <h2 className="mt-2 text-2xl font-bold">주 노드를 바꿔도 안전하게 투표하는 규칙은 그대로다</h2>
        </header>
        <HotstuffRecoveryViz />


        <p>
          주 노드가 멈추면 페이스메이커(pacemaker)가 복제본들을 다음 뷰로 넘긴다. 복제본마다 새 주 노드에게 보고를 하나씩 보낸다. 새 주 노드는 유효한 NEW-VIEW를 2f+1개 모아 가장 높은 QC를 고른 뒤 이 증서가 인증한 블록을 부모로 새 블록을 제안한다. 새로 모은 표는 QC 하나로 만들어 배포한다. 이 방식으로 주 노드를 교체할 때 인증자 수를 복제본 수에 비례하도록 구성할 수 있다.
        </p>
        <NewViewCountViz />
        <p>
          논문에서 선형으로 늘어난다고 설명한 대상은 인증자 수다. 블록 본문 전체의 바이트 수와 서명 검증에 쓰는 CPU 시간은 따로 계산한다. 주 노드가 잇달아 잘못 동작해 여러 뷰를 거치면 전체 비용이 항상 O(n)에 머물지는 않는다. 비교할 때는 인증자 수와 메시지 수, 전송한 본문의 바이트 수와 암호 연산을 나눠 잰다.
        </p>
        <p>
          실제 메시지 지연에 맞춰 진행할 수 있는 성질(optimistic responsiveness)에도 조건이 있다. GST 뒤에 정상 주 노드가 정해지고 정상 복제본들이 같은 뷰에 모여야 한다. 그래야 매 단계에서 알려진 최대 지연 Δ를 다 기다릴 필요가 없다. GST 전에는 처리가 멈출 수 있지만 잠금과 QC 검증은 계속 지켜야 한다.
        </p>
        <div id="paper-hotstuff">
          <CitationBlock source="HotStuff: BFT Consensus in the Lens of Blockchain · arXiv v6" citeKey={2} href="https://arxiv.org/abs/1803.05069v6">
            <p><strong>문제:</strong> 부분 동기 네트워크에서 주 노드를 선형 비용으로 교체하면서 실제 메시지 지연에 맞춰 진행할 수 있어야 한다.</p>
            <p><strong>기여:</strong> 임계 서명을 이용한 QC와 safeNode, 세 연결을 거친 확정 규칙을 제시했다. 진행을 맡은 페이스메이커를 안전성을 지키는 부분과 분리했다.</p>
            <p><strong>전제:</strong> GST 뒤의 지연 상한을 알고 주 노드가 정상이라고 가정한다. 인증된 복제본 3f+1대에서 비잔틴 장애는 최대 f개까지 허용한다.</p>
            <p><strong>근거 범위:</strong> arXiv v6에 실린 프로토콜과 증명, 당시의 평가에 해당한다.</p>
            <p><strong>말하지 않는 것:</strong> 논문에서 잰 초당 처리량(TPS)과 지연을 현재 체인이나 다른 구현에 그대로 적용할 수는 없다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="release" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">03 · 재시작과 검증</p>
          <h2 className="mt-2 text-2xl font-bold">QC를 복구해도 블록 본문과 실행 상태는 따로 확인한다</h2>
        </header>
        <ShortExplainer spec={RESUME} />

        <p>
          복제본은 재시작할 때 영구 저장소에 남긴 highestQC와 lockedQC, 마지막 실행 위치를 읽는다. QC만 남고 블록 본문이나 부모 가지가 없다면 해시를 따라가며 빠진 블록을 받는다. QC 서명과 뷰, 블록 해시와 조상 관계를 모두 검증한 뒤 확정된 요청을 같은 순서로 실행한다.
        </p>
        <p>
          논문 저자들은 알고리즘이 동작하는 모습을 보여 주는 초기 시제품 libhotstuff를 만들었다. 여기서는 고정한 커밋의 코드에서 확인할 수 있는 동작과 README에 적힌 한계까지 다룬다. 현재 운영 환경에서 저장한 데이터의 내구성과 보안 지원, 장애 복구가 모두 해결됐다고 단정할 수 없다.
        </p>
        <h3 className="text-xl font-semibold">반드시 거절하거나 멈춰야 하는 사례</h3>
        <HotstuffFailureTable />
        <p className="text-sm leading-6 text-muted-foreground">
          표는 앞으로 검증할 계획을 정리한 것이다. 측정 결과를 제시하는 표는 아니다. 어느 장애에서나 충돌한 확정은 0건이어야 한다. GST 뒤에 정상 주 노드와 정상 복제본 2f+1대가 같은 뷰에 모이면 처리가 다시 진행돼야 한다.
        </p>
        <div id="paper-libhotstuff">
          <CitationBlock source="libhotstuff prototype · commit 34aa507" citeKey={3} type="code" href="https://github.com/hot-stuff/libhotstuff/tree/34aa50796f201aaab91c4db5aae9d3b7aceddb5c">
            <p><strong>문제:</strong> 논문에서 사건에 따라 동작하는 HotStuff의 핵심을 재사용 가능한 상태 머신 복제 라이브러리로 구현해야 한다.</p>
            <p><strong>기여:</strong> 합의 절차와 QC 및 블록 자료형, 네트워크 예제를 교체 가능한 페이스메이커에 연결했다.</p>
            <p><strong>전제:</strong> 당시의 커밋 34aa507과 그 시점에 쓰던 암호 및 네트워크 의존성을 고정한다.</p>
            <p><strong>근거 범위:</strong> 논문 저자들이 작성한 시제품 소스와 README에 밝힌 기능 범위까지다.</p>
            <p><strong>말하지 않는 것:</strong> 지속적인 제품 지원과 영속적인 상태 복구, 현재의 보안 감사나 일정한 성능을 보장하지 않는다.</p>
          </CitationBlock>
        </div>
      </section>
    </article>
  );
}
