import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import {
  BullsharkCommitTraceViz,
  BullsharkDecisionPseudocodeViz,
  BullsharkOrderingViz,
  BullsharkVariantViz,
} from "./viz/ModernBullsharkViz";
import SubDagFlattenViz from "./viz/SubDagFlattenViz";

export default function ModernBullsharkArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">Bullshark 상세</p>
          <h2 className="text-3xl font-bold tracking-tight">인증서의 여러 순서 중 Bullshark는 어떻게 하나를 고를까?</h2>
        </header>
        <BullsharkCommitTraceViz />

        <p className="text-lg leading-8 text-foreground/90">
          <a className="font-semibold text-primary underline-offset-4 hover:underline" href="/cs/blockchain/dag-consensus#bullshark">앞선 DAG 합의 지도</a>와 <a className="font-semibold text-primary underline-offset-4 hover:underline" href="/cs/blockchain/narwhal-deep#overview">Narwhal 상세편</a>에서는 거래 묶음에 대한 인증서를 만드는 과정을 봤다. 이번에는 인증된 DAG를 한 줄의 합의 순서로 바꾸는 과정을 따라간다. 처음에 직접 확정하지 못한 앵커 L2를 이후에 지지를 얻은 L4와 함께 처리할 수 있을까?
        </p>
        <aside className="border-l-2 border-primary bg-primary/5 p-5 text-sm leading-6">
          <strong>앵커를 처리하는 차례</strong> Bullshark는 다음 라운드에서 앵커를 부모로 참조한 기록을 지지표로 센다. 새 앵커를 결정하면 거기서 닿는 이전 앵커와 하위 DAG를 오래된 것부터 한 번씩 출력한다.
        </aside>

        <p>
          Narwhal의 인증서에는 데이터를 다시 가져올 수 있다는 근거와 부모 관계가 담긴다. 그래도 인과관계가 없는 인증서는 여러 순서로 나열할 수 있다. Bullshark는 미리 정한 앵커가 다음 라운드의 인증서들에서 지지를 얻었는지 확인한다. 결정한 앵커에서 거슬러 올라갈 수 있는 과거를 같은 규칙으로 정렬하면 검증자마다 앞에서부터 일치하는 순서를 얻는다.
        </p>
        <p>
          여기서는 보관 처리된 MystenLabs/narwhal의 커밋 <code>e67f915</code>에 있는 부분 동기식 독립 실행 구현을 따라간다. 원 논문의 비동기식 Bullshark는 리더를 고르고 라운드를 묶는 규칙이 다르다. 마지막 절에서 두 경우를 구분한다.
        </p>
      </section>

      <section id="wave-anchor" className="space-y-6">
        <header className="space-y-2">
          <p className="text-sm font-semibold text-primary">01 · 지지와 앵커</p>
          <h2 className="text-2xl font-bold">다음 라운드에서 앵커를 부모로 참조하면 한 표가 된다</h2>
        </header>
        <BullsharkDecisionPseudocodeViz />

        <ExplainedFormula
          question="고정한 구현에서 n=4, f=1이면 L4를 지지하는 투표권을 어떻게 구할까?"
          idea={<>5라운드에서 L4의 요약값을 부모로 담은 인증서만 골라 작성자별로 한 번씩 지분을 더한다. 지분이 모두 같을 때 B5와 C5가 L4를 가리키면 합이 2가 되어 기준값 f+1=2를 채운다.</>}
          formula={String.raw`S(L_4)=\sum_{c\in DAG[5]} stake(author(c))\cdot \mathbf{1}[digest(L_4)\in parents(c)]\ge f+1`}
          mobileFormula={String.raw`\begin{gathered}
            S(L_4)=\\
            \sum_{c\in DAG[5]} stake(author(c))\\
            \cdot \mathbf{1}[digest(L_4)\\
            \in parents(c)]\\
            \ge f+1
          \end{gathered}`}
          annotatedFormula={String.raw`\begin{gathered}\underbrace{S(L_4)}_{\text{L4 지지 power}}=\underbrace{stake(B)+stake(C)}_{\text{서로 다른 작성자}}\\[4pt]=2\ge\underbrace{f+1}_{\text{validity threshold}}=2\end{gathered}`}
          operations={[
            { expression: String.raw`digest(L_4)\in parents(c)`, annotation: ["별도 투표 메시지를 만들지 않음", "자식의 부모 참조를 표로 해석", "참조가 없으면 0"] },
            { expression: String.raw`\sum stake(author(c))`, annotation: ["DAG가 작성자마다 인증서 하나를 보관", "같은 작성자의 중복 수신은 한 번만 계산", "가중치가 다르면 지분을 합산"] },
            { expression: String.raw`S(L_4)\ge f+1`, annotation: ["고정 구현이 쓰는 지지 기준", "투표권이 같은 n=4, f=1이면 2", "B5·C5가 가리키면 직접 확정 가능"] },
          ]}
          terms={[
            { symbol: "L₄", name: "짝수 라운드 앵커", description: "모든 검증자가 공통된 리더 순서에 따라 고르는 4라운드 인증서다." },
            { symbol: "DAG[5]", name: "다음 라운드 인증서 집합", description: "5라운드에 작성자별로 검증해 저장한 인증서들이다." },
            { symbol: "parents(c)", name: "부모 요약값 집합", description: "인증서 c가 인과관계를 나타내기 위해 참조한 직전 라운드 인증서의 식별자들이다." },
          ]}
          assumptions={[
            "보관된 커밋 e67f915의 부분 동기식 Bullshark 구현을 따른다.",
            "n=4, f=1이고 검증자 네 명의 지분이 같다고 가정한 예다.",
            "Narwhal에서 인증서와 부모 관계의 검증을 이미 마쳤다고 가정한다.",
            "비동기식 Bullshark v3의 모든 리더 판정에 이 f+1 식을 적용할 수는 없다.",
          ]}
          interpretation="L4를 먼저 받았다는 사실만으로 확정할 수는 없다. 이 예에서는 B5와 C5가 L4를 부모로 가리켜 서로 다른 작성자의 지분 합이 2가 돼야 직접 확정할 수 있다."
        />

        <p>
          새 인증서가 오면 구현은 이를 DAG에 넣고 직전 라운드를 리더 후보 라운드로 삼는다. 후보가 2 이상의 짝수 라운드가 아니면 빈 결과를 돌려준다. 리더 인증서가 없거나 지지 투표권이 기준에 못 미쳐도 마찬가지다. DAG에는 인증서가 더 쌓이지만 합의로 정한 순서는 아직 늘어나지 않는다.
        </p>
        <p>
          L4가 지지 기준을 채워도 L4만 바로 출력하지 않는다. <code>order_leaders</code>는 L4에서 앞선 짝수 라운드의 리더로 가는 경로를 검사한다. L2에 닿으면 목록에 L2를 더한 뒤 순서를 뒤집어 L2부터 처리한다. 경로가 없으면 L2를 끼워 넣지 않는다. 부분 동기식 논문이 전제한 DAG 완전성 조건에서는 이후의 앵커에서 L2에 닿지 않으면 어느 정상 노드도 L2를 확정하지 않았다고 판단할 수 있기 때문이다.
        </p>

        <div id="paper-bullshark-partial">
          <CitationBlock source="Bullshark: The Partially Synchronous Version v1" citeKey={1} href="https://arxiv.org/abs/2209.05633v1">
            <p><strong>문제:</strong> 인증서 DAG에서 합의 메시지를 더 보내지 않고 앵커와 전체 순서를 결정해야 한다.</p>
            <p><strong>기여:</strong> 짝수 라운드의 앵커와 다음 홀수 라운드의 f+1표, 이전 앵커로 가는 경로를 검사하고 인과관계에 따라 같은 순서로 출력하는 방법을 설명했다.</p>
            <p><strong>전제:</strong> n=3f+1이며 신뢰성과 완전성을 갖추고 같은 작성자의 모순된 기록이 없는 DAG를 가정한다. GST 이후에는 부분 동기 네트워크를 전제로 한다.</p>
            <p><strong>근거 범위:</strong> 여기서 살펴본 L2·L4의 직접 결정과 간접 결정에 해당한다.</p>
            <p><strong>말하지 않는 것:</strong> 비동기식 Bullshark의 4라운드 묶음과 대체 경로의 리더가 같은 규칙을 따른다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>

        <div id="paper-bullshark-e67">
          <CitationBlock source="MystenLabs/narwhal commit e67f915 — bullshark.rs" citeKey={2} type="code" href="https://github.com/MystenLabs/narwhal/blob/e67f91530e6bd4ef7808e42f548f07e58764ec5b/consensus/src/bullshark.rs">
            <p><strong>문제:</strong> 인증서를 받을 때마다 현재 DAG만 보고 어떤 리더를 확정하고 어떤 인증서를 출력할지 갱신해야 한다.</p>
            <p><strong>구현:</strong> 짝수 라운드 리더를 고르고 다음 라운드의 지지가 기준값을 채웠는지 계산한다. 이전 리더를 찾아 순서에 넣고 합의 인덱스를 부여한 뒤 상태를 저장한다.</p>
            <p><strong>근거 범위:</strong> 보관 처리된 저장소의 커밋 e67f915에서 독립적으로 실행하던 구현이다.</p>
            <p><strong>말하지 않는 것:</strong> 현재 Sui의 합의 구현이나 비동기식 Bullshark의 동작을 설명하지는 않는다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="ordering" className="space-y-6">
        <header className="space-y-2">
          <p className="text-sm font-semibold text-primary">02 · 하위 DAG</p>
          <h2 className="text-2xl font-bold">앵커를 고르면 어떤 인증서를 어느 순서로 내보낼까?</h2>
        </header>
        <BullsharkOrderingViz />

        <p>
          논문은 앵커의 인과적 과거를 “어떤 결정적 규칙”으로 정렬한다고 설명한다. 고정한 구현의 <code>order_dag</code>는 앵커에서 깊이 우선 탐색(DFS)을 시작한다. 헤더마다 부모 요약값을 <code>BTreeSet</code> 순서로 읽는다. 방문한 요약값과 작성자별 <code>last_committed</code> 라운드를 건너뛰고 보관 범위(GC) 밖의 인증서를 제거한 뒤 <code>round</code> 기준으로 안정 정렬한다.
        </p>
        <p>
          앞 글에서는 설명을 위해 작성자 순서를 예로 들었지만 여기에는 별도의 “author 기준 정렬”이 없다. 같은 라운드에서는 정렬된 부모 요약값을 따라 DFS로 방문한 순서가 안정 정렬 뒤에도 남는다. 이 순서를 네트워크 도착 순서나 <code>HashMap</code> 순회로 정한다고 설명하면 실제 코드와 어긋난다. 자료구조가 보장하는 순서가 달라지면 결과를 다시 검증해야 한다.
        </p>
        <SubDagFlattenViz />

        <p>
          L2의 하위 DAG를 먼저 출력하면 <code>state.update</code>가 작성자별 마지막 확정 라운드를 갱신한다. 이어서 L4를 펼칠 때 이미 처리한 인증서를 빼므로 같은 인증서가 두 번 나오지 않는다. 새 인증서마다 전역 <code>consensus_index</code>를 부여하고 마지막 확정 상태와 요약값을 저장한다. 여기까지 얻은 것은 인증서의 순서다. 거래 묶음 원문을 가져와 실행한 결과는 아직 나오지 않았다.
        </p>

        <div id="paper-bullshark-utils-e67">
          <CitationBlock source="MystenLabs/narwhal commit e67f915 — consensus ordering utilities" citeKey={3} type="code" href="https://github.com/MystenLabs/narwhal/blob/e67f91530e6bd4ef7808e42f548f07e58764ec5b/consensus/src/utils.rs">
            <p><strong>문제:</strong> 현재 리더에서 도달할 수 있는 이전 리더와 아직 출력하지 않은 인과적 과거를 중복 없이 한 줄로 만들어야 한다.</p>
            <p><strong>구현:</strong> <code>linked</code>가 라운드를 거슬러 경로를 확인한다. <code>order_dag</code>는 DFS로 방문한 뒤 중복을 제거하고 보관 범위에 따라 거른 다음 라운드 기준으로 안정 정렬한다.</p>
            <p><strong>전제:</strong> 같은 커밋의 <code>Header.parents: BTreeSet&lt;CertificateDigest&gt;</code>와 검증된 DAG를 쓰고 그와 일치하는 합의 상태를 사용한다.</p>
            <p><strong>근거 범위:</strong> 고정한 구현에서 앞선 리더를 찾고 하위 DAG를 한 줄로 펼치는 경로에 해당한다.</p>
            <p><strong>말하지 않는 것:</strong> 이 규칙만으로 거래의 공정성이나 애플리케이션의 실행 성공, 현재 Sui가 순서를 정하는 규칙을 보장하지는 않는다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="release" className="space-y-6">
        <header className="space-y-2">
          <p className="text-sm font-semibold text-primary">03 · 변형과 멈춤</p>
          <h2 className="text-2xl font-bold">프로토콜의 변형마다 결정 조건과 멈춘 뒤의 동작이 다르다</h2>
        </header>
        <BullsharkVariantViz />

        <p>
          부분 동기식 설명과 고정한 구현에서는 짝수 라운드의 앵커가 다음 홀수 라운드에 f+1표를 받는 과정을 봤다. 전체 비동기식 Bullshark v3는 네 라운드를 한 묶음(wave)으로 삼는다. 첫째와 셋째 라운드의 정상 경로 리더, 공통 동전(common coin)으로 고른 대체 경로 리더, 투표 유형과 2f+1 판정을 함께 쓴다. “Bullshark는 항상 2라운드마다 f+1표로 커밋한다”라고 말하면 두 변형을 섞게 된다.
        </p>
        <p>
          지지 기준을 채우지 못하면 해당 호출은 빈 순서를 반환하고 DAG에만 새 자료를 쌓는다. 네트워크가 갈라지거나 예정된 리더가 늦어 확정이 멈춰도 두 순서가 충돌했다는 뜻은 아니다. 안전성은 정상 노드들이 충돌하는 순서를 내는지로 판단한다. 진행성은 해당 변형이 요구하는 네트워크 조건을 회복한 뒤 새 순서가 계속 나오는지로 판단한다.
        </p>
        <p>
          고정한 구현은 재시작할 때 작성자별 <code>last_committed</code>와 합의 인덱스를 읽는다. 인증서 저장소에서 GC 범위 안의 DAG를 다시 만들되 경계 밖에 있는 과거 기록은 임의로 복원하지 않는다. 합의 순서를 출력한 뒤에도 묶음의 바이트가 없거나 실행 검증에 실패하면 애플리케이션은 그 자리에서 멈춰야 한다. 인증서를 확정했다는 이유로 거래가 성공했다고 기록해서는 안 된다.
        </p>

        <div id="paper-bullshark-full">
          <CitationBlock source="Bullshark: DAG BFT Protocols Made Practical v3" citeKey={4} href="https://arxiv.org/abs/2201.05677v3">
            <p><strong>문제:</strong> 비동기 구간에서도 진행할 수 있고 동기 구간에서는 지연을 줄인 빠른 경로를 쓸 수 있어야 한다.</p>
            <p><strong>기여:</strong> 4라운드 묶음과 정상 및 대체 경로의 리더, 투표 유형, 공통 동전을 결합한 비동기식 Bullshark를 제시했다.</p>
            <p><strong>전제:</strong> 인증된 위원회 n=3f+1과 신뢰할 수 있는 브로드캐스트, 논문이 정의한 전역 완전 동전(global perfect coin)을 사용한다.</p>
            <p><strong>근거 범위:</strong> 비동기식 변형의 리더와 라운드 묶음, 진행 조건을 부분 동기식 구현과 구분하는 근거다.</p>
            <p><strong>말하지 않는 것:</strong> e67f915의 독립 실행 코드인 <code>bullshark.rs</code>가 이 알고리즘 전체를 구현했다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
      </section>
    </article>
  );
}
