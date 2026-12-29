import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import {
  MysticetiCommitTraceViz,
  MysticetiDecisionPseudocodeViz,
  MysticetiEvidenceBoundaryViz,
} from "./viz/ModernMysticetiViz";
import FirstSupportVoteViz from "./viz/FirstSupportVoteViz";

export default function ModernMysticetiArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">Mysticeti의 확정 조건</p>
          <h2 className="text-3xl font-bold tracking-tight">‘인증서 없는 DAG’에서는 왜 기다리는 시간이 줄어들까?</h2>
        </header>
        <MysticetiCommitTraceViz />

        <p className="text-lg font-semibold leading-8 text-foreground">
          Mysticeti는 블록을 검증한 뒤 <strong>다음 두 라운드에서 서명한 블록의 참조를 투표와 인증서로 읽는다.</strong> 이 덕분에 인증서를 따로 전파하고 기다리는 단계를 줄인다.
        </p>
        <p className="text-lg leading-8 text-foreground/90">
          검증자 A·B·C·D 네 명 중 최대 한 명이 잘못 동작할 수 있다고 하자. r라운드에서 리더 블록 L이 거래를 담는다. r+1라운드에 A·B·C의 블록이 L을 처음 지지하면 L은 인증을 받는다. r+2라운드에 A·B·C의 블록이 그 지지 정족수를 인과적 과거에 담으면 인증서 블록 세 개가 생긴다. 이때 L을 직접 확정할 수 있다.
        </p>

        <p>
          논문에서 말하는 세 번의 메시지 지연은 제안 L을 보낼 때, L을 지지하는 블록을 보낼 때, 그 지지 정족수를 담은 인증서 블록을 보낼 때 생긴다. Narwhal과 달리 각 블록을 DAG에 넣기 전에 서명을 따로 모아 독립된 인증서를 모두에게 보낼 필요가 없다.
        </p>
        <p>
          <em>uncertified</em>라는 말이 “서명이나 검증이 없다”는 뜻은 아니다. 블록마다 작성자의 서명과 시기(epoch), 라운드를 확인한다. 이전 라운드에서 부모가 정족수만큼 있는지, 각 부모가 유효한지도 검증한다. 별도의 인증서 메시지를 보내지 않아도 안전성을 확인할 증거는 남는다.
        </p>
      </section>

      <section id="uncertified-votes" className="space-y-6">
        <header className="space-y-2">
          <p className="text-sm font-semibold text-primary">01 · 두 개의 정족수</p>
          <h2 className="text-2xl font-bold">블록 셋이 L을 가리키면 바로 확정할 수 있을까?</h2>
        </header>
        <FirstSupportVoteViz />

        <p>
          첫 정족수만으로는 부족하다. 첫 정족수는 L과 충돌하는 다른 블록이 동시에 인증되는 일을 막는다. 두 번째 정족수가 있어야 그 인증 사실을 충분한 검증자가 봤는지 알 수 있다. 그래서 “L을 지지한 작성자”와 “L의 지지 정족수를 본 인증서 블록 작성자”를 따로 센다.
        </p>

        <p>
          비잔틴 리더가 같은 자리에서 L과 L′을 모두 만들었다고 하자. 다음 블록 하나를 두 후보의 지지표로 모두 세면 같은 지분을 두 번 쓴다. Mysticeti는 인과적 과거를 정해진 순서로 살펴 그 작성자가 해당 자리에서 처음 지지한 블록 하나에만 표를 인정한다. 노드마다 다른 도착 순서를 기준으로 삼지 않는다.
        </p>

        <ExplainedFormula
          question="n=4, f=1에서 L을 직접 확정하려면 두 단계에서 각각 무엇을 확인해야 할까?"
          idea={<>검증자 넷의 투표권이 같다고 하자. r+1에서 서로 다른 작성자 세 명이 L을 처음 지지해야 L이 인증을 받는다. r+2에서도 서로 다른 작성자 세 명이 그 지지 정족수를 담은 블록을 보내야 L을 직접 확정할 수 있다.</>}
          formula={String.raw`\begin{aligned}Q&=2f+1=3\\S(L)&=\{a:\operatorname{firstSupport}(B_a)=L\}\\|S(L)|&\ge Q\quad\Rightarrow\quad L\text{ 인증}\\C(L)&=\{c:B_c\text{가 }S(L)\text{ 정족수를 포함}\}\\|C(L)|&\ge Q\quad\Rightarrow\quad L\text{ 직접 확정}\end{aligned}`}
          mobileFormula={String.raw`\begin{gathered}
            Q=2f+1=3\\[4pt]
            S(L)=\{a:\\
            \operatorname{firstSupport}(B_a)=L\}\\
            |S(L)|\ge Q\quad\\
            \Rightarrow\quad L\text{ 인증}\\[4pt]
            C(L)=\{c:B_c\text{가 }\\
            S(L)\text{ 정족수를 포함}\}\\
            |C(L)|\ge Q\quad\\
            \Rightarrow\quad L\text{ 직접 확정}
          \end{gathered}`}
          annotatedFormula={String.raw`\begin{gathered}\underbrace{Q}_{\text{필요한 서로 다른 작성자 수}}=2\underbrace{f}_{\text{최대 Byzantine 수}}+1=3\\\underbrace{S(L)}_{\text{첫 지지 작성자 집합}}=\\\{a:\underbrace{\operatorname{firstSupport}(B_a)=L}_{\text{a의 표는 L 하나}}\}\\|S(L)|\ge Q\Rightarrow\underbrace{L\text{ 인증}}_{\text{첫 번째 문턱}}\\\underbrace{C(L)}_{\text{인증서 블록 작성자 집합}}=\\\{c:B_c\text{가 }S(L)\text{ 정족수를 포함}\}\\|C(L)|\ge Q\Rightarrow\underbrace{L\text{ 직접 확정}}_{\text{두 번째 문턱}}\end{gathered}`}
          operations={[
            { expression: String.raw`Q=2\times1+1=3`, annotation: ["네 명 중 한 명까지 잘못될 수 있음", "서로 다른 작성자 세 명이 필요", "같은 작성자의 중복 블록은 한 번만 셈"] },
            { expression: String.raw`S(L)=\{A,B,C\}`, annotation: ["r+1의 A·B·C가 L을 첫 지지", "|S(L)|=3으로 첫 문턱 통과", "이 시점의 결론은 L 인증"] },
            { expression: String.raw`C(L)=\{A,B,C\}`, annotation: ["r+2의 A·B·C가 지지 정족수를 품음", "|C(L)|=3으로 두 번째 문턱 통과", "이제 L을 직접 확정"] },
          ]}
          terms={[
            { symbol: "Q", name: "정족수", description: "이 예에서는 n=3f+1명이 같은 투표권을 가지므로 2f+1명이면 된다. 실제 구현에서는 서로 다른 작성자의 투표권을 더한다." },
            { symbol: "Bₐ", name: "작성자 a의 다음 블록", description: "서명과 부모를 검증한 r+1라운드의 블록이다." },
            { symbol: "S(L)", name: "L의 첫 지지 집합", description: "같은 자리의 후보 중 L을 처음 지지한 서로 다른 작성자들의 집합이다." },
            { symbol: "C(L)", name: "L의 인증서 블록 집합", description: "r+2라운드에 L의 지지 정족수를 인과적 과거에 포함한 블록을 만든 서로 다른 작성자들의 집합이다." },
          ]}
          assumptions={[
            "손으로 계산하기 쉽게 검증자 네 명의 투표권을 같게 뒀다.",
            "블록마다 서명과 시기, 라운드, 부모 정족수와 모든 부모 연결을 먼저 검증했다.",
            "같은 작성자가 같은 자리에 블록을 여럿 만들어도 투표권은 한 번만 더한다.",
            "직접 확정은 합의 순서를 정했다는 뜻이다. 거래 실행이나 체크포인트 인증과 구분한다.",
          ]}
          interpretation="r+1에서 A·B·C의 지지로 L이 인증을 받는다. r+2에서 A·B·C가 만든 인증서 블록을 통해 충분한 검증자가 그 인증을 보았음을 확인하면 L을 직접 확정한다. 첫 정족수만 보고 직접 확정할 수는 없다."
        />

        <div id="paper-mysticeti">
          <CitationBlock source="Mysticeti: Reaching the Limits of Latency with Uncertified DAGs" citeKey={1} href="https://docs.sui.io/paper/mysticeti.pdf">
            <p><strong>문제:</strong> 블록마다 인증서를 따로 만들면서 생기는 지연을 줄이되 비잔틴 장애가 있는 위원회에서도 같은 순서를 결정해야 한다.</p>
            <p><strong>제안:</strong> 서명된 블록의 DAG에서 첫 지지(first support)와 건너뛰기, 인증서의 조건을 찾는다. 자리별로 확정(commit)과 건너뛰기(skip), 미결정(undecided) 중 하나를 고른다.</p>
            <p><strong>전제:</strong> n=3f+1 위원회와 인증된 블록, 이전 라운드의 부모 2f+1개를 전제로 한다. 진행성에는 부분 동기 네트워크에서 GST 이후의 조건을 가정한다.</p>
            <p><strong>말하지 않는 것:</strong> 논문에 나온 0.5초와 처리량은 운영망에서 보장하는 수치가 아니다. 부모 참조 하나만으로 확정할 수 있는 것도 아니다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="decision-linearize" className="space-y-6">
        <header className="space-y-2">
          <p className="text-sm font-semibold text-primary">02 · 미결정 자리가 남은 경우</p>
          <h2 className="text-2xl font-bold">L4를 확정해도 왜 L3을 기다려야 할까?</h2>
        </header>
        <MysticetiDecisionPseudocodeViz />

        <p>
          리더의 자리는 세 상태 중 하나다. 인증서 블록이 충분하면 확정(<strong>commit</strong>), 모든 후보에 지지하지 않는다는 증거가 충분하면 건너뛰기(<strong>skip</strong>), 두 조건 모두 부족하면 미결정(<strong>undecided</strong>)이다. 미결정은 실패하거나 임의로 고르는 상태가 아니다. 뒤에서 확정한 리더를 통해 근거를 얻을 때까지 판단을 보류한다.
        </p>
        <p>
          결과가 <code>[commit L1, skip L2, undecided L3, commit L4]</code>라고 하자. L4까지 계산했어도 외부에 보낼 수 있는 결정은 L1·L2까지다. L4를 먼저 내보냈다가 나중에 L3을 간접 확정하면 이미 공개한 순서 앞에 L3의 인과적 과거를 끼워 넣어야 하기 때문이다.
        </p>

        <p>
          뒤에서 확정한 리더를 앵커(<em>anchor</em>)로 삼는다. 여기서 L3으로 이어지는 인증 경로가 있으면 L3을 간접 확정한다. 규칙에 따라 그런 경로가 없다는 증거가 있으면 L3을 간접적으로 건너뛴다. 이제 L1부터 L4까지 결정이 끊기지 않는다. Linearizer는 확정된 리더의 인과적 조상 중 아직 내보내지 않은 블록만 일정한 순서로 펼친다.
        </p>

        <div id="paper-sui-committer-v1823">
          <CitationBlock type="code" source="Sui mainnet-v1.82.3 · base_committer.rs · bf407391" citeKey={2} href="https://github.com/MystenLabs/sui/blob/mainnet-v1.82.3/consensus/core/src/base_committer.rs">
            <p><strong>확인한 코드:</strong> <code>find_supported_block</code>, <code>is_vote</code>, <code>is_certificate</code>와 직접 확정 및 건너뛰기, 확정된 앵커를 이용한 간접 결정을 확인했다.</p>
            <p><strong>전제:</strong> mainnet-v1.82.3 태그의 커밋 bf4073918ed33cfa0b09c500658fa116a774bcfd와 해당 버전의 Committee와 DagState를 함께 본다.</p>
            <p><strong>경계:</strong> 이 소스는 고정한 버전의 구현 근거다. 이후 ProtocolConfig의 내용이나 논문에서 제시한 모든 선택 사항을 확정하지 않는다.</p>
          </CitationBlock>
        </div>

        <div id="paper-sui-linearizer-v1823">
          <CitationBlock type="code" source="Sui mainnet-v1.82.3 · UniversalCommitter와 Linearizer" citeKey={3} href="https://github.com/MystenLabs/sui/tree/mainnet-v1.82.3/consensus/core/src">
            <p><strong>확인한 코드:</strong> <code>UniversalCommitter.try_decide</code>는 가장 긴 연속 결정 구간만 돌려준다. <code>Linearizer</code>는 이미 확정한 블록을 빼고 인과관계로 연결된 하위 DAG를 확정 단위로 만든다.</p>
            <p><strong>버전:</strong> 2026년 10월 21일 공개된 mainnet-v1.82.3과 커밋 bf407391을 기준으로 삼았다.</p>
            <p><strong>말하지 않는 것:</strong> 합의로 하위 DAG를 만들었어도 애플리케이션의 실행과 체크포인트 인증까지 끝났다고 할 수는 없다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="release" className="space-y-6">
        <header className="space-y-2">
          <p className="text-sm font-semibold text-primary">03 · 어디까지 끝났나</p>
          <h2 className="text-2xl font-bold">빠른 실행 결과를 받으면 거래가 모두 끝난 걸까?</h2>
        </header>
        <MysticetiEvidenceBoundaryViz />

        <p>
          Mysticeti-C는 블록과 거래의 합의 순서를 정한다. 논문의 Mysticeti-FPC는 충돌하지 않는 자산 이전 거래의 표를 DAG에 실어 일부 거래를 합의 순서가 정해지기 전에 실행할 수 있게 한다. 빠른 실행 결과와 합의 확정, 애플리케이션 상태 반영, 체크포인트 인증은 완료 여부를 보여 주는 증거가 서로 다르다.
        </p>

        <p>
          운영 환경에서도 이 조건들을 따로 확인한다. 네트워크가 갈라져 미결정 자리가 늘고 출력이 멈춰도 충돌하는 결정이 0개라면 안전성을 지켰을 수 있다. 진행성은 통신이 안정된 뒤 부모 정족수와 리더의 진행이 회복돼 결정이 이어진 구간이 다시 늘어나는지로 판단한다.
        </p>
        <p>
          이 글에서 인용한 Sui 공식 문서는 Mysticeti를 쓴다고 설명한다. 그렇다고 논문의 모든 FPC 선택 사항을 항상 켜 둔다고 밝히지는 않는다. 약 0.5초와 20만 TPS도 통제된 조건에서 논문이 측정한 결과로, 운영망에서 보장하는 수치와 구분한다.
        </p>

        <div id="paper-sui-current-consensus">
          <CitationBlock source="Sui 공식 문서 · Consensus" citeKey={4} href="https://docs.sui.io/develop/sui-architecture/consensus">
            <p><strong>현재 제품:</strong> Sui가 DAG 기반 Mysticeti를 사용하고 여러 검증자가 동시에 블록을 제안한다고 설명한다.</p>
            <p><strong>결정 경계:</strong> 블록 순서가 공유 객체(shared object) 거래의 상대적 실행 순서를 정한다. 다만 실행 비용에 따라 합의 뒤에 거래가 취소될 수 있다.</p>
            <p><strong>성능 경계:</strong> 문서에서는 공개 수치가 통제된 벤치마크에서 나왔으며 운영망의 실측 지표로 볼 수 없다고 구분한다.</p>
          </CitationBlock>
        </div>

        <p>
          앞서 살펴본 DAG의 블록 참조에 Mysticeti는 인증 증거를 함께 담는다. 두 정족수를 확인하면 리더 블록을 확정하지만 앞선 자리가 미결정이면 외부로 내보내는 일을 멈춘다. 합의 순서와 빠른 실행, 체크포인트 최종성은 각각 따로 완료 여부를 확인한다.
        </p>
      </section>
    </article>
  );
}
