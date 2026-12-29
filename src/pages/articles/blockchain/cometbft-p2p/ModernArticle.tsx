import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { TX_ADMISSION } from "./viz/sectionHeads.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import CosmosCoreLocator, { CosmosCoreMapReturn } from "../CosmosCoreLocator";
import P2PTransactionTraceViz from "./viz/P2PTransactionTraceViz";
import ChannelSchedulerViz from "./viz/ChannelSchedulerViz";
import RecvRoutineBlockingViz from "./viz/RecvRoutineBlockingViz";
import { codeRefs } from "./codeRefs";
import { cometbftP2PTree } from "./fileTrees";

const sourceCommit = "0880b4d378f347ab16e54ec677ff50d803f37d62";

export default function ModernCometBFTP2PArticle() {
  const sidebar = useCodeSidebar();

  return (
    <>
      <article>
        <section id="overview" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">거래 한 건이 상대 노드의 CheckTx에 닿는 과정</h2>
          <P2PTransactionTraceViz />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="text-lg leading-8">
              앨리스가 밥에게 10을 보내려 한다. 한 노드의 거래 대기열(mempool)에 <code>alice→bob 10</code>이 들어왔다.
              이 거래를 이웃 노드로 보낼 때는 대기열을 맡은 프로그램(Mempool Reactor)이 거래를 <code>Txs</code> 메시지에 담아
              <code>0x30</code> 채널로 내보낸다. 상대는 조각(패킷)을 모아 메시지를 복원한다. 같은 채널을 맡은 Reactor가 메시지를 받아 거래마다 <code>CheckTx</code>를 호출한다.
            </p>
            <p className="text-lg leading-8">
              송신 기록에 성공이 찍힌 시점에 상대는 어디까지 진행했을까? 연결 상대를 확인하고 내 대기열에 넣는 일, 소켓을 통해 보내는 일,
              상대가 메시지를 풀어 거래를 접수하는 일은 모두 따로 일어난다. 아직 블록에 실렸는지, 합의로 확정(Commit)됐는지는 알 수 없다.
            </p>
            <p>
              통신할 이웃을 찾는 단계와 찾은 이웃에게 메시지를 보내는 단계는 구분한다. 여기서는 CometBFT v0.40.0의 기존 P2P 통신 방식(legacy)으로 이웃에게 건네는 메시지 한 개를 따라간다. CheckTx가 끝난 다음 대기열이 어떻게 바뀌고
              거래가 언제 제안에 뽑히는지는 <Link to="/cs/blockchain/cometbft-mempool#overview">거래 대기열</Link>에서 이어서 살펴본다.
            </p>
          </div>
          <ContentBoundary article="cometbft-p2p" />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <h3>성공 기록 네 개가 각각 확인해 주는 것</h3>
            <ul>
              <li>Handshake를 마치면 상대의 공개 키로 확인한 신원과 NodeInfo의 정보가 서로 맞고 통신 조건도 맞는다는 뜻이다.</li>
              <li>Send가 성공하면 이 노드의 송신 대기열에 protobuf로 표현한 바이트가 들어간다.</li>
              <li>상대가 메시지 한 개를 조립해 채널 담당자에게 건네면 Receive까지 도달한다.</li>
              <li>상대가 CheckTx로 거래를 받아들이면 그 노드의 현재 대기열 규칙에 따른 접수를 통과한 셈이다.</li>
            </ul>
            <p>
              예를 들어 Send 직후에 연결이 끊길 수 있다. 전송에 성공했다는 한 줄만으로 상대가 거래를 받았다고 할 수 없는 이유다.
              어느 쪽이 남긴 기록인지부터 살핀 뒤 다음 단계에서 실패할 여지가 남았는지 본다.
            </p>
            <h3>코드 패널은 같은 커밋을 가리킨다</h3>
            <p>
              주석이 달린 태그 <code>v0.40.0</code>이 가리키는 소스 커밋은 <code>{sourceCommit}</code>이다. 아래 패널은 이 커밋에서
              <code>p2p/transport.go</code>, <code>p2p/conn/connection.go</code>, <code>p2p/peer.go</code>,
              <code>p2p/switch.go</code>와 <code>mempool/reactor.go</code>의 호출 순서를 확인할 수 있는 부분을 발췌했다.
            </p>
          </div>
          <CosmosCoreLocator
            currentSlug="cometbft-p2p"
            region="상대와 연결해 거래를 접수하기 직전까지"
            question="alice→bob 10이 다른 노드의 CheckTx에 닿기까지 P2P의 각 단계에서 성공 기록은 누가 남길까?"
          />
        </section>

        <section id="mconnection" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">Send 성공과 소켓 전송 시점</h2>
          <ChannelSchedulerViz />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              <code>Peer.Send</code>는 상대와 통신할 수 있는 상태인지, 연결할 때 상대가 0x30 채널을 지원한다고 밝혔는지 확인한다.
              이후 메시지를 감싸고 protobuf 형식의 바이트로 바꿔 <code>MConnection.Send</code>에 넘긴다.
            </p>
            <p>
              한 연결(MConnection)에는 채널마다 크기를 제한한 대기열이 있다. 대기열이 가득 차면 <code>Send</code>는 정해진 시간까지 기다린다.
              <code>TrySend</code>는 빈자리가 없다는 사실을 즉시 false로 알린다. 두 함수 모두 true를 반환하는 시점은 대기열에 넣었을 때다.
              소켓에 쓰는 일과 상대의 수신 확인은 여기서 보장하지 않는다.
            </p>
          </div>
          <div className="not-prose my-6 flex flex-wrap gap-3">
            <CodeViewButton label="Peer.Send와 송신 대기열 원문" onClick={() => sidebar.open("send-queue", codeRefs["send-queue"])} />
          </div>

          <ExplainedFormula
            question="합의와 거래 채널 양쪽에 보낼 자료가 있다. 어느 채널에서 다음 패킷을 고를까?"
            idea={<>보낼 자료가 있는 채널마다 최근 프레임에 쓴 바이트 수를 우선순위로 나눠 가장 작은 값을 찾는다. 과거에 많이 보낸 채널도 다시 기회를 얻도록 주기적으로 누적량을 줄인다.</>}
            formula={String.raw`i^*=\arg\min_i\frac{R_i}{p_i},\qquad R_{i^*}\leftarrow R_{i^*}+n,\qquad R_i\leftarrow0.8R_i`}
            mobileFormula={String.raw`\begin{gathered}i^*=\arg\min_i\underbrace{\frac{R_i}{p_i}}_{\text{가중치로 나눈 전송량}}\\[10pt]\underbrace{R_{i^*}\leftarrow R_{i^*}+n}_{\text{이번 프레임의 바이트 수를 더함}}\\[10pt]\underbrace{R_i\leftarrow0.8R_i}_{\text{주기적으로 누적량을 줄임}}\end{gathered}`}
            annotatedFormula={String.raw`i^*=\arg\min_i\underbrace{\frac{R_i}{p_i}}_{\text{정규화한 최근 전송량}},\quad \underbrace{R_{i^*}\leftarrow R_{i^*}+n}_{\text{이번 프레임의 바이트 수}},\quad \underbrace{R_i\leftarrow0.8R_i}_{\text{주기적 감쇠}}`}
            operations={[
              { expression: String.raw`R_i/p_i`, annotation: ["합의 채널 2000/10=200", "거래 채널 600/5=120", "더 작은 거래 채널을 선택"] },
              { expression: String.raw`R_{i^*}+n`, annotation: ["거래 채널이 400바이트를 보내면", "누적량 1000, 비율 200", "다시 비교할 때 두 값이 같음"] },
              { expression: String.raw`0.8R_i`, annotation: ["updateStats가 누적량을 줄임", "상대적인 가중치는 유지", "대역폭·지연 시간 보장 없음"] },
            ]}
            terms={[
              { symbol: "i*", name: "선택한 채널", description: "보낼 자료가 있는 채널 중 이번 PacketMsg를 만들 채널이다." },
              { symbol: "R_i", name: "최근 전송량", description: "채널 i가 프레임에 쓴 바이트 수를 누적하되 지난 양을 주기적으로 줄인 값이다." },
              { symbol: "p_i", name: "우선순위", description: "ChannelDescriptor에 적은 양의 가중치다." },
              { symbol: "n", name: "기록한 크기", description: "protobuf 기록기가 이번 PacketMsg에 실제로 쓴 바이트 수다." },
            ]}
            assumptions={[
              "대기열에 보낼 항목이 없는 채널은 후보에서 빠진다.",
              "비율이 같으면 채널 목록을 훑을 때 먼저 만난 후보를 고른다.",
              "우선순위는 한 연결에서 다음 차례를 정할 때 쓰는 상대적 가중치다. 대역폭이나 지연 시간의 99백분위수(p99)를 보장하지 않는다.",
              "소켓 전송률 제한에 걸리거나 상대의 Reactor가 오래 걸릴 수 있다. 이 식으로는 그 시간을 계산할 수 없다.",
            ]}
            interpretation="이번엔 우선순위가 낮은 거래 채널이 먼저 보낸다. 최근에 보낸 양이 적기 때문이다. 우선순위를 올려도 느린 소켓이나 상대의 처리 속도는 그대로다."
          />

          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <h3>메시지를 쪼개도 채널 번호는 그대로다</h3>
            <p>
              채널을 고르면 메시지를 <code>MaxPacketMsgPayloadSize</code> 이내로 잘라 <code>PacketMsg</code>에 담는다. 마지막 조각에만
              <code>EOF=true</code>를 표시한다. 상대가 받은 순서대로 조각을 붙이다가 전체 크기가 <code>RecvMessageCapacity</code>를
              넘으면 연결 오류로 처리하고 멈춘다.
            </p>
            <p>
              EOF로 확인한 것은 protobuf 메시지 한 개의 끝이다. 거래의 유효성과 대기열 접수 여부는 그 뒤에야 판단할 수 있다.
            </p>
          </div>
          <div className="not-prose my-6 flex flex-wrap gap-3">
            <CodeViewButton label="Channel 선택과 packet 분할 원문" onClick={() => sidebar.open("schedule-packet", codeRefs["schedule-packet"])} />
          </div>
          <div id="paper-cometbft-p2p-connection-v040" className="scroll-mt-24">
            <CitationBlock source="CometBFT v0.40.0 · p2p/conn/connection.go" citeKey={1} type="code" href={`https://github.com/cometbft/cometbft/blob/${sourceCommit}/p2p/conn/connection.go`}>
              <p><strong>문제</strong> 한 연결에서 여러 종류의 메시지를 용량을 제한한 채널별 대기열에 넣어 패킷으로 보낸다.</p>
              <p><strong>기여</strong> Send와 TrySend, 가중치에 따른 선택, 패킷 분할과 재조립, 수신 용량 초과 처리를 구현한다.</p>
              <p><strong>전제</strong> v0.40.0의 기존 MConnection을 쓰며 TCP는 바이트 순서를 지킨다. ChannelDescriptor는 미리 등록한다.</p>
              <p><strong>근거 범위</strong> 이 코드로 확인할 수 있는 부분은 송신 대기열 접수, 채널 선택과 연결 단위의 입출력까지다.</p>
              <p><strong>한계</strong> 상대가 Reactor에서 처리했는지, CheckTx를 통과했는지, 합의가 끝났는지는 보장하지 않는다.</p>
            </CitationBlock>
          </div>
        </section>

        <section id="switch" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">채널 번호로 메시지의 담당자 찾기</h2>
          <RecvRoutineBlockingViz />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              노드가 시작되면 Switch는 각 Reactor의 <code>GetChannels</code>를 읽어 채널별 담당자와 자료 형식을 등록한다.
              0x30을 찾으면 Mempool Reactor와 <code>protomem.Message</code>가 나온다. 같은 번호를 다른 Reactor도 등록하면
              누가 어떤 형식으로 읽을지 모호해져 초기화가 중단된다(panic).
            </p>
            <p>
              TCP 연결을 맺으면 SecretConnection으로 상대의 공개 키를 인증한다. 양쪽은 동시에 NodeInfo를 주고받으며 인증한 ID와 상대가 알린 ID가
              일치하는지 확인한다. 네트워크와 버전도 맞춰 본다. 연결할 때의 이 확인 절차(handshake)는 상대와 통신 조건까지만 다룬다.
              거래 내용은 아직 검사하지 않는다.
            </p>
          </div>
          <div className="not-prose my-6 flex flex-wrap gap-3">
            <CodeViewButton label="Channel owner 등록 원문" onClick={() => sidebar.open("channel-owner", codeRefs["channel-owner"])} />
            <CodeViewButton label="연결 인증 원문" onClick={() => sidebar.open("transport-handshake", codeRefs["transport-handshake"])} />
            <CodeViewButton label="Peer 시작 순서 원문" onClick={() => sidebar.open("peer-lifecycle", codeRefs["peer-lifecycle"])} />
          </div>

          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <h3>상대가 보낸 바이트를 누가 읽을까?</h3>
            <p>
              한 메시지의 바이트를 다 받으면 <code>onReceive</code>가 채널 번호로 Switch의 표에서 담당 Reactor와 메시지 형식을 찾는다.
              <code>MsgBytesFilter</code>를 설정했다면 원본 바이트를 먼저 검사한다. 그다음 protobuf 형식으로 읽고 겉봉을 벗긴다. 보낸 상대를 함께 적은
              <code>Envelope</code>가 <code>Reactor.Receive</code>로 넘어간다.
            </p>
          </div>
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              <code>Receive</code>를 호출하는 쪽도 다음 패킷을 읽는 쪽도 같은 MConnection의 수신 루틴(<code>recvRoutine</code>)이다.
              따라서 Reactor가 오래 걸리면 같은 상대가 다른 채널로 보낸 패킷까지 기다린다. 다른 상대와 맺은 연결에는
              별도의 MConnection과 수신 루틴이 있다.
            </p>
          </div>
          <div className="not-prose my-6 flex flex-wrap gap-3">
            <CodeViewButton label="재조립과 Reactor dispatch 원문" onClick={() => sidebar.open("receive-dispatch", codeRefs["receive-dispatch"])} />
          </div>
        </section>

        <section id="reactor" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">Mempool Reactor가 거래를 CheckTx에 넘기는 시점</h2>
          <ShortExplainer spec={TX_ADMISSION} />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              Mempool Reactor는 채널 번호 0x30과 우선순위 5, 받을 수 있는 메시지의 최대 크기와 겉봉 형식을 선언한다. 노드가 상태를 동기화하는
              중이면 Receive는 메시지를 무시한다. 거래가 비어 있는 Txs 묶음도 거절한다. 이 단계를 통과하면 보낸 상대의 ID를 <code>TxInfo</code>에 담고
              거래마다 <code>mempool.CheckTx</code>를 호출한다.
            </p>
            <p>
              CheckTx 단계에서는 캐시에서 이미 본 거래, 대기열에 자리가 없는 경우, 앱이 거절한 거래를 구분해서 기록한다.
              거래 하나가 유효하지 않아도 메시지를 정상적으로 읽었다면 연결을 곧바로 끊지 않는다. 거래 채널에 허용하지 않는 종류의 메시지가 도착했을 때는
              통신 규칙을 어긴 것이므로 해당 상대와 통신을 중지한다.
            </p>
          </div>
          <div className="not-prose my-6 flex flex-wrap gap-3">
            <CodeViewButton label="Mempool Receive와 CheckTx 원문" onClick={() => sidebar.open("mempool-receive", codeRefs["mempool-receive"])} />
          </div>

          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <h3>접수를 마친 거래가 블록에 실리려면</h3>
            <p>
              <code>broadcastTxRoutine</code>은 상대별로 돌며 거래를 보내 온 노드를 빼고 다른 노드들에 거래를 알린다.
              상대의 진행이 뒤처졌거나 송신 대기열이 가득 차면 기다렸다가 다시 시도할 수 있다. 이 전파 기록만으로는 거래가 제안에 뽑혔는지,
              블록에 실려 합의로 확정(Commit)됐는지 알 수 없다.
            </p>
            <h3>어디에서 멈췄는지에 따라 달라지는 처리</h3>
            <ul>
              <li>대기열이 계속 가득 차 있으면 TrySend는 즉시, Send는 제한 시간이 지난 뒤에 false를 반환한다. 재시도하거나 포기할지는 호출한 쪽이 정한다.</li>
              <li>채널 번호를 모르거나 수신 용량을 넘었을 때, protobuf 해독에 실패했을 때는 연결을 멈추고 상대 노드의 오류로 보고한다.</li>
              <li>원본 바이트 검사에서 거절해도 같은 연결 오류 경로에서 그 상대를 제거한다.</li>
              <li>CheckTx가 거절한 대상은 해당 거래다. 프레임 형식이 정상이라면 다른 메시지를 계속 받을 수 있다.</li>
              <li>계속 연결해 두기로 한 상대와 재연결을 시도하더라도 끊긴 메시지의 전달이나 합의의 재개까지 확인한 것은 아니다.</li>
            </ul>
          </div>

          <div id="paper-cometbft-p2p-switch-v040" className="scroll-mt-24">
            <CitationBlock source="CometBFT v0.40.0 · transport.go · peer.go · switch.go · mempool/reactor.go" citeKey={2} type="code" href={`https://github.com/cometbft/cometbft/blob/${sourceCommit}/p2p/peer.go`}>
              <p><strong>문제</strong> 인증한 상대가 보낸 메시지를 채널별 담당자 한 곳에 전달하고 거래 접수까지 연결한다.</p>
              <p><strong>기여</strong> SecretConnection과 NodeInfo로 상대 확인, 채널 담당자 등록, 필터 검사, 해독, 전달, Mempool의 CheckTx 호출까지 구현한다.</p>
              <p><strong>전제</strong> v0.40.0의 기존 전송 방식에서 Switch와 Reactor가 같은 채널 설정을 공유한다.</p>
              <p><strong>근거 범위</strong> 한 노드가 상대와 연결해 통신을 끝낼 때까지의 흐름과 거래 대기열로 들어온 메시지를 처리하는 과정이다.</p>
              <p><strong>한계</strong> 인터넷 연결 가능성, 악성 노드의 완전한 탐지, 블록 포함이나 BFT 합의의 안전성과 진행을 이 코드만으로 보장할 수 없다.</p>
            </CitationBlock>
          </div>

          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <h3>이 글만으로 확인할 질문</h3>
            <ol>
              <li>Handshake와 CheckTx가 각각 성공하면 어느 사실을 확인할 수 있을까?</li>
              <li>Peer.Send가 true를 반환했는데 상대가 거래를 받지 못했다. 어느 구간을 확인해야 할까?</li>
              <li>우선순위가 높은 채널도 다음 차례를 놓칠 수 있는 수치를 골라 보자. 이 계산만으로 p99 지연도 알 수 있을까?</li>
              <li>EOF=true를 확인한 뒤 거래가 CheckTx에 닿기까지 어떤 일이 남았을까?</li>
              <li>Reactor가 늦게 끝날 때 같은 상대의 다른 채널을 기다리게 하는 호출은 무엇일까?</li>
              <li>대기열에 자리가 없는 경우, 메시지 형식이 잘못된 경우, 거래가 유효하지 않은 경우에 각각 무엇을 거절할까?</li>
            </ol>
          </div>
        </section>

        <CosmosCoreMapReturn
          currentSlug="cometbft-p2p"
          closure="CometBFT는 상대와 채널 담당자를 확인한다. 한도가 있는 송신 대기열에서 가중치로 다음 패킷을 골라 보낸다. 받는 쪽은 조각을 합치고 검사한 뒤 메시지를 풀어 Reactor에 건넨다. 거래를 접수할지는 Mempool에서 CheckTx로 판단한다. 블록에 실릴지, 합의로 확정될지는 아직 남은 문제다."
        />
      </article>

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ cometbft: cometbftP2PTree }}
        projectMetas={{
          cometbft: {
            id: "cometbft",
            label: "CometBFT · Go",
            badgeClass: "bg-blue-500/10 border-blue-500 text-blue-700",
          },
        }}
      />
    </>
  );
}
