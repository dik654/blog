import ShortExplainer from "@/components/viz/ShortExplainer";
import { CHECK } from "./viz/sectionHeads.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import { DittoFallbackViz, JolteonDittoFailureTable, JolteonPathViz, JolteonTimeoutViz } from "./viz/ModernJolteonDittoViz";
import TimeoutFloorViz from "./viz/TimeoutFloorViz";
import TwoChainShapeViz from "./viz/TwoChainShapeViz";

export default function ModernJolteonDittoArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">Jolteon·Ditto · HotStuff-2 다음의 질문</p>
          <h2 className="text-3xl font-bold tracking-tight">주 노드가 멈추거나 통신 지연이 길어지면 어떻게 합의를 이어갈까?</h2>
        </header>
        <JolteonPathViz />

        <p className="text-lg leading-8 text-foreground/90">
          앞 글에서 본 HotStuff-2는 직전 뷰의 이중 인증서가 없으면 정해진 시간까지 기다렸다. Jolteon은 정상 라운드가 이어지면 인증된 두 블록으로 확정을 내린다. 주 노드가 멈춘 라운드에서는 시간 초과 메시지를 2f+1개 모은다. 이 메시지들에 담긴 가장 높은 QC가 다음 제안이 지켜야 할 하한이 된다. 그림에서는 Alice의 요청이 담긴 B10을 정상 경로에서 확정하는 과정을 볼 수 있다.
        </p>

        <aside className="border-l-2 border-primary bg-primary/5 p-5 text-sm leading-6">
          <strong>결정과 응답의 차이</strong> Jolteon의 TC만으로 블록을 확정할 수 없다. Ditto의 MVBA가 블록을 결정했더라도 바로 클라이언트에게 결과를 보내기에는 이르다.
        </aside>
      </section>

      <section id="jolteon-path" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">01 · 정상 라운드</p>
          <h2 className="mt-2 text-2xl font-bold">인증된 두 블록이 연속 라운드에서 부모와 자식으로 이어져야 한다</h2>
        </header>
        <TwoChainShapeViz />

        <p>
          B10에 보낸 표는 11라운드의 주 노드에게 모여 QC10이 된다. 11라운드의 제안 B11이 부모 인증서로 QC10을 담았다면 복제본은 자신이 본 가장 높은 증서(qchigh)를 QC10으로 올리고 B11에 투표한다. QC11이 생기면 B10과 B11은 모두 인증된 상태다. 두 블록이 직접 이어지고 라운드도 10과 11로 연속임을 확인하면 B10과 그 조상을 확정한다.
        </p>

        <ExplainedFormula
          question="n=4, f=1일 때 QC에는 몇 표가 필요하며 두 블록의 연결에서 무엇을 확인할까?"
          idea={<>서로 다른 복제본 2f+1곳이 보낸 표로 QC를 만든다. 확정할 때는 인증된 두 블록이 서로 부모와 자식이고 라운드도 정확히 한 칸 차이인지 확인한다.</>}
          formula={String.raw`|QC_r|\ge 2f+1,\qquad B_{r+1}.parent=QC_r.block`}
          mobileFormula={String.raw`\begin{gathered}|QC_r|\ge 2f+1,\qquad\\B_{r+1}.parent=\\QC_r.block\end{gathered}`}
          annotatedFormula={String.raw`\begin{gathered}\underbrace{|QC_r|\ge 2f+1}_{\text{같은 블록에 대한 정족수}}\qquad\\[4pt]\underbrace{B_{r+1}.parent=QC_r.block}_{\text{직접 이어진 연속 round}}\end{gathered}`}
          operations={[
            { expression: "n=3f+1", annotation: ["n=4이면 f=1이다.", "복제본 중 최대 한 대가 잘못 동작할 수 있다."] },
            { expression: "2f+1=3", annotation: ["B10을 인증할 QC에는 서로 다른 표 3개가 필요하다.", "B11의 QC에도 그만큼의 표가 필요하다."] },
            { expression: "B11.round=B10.round+1", annotation: ["두 라운드는 10과 11처럼 연속이어야 한다.", "높이만 인접하거나 라운드를 건너뛰면 두 블록의 연결(two-chain)이 성립하지 않는다."] },
          ]}
          terms={[
            { symbol: "QCᵣ", name: "r라운드의 블록 인증서", description: "같은 라운드와 블록에 대해 서로 다른 복제본이 보낸 2f+1개의 표다." },
            { symbol: "qchigh", name: "가장 높은 QC", description: "복제본이 지금까지 확인한 가장 높은 인증서로 Jolteon에서 한 블록을 잠그는 상태(one-chain lock)를 나타낸다." },
            { symbol: "Bᵣ₊₁", name: "다음 라운드의 블록", description: "정상 경로에서는 직전 라운드의 QC가 인증한 블록을 직접 이어야 한다." },
          ]}
          assumptions={[
            "위원회와 시기(epoch), 라운드와 블록 해시, 서로 다른 서명자를 검증한다.",
            "같은 라운드에서 충돌하는 두 블록에 모두 투표하지 않는다.",
            "두 블록이 부모와 자식인지, 라운드가 연속인지 둘 다 확인한다.",
            "확정 증거와 애플리케이션의 실행 결과를 따로 확인한다.",
          ]}
          interpretation="n=4, f=1이면 B10과 B11의 QC에 각각 표 3개가 필요하다. QC10이 인증한 B10을 직접 잇는 11라운드의 B11까지 인증돼야 B10을 확정할 수 있다."
        />
      </section>

      <section id="timeout-path" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">02 · 주 노드가 멈춘 라운드</p>
          <h2 className="mt-2 text-2xl font-bold">시간 초과 인증서는 다음 제안에서 고를 수 있는 부모의 하한을 정한다</h2>
        </header>
        <JolteonTimeoutViz />


        <p>
          주 노드가 멈추면 복제본마다 라운드와 qchigh를 담은 시간 초과 메시지(timeout)를 모두에게 보낸다. 같은 라운드의 메시지를 2f+1개 모으면 시간 초과 인증서(TC)가 된다. 다음 주 노드는 TC 안에서 가장 높은 QC를 고른 뒤 그 블록을 잇는 제안에 TC 전체를 붙여 보낸다. 정상 라운드의 통신량은 선형이지만 장애 뒤 뷰를 바꾸는 제안은 크기가 O(n)이고 전체 전달량은 O(n²)이다.
        </p>
        <TimeoutFloorViz />
        <p>
          TC와 QC는 정족수가 같아도 역할이 다르다. QC는 블록 하나가 투표에서 정족수를 채웠음을 보여 준다. TC는 장애 뒤의 새 제안이 TC에 담긴 가장 높은 QC보다 낮은 증서를 근거로 삼지 못하게 한다. TC만 보고 블록을 확정하거나 TC에서 임의로 낮은 QC를 골라 제안하면 안전 규칙을 어기게 된다.
        </p>
        <div id="paper-jolteon">
          <CitationBlock source="Jolteon and Ditto §3 · Figure 2" citeKey={1} href="https://arxiv.org/pdf/2106.10362#page=5">
            <p><strong>문제:</strong> HotStuff 계열에서 확정까지 걸리는 시간을 줄이면서 장애가 난 라운드 뒤에도 제안을 안전하게 이어갈 부모를 골라야 한다.</p>
            <p><strong>기여:</strong> 인증 블록 하나를 잠그고 두 블록의 연결로 확정하는 규칙과 qchigh를 2f+1개 담은 시간 초과 인증서에 따른 투표 규칙을 정의했다.</p>
            <p><strong>전제:</strong> 인증된 복제본 n=3f+1대에서 비잔틴 장애를 최대 f개로 가정한다. 임계 서명과 부분 동기 환경에서 작동하는 페이스메이커를 사용한다.</p>
            <p><strong>근거 범위:</strong> 논문 그림 2(Figure 2)의 Jolteon 정상 경로와 페이스메이커, §3.1의 통신량 분석을 다룬다.</p>
            <p><strong>말하지 않는 것:</strong> TC로 블록을 확정할 수 있다는 뜻은 아니다. 높이가 인접한 두 블록이 언제나 유효한 연결을 이루는 것도 아니다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="ditto-fallback" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">03 · 비동기 대체 경로</p>
          <h2 className="mt-2 text-2xl font-bold">Ditto는 잠금 상태를 검증한 후보만 MVBA에 넘긴다</h2>
        </header>
        <DittoFallbackViz />

        <p>
          부분 동기 프로토콜은 GST 전의 긴 비동기 구간에서 안전하게 멈출 수 있다. Ditto는 같은 뷰의 시간 초과 메시지를 2f+1개 모으면 Jolteon의 페이스메이커 대신 비동기 대체 경로(fallback)를 연다. 곧바로 합의를 시작하지는 않는다. 먼저 각 복제본이 qchigh를 담은 증거(proof)를 전파한다. 상대는 이를 확인하거나 더 높은 QC를 돌려준다.
        </p>

        <p>
          MVBA는 후보가 유효한지 판단할 때 현재 상태를 반영한다. 후보의 뷰와 부모 QC의 뷰, 라운드가 이어지는지와 앞에서 받은 증거를 함께 확인한다. MVBA가 블록 B를 결정하면 복제본은 B와 조상을 확정하고 B의 표를 다시 전파한다. 그 뒤 대체 경로를 사용 중이라는 표시를 지우고 B가 인증될 때까지 기다려야 정상 경로로 돌아갈 수 있다.
        </p>
        <div id="paper-jolteon-ditto">
          <CitationBlock source="Jolteon and Ditto §4 · Figure 3" citeKey={2} href="https://arxiv.org/abs/2106.10362">
            <p><strong>문제:</strong> 통신이 정상일 때는 선형 통신량을 유지하고 비동기 구간이 길어지거나 주 노드가 공격을 받을 때도 합의를 이어갈 수 있어야 한다.</p>
            <p><strong>기여:</strong> Jolteon의 정상 경로와 현재 상태를 확인하는 MVBA 기반의 비동기 대체 경로가 같은 잠금 상태를 이어 쓰도록 연결했다.</p>
            <p><strong>전제:</strong> 인증된 복제본 n=3f+1대와 최대 f개의 비잔틴 장애를 가정한다. 무작위성을 사용하는 MVBA의 합의와 유효성, 종료 조건을 이용한다.</p>
            <p><strong>근거 범위:</strong> 논문 그림 3(Figure 3)의 대체 경로 상태 전이와 §4의 안전성 및 통신량 분석을 다룬다.</p>
            <p><strong>말하지 않는 것:</strong> 네트워크 상태를 예측해 더 빠른 경로를 고르는 방식은 아니다. MVBA가 결정해도 애플리케이션 실행과 외부 결과 전달이 모두 끝났다고 볼 수는 없다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="release" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">04 · 근거의 범위</p>
          <h2 className="mt-2 text-2xl font-bold">논문에서 설명한 절차를 제품 코드에서 어디까지 확인할 수 있을까?</h2>
        </header>
        <ShortExplainer spec={CHECK} />

        <p>
          논문에는 비동기 대체 경로의 구현과 평가가 오래됐고 Jolteon과 Ditto의 동기 경로 구현은 최신이라고 적혀 있다. 따라서 통신량과 진행에 관한 증명은 당시 실험 수치와 나눠 봐야 한다. 실제 적용을 검토할 때는 정상 경로와 시간 초과, 대체 경로 진입, MVBA의 결정, 결정한 블록의 재인증과 재시작을 같은 버전에서 다시 측정해야 한다.
        </p>
        <p>
          비교할 Aptos 코드는 <code>aptos-node-v1.48.6</code> 태그로 고정한다. 이 버전에서 라운드를 관리하는 코드에는 Proposal, Vote, QC, TwoChainTimeoutCertificate, OrderVote를 처리하는 경로가 있다. 이 사실만으로 Ditto 논문에서 설명한 상태 기반 MVBA 대체 경로를 그대로 구현했다고 결론 내릴 수는 없다. 2026년 11월에도 더 새로운 버전이 있었으므로 v1.48.6을 현재 최신 코드라고 부르지 않는다.
        </p>
        <h3 className="text-xl font-semibold">구분할 다섯 가지 조건</h3>
        <JolteonDittoFailureTable />
        <div id="paper-aptos-round-v1486">
          <CitationBlock source="Aptos Core · aptos-node-v1.48.6 round_manager.rs" citeKey={3} type="code" href="https://github.com/aptos-labs/aptos-core/blob/aptos-node-v1.48.6/consensus/src/round_manager.rs">
            <p><strong>문제:</strong> 고정한 Aptos 버전에서 실제 합의 메시지와 처리 함수가 어떻게 연결되는지 확인해야 한다.</p>
            <p><strong>기여:</strong> ProposalMsg, VoteMsg, RoundTimeoutMsg, OrderVoteMsg와 TwoChainTimeoutCertificate를 검증하고 처리하는 이벤트 경로를 제공한다.</p>
            <p><strong>전제:</strong> 태그 <code>aptos-node-v1.48.6</code>과 커밋 <code>e9051e97994eb73b18c185268953efa68586f9fa</code>를 고정한다.</p>
            <p><strong>근거 범위:</strong> 이 태그의 라운드 관리 코드가 직접 처리하는 합의 메시지 범위로 한정한다.</p>
            <p><strong>말하지 않는 것:</strong> 이 파일이 논문 속 Ditto의 MVBA 대체 경로를 그대로 구현한다거나 현재 최신 Aptos 합의 전체를 대표한다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
      </section>
    </article>
  );
}
