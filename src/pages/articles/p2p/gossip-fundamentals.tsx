import AlgorithmBlock from "@/components/ui/algorithm-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import EpidemicViz from "./gossip-fundamentals/viz/EpidemicViz";
import ProtocolCompareViz from "./gossip-fundamentals/viz/ProtocolCompareViz";
import GossipSubMeshViz from "./gossip-fundamentals/viz/GossipSubMeshViz";
import ReliabilityViz from "./gossip-fundamentals/viz/ReliabilityViz";
import MeanFieldRoundsViz from "./gossip-fundamentals/viz/MeanFieldRoundsViz";

export default function GossipFundamentalsArticle() {
  return (
    <>
      <section id="overview" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          같은 소식이 여러 길로 오면 무엇이 좋을까?
        </h2>
        <div className="not-prose my-8">
          <EpidemicViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <strong>
              파일 한 조각을 받을 수 있다는 소식을 누가 알려 줄까? 가십(gossip) 방식에서는 각 노드가 일부 이웃에게 거듭 소식을 전한다. 같은 메시지를 두 번 받을 수도 있지만 한 연결이 끊겨도 다른 길이 남는다.
            </strong>{" "}
            아는 이웃 모두에게 바로 보내는 플러딩(flooding)은 빠른 만큼 송신량과 중복이 많다. 모두를 잇는 트리 하나를 쓰면 효율적이지만 중간 연결이 끊기면 그 아래로 소식이 가지 않는다. 가십 계열 프로토콜은 한 번에 알릴 이웃 수와 반복 횟수, 누락을 복구할 경로를 조절한다.
          </p>
          <p>
            여덟 노드 P0부터 P7까지가 <code>blocks</code>라는 주제를 구독한다. P0가 발행한 메시지의 ID는 <code>m42</code>다. 예시에서는 한 번에 고르는 이웃 수(fanout)를 2로 정한다. 뒤의 GossipSub 예시에서는 P0와 본문을 직접 주고받는 연결망(mesh)에 P1·P2·P3을 두고 P4·P5는 바깥에 둔다. 모두 설명용 값이다.
          </p>
          <p>
            먼저 소식을 아는 쪽이 먼저 보내는 방식(push)에서 소식이 어떻게 퍼지는지 살핀다. 이어 누가 응답하는지 확인하는 일과 누구와 연결할지 정하는 일, 메시지를 퍼뜨리는 일을 구분한다. 마지막으로 GossipSub에서 m42의 본문을 직접 보내거나 IHAVE와 IWANT로 빠진 본문을 요청하는 과정, 메시지 검증과 이웃별 점수 계산을 살펴본다.
          </p>
        </div>
        <ExplainedFormula
          question="이웃을 f곳씩 고르면 다음 차례에는 얼마나 많은 노드가 소식을 알까?"
          idea="소식을 아는 노드가 각각 f곳을 균등하게 고른다고 가정한다. 소식을 모르는 노드 중 한 번도 선택받지 못할 비율을 평균장 모형으로 어림한다."
          formula={String.raw`i_{t+1}\approx 1-(1-i_t)e^{-f i_t}`}
          mobileFormula={String.raw`\begin{gathered}p_t=e^{-f i_t}\\i_{t+1}\approx1-(1-i_t)p_t\end{gathered}`}
          annotatedFormula={String.raw`i_{t+1}\approx 1-\underbrace{(1-i_t)}_{\text{아직 모르는 비율}}\underbrace{e^{-f i_t}}_{\text{f번 push를 모두 못 받을 근사 확률}}`}
          operations={[
            {
              expression: String.raw`(1-i_t)`,
              annotation: ["t번째에 아직 m42를 모르는 노드의 비율이다"],
            },
            {
              expression: String.raw`f i_t`,
              annotation: [
                "소식을 아는 비율에 한 노드가 고르는 이웃 수를 곱한다",
                "노드 하나가 평균 몇 번 연락을 받는지 나타낸다",
              ],
            },
            {
              expression: String.raw`e^{-f i_t}`,
              annotation: [
                "큰 집단에서 이웃을 고르게 고른다고 가정한다",
                "모르는 노드 하나가 한 번도 선택되지 않을 확률을 어림한다",
              ],
            },
            {
              expression: String.raw`1-(1-i_t)e^{-f i_t}`,
              annotation: [
                "여전히 모르는 비율을 1에서 뺀다",
                "다음 차례에 소식을 아는 비율을 얻는다",
              ],
            },
          ]}
          terms={[
            {
              symbol: "i_t",
              name: "Informed fraction",
              description: "t번째에 m42를 아는 노드의 비율이다.",
            },
            {
              symbol: "f",
              name: "Fanout",
              description: "소식을 아는 각 노드가 한 차례에 고르는 이웃 수다.",
            },
            {
              symbol: "1-i_t",
              name: "Uninformed fraction",
              description: "아직 m42를 모르는 노드의 비율이다.",
            },
            {
              symbol: "e^{-f i_t}",
              name: "No-push approximation",
              description:
                "큰 집단에서 균등하게 고를 때 소식을 모르던 노드가 한 번도 연락을 받지 못할 확률의 근삿값이다.",
            },
          ]}
          assumptions={[
            "집단이 충분히 크고 이웃을 균등하고 독립적으로 고른다고 가정한다. 매번 같은 수의 이웃을 고르고 모든 노드가 같은 시점에 단계를 진행한다.",
            "패킷 손실과 네트워크 단절, 연결 수 제한, 중복 선택의 세부 규칙, 악의적인 참여자와 검증 지연은 따로 반영하지 않는다.",
          ]}
          interpretation="처음에는 소식을 아는 비율이 빠르게 늘 수 있다. 이 식만으로 실제 GossipSub의 도착 시간이나 완전한 전달률, O(log N) 규모의 전파 시간을 보장할 수는 없다."
        />
        <div className="not-prose my-8">
          <MeanFieldRoundsViz />
        </div>
        <div className="not-prose my-6 rounded-xl border border-border/70 bg-muted/20 p-4 text-sm leading-6">
          <p className="font-semibold">여덟 노드에서 이웃을 두 곳씩 고르는 예</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-foreground/75">
            <li>
              처음에는 P0만 m42를 아니까 <code>i₀=1/8=0.125</code>다.
            </li>
            <li>
              <code>e^(−2×0.125)=e^(−0.25)≈0.7788</code>이다.
            </li>
            <li>
              <code>i₁≈1−0.875×0.7788≈0.3185</code>이므로 평균 약 2.55개 노드가 소식을 안다.
            </li>
            <li>
              같은 계산을 한 번 더 하면 <code>i₂≈0.6396</code>, 약 5.12개다.
            </li>
          </ol>
          <p className="mt-3 text-xs text-muted-foreground">
            한 번의 실행에서 2.55개가 소식을 들을 수는 없다. 이 값은 많은 무작위 실행의 평균을 어림한 값이다. 첫 그림처럼 한 번 실행해 센 정수와 구분해야 한다.
          </p>
        </div>
        <CitationBlock
          source="Demers et al. (1987) — Epidemic Algorithms for Replicated Database Maintenance"
          citeKey={1}
          href="https://www.cs.cornell.edu/home/rvr/papers/flowgossip.pdf"
        >
          <p id="paper-epidemic" className="text-sm leading-6">
            초기 연구는 복제본 사이의 차이를 줄이는 방법으로 복제본을 서로 비교해 맞추는 방식(anti-entropy)과 소문을 퍼뜨리듯 갱신하는 방식(rumor mongering)을 분석했다. 당시 데이터베이스 모형의 결과가 오늘날 발행·구독 시스템의 정확한 설정값이나 지연 시간 목표까지 정해 주지는 않는다.
          </p>
        </CitationBlock>
      </section>

      <section id="protocols" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          응답 확인과 연결 복구, 소식 전달은 어떻게 다를까?
        </h2>
        <div className="not-prose my-8">
          <ProtocolCompareViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            P3의 응답이 늦어졌다고 하자. SWIM에서는 P0가 직접 물어본 뒤 다른 노드를 통해서도 확인한다. 둘 다 기한 안에 답이 없으면 P3에 장애가 의심된다고 표시하고 구성원 정보의 변화를 기존 메시지에 덧붙인다. 응답을 확인하지 못했다는 증거만으로 P3가 멈췄다고 단정할 수는 없다.
          </p>
          <p>
            HyParView는 소수의 활성 연결을 관리한다. 하나가 끊기면 더 큰 예비 목록에서 후보 하나를 골라 연결망을 복구한다. Plumtree는 이런 연결망 위에서 본문을 바로 보낼 경로(eager)와 IHAVE 요약만 보낼 경로(lazy)를 나눈다. 빠진 m42는 GRAFT로 복구한다. 세 프로토콜은 함께 쓸 수 있지만 각기 독립된 역할을 맡는다.
          </p>
          <p>
            부하가 크거나 네트워크가 갈라져도 응답 기한이 지날 수 있다. 다양한 연결 후보를 확보해도 메시지의 유효성은 별도로 검증해야 한다. 정상 노드를 장애로 잘못 판단한 비율, 유지할 수 있는 연결 수, 전달 지연과 중복 바이트 수를 따로 비교한다.
          </p>
        </div>
        <CitationBlock
          source="Das, Gupta & Motivala (2002) — SWIM"
          citeKey={2}
          href="https://www.cs.cornell.edu/projects/Quicksilver/public_pdfs/SWIM.pdf"
        >
          <p id="paper-swim" className="text-sm leading-6">
            SWIM은 장애 감지와 구성원 정보 전파를 분리하고 무작위 확인과 간접 질의, 소식이 퍼지듯 갱신 정보를 전달하는 방식을 평가했다. 논문의 클러스터 실험 수치를 누구나 참여하는 광역망이나 GossipSub의 전달 보장에 그대로 적용할 수 없다.
          </p>
        </CitationBlock>
        <CitationBlock
          source="Leitão, Pereira & Rodrigues (2007) — HyParView"
          citeKey={3}
          href="https://joaoleitao.org/pdf/HyParView.pdf"
        >
          <p id="paper-hyparview" className="text-sm leading-6">
            HyParView는 작은 활성 목록과 더 큰 예비 목록을 서로 다르게 관리한다. 전체 참여자의 일부만 알아도 대규모 장애 뒤에 연결을 복구하도록 설계했다. 논문에서 측정한 회복 시간이 모든 광역망에서 보장되지는 않는다.
          </p>
        </CitationBlock>
        <CitationBlock
          source="libp2p Specifications — Episub·Plumtree"
          citeKey={4}
          href="https://github.com/libp2p/specs/blob/master/pubsub/gossipsub/episub.md"
        >
          <p id="paper-plumtree" className="text-sm leading-6">
            Episub 문서에서 Plumtree가 본문을 바로 보내는 경로와 IHAVE로 요약만 알리는 경로, GRAFT로 빠진 메시지를 복구하는 과정을 확인할 수 있다. GossipSub에서 연결망에 참여할 때 쓰는 GRAFT와는 이름이 같아도 역할이 다르다.
          </p>
        </CitationBlock>
      </section>

      <section id="gossipsub" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          P4가 빠진 메시지 m42를 요청하는 법
        </h2>
        <div className="not-prose my-8">
          <GossipSubMeshViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <ol>
            <li>
              P0는 주기적으로(heartbeat) <code>blocks</code>의 연결망에 있는 P1·P2·P3과의 연결을 관리한다.
            </li>
            <li>
              P0가 발행한 m42의 본문은 P1·P2·P3에 먼저 전달된다. 각 노드는 메시지 ID로 중복을 거르고 검증을 마친 뒤 다른 곳으로 전달한다.
            </li>
            <li>
              이 그림에서는 P1이 P4에, P3이 P5에 <code>IHAVE(m42)</code>를 보내 본문이 있음을 알린다. P4는 처음 보는 ID라면 P1에 <code>IWANT(m42)</code>를 보내 본문을 요청한다.
            </li>
            <li>
              <code>GRAFT</code>는 해당 주제의 연결망에 참여할 때, <code>PRUNE</code>은 빠질 때 쓴다. 대기 시간과 점수, 밖으로 연결할 수 있는 수의 제한에 따라 다시 참여할 시점과 이웃 선택이 달라진다.
            </li>
          </ol>
          <p>
            그림의 <code>D=3</code>은 예시다. 실제로는 네트워크마다 목표 연결 수 D와 하한 Dlo, 상한 Dhi, 점검 주기와 기록 보존 기간, 전파 비율을 정한다. 연결을 늘리면 경로가 다양해지는 만큼 송신량과 검증 부담도 늘어난다. IHAVE를 받아도 상대가 여전히 본문을 갖고 있을지, IWANT에 답할지는 알 수 없다.
          </p>
        </div>
        <CitationBlock
          source="libp2p Specifications — GossipSub v1.1"
          citeKey={5}
          href="https://github.com/libp2p/specs/blob/master/pubsub/gossipsub/gossipsub-v1.1.md"
        >
          <p id="paper-gossipsub" className="text-sm leading-6">
            후보 권고안 r8은 연결망 유지와 상황에 따른 전파량 조절, IHAVE·IWANT 제한, 이웃 점수와 기준값에 따른 동작을 정한다. 각 노드가 관측한 행동으로 계산한 점수만으로는 신원을 만드는 비용이나 시빌 위협이 없다는 사실을 증명할 수 없다.
          </p>
        </CitationBlock>
      </section>

      <section id="reliability" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          P4는 받은 메시지를 언제 전달할까?
        </h2>
        <div className="not-prose my-8">
          <ReliabilityViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            받은 프레임의 형식과 크기, 주제 제한부터 확인한다. 이어 최근에 처리한 메시지 ID인지 살핀 뒤 서명과 응용 계층의 규칙을 검사한다. 검증에 실패하면 전파하기 전에 거절한다. 거절 이유는 점수 항목과 운영 지표에 남긴다.
          </p>
          <p>
            한 노드가 처리한 ID를 기억하는 시간은 그 노드가 정한다. 오래 기억할수록 메모리를 더 쓰고 중복 처리는 줄일 수 있다. 네트워크 전체의 유효 기간(TTL)과 구분해야 한다.
          </p>
          <p>
            연결망에 머문 시간과 최초 전달, 기대보다 적은 전달량, 유효하지 않은 메시지와 IP 쏠림 같은 항목에 가중치를 주고 시간이 지나면 영향이 줄어들게 한다. 기준점 0과 각 임계값에 따라 동작이 달라진다.
          </p>
          <p>
            GossipThreshold와 PublishThreshold, GraylistThreshold는 각각 다른 동작에 쓰인다. 점수를 정직할 확률로 해석할 수는 없다. 어떤 항목과 임계값 때문에 어떤 조치를 했는지 함께 남긴다.
          </p>
          <AlgorithmBlock
            title="P4가 m42를 받았을 때 처리하는 순서"
            input={[
              "peer=P1, topic=blocks, message_id=m42, payload",
              "size·topic limits, seen cache, validators, score policy",
            ]}
            steps={[
              {
                code: "enforce_frame_size_topic_limits(message)",
                note: "비용이 큰 검증보다 먼저 구조와 자원 한도를 확인한다.",
              },
              {
                code: "if seen.contains(m42): return DUPLICATE",
                note: "이미 처리한 ID는 다시 검증하거나 전파하지 않는다.",
              },
              {
                code: "outcome = validate_signature_and_application(payload)",
                note: "처음 본 ID도 검증해야 한다.",
              },
              {
                code: "if invalid: update_score_component(P1, reason); return REJECT",
                note: "거절 이유와 자원 사용량을 기록하고 전파하지 않는다.",
              },
              {
                code: "seen.add(m42); forward_to_eligible_peers(message)",
                note: "수락한 메시지만 연결망과 전파 정책에 따라 전달한다.",
              },
            ]}
            output="ACCEPT·DUPLICATE·REJECT 중 하나와 판단 이유, 바이트 수, CPU와 대기열 지표"
          />
          <h3>배포 전과 운영 중에 확인할 항목</h3>
          <ul>
            <li>
              네트워크 구조와 통신량, 패킷 손실, 접속과 이탈 빈도, 버전이 같은 조건에서 전달 시간의 p50·p95·p99와 미전달률을 잰다.
            </li>
            <li>
              본문과 IHAVE·IWANT에 쓴 바이트 수, 중복과 무효 메시지 수, 검증에 쓴 CPU 시간과 대기열 길이를 따로 센다.
            </li>
            <li>
              네트워크 단절에서 복구할 때나 검증 지연, ID 중복 충돌, 스팸과 시빌 노드의 쏠림이 있을 때도 메모리 한도를 지키고 정상 상태로 돌아오는지 확인한다.
            </li>
            <li>
              전송량이 적은 정상 노드가 시간이 지나면서 점수가 낮아져 잘못 배제되는지도 살피고, 필요하면 이전 설정으로 복구할 수 있게 준비한다.
            </li>
          </ul>
          <p>
            목표 전달 시간과 전달률을 지키면서 중복 바이트와 검증에 드는 CPU 시간, 비정상 입력 처리량도 감당할 수 있는 설정을 고른다.
          </p>
        </div>
      </section>
    </>
  );
}
