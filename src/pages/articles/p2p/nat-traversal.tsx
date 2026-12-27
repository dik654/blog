import AlgorithmBlock from "@/components/ui/algorithm-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import HolePunchViz from "./nat-traversal/viz/HolePunchDetailViz";
import DcutrUpgradeViz from "./nat-traversal/viz/DcutrUpgradeViz";
import ICEViz from "./nat-traversal/viz/ICEViz";
import NATTypesViz from "./nat-traversal/viz/NATTypesViz";
import PairPriorityOrderViz from "./nat-traversal/viz/PairPriorityOrderViz";
import STUNViz from "./nat-traversal/viz/STUNViz";
import TrickleTimingViz from "./nat-traversal/viz/TrickleTimingViz";
import TURNViz from "./nat-traversal/viz/TURNViz";

export default function NatTraversalArticle() {
  return (
    <>
      <section id="overview" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          서로 다른 공유기 뒤에서는 어느 주소로 연결할까?
        </h2>
        <div className="not-prose my-8">
          <NATTypesViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <strong>
              파일 한 조각을 주고받으려는 Alice와 Bob은 서로 다른 공유기 뒤에 있다. 두 사람은 주소 후보를 몇 개씩 준비한 다음 실제로 패킷이 오가는 주소 쌍을 고른다.
            </strong>{" "}
            공유기가 안쪽 주소와 바깥쪽 주소를 바꾸는 일을 네트워크 주소 변환(NAT)이라고 한다. STUN으로는 외부에서 보이는 주소를 알아내고 TURN으로는 중계 주소를 빌린다. ICE는 이 후보들을 교환하고 검사해 경로를 고른다. 직접 연결을 검사하는 동안 양쪽 NAT에서 패킷이 오갈 조건이 갖춰지는 현상을 홀 펀칭(hole punching)이라 부른다. 이 네 가지를 차례대로 실행해야 하는 것은 아니다.
          </p>
          <p>
            주소를 아는 것만으로는 왜 부족할까? NAT의 <strong>주소 대응(mapping)</strong> 규칙은 내부 IP와 포트가 밖에서 어떤 IP와 포트로 보이는지를 정한다. <strong>수신 허용(filtering)</strong> 규칙은 어느 상대 IP와 포트에서 온 패킷을 받을지 정한다. 외부 주소를 알아도 수신을 허용하지 않으면 직접 연결은 되지 않는다.
          </p>
        </div>

        <div className="not-prose my-8 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-indigo-500/25 bg-indigo-500/5 p-4">
            <p className="text-sm font-bold text-indigo-700 dark:text-indigo-300">
              Alice · NAT A 뒤
            </p>
            <p className="mt-2 font-mono text-xs leading-6 text-foreground/75">
              host 10.0.0.5:5000
              <br />
              srflx 203.0.113.5:40000
              <br />
              relay 192.0.2.44:55000
            </p>
          </div>
          <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4">
            <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
              Bob · NAT B 뒤
            </p>
            <p className="mt-2 font-mono text-xs leading-6 text-foreground/75">
              host 192.168.1.10:6000
              <br />
              srflx 198.51.100.10:50000
              <br />
              relay 192.0.2.45:56000
            </p>
          </div>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            다음은 두 사람이 통신하는 한 가지 예다. 예시에 쓰는 외부 주소는 문서용 대역이다. Alice와 Bob은 아직 서로의 신원을 인증하지 않았다. 경로를 찾은 뒤에도 상대 인증과 종단 간 암호화는 별도로 해야 한다.
          </p>
          <p>
            과거에 쓰던 ‘full cone’, ‘symmetric NAT’ 같은 이름은 여러 동작을 한데 묶는다. 여기서는 목적지에 따라 주소 대응이 바뀌는지와 발신지에 따라 수신 허용 여부가 바뀌는지를 따로 살핀다.
          </p>
        </div>


        <CitationBlock
          source="RFC 4787 — UDP NAT Behavioral Requirements"
          citeKey={1}
          href="https://www.rfc-editor.org/rfc/rfc4787.html"
        >
          <div id="paper-nat-behavior" className="space-y-1 text-sm leading-6">
            <p>
              NAT마다 UDP 주소 대응과 수신 허용 규칙이 달라 응용 프로그램에서 경로의 특성을 예측하기 어렵다.
            </p>
            <p>
              RFC 4787은 주소 대응과 수신 허용을 나눠 각각 상대 주소에 따라 달라지는 경우와 무관한 경우를 설명한다.
            </p>
            <p>
              이 근거는 UDP에서의 NAT 동작과 권고 사항에 한정한다.
            </p>
            <p>
              모든 NAT가 권고를 따르거나 한 번 관측한 결과가 모든 목적지에서 반복된다는 보장은 없다.
            </p>
          </div>
        </CitationBlock>
      </section>

      <section id="stun" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          STUN 서버에서 본 Alice의 주소
        </h2>
        <div className="not-prose my-8">
          <STUNViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Alice가 STUN 서버에 Binding 요청을 보내면 NAT A가 UDP 발신 주소를 <code>10.0.0.5:5000</code>에서 <code>203.0.113.5:40000</code>으로 바꾼다. 서버는 자신이 관측한 발신 주소를 응답의 <code>XOR-MAPPED-ADDRESS</code>에 넣는다. Alice는 96비트 트랜잭션 ID로 답을 원래 요청과 맞춘다.
          </p>
          <p>
            이 주소를 서버 반사 후보(server-reflexive candidate, srflx)라고 한다. XOR은 중간 장비가 패킷 내용에 있는 IP를 잘못 바꾸는 일을 줄이는 인코딩이다. 주소를 암호화하지는 않는다. Bob에게도 같은 주소가 보일지, Bob의 패킷이 들어올지, 답한 상대가 정말 Bob인지는 따로 확인해야 한다.
          </p>
        </div>


        <CitationBlock
          source="RFC 8489 — Session Traversal Utilities for NAT"
          citeKey={2}
          href="https://www.rfc-editor.org/rfc/rfc8489.html"
        >
          <div id="paper-stun" className="space-y-1 text-sm leading-6">
            <p>
              기기는 NAT를 거친 뒤 외부에 보이는 자기 주소를 알아야 한다.
            </p>
            <p>
              RFC 8489는 STUN 요청과 응답을 맞추고 XOR-MAPPED-ADDRESS를 처리하는 규칙을 정한다.
            </p>
            <p>
              여기서는 Binding 요청과 응답, 서버에서 관측한 주소의 의미를 확인하는 데 쓴다.
            </p>
            <p>
              STUN만으로 NAT의 모든 동작을 판별하거나 패킷을 중계할 수는 없다. 상대 신원과 직접 연결 성공도 보장하지 않는다.
            </p>
          </div>
        </CitationBlock>
      </section>

      <section id="turn" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          직접 연결이 안 될 때 쓸 TURN 중계 주소
        </h2>
        <div className="not-prose my-8">
          <TURNViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Alice는 인증을 거친 Allocate 요청으로 TURN 서버의 <code>192.0.2.44:55000</code>을 빌린다. 서버는 할당 정보에 양쪽 IP와 포트, 전송 프로토콜을 묶은 다섯 값과 중계 주소, 인증 상태, 허용한 상대, 채널, 만료 시각을 기록한다. 기본 할당 시간은 600초다. 실제 시간은 서버가 응답에 넣어 알려 준다.
          </p>
          <p>
            중계 서버가 Bob의 패킷을 Alice에게 넘기려면 Bob의 IP에 대한 허가가 필요하다. 허가는 포트와 무관하게 상대 IP별로 관리하며 300초 동안 유효하다. 데이터를 보낸다고 주소 할당 시간이 늘어나지는 않는다. 만료 전에 Refresh 요청으로 갱신해야 한다.
          </p>
          <p>
            TURN을 쓰면 직접 연결에 실패했을 때도 도달할 수 있는 중계 후보가 남는다. 지연 시간이 정확히 두 배가 된다는 법칙은 없다. 두 기기와 중계 서버의 연결 구조와 대기열, 전송 방식, 중계 대역폭을 실제로 측정해야 한다.
          </p>
        </div>


        <CitationBlock
          source="RFC 8656 — Traversal Using Relays around NAT"
          citeKey={3}
          href="https://www.rfc-editor.org/rfc/rfc8656.html"
        >
          <div id="paper-turn" className="space-y-1 text-sm leading-6">
            <p>
              직접 연결 후보가 실패해도 두 기기가 데이터를 주고받을 경로가 필요하다.
            </p>
            <p>
              RFC 8656은 인증과 주소 할당, 상대별 허가, 채널과 갱신 및 만료 과정을 정한다.
            </p>
            <p>
              여기서는 중계 주소와 TURN 서버가 관리하는 상태에 한정해 살펴본다.
            </p>
            <p>
              낮은 지연 시간과 무제한 대역폭, 응용 계층의 종단 간 신원 인증과 기밀성까지 보장하지는 않는다.
            </p>
          </div>
        </CitationBlock>
      </section>

      <section id="ice" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          ICE는 왕복을 확인한 주소 쌍에서 경로를 고른다
        </h2>
        <div className="not-prose my-8">
          <ICEViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Alice와 Bob은 기기 자체의 주소(host), STUN 서버에 비친 주소(srflx), 중계 주소(relay)와 ICE 인증 정보를 주고받는다. 이 정보를 보낼 신호 채널은 응용 프로그램이 정한다. 두 기기는 자기 후보와 상대 후보를 짝지어 중복을 없애고 우선순위에 따라 검사 목록을 만든다.
          </p>
          <p>
            우선순위는 검사 순서만 정한다. 성공할 확률이나 가장 빠른 경로는 알 수 없다. 주소 쌍마다 STUN Binding 요청을 보낸다. 성공 응답이 돌아오고 요청과 응답의 출발지와 목적지 주소가 서로 맞아야 유효한 쌍이 된다. 경로 선택을 맡은 쪽(controlling agent)이 유효한 쌍을 지명해야 그 경로로 데이터를 보낼 수 있다.
          </p>
        </div>

        <ExplainedFormula
          question="ICE는 어떤 주소 쌍부터 검사할까?"
          idea="한 쌍에서 낮은 쪽의 우선순위를 먼저 비교한다. 같으면 높은 쪽의 값과 경로를 고르는 쪽의 역할을 차례로 따진다."
          formula={String.raw`P_{pair}=2^{32}\min(G,D)+2\max(G,D)+\mathbf{1}[G>D]`}
          mobileFormula={String.raw`\begin{aligned}P_{pair}&=2^{32}\min(G,D)\\&+2\max(G,D)\\&+\mathbf{1}[G>D]\end{aligned}`}
          annotatedFormula={String.raw`P_{pair}=\underbrace{2^{32}\min(G,D)}_{\text{낮은 candidate priority}}+\underbrace{2\max(G,D)}_{\text{높은 쪽 tie-break}}+\underbrace{\mathbf{1}[G>D]}_{\text{role tie-break}}`}
          operations={[
            {
              expression: String.raw`2^{32}\min(G,D)`,
              annotation: [
                "두 후보 중 우선순위 값이 작은 쪽을 먼저 비교한다",
                "두 쌍 중 이 값이 큰 쌍이 앞선다",
              ],
            },
            {
              expression: String.raw`2\max(G,D)`,
              annotation: ["낮은 쪽이 같으면 높은 쪽의 값을 비교한다"],
            },
            {
              expression: String.raw`\mathbf{1}[G>D]`,
              annotation: [
                "두 값이 모두 같으면 경로를 고르는 쪽을 1비트로 구분한다",
                "이 값으로 연결 성공 여부를 알 수는 없다",
              ],
            },
          ]}
          terms={[
            {
              symbol: "P_{pair}",
              name: "Pair priority",
              description: "검사 목록을 내림차순으로 정렬하는 데 쓰는 단위 없는 정수다.",
            },
            {
              symbol: "G",
              name: "Controlling candidate priority",
              description: "경로를 고르는 쪽에서 제시한 후보의 우선순위다.",
            },
            {
              symbol: "D",
              name: "Controlled candidate priority",
              description: "상대편에서 제시한 후보의 우선순위다.",
            },
            {
              symbol: "2^{32}",
              name: "Position factor",
              description: "낮은 쪽 값을 더 큰 자릿수로 옮기는 계수다.",
            },
            {
              symbol: "\\mathbf{1}[G>D]",
              name: "Role indicator",
              description: "G가 D보다 크면 1, 나머지는 0이다.",
            },
          ]}
          assumptions={[
            "G와 D는 RFC 8445의 후보 우선순위 규칙으로 구한 1 이상 2^31−1 이하 정수다.",
            "어느 쪽에서 경로를 고를지 정해져 있어야 한다.",
            "우선순위는 검사 순서를 정한다. 성공 확률이나 왕복 시간(RTT)은 알 수 없다.",
          ]}
          interpretation="낮은 쪽의 값이 더 큰 쌍부터 검사한다. 같으면 높은 쪽의 값과 역할 비트로 순서를 정한다. 실제로 쓰려면 연결을 검사하고 경로를 지명해야 한다."
        />

        <div className="not-prose my-6 rounded-xl border border-border/70 bg-muted/20 p-4 text-sm leading-6">
          <p className="font-semibold">축소 숫자로 한 번 따라가기</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-foreground/75">
            <li>
              설명을 위해 작은 값 <code>G=100</code>과 <code>D=80</code>을 쓴다.
            </li>
            <li>
              <code>min=80</code>, <code>max=100</code>, <code>G&gt;D</code>
              이므로 마지막 비트는 1이다.
            </li>
            <li>
              첫 항은 <code>2³²×80 = 343,597,383,680</code>, 둘째 항은 <code>2×100 = 200</code>이다.
            </li>
            <li>
              합은 <code>343,597,383,881</code>이다. G와 D를 바꾸면 마지막 비트만 0이 되어 정확히 1 작아진다.
            </li>
          </ol>
          <p className="mt-3 text-xs text-muted-foreground">
            계산으로 알 수 있는 것은 검사 순서까지다. NAT를 거쳐 실제로 패킷이 왕복했는지는 STUN 연결 검사로 확인한다.
          </p>
        </div>

        <PairPriorityOrderViz />


        <AlgorithmBlock
          title="ICE 후보를 모아 주소 쌍을 고르는 순서"
          input={[
            "Alice host·srflx·relay candidates + ICE credential",
            "Bob host·srflx·relay candidates + ICE credential",
            "controlling·controlled role",
          ]}
          steps={[
            {
              code: "signal(peer, candidates, ice_credentials)",
              note: "응용 프로그램의 신호 채널로 후보와 인증 정보를 주고받는다.",
            },
            {
              code: "checklist = prune_and_sort(form_pairs(local, remote))",
              note: "양쪽 후보를 짝지어 중복을 없애고 우선순위로 정렬한다.",
            },
            {
              code: "result = stun_connectivity_check(next_scheduled_pair)",
              note: "순서대로 실제 Binding 요청을 보내 답을 받는다.",
            },
            {
              code: "if succeeded: valid_pairs.add(result.valid_pair)",
              note: "응답이 성공하고 주소 조건도 만족해야 유효한 쌍으로 기록한다.",
            },
            {
              code: "if controlling: nominate(chosen_valid_pair)",
              note: "정책에 맞는 유효한 쌍을 골라 상대에게 알려 사용할 경로를 확정한다.",
            },
          ]}
          repeatUntil="각 구성 요소에 사용할 주소 쌍이 정해지거나 검사 목록이 실패할 때까지 정해진 순서로 검사한다."
          output="직접 연결이 통하면 양쪽 반사 주소 쌍, 실패하면 중계 주소를 포함한 쌍"
        />

        <TrickleTimingViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            트리클 ICE(Trickle ICE)는 새 후보를 찾는 즉시 상대에게 알린다. 나머지 후보를 모으는 동안 먼저 받은 후보로 검사를 시작할 수 있다. 후보를 보내는 시점만 달라질 뿐 검사를 거쳐 경로를 지명하는 기준은 같다.
          </p>
          <p>
            와이파이에서 이동 통신망으로 옮기면 기존 후보가 사라질 수 있다. ICE를 다시 시작하면 새 인증 정보와 후보로 경로를 다시 검사한다. 응용 프로그램의 데이터 흐름이 자동으로 끊김 없이 이어지지는 않는다. 그 처리는 상위 전송 계층과 응용 프로그램이 맡는다.
          </p>
        </div>

        <CitationBlock
          source="RFC 8445 — Interactive Connectivity Establishment"
          citeKey={4}
          href="https://www.rfc-editor.org/rfc/rfc8445.html"
        >
          <div id="paper-ice" className="space-y-1 text-sm leading-6">
            <p>
              양쪽 주소의 여러 조합 중 데이터를 주고받을 수 있는 경로를 골라야 한다.
            </p>
            <p>
              RFC 8445는 후보 검사 목록과 간격을 둔 STUN 검사, 유효한 쌍과 지명, 재시작을 정의한다.
            </p>
            <p>
              여기서는 주소 쌍의 우선순위와 연결 검사, 지명의 의미를 살펴본다.
            </p>
            <p>
              우선순위가 높거나 STUN에서 주소를 하나 받았다고 직접 연결이나 짧은 왕복 시간이 보장되지는 않는다.
            </p>
          </div>
        </CitationBlock>

        <CitationBlock
          source="RFC 8838 — Trickle ICE"
          citeKey={5}
          href="https://www.rfc-editor.org/rfc/rfc8838.html"
        >
          <div id="paper-trickle-ice" className="space-y-1 text-sm leading-6">
            <p>
              모든 후보를 모을 때까지 기다리면 첫 연결 검사가 늦어진다.
            </p>
            <p>
              RFC 8838은 ICE 실행 중에 후보를 하나씩 추가로 보내는 절차를 정한다.
            </p>
            <p>
              후보를 일찍 보내도 직접 연결에 성공하거나 정해진 시간 안에 연결된다는 보장은 없다.
            </p>
          </div>
        </CitationBlock>
      </section>

      <section id="hole-punching" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          두 기기가 직접 연결을 시도할 때 일어나는 일
        </h2>
        <div className="not-prose my-8">
          <HolePunchViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Alice가 Bob의 <code>198.51.100.10:50000</code>으로 연결 검사를 보내면 NAT A에 Bob 쪽 주소 대응과 허용 상태가 생긴다. Bob도 Alice의 <code>203.0.113.5:40000</code>으로 검사를 보내면 NAT B에 Alice 쪽 상태가 생긴다. 이 예에서는 양방향 STUN 요청에 응답이 돌아오면 직접 연결할 주소 쌍이 유효하다고 판단한다.
          </p>
          <p>
            정확히 같은 순간에 보낼 필요는 없다. ICE의 정기 검사와 상대의 요청에 따라 시작하는 검사, 재전송으로 양쪽 상태가 유지되는 시간이 겹칠 수 있다. 목적지에 따라 주소가 달라지거나 수신 제한이 엄격하면 실패할 수 있다. 오래된 후보, 패킷 손실, 주소 대응 만료도 실패 원인이다. 따라서 ±500ms 안에 보내면 항상 성공한다는 법칙은 없다.
          </p>
        </div>


        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h3>ICE와 DCUtR의 역할이 갈리는 지점</h3>
        </div>

        <DcutrUpgradeViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            ICE는 후보와 인증 정보, 검사 목록과 경로 지명을 정한다. libp2p의 DCUtR은 이미 Circuit Relay로 연결된 두 기기가 중계 스트림에서 외부에 보이는 주소를 교환하는 방식이다. Connect와 Sync 메시지, 측정한 중계 왕복 시간을 이용해 직접 연결을 시도할 시점을 맞춘다. 성공하면 새 직접 연결을 우선하고 실패하면 기존 중계 연결을 유지한다.
          </p>
          <p>
            운영 기록에는 직접 연결 성공률뿐 아니라 후보 쌍별 실패 이유와 첫 연결 시간, 중계한 바이트 수, 재시작 뒤 경로 변화와 주소 대응 만료를 함께 남긴다. 경로가 바뀌어도 상대의 신원과 암호화 조건이 같은지는 따로 확인한다.
          </p>
        </div>

        <CitationBlock
          source="libp2p Specification — Direct Connection Upgrade through Relay"
          citeKey={6}
          href="https://github.com/libp2p/specs/blob/master/relay/DCUtR.md"
        >
          <div id="paper-dcutr" className="space-y-1 text-sm leading-6">
            <p>
              각자 NAT 뒤에서 중계로 연결된 두 노드가 직접 통신할 수 있다면 경로를 옮길 수 있어야 한다.
            </p>
            <p>
              DCUtR 규격은 Connect와 Sync, 중계 왕복 시간 측정, 양쪽의 동시 TCP·QUIC 직접 연결 시도를 정한다.
            </p>
            <p>
              여기서는 DCUtR로 연결 시점을 조정하고 직접 연결로 전환하는 과정만 살펴본다.
            </p>
            <p>
              모든 NAT에서의 성공이나 응용 계층의 인증, 중계 없이 연결이 계속 유지되는 것까지 보장하지 않는다.
            </p>
          </div>
        </CitationBlock>
      </section>
    </>
  );
}
