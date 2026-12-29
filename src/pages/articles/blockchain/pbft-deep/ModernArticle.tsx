import ShortExplainer from "@/components/viz/ShortExplainer";
import { REPLY } from "./viz/sectionHeads.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import { PbftNormalViz, PbftPredicateViz, PbftRecoveryViz, PbftTestTable } from "./viz/ModernPbftViz";
import EquivocationViz from "./viz/EquivocationViz";
import WatermarkViz from "./viz/WatermarkViz";

export default function ModernPbftArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">PBFT · 요청 한 건의 전체 흐름</p>
          <h2 className="text-3xl font-bold tracking-tight">복제본 하나가 거짓말해도 나머지는 같은 차례로 처리할 수 있을까?</h2>
        </header>
        <PbftNormalViz />

        <p className="text-lg leading-8 text-foreground/90">
          Alice가 Bob에게 10을 보내 달라고 요청한다. 이 요청을 복제본 4대가 처리한다고 하자. PBFT에서 맞춰야 할 것은 요청 내용만이 아니다. 현재 주 노드의 임기인 뷰(<em>view</em>), 실행 순번(<em>sequence</em>), 요청을 식별하는 해시를 한 묶음으로 고정한다. 제안을 받은 복제본이 언제 실행할 수 있는지, 클라이언트가 언제 성공으로 판단하는지 따라가 보자.
        </p>

        <aside className="border-l-2 border-primary bg-primary/5 p-5 text-sm leading-6">
          <strong>복제본과 클라이언트의 판단</strong> 복제본 하나가 같은 제안을 충분히 확인한 상태를 prepared라고 한다. 그 복제본이 실행 조건까지 갖추면 committed-local이 된다. 클라이언트는 실행 결과가 같은 응답을 <code>f+1</code>곳에서 받은 뒤에야 성공으로 판단한다.
        </aside>
      </section>

      <section id="normal-case" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">01 · 정상 처리</p>
          <h2 className="mt-2 text-2xl font-bold">준비 표와 확정 표는 무엇을 각각 증명할까?</h2>
        </header>
        <EquivocationViz />


        <p>
          주 노드는 PRE-PREPARE로 요청을 몇 번째에 놓았는지 알린다. 백업은 먼저 서명과 요청 해시를 확인한다. 이어서 지금의 뷰가 맞는지, 허용한 순번 안에 드는지, 같은 자리에 다른 요청을 이미 받지는 않았는지 검사한다. 이 조건을 만족한 백업만 PREPARE를 보낸다. 잘못된 주 노드가 같은 순번에 두 요청을 나눠 보내도 정상 복제본은 양쪽에 동의하지 않는다.
        </p>
        <p>
          PREPARE는 같은 뷰에서 같은 순서를 봤다는 증거다. 그 증거를 다음 뷰까지 넘길 만큼 충분한 정상 복제본이 봤는지는 COMMIT으로 확인한다. 같은 표를 두 번 센다고 생각하면 COMMIT만 모은 복제본이 요청 본문과 PRE-PREPARE를 확인하지 않은 채 상태를 바꿀 수 있다.
        </p>
        <ExplainedFormula
          question="복제본 하나가 42번 요청을 실행하려면 어떤 증거를 차례로 확인해야 할까?"
          idea={<>요청과 제안을 PREPARE 증거에 묶어 확인하면 prepared가 된다. 그 복제본이 COMMIT도 정족수만큼 모으면 committed-local이 된다.</>}
          formula={String.raw`\begin{aligned}prepared_i&=PP_i\land |P_i|\ge 2f\\committedLocal_i&=prepared_i\land |C_i|\ge 2f+1\end{aligned}`}
          mobileFormula={String.raw`\begin{gathered}
            prepared_i=\\
            PP_i\land |P_i|\ge 2f\\[5pt]
            committedLocal_i=\\
            prepared_i\land\\
            |C_i|\ge 2f+1
          \end{gathered}`}
          annotatedFormula={String.raw`\begin{gathered}
            \underbrace{prepared_i}_{\text{제안을 충분히 확인}}=\underbrace{PP_i}_{\text{요청과 PRE-PREPARE}}\\
            \land\underbrace{|P_i|\ge 2f}_{\text{서로 다른 백업의 PREPARE}}\\[5pt]
            \underbrace{committedLocal_i}_{\text{로컬 실행 조건}}=prepared_i\\
            \land\underbrace{|C_i|\ge 2f+1}_{\text{서로 다른 복제본의 COMMIT}}
          \end{gathered}`}
          operations={[
            { expression: String.raw`n=3f+1=4`, annotation: ["사례에서는 복제본 4대가 함께 일한다.", "임의로 잘못 동작할 수 있는 복제본은 최대 1대다."] },
            { expression: String.raw`2f=2`, annotation: ["PRE-PREPARE와 PREPARE 2개가 모여야 prepared가 된다.", "PREPARE는 서로 다른 백업이 보낸 것이어야 한다."] },
            { expression: String.raw`2f+1=3`, annotation: ["복제본이 prepared에 이른 뒤 COMMIT 3개도 갖춰야 committed-local이 된다.", "COMMIT만 3개 모아서는 실행할 수 없다."] },
          ]}
          terms={[
            { symbol: "PPᵢ", name: "승인한 제안", description: "복제본 i가 요청 본문과 PRE-PREPARE의 뷰, 순번, 요약값을 검증해 로그에 넣은 상태다." },
            { symbol: "Pᵢ", name: "일치하는 PREPARE 집합", description: "서로 다른 백업이 같은 뷰와 순번, 요약값에 보낸 유효한 PREPARE다." },
            { symbol: "Cᵢ", name: "일치하는 COMMIT 집합", description: "서로 다른 복제본이 같은 뷰와 순번, 요약값에 보낸 유효한 COMMIT이다." },
            { symbol: "f", name: "Byzantine fault 한도", description: "전체 3f+1대 중 임의로 잘못 동작할 수 있는 복제본의 최대 수다." },
          ]}
          assumptions={[
            "요청과 프로토콜 메시지가 인증됐는지 먼저 검증한다.",
            "같은 발신자가 보낸 메시지를 거듭 세지 않는다.",
            "복제본은 더 낮은 순번의 요청을 모두 실행한 뒤 지금 요청을 실행한다.",
            "이 판정만으로는 디스크에 영구 저장됐거나 외부 결제가 끝났다고 볼 수 없다.",
          ]}
          interpretation="n=4, f=1이라면 제안과 PREPARE 2개를 확인해야 prepared가 된다. 이 상태를 갖춘 복제본이 COMMIT 3개도 확인하면 committed-local이 된다. 서로 다른 단계의 증거는 한데 모아 세지 않는다."
        />
        <PbftPredicateViz />
        <div id="paper-pbft-normal">
          <CitationBlock source="PBFT paper §4.2 — Normal-Case Operation" citeKey={1} href="https://www.usenix.org/legacy/publications/library/proceedings/osdi99/full_papers/castro/castro_html/node4.html#SECTION00042000000000000000">
            <p><strong>문제:</strong> 잘못된 주 노드가 같은 순번에 다른 요청을 보내도 정상 복제본들이 실행할 순서는 갈리지 않아야 한다.</p>
            <p><strong>기여:</strong> 논문은 PRE-PREPARE를 승인하는 조건과 prepared와 committed-local을 판정하는 기준, 순서대로 실행하는 규칙을 정한다.</p>
            <p><strong>전제:</strong> 인증된 복제본 3f+1대 중 비잔틴 장애는 최대 f대라고 가정한다. 상태 머신은 결정적이고 해시는 충돌에 강해야 한다.</p>
            <p><strong>근거 범위:</strong> PBFT가 정상적으로 처리할 때 주고받는 메시지와 실행 조건에 한정한다.</p>
            <p><strong>말하지 않는 것:</strong> PREPARE나 COMMIT 하나만으로는 클라이언트의 성공이나 외부에 미친 효과의 영속성을 입증할 수 없다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="view-recovery" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">02 · 뷰 변경과 체크포인트</p>
          <h2 className="mt-2 text-2xl font-bold">새 주 노드는 이전 증거를 보고 순번표를 다시 만든다</h2>
        </header>
        <PbftRecoveryViz />


        <p>
          복제본이 요청을 실행하기 전에 대기 시간이 끝나면 다음 뷰로 옮긴다. 1999년 논문의 단순화된 절차에서는 새 주 노드가 자기 것을 포함해 VIEW-CHANGE <code>2f+1</code>개를 모은다. 순번마다 prepared 증거가 있으면 그중 가장 높은 이전 뷰의 값을 고른다. 증거가 없는 빈 순번은 아무 일도 하지 않는 null 요청으로 채운다. 백업도 같은 자료로 다시 계산하므로 새 주 노드가 증거를 빼거나 다른 값을 넣을 수 없다.
        </p>
        <WatermarkViz />
        <p>
          체크포인트를 기준으로 오래된 프로토콜 기록을 안전하게 지울 수 있다. 같은 순번과 상태 해시에 CHECKPOINT <code>2f+1</code>개가 모이면 안정된 체크포인트가 된다. 그때 순번 범위의 하한인 낮은 워터마크(watermark)를 올리고 예전 기록을 정리할 수 있다. 상태 자체를 잃은 복제본은 인증된 상태를 다시 받아 해시를 확인하고 체크포인트 뒤의 요청을 재생해야 한다.
        </p>
        <aside className="border-l-2 border-border p-4 text-sm leading-6 text-muted-foreground">
          여기서는 OSDI 1999 §4의 단순화된 PBFT를 기준으로 삼는다. 2002년 확장판에서는 뷰 변경과 복구가 반복될 때를 다루려고 P·Q 집합과 VIEW-CHANGE-ACK를 추가했다. 구현할 때 두 절차의 메시지 형식을 섞어 쓰면 안 된다.
        </aside>
        <div id="paper-pbft-recovery">
          <CitationBlock source="PBFT paper §4.3–4.4 — Garbage Collection and View Changes" citeKey={2} href="https://www.usenix.org/legacy/publications/library/proceedings/osdi99/full_papers/castro/castro_html/node4.html#SECTION00043000000000000000">
            <p><strong>문제:</strong> 주 노드를 바꿀 때도 이미 준비한 순번을 보존하면서 계속 쌓이는 기록을 안전하게 줄여야 한다.</p>
            <p><strong>기여:</strong> 안정된 체크포인트와 워터마크, VIEW-CHANGE와 NEW-VIEW를 이용한 재구성, 상태 전송 절차를 정한다.</p>
            <p><strong>전제:</strong> 유효한 증거 2f+1개와 모든 백업이 같은 결과를 다시 계산할 수 있는 순번별 선택 규칙을 사용한다.</p>
            <p><strong>근거 범위:</strong> OSDI 1999 논문에서 단순화해 설명한 복구와 기록 정리 절차에 해당한다.</p>
            <p><strong>말하지 않는 것:</strong> 한 복제본의 저장본이나 타이머만으로 모든 복제본이 복구 완료를 인정했다고 볼 수는 없다.</p>
          </CitationBlock>
        </div>
        <div id="paper-pbft-proactive">
          <CitationBlock source="Practical Byzantine Fault Tolerance and Proactive Recovery — TOCS 2002" citeKey={3} href="https://www.microsoft.com/en-us/research/wp-content/uploads/2017/01/p398-castro-bft-tocs.pdf">
            <p><strong>문제:</strong> 뷰 변경과 복제본 복구가 여러 차례 이어져도 한정된 공간에 이전 증거와 상태를 보존해야 한다.</p>
            <p><strong>기여:</strong> P·Q 기록과 VIEW-CHANGE-ACK, 상태 전송과 선제 복구(proactive recovery)를 포함하도록 절차를 확장했다.</p>
            <p><strong>전제:</strong> 논문이 정의한 인증 방식과 복구 주기, 취약한 시간 구간을 따른다.</p>
            <p><strong>근거 범위:</strong> 2002년의 확장 알고리즘과 당시 C++ BFT 라이브러리를 사용한 실험에 해당한다.</p>
            <p><strong>말하지 않는 것:</strong> 확장판의 메시지 구조 일부를 1999년의 단순화된 절차로 가져와도 안전하다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="release" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">03 · 사용자 결과와 검증</p>
          <h2 className="mt-2 text-2xl font-bold">복제본이 실행 조건을 갖추면 고객도 성공으로 볼 수 있을까?</h2>
        </header>
        <ShortExplainer spec={REPLY} />

        <p>
          committed-local은 복제본 한 대가 그 순번을 실행할 조건을 갖췄다는 판정이다. 복제본은 앞 순번부터 차례로 실행한 뒤 결과를 클라이언트에 보낸다. 클라이언트는 같은 타임스탬프와 결과가 담긴 응답을 서로 다른 복제본 <code>f+1</code>곳에서 받아야 결과를 받아들인다. n=4, f=1이라면 응답이 두 개 필요해서 적어도 하나는 정상 복제본이 보낸 결과다.
        </p>
        <p>
          답이 늦어 클라이언트가 같은 요청을 다시 보내더라도 복제본은 마지막 타임스탬프와 응답을 기억한다. 이미 처리했다면 이전 결과를 돌려준다. 이렇게 하면 PBFT 안에서는 같은 요청을 두 번 실행하지 않는다. 외부 결제와 다른 데이터베이스까지 통틀어 정확히 한 번만 실행된다는 보장이 저절로 생기지는 않는다.
        </p>
        <h3 className="text-xl font-semibold">장애를 겪은 뒤 무엇을 확인할까?</h3>
        <PbftTestTable />
        <p className="text-sm leading-6 text-muted-foreground">
          표에 적은 내용은 검증 계획이며 측정 결과가 아니다. 사례마다 서로 충돌한 실행 결과가 0건이어야 한다. 네트워크 지연 상한을 모르는 동안에는 처리가 멈출 수도 있다. 통신이 안정되고 정상 주 노드와 정상 복제본 2f+1대가 같은 뷰에 모인 뒤에는 새 요청을 끝까지 처리할 수 있어야 한다.
        </p>
        <div id="paper-pbft-correctness">
          <CitationBlock source="A Correctness Proof for a Practical Byzantine-Fault-Tolerant Replication Algorithm" citeKey={4} href="https://www.microsoft.com/en-us/research/publication/correctness-proof-practical-byzantine-fault-tolerant-replication-algorithm/">
            <p><strong>문제:</strong> 정상 처리와 뷰 변경을 함께 고려해도 PBFT가 선형화 가능한 상태 머신을 구현한다는 점을 보여야 한다.</p>
            <p><strong>기여:</strong> PBFT의 안전성과 진행 조건을 입출력 오토마톤(I/O automaton)으로 표현하고 증명한다.</p>
            <p><strong>전제:</strong> 인증과 정족수 교집합, 결정적 상태 머신과 논문에서 정한 시간 조건을 사용한다.</p>
            <p><strong>근거 범위:</strong> 1999년 PBFT 알고리즘의 정확성을 논증한 결과다.</p>
            <p><strong>말하지 않는 것:</strong> 특정 구현의 저장 장치와 네트워크, 운영 절차까지 자동으로 검증한 것은 아니다.</p>
          </CitationBlock>
        </div>
      </section>
    </article>
  );
}
