import ShortExplainer from "@/components/viz/ShortExplainer";
import { VOTES } from "./viz/sectionHeads.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import {
  TuskEvidenceBoundaryViz,
  TuskLivenessBoundaryViz,
  TuskOrderingPseudocodeViz,
  TuskWaveTraceViz,
} from "./viz/ModernTuskViz";
import ArrivalOrderViz from "./viz/ArrivalOrderViz";

export default function ModernTuskArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="scroll-mt-20 space-y-6">
        <h2 className="break-keep text-3xl font-bold">L2를 먼저 확정했는데 왜 L1부터 출력할까?</h2>
        <TuskWaveTraceViz />
        <p className="text-lg leading-8">
          첫 번째 지도자 L1을 지지한 사람은 한 명뿐이라 그 차례를 건너뛰었다.
          다음 지도자 L2는 두 명이 지지해 바로 확정했다. 그런데 노드가 내보낸 순서를
          읽어 보니 L1이 L2보다 앞에 있다. 처음에 건너뛴 L1이 어떻게 돌아왔을까?
        </p>
        <p>
          여기서 지도자는 거래 순서를 정할 때 기준으로 삼는 인증서다.
          여러 검증자가 거래 묶음을 보관했다는 인증서를 만들고 이전 라운드의
          인증서를 부모로 연결하는 일은 Narwhal이 맡는다. 이렇게 연결한 기록에는 방향이 있고
          순환하는 경로가 없다. 이런 구조를 방향 비순환 그래프(DAG)라고 한다.
        </p>
        <p>
          Tusk는 각 노드에 있는 이 그래프를 읽는다. 화살표는 새 인증서에서
          부모로 향한다. L2에서 화살표를 따라가면 2라운드에 B가 만든 인증서
          R2-B가 나오고, 거기서 L1에 닿는다.{" "}
          <strong>L2 → R2-B → L1</strong>로 거슬러 찾았다. 그래서
          오래된 L1을 먼저 출력한다.
        </p>
        <p>
          지도자 한 명을 고르는 세 라운드의 묶음을 웨이브(wave)라고 한다.
          첫 묶음은 1~3라운드, 둘째는 3~5라운드다.
          3라운드에는 첫 묶음의 추첨 결과를 공개하면서 다음 묶음을 시작한다.
        </p>
        <p>
          논문의 ‘추가 메시지 0개’는 이미 만들어진 DAG에서 순서를 정할 때 별도의
          합의 메시지를 보내지 않는다는 뜻이다. 거래 원문 전파와 인증서 생성, 부모 연결,
          공통 동전을 이용한 추첨에는 통신이 필요하다. 순서를 정한 뒤에도 프로그램 실행과
          사용자에게 응답하는 일이 남아 있다.
        </p>

        <div id="paper-narwhal-tusk">
          <CitationBlock source="Danezis 외 · Narwhal and Tusk · EuroSys 2022" citeKey={1} href="https://arxiv.org/abs/2105.11827v4">
            <p>대량의 거래를 전파하는 일과 순서를 정하는 일을 나눠도 비동기 네트워크에서 검증자들이 같은 순서를 얻어야 한다.</p>
            <p>논문에서는 Narwhal이 만든 인증서 그래프에서 세 라운드를 묶는다. 공통 동전으로 후보를 고른 뒤 f+1명의 지지와 이전 지도자로 이어지는 경로를 확인한다.</p>
            <p>인증된 위원회와 논문이 정한 비동기 메시지 모델을 전제로 한다. 위원회 크기는 n=3f+1이고 임의로 동작할 수 있는 비잔틴 참여자 수는 f&lt;n/3이다.</p>
            <p>논문에 실린 처리량과 지연은 당시 실험 결과다. 이 수치로 현재 제품의 성능을 알 수 없고 Sui가 지금 Tusk를 쓴다고 판단할 수도 없다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="wave-commit" className="scroll-mt-20 space-y-6">
        <h2 className="break-keep text-2xl font-bold">공통 동전이 고른 지도자를 몇 명이 지지했을까?</h2>
        <ShortExplainer spec={VOTES} />
        <p>
          A, B, C, D 네 명이 한 라운드에 한 장씩 인증서를 만든다고 하자.
          모든 검증자가 같은 추첨 결과를 얻는 절차를 공통 동전이라고 부른다.
          추첨으로 어느 인증서를 살필지 정하고 그 인증서를 부모로 삼은 작성자를 센다.
        </p>
        <p>
          각 wave의 첫 라운드가 끝났을 때는 어느 인증서가 지도자가 될지 아직 모릅니다. 두 번째 라운드의 부모 연결까지 고정된 뒤 공통 동전이 첫 라운드의 작성자를 골라 지도자를 뒤늦게 정합니다. 이 순서가 지켜져야 네트워크를 조절하는 공격자가 지도자를 먼저 안 뒤 그 지도자만 고립시키기 어렵습니다.
        </p>

        <ExplainedFormula
          question="n=4, f=1일 때 왜 서로 다른 두 명의 지지가 필요할까?"
          idea={<>네 명 중 임의로 동작할 수 있는 비잔틴 작성자는 최대 한 명이다. 서로 다른 f+1명이 지도자를 직접 가리키면 적어도 한 명은 규칙을 따른다. 같은 작성자는 한 번만 센다.</>}
          formula={String.raw`\begin{aligned}s(L)&=|\{a\mid a\text{가 }L\text{을 직접 참조}\}|\\s(L)&\ge f+1\\n=4,\ f=1&:\ s(L)\ge2\end{aligned}`}
          mobileFormula={String.raw`\begin{gathered}s(L)=|\{a\mid\\a\text{가 }L\text{을 직접 참조}\}|\\s(L)\ge f+1\\n=4,\ f=1:\ s(L)\ge2\end{gathered}`}
          annotatedFormula={String.raw`\begin{aligned}\underbrace{s(L)}_{\text{지도자 지지 작성자 수}}&=|\{\underbrace{a}_{\text{서로 다른 작성자}}\mid a\rightarrow L\}|\\s(L)&\ge \underbrace{f+1}_{\text{정직한 작성자 최소 1명}}\\n=4,\ f=1&:\ s(L)\ge2\end{aligned}`}
          operations={[
            { expression: String.raw`f+1=2`, annotation: ["비잔틴 작성자는 최대 1명이다.", "2명 중 적어도 1명은 규칙을 따른다.", "같은 작성자는 한 번만 센다."] },
            { expression: String.raw`s(L_1)=1`, annotation: ["2라운드에서 B만 L1을 참조했다.", "한 명으로는 기준인 2명에 못 미친다.", "첫 묶음에서는 건너뛴다."] },
            { expression: String.raw`s(L_2)=2`, annotation: ["4라운드에서 A와 B가 L2를 참조했다.", "두 명이므로 기준을 충족한다.", "둘째 묶음에서 명시적으로 확정한다."] },
          ]}
          terms={[
            { symbol: "L", name: "지도자 인증서", description: "공통 동전으로 그 묶음의 첫 라운드에서 고른 인증서다." },
            { symbol: "a", name: "인증서 작성자", description: "다음 라운드의 인증서를 작성한 검증자다. 신원을 확인한 위원회에 속한다." },
            { symbol: "s(L)", name: "직접 지지 수", description: "다음 라운드에서 지도자 L을 부모로 삼은 서로 다른 작성자의 수다." },
            { symbol: "f", name: "장애 허용 수", description: "위원회에 있을 수 있는 비잔틴 참여자의 최대 인원이다." },
          ]}
          assumptions={[
            "위원회 크기는 n=3f+1이며 작성자의 신원을 확인한다.",
            "각 인증서와 부모 연결은 Narwhal 규칙에 따라 검증을 마쳤다.",
            "같은 작성자가 여러 번 참조해도 한 명으로 센다.",
            "f+1은 Tusk가 지도자를 직접 확정할 때 쓰는 기준이다. Narwhal이 자료의 가용성을 인증할 때 필요한 정족수와는 다르다.",
          ]}
          interpretation="공통 동전으로 L1을 뽑았지만 지지한 사람이 한 명뿐이라 건너뛴다. L2가 뽑혔을 때는 A와 B 두 명의 지지가 있어 바로 확정할 수 있다. 이처럼 후보를 고른 뒤에도 지지 수를 확인해야 한다."
        />

        <div id="paper-tusk-protocol">
          <CitationBlock source="Narwhal and Tusk · Tusk wave와 확정 규칙" citeKey={2} href="https://sonnino.com/papers/narwhal-and-tusk.pdf#page=10">
            <p>검증자마다 DAG를 보는 시점이 달라도 지도자 순서는 같아야 한다.</p>
            <p>세 라운드의 마지막에 첫 라운드의 지도자를 공통 동전으로 고른다. 둘째 라운드의 서로 다른 작성자가 만든 인증서 f+1개가 그 지도자를 가리키면 명시적으로 확정한다.</p>
            <p>이 규칙은 논문이 제시한 알고리즘과 그 안전성·진행성 주장을 설명한다. 추첨된 뒤에도 지지가 부족하면 건너뛴다. 예상 라운드 수도 완료 시한을 뜻하지 않는다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="causal-order" className="scroll-mt-20 space-y-6">
        <h2 className="break-keep text-2xl font-bold">L2에서 부모를 따라가면 건너뛴 L1이 나온다</h2>
        <ArrivalOrderViz />
        <p>
          L2를 확정하자마자 출력하면 그 앞에 놓을 L1을 빠뜨린다.
          Tusk는 직전 확정 지점까지 부모를 거슬러 가며 앞선 지도자를 찾는다.
          이 예에서는 L2, R2-B, L1 순으로 만난다. 이렇게 부모를 따라 만나는
          앞선 기록을 인과 과거라고 한다.
        </p>
        <p>
          지도자만 추리면 찾은 순서는 L2, L1이다. 이를 뒤집어 L1부터 처리한다.
          각 지도자를 출력하기 전에 아직 내보내지 않은 조상 인증서를 정해진
          순서로 펼친다. L1 쪽에서 이미 내보낸 인증서는 L2 쪽에서 한 번 더 만나도 건너뛴다.
        </p>
        <p>
          그림에서 노드 A는 1A를 먼저 받았고 노드 B는 1D를 먼저 받았다.
          도착한 대로 내보내면 같은 인증서 세 장을 받고도 출력이 다르다.
          두 노드 모두 확인할 수 있는 부모 식별자와 라운드를 기준으로 정렬해야 순서가 맞는다.
          같은 라운드 안에서 작성자 이름순으로 놓는 규칙은 이 그림의 예시다.
        </p>
        <TuskOrderingPseudocodeViz />
        <p>
          논문에 연결된 연구용 구현의 커밋 <code>70dc862</code>를 보자.
          <code>validity_threshold()</code>로 지지 기준인 f+1을 확인하고
          <code>order_leaders()</code>로 연결된 이전 지도자를 찾는다.
          <code>order_dag()</code>는 각 지도자의 인과 과거를 펼친다.
        </p>
        <p>
          이 코드의 <code>leader()</code>에는 공통 동전을 구현해야 한다는 TODO가 남아 있다.
          테스트 밖에서는 라운드 번호를 기준으로 돌아가며 지도자를 고르는 라운드 로빈 방식을 쓴다.
        </p>

        <TuskEvidenceBoundaryViz />

        <div id="paper-tusk-prototype">
          <CitationBlock type="code" source="facebookresearch/narwhal · 고정 커밋 70dc862 · consensus/src/lib.rs" citeKey={3} href="https://github.com/facebookresearch/narwhal/blob/70dc862db090260dc77acdaa807b4584475bafc2/consensus/src/lib.rs#L119-L300">
            <p>공개된 연구용 구현은 지도자를 지지하는 지분(stake)을 합산한다. f+1보다 작으면 건너뛰고, 기준을 채우면 연결된 과거 지도자와 그 조상을 순서대로 출력한다.</p>
            <p>공통 동전은 TODO로 남았다. 테스트 밖에서는 라운드 번호를 이용한 라운드 로빈으로 지도자를 고른다.</p>
            <p>저장소는 연구와 벤치마크용이며 운영 환경을 위해 설계하지 않았다고 밝힌다. 2023년 10월 31일 보관 처리됐다. 이 코드가 현재 Sui에서 실행된다고 볼 근거도 없다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="limits" className="scroll-mt-20 space-y-6">
        <h2 className="break-keep text-2xl font-bold">출력 순서가 같으면 모든 노드가 계속 확정할 수 있을까?</h2>
        <TuskLivenessBoundaryViz />

        <p>
          원 논문은 비동기 적대자 아래에서 지도자 하나를 확정하는 데 기대 7 DAG 라운드가 걸린다고 주장합니다. 메시지 지연이 독립적으로 무작위라는 공통 상황 분석에서는 각 블록이 기대 4.5라운드에 확정된다고 계산합니다. 둘 다 기대값이며 “4.5라운드 안에 반드시 끝난다”는 시간 상한이 아닙니다.
        </p>
        <p>
          Victor Shoup의 2024년 분석은 사양과 양립하는 합리적인 구현 가정에서 더 강한 문제를 제기합니다. 공격자는 메시지를 영원히 버리지 않고 다음 wave가 끝날 때까지 모두 전달하면서도, 모든 참여자가 계속 다음 wave로 진행하는 동안 한 정직한 참여자만 지도자를 확정하게 만들 수 있습니다. 안전한 지도자 순서는 유지되지만 대부분의 참여자가 계속 확정한다는 강한 진행성은 깨집니다.
        </p>
        <p>
          늦게 도착한 지지도 다시 검사하는 적극적 확정과 오랫동안 확정이 없을 때 다음 wave 진행을 멈추는 back-pressure가 완화책으로 제안됩니다. 다만 후속 분석은 이것이 DAG-Rider와 같은 강한 진행성을 자동으로 되돌리지는 않는다고 구분합니다. 따라서 “eventual delivery와 공통 동전이면 Tusk 진행성이 확정됐다”는 문장으로 끝내면 현재 근거를 반영하지 못합니다.
        </p>

        <div id="paper-tusk-liveness-challenge">
          <CitationBlock source="Victor Shoup · Blue fish, red fish, live fish, dead fish · 2024" citeKey={4} href="https://eprint.iacr.org/2024/1235">
            <p><strong>문제 제기:</strong> Tusk의 동전 공개 시점과 wave 종료 때 한 번만 적용하는 확정 규칙 아래에서 강한 진행성이 성립하는지 다시 분석합니다.</p>
            <p><strong>결과:</strong> 모든 메시지를 결국 전달하고 모두 wave를 계속 진행하게 하면서도, 충분히 큰 위원회에서 한 정직한 참여자만 계속 지도자를 확정하는 실행을 구성합니다.</p>
            <p><strong>유지되는 성질:</strong> 공격은 정직한 참여자의 지도자 순서가 충돌하지 않는 안전성까지 깨는 주장이 아닙니다.</p>
            <p><strong>경계:</strong> 적극적 확정·back-pressure·높은 threshold 동전은 각각 다른 비용과 미해결 증명 조건을 가집니다.</p>
          </CitationBlock>
        </div>

        <p>
          이 글에서 인용한 Sui 공식 문서는 합의 프로토콜로 Mysticeti를 설명한다.
          Mysticeti는 Narwhal과 Tusk에서 이어진 연구지만 순서를 정하는 규칙이 다르다.
          Tusk의 예를 현재 Sui의 동작으로 옮겨 읽을 수는 없다.
        </p>

        <div id="paper-sui-current-consensus">
          <CitationBlock source="Sui 공식 문서 · Consensus" citeKey={5} href="https://www.docs.sui.io/develop/sui-architecture/consensus">
            <p>문서가 설명하는 Sui의 Mysticeti에서는 여러 검증자가 병렬로 블록을 제안한다. DAG를 쓰지만 Tusk의 공통 동전과 웨이브로 순서를 결정하지는 않는다.</p>
            <p>이 문서가 설명하는 범위는 Sui의 합의 구조다. 이 설명으로 Tusk 연구의 가치나 다른 모든 DAG 합의의 진행성을 판단할 수 없다.</p>
          </CitationBlock>
        </div>

        <p>
          다시 두 지도자만 놓고 보자. L1에는 B 한 명의 지지가 있었고 L2에는 A와 B 두 명의
          지지가 있었다. L2를 확정한 뒤 부모를 따라 L1을 찾아냈기 때문에 출력은 L1부터다.
          논문의 규칙과 공개 코드, 후속 연구, 제품 문서에서 각각 확인한 내용을 구분해야 한다.
        </p>
        <h3 className="text-lg font-bold">같은 기록을 다시 읽어 본다</h3>
        <ol className="list-decimal space-y-3 pl-5">
          <li>3라운드는 왜 두 묶음에 모두 들어갈까? (답: 1절)</li>
          <li>두 지도자 모두 추첨으로 뽑혔는데 첫 묶음에서 L1을 건너뛴 이유는 무엇일까? (답: 2절)</li>
          <li>L2의 조상 중 이미 출력한 인증서를 만나면 어떻게 할까? (답: 3절)</li>
        </ol>
      </section>
    </article>
  );
}
