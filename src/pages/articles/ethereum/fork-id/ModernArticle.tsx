import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import EthereumP2PPathLocator, {
  EthereumP2PMapReturn,
} from "../shared/EthereumP2PPathLocator";
import ForkIdHandshakeTraceViz from "./viz/ForkIdHandshakeTraceViz";
import ForkIdPlacementViz from "./viz/ForkIdPlacementViz";
import ThreeWayForkViz from "./viz/ThreeWayForkViz";
import {
  ForkBoundaryViz,
  ForkHashTraceViz,
  ForkIdMatrixViz,
} from "./viz/ModernForkIdViz";

export default function ModernForkIdArticle() {
  return (
    <article className="space-y-14 [&_section]:scroll-mt-20 [&_section]:space-y-6 [&_h2]:text-2xl [&_h2]:font-bold [&_p]:leading-8">
      <section id="overview" data-teach-level="S">
        <h2>높이 12와 9인 두 노드가 연결을 유지하는 이유</h2>
        <ForkIdHandshakeTraceViz />
        <p className="text-lg text-foreground/90">이더리움 실행 클라이언트가 이웃 노드의 주소를 찾았다. 내 노드가 아는 최신 블록의 높이는 12이고 상대는 아직 9에 머물러 있다. 두 노드가 서로 호환될까? 둘이 같은 첫 블록(제네시스)에서 출발해 같은 규칙 변경(포크)을 차례로 거쳤는지 알면, 동기화에 긴 시간을 들일 만한지 판단할 수 있다.</p>
        <p>EIP-2124에서 정한 식별자(Fork ID)는 두 값으로 이루어진다. 각 노드는 이미 지난 포크 이력을 4바이트 <code>FORK_HASH</code>로 요약하고 가장 가까운 다음 포크를 <code>FORK_NEXT</code>에 적는다. 이 두 값을 RLP라는 형식으로 묶어 노드 탐색용 기록인 ENR에 넣거나 <code>eth</code> 연결 도중에 교환할 수 있다. 규격은 요약과 판정 방법을 정하고, 전달 경로는 열어 둔다.</p>
        <p>Fork ID를 교환하면 체인 설정이 명백히 다른 이웃을 일찍 가려낼 수 있다. 이 단계를 통과해도 상대의 정직성이나 받은 블록의 유효성이 입증되지는 않는다. 연결한 뒤에 통신을 이어 가고 블록을 검증하는 과정은 <Link to="/cs/blockchain/reth-net">Reth의 노드 간 통신(P2P)</Link>에서 다룬다.</p>
        <EthereumP2PPathLocator current="fork-filter" />
      </section>

      <section id="forkhash" data-teach-level="0">
        <h2>높이 9에서는 5까지 CRC32를 계산하고 10은 따로 알린다</h2>
        <ForkHashTraceViz />
        <p>높이 5와 10에서 규칙이 바뀐다고 하자. 현재 최신 블록(head)의 높이는 9다. 첫 블록의 해시로 CRC32 계산을 시작한 뒤 이미 지난 지점인 5를 이어서 처리한다. 10은 아직 오지 않았으므로 검사값에 넣지 않고 <code>FORK_NEXT</code>에 적는다.</p>
        <p>CRC32는 데이터 오류를 감지하는 검사값이다. 노드가 내보내는 값은 노드 스스로 정할 수 있고 ENR 전체를 담을 공간은 300바이트뿐이다. 그래서 EIP-2124는 이력 비교에 4바이트만 쓴다. 이 검사값으로 서명을 대신하거나 서로 다른 입력의 결과가 겹치지 않는다고 보장할 수는 없다.</p>

        <ExplainedFormula
          question="높이가 9이고 변경 일정이 [5, 10]일 때 어느 값을 보낼까?"
          idea="높이 9에서는 이미 지난 5까지만 CRC32에 반영한다. 다음 변경 지점 10은 FORK_NEXT에 둔다. 아래에서 h₀ 뒤에 5를 잇는 표기는 첫 블록 해시로 시작한 계산을 이어 간다는 뜻이다."
          formula={String.raw`\begin{aligned}
            h_0&=CRC32(genesis)\\
            h_1&=CRC32(h_0\parallel BE_8(5))\\
            forkid&=RLP([h_1,10])
          \end{aligned}`}
          mobileFormula={String.raw`\begin{aligned}h_0&=CRC32(genesis)\\b&=BE_8(5)\\h_1&=CRC32(h_0\parallel b)\\forkid&=RLP([h_1,10])\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}
            h_0&=\underbrace{CRC32(genesis)}_{\text{체인의 시작점}}\\
            h_1&=\underbrace{CRC32(h_0\parallel BE_8(5))}_{\text{높이 5까지 반영}}\\
            forkid&=RLP([\underbrace{h_1}_{\text{FORK\_HASH}},\underbrace{10}_{\text{FORK\_NEXT}}])
          \end{aligned}`}
          operations={[
            { expression: String.raw`CRC32(genesis)`, annotation: ["첫 블록의 해시 바이트로 시작한다", "첫 블록이 다르면 처음부터 다른 입력을 쓴다"] },
            { expression: String.raw`CRC32(h_0\parallel BE_8(5))`, annotation: ["5를 uint64 빅 엔디언 8바이트로 바꾼다", "높이 9까지 지난 지점만 이어서 처리한다"] },
            { expression: String.raw`RLP([h_1,10])`, annotation: ["이력의 검사값과 다음 변경 지점을 묶는다", "높이 10부터는 10도 검사값에 넣는다"] },
          ]}
          terms={[
            { symbol: "genesis", name: "Genesis hash", description: "두 노드가 같은 체인에서 출발했는지 비교할 때 처음 넣는 값이다." },
            { symbol: String.raw`BE_8(5)`, name: "블록 번호의 표현", description: "포크가 일어나는 블록 번호 5를 uint64 빅 엔디언 8바이트로 나타낸 값이다. 작은 화면에서 b로 줄여 쓴다." },
            { symbol: "h₁", name: "FORK_HASH", description: "최신 블록까지 거친 포크 이력을 담은 4바이트 CRC32 검사값이다." },
            { symbol: "10", name: "FORK_NEXT", description: "가장 가까운 다음 포크의 블록 번호다. 예정된 포크가 없으면 0이다." },
          ]}
          assumptions={[
            "블록 번호를 기준으로 변경을 적용하는 EIP-2124 예시다.",
            "포크가 일어나는 블록 번호를 오름차순으로 넣는다. 같은 번호는 한 번만 쓴다.",
            "CRC32가 같아도 상대가 정직한지, 블록이 유효한지는 따로 확인해야 한다.",
          ]}
          interpretation="높이가 10이 되면 10까지 반영한 새 FORK_HASH를 구한다. 이후에 예정된 변경이 없으면 FORK_NEXT는 0이다."
        />

        <div id="paper-eip2124">
          <CitationBlock source="EIP-2124 · Fork identifier for chain compatibility checks" citeKey={1} href="https://eips.ethereum.org/EIPS/eip-2124">
            <p><strong>문제</strong> 이웃과 긴 동기화를 시작하기 전에 호환되지 않는 이력을 적은 비용으로 가려내야 한다.</p>
            <p><strong>기여</strong> 첫 블록의 해시와 이미 지난 포크로 계산한 CRC32, 다음 포크, 두 값을 대조하는 네 가지 규칙을 정했다.</p>
            <p><strong>전제</strong> EIP-2124는 블록 번호에 따른 일정, 내 노드가 선택한 체인의 최신 블록과 정해진 바이트 순서를 쓴다.</p>
            <p><strong>근거 범위</strong> Fork ID를 이루는 두 값과 이웃 노드 사이의 호환성 판정에 적용한다.</p>
            <p><strong>한계</strong> 상대의 정직성, 블록의 유효성, 합의로 블록이 확정됐는지, 시간 기준 포크를 지원하는지는 알 수 없다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="validation" data-teach-level="1">
        <h2>상대가 알려 온 두 값으로 동기화 방향을 판단한다</h2>
        <ForkIdMatrixViz />
        <p>두 노드의 검사값이 같을 때도 다음 포크를 확인한다. 상대가 다음 포크로 알린 번호가 0보다 크고 내 최신 블록 높이 이하라면, 내 노드는 그 변경을 적용하지 않고 해당 지점에 이른 셈이다. 이 경우에는 연결을 거절한다. 아직 오지 않은 지점이라면 앞으로의 일정이 달라도 이미 갈라졌다고 단정할 수 없다.</p>
        <ForkIdPlacementViz />
        <p>검사값이 다르면 내 노드의 이력에서 상대의 값을 찾아본다. 과거의 값과 같고 상대가 알린 다음 포크까지 그때의 일정과 맞으면 상대가 동기화 중이다. 반대로 내가 아는 미래의 포크를 반영했을 때 상대의 값이 나오면 내 쪽이 뒤처져 있다. 두 경우 모두 연결을 유지한다. 어느 쪽으로도 설명할 수 없으면 연결을 거절한다. 양쪽이 같은 결론을 내려야 재연결을 반복하지 않는다.</p>

        <AlgorithmBlock
          title="내 최신 블록과 일정으로 상대의 Fork ID를 판정하는 절차"
          input={[
            "local = { head, genesis, ordered fork schedule }",
            "remote = { FORK_HASH, FORK_NEXT }",
          ]}
          steps={[
            {
              code: "localIds ← 첫 블록에서 각 포크 경계까지 CRC32를 순서대로 계산",
              note: "같은 블록 번호는 한 번만 쓰고 각 번호를 uint64 빅 엔디언으로 바꾼다.",
            },
            {
              code: "if remote.hash = local.currentHash: remote.next가 0이거나 내 최신 높이보다 크면 수락, 그 밖에는 거절",
              note: "상대가 알린 다음 번호가 양수이고 내 노드가 그 변경을 적용하지 않은 채 그 높이에 이르렀다면 연결을 거절한다.",
            },
            {
              code: "else if remote.hash가 내 과거 값이고 remote.next가 그때의 다음 번호이면 accept",
              note: "상대는 그 지점에 이르기 전이고 동기화를 진행 중이라고 볼 수 있다.",
            },
            {
              code: "else if 내가 아는 다음 포크들을 반영해 remote.hash를 재현할 수 있으면 accept",
              note: "내 노드가 상대보다 뒤처진 상태로 설명할 수 있다.",
            },
            {
              code: "else reject",
              note: "알려진 일정의 어느 지점과도 맞지 않으므로 두 노드의 설정이 호환되지 않는다고 본다.",
            },
          ]}
          output="compatible remote-syncing | compatible local-syncing | compatible same-state | incompatible"
        />
      </section>

      <section id="release" data-teach-level="2">
        <h2>변경 전후의 블록 번호와 시간을 대조한다</h2>
        <ForkBoundaryViz />
        <p>포크 일정이 5와 10일 때 블록 높이 4, 5, 9, 10에서 기대하는 식별자를 적어 둔다. 각 경계 직전과 경계에서 값을 대조하면 <code>&lt;</code>와 <code>≤</code>를 구분할 수 있다. 바이트 순서가 바뀐 경우와 같은 블록 번호를 두 번 넣은 경우도 따로 시험한다.</p>
        <ThreeWayForkViz />
        <p>세 갈래로 나뉘는 3-way fork를 생각해 보자. 같은 미래 블록에서 서로 다른 변경을 선택한 두 체인은 EIP-2124로 구분하기 어렵다. 두 체인의 계산에 들어가는 블록 번호가 같고 규칙 이름은 식별자에 들어가지 않기 때문이다. 이때는 상대 노드나 네트워크를 식별할 다른 정보가 필요하다.</p>
        <p>더 머지(The Merge) 이후에는 실행 계층에서도 규칙을 바꿀 지점을 시간으로 지정한다. EIP-6122는 블록 번호로 정한 포크를 먼저 검사하고 시간으로 정한 포크를 이어서 검사한다. 각각 최신 블록의 번호와 시각을 기준으로 삼는다. 기존 EIP-2124 구현만으로는 시간 기준을 처리할 수 없다.</p>

        <div id="paper-eip6122">
          <CitationBlock source="EIP-6122 · Forkid checks based on timestamps" citeKey={2} href="https://eips.ethereum.org/EIPS/eip-6122">
            <p><strong>문제</strong> 블록 번호만 입력하면 실행 계층의 시간 기준 변경을 표현할 수 없다.</p>
            <p><strong>기여</strong> 포크의 블록 번호나 시각을 uint64 빅 엔디언으로 처리하고 번호 기준 뒤에 시간 기준을 검사하도록 확장했다.</p>
            <p><strong>전제</strong> 블록 번호를 따르는 변경 뒤에 시간 기준 변경을 놓고 두 기준을 구별한다.</p>
            <p><strong>근거 범위</strong> EIP-2124를 확장한 시간 기준 Fork ID 계산과 호환성 판정까지 다룬다.</p>
            <p><strong>한계</strong> 이전 구현과 자동으로 호환되거나 상대가 보낸 자료가 유효하다는 보장은 없다.</p>
          </CitationBlock>
        </div>

        <p>클라이언트가 첫 블록과 변경 일정을 읽는 위치, 시간 기준을 지원하는 버전은 구현마다 확인해야 한다. Reth의 예는 <Link to="/cs/blockchain/reth-chainspec#hardfork">ChainSpec과 하드포크 조건</Link>에서 살펴본다.</p>
      </section>

      <EthereumP2PMapReturn current="fork-filter" />
      <ContentBoundary article="eip2124-fork-id" />
    </article>
  );
}
