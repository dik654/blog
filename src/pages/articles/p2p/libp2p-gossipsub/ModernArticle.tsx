import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { GossipPathViz, ScoreViz } from "./viz/ModernGossipsubViz";
import MeshBandViz from "./viz/MeshBandViz";
import PeerSetViz from "./viz/PeerSetViz";
import McacheViz from "./viz/McacheViz";
import ValidationBranchViz from "./viz/ValidationBranchViz";

export default function ModernGossipsubArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">
            rust-libp2p v0.57.1 · libp2p-gossipsub 0.50.0
          </p>
          <h2 className="text-3xl font-bold tracking-tight">
            급여 보고서를 받을 수 있다는 소식은 어떻게 퍼질까?
          </h2>
          <GossipPathViz />
        </header>
        <p className="text-lg leading-8">
          GossipSub에서는 주제마다 공지 본문을 자주 주고받는 이웃을 모아 둔다. 이 연결망을 메시(mesh)라고 한다. 메시 밖의 이웃에게는 IHAVE로 내가 가진 공지의 ID를 알린다. 이웃은 빠진 공지만 IWANT로 요청한다. 작성자가 발행에 성공해도 모든 구독자가 받았는지는 아직 알 수 없다.
        </p>
        <p>
          앨리스(Alice)가 <code>payroll-report-v1</code>의 내용 식별자(CID)와 버전, 시각, 서명을 담은 작은 공지를 발행한다. 밥(Bob)은 공지를 검증한 뒤 실제 급여 보고서 블록을 Bitswap이나 별도 스트림으로 받아 CID를 다시 계산한다. GossipSub이 퍼뜨리는 것은 어느 CID의 파일이 준비됐다는 소식이다.
        </p>
        <p>
          공지 ID가 생겨서 캐시에 들어가고, 처음 받을 이웃이 정해지는 과정을 따라가 보자. 정기 점검 때 앨리스가 IHAVE를 알리면 밥은 IWANT로 공지를 요청할 수 있다. 공지를 확인한 뒤에야 파일을 따로 받는다. 두 경로의 원리는 <a className="text-primary hover:underline" href="/cs/p2p/gossip-fundamentals#gossipsub">가십 전파</a>, CID 검증은 <a className="text-primary hover:underline" href="/cs/p2p/content-addressing#overview">내용 주소 지정</a>에서 다룬다.
        </p>
      </section>

      <section id="publish-heartbeat" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">01 · 첫 발행과 정기 점검</p>
          <h2 className="mt-2 text-2xl font-bold">
            발행된 공지는 누구의 대기열에 들어갈까?
          </h2>
          <PeerSetViz />
        </header>
        <p>
          이 버전은 내보낼 형태로 변환한 뒤 주제별 최대 전송 크기와 비교한다. 기본 RPC 상한은 65,536바이트다. 그다음 원래 데이터로 메시지 ID를 구한다. 기본 ID는 발신자의 PeerId와 일련번호를 합친 값이다. 중복 캐시에서 같은 ID를 찾았다면 이미 본 공지라는 뜻이다. 파일 내용은 CID로 따로 확인한다.
        </p>
        <p>
          기본 설정인 <code>flood_publish=true</code>에서는 연결된 이웃 가운데 주제를 구독하고 발행 점수 기준을 통과한 모든 이웃이 첫 발행 후보다. 이 옵션을 끄면 주제를 구독한 발행자는 메시를 중심으로, 구독하지 않은 발행자는 별도 전송 대상인 팬아웃(fanout)을 중심으로 인원을 채운다. 기본 설정에서는 메시 안의 여섯 곳보다 더 많은 곳에 공지를 보낼 수 있다.
        </p>
        <AlgorithmBlock
          title="앨리스가 공지를 발행하는 순서"
          input={[
            "topic = payroll/announcements",
            "data = CID + version + timestamp + signature",
            "connected peers + score thresholds + publish queues",
          ]}
          steps={[
            {
              code: "transformed = outbound_transform(topic, data)",
              note: "전송할 형태로 변환한다. 메시지 ID를 계산할 때는 원래 데이터를 쓴다.",
            },
            {
              code: "require transformed.len ≤ max_transmit_size(topic)",
              note: "기본 상한은 65,536바이트다. 주제마다 다르게 정할 수 있다.",
            },
            {
              code: "raw = build_raw_message(...); id = message_id(original data)",
              note: "기본 ID는 발신자와 일련번호를 합친 값이다. 내용의 해시와 애플리케이션 서명은 따로 검증한다.",
            },
            {
              code: "reject if duplicate_cache contains id",
              note: "내 쪽에서 이미 본 ID라면 다시 발행하지 않는다.",
            },
            {
              code: "recipients = subscribed peers above publish threshold",
              note: "기본 설정에서는 조건을 통과한 모두에게 보낸다. 옵션을 끄면 메시와 팬아웃, 명시한 정책에 맞춰 대상을 좁힌다.",
            },
            {
              code: "cache id+message; enqueue Publish to recipients",
              note: "모든 대기열이 가득 차면 오류가 난다. 적어도 하나에 들어가야 MessageId를 돌려준다.",
            },
          ]}
          output="내 쪽에서 발급한 MessageId 또는 TooLarge, Duplicate, NoPeers, AllQueuesFull 오류"
        />
        <p>
          MessageId를 받았어도 소켓 전송과 밥의 수신, 애플리케이션 검증과 보고서 블록 받기가 남는다. 발행한 공지가 대기열에서 기다리는 시간도 기본 5초로 제한한다. 전달 결과를 확실히 남기려면 앱에서 발송함과 구독자의 확인 응답, 재시도 정책을 따로 관리한다.
        </p>

        <header className="pt-4">
          <p className="text-sm font-semibold text-primary">정기 점검과 최근 공지</p>
          <h3 className="mt-2 text-2xl font-bold">1초마다 연결망을 점검하고 최근 ID를 알린다</h3>
        </header>
        <MeshBandViz />
        <p>
          정기 점검(heartbeat)은 기본 5초 뒤 처음 실행하고 이후 1초마다 반복한다. 주제별 메시의 목표는 6명이다. 5명 미만이면 GRAFT로 이웃을 보충한다. 12명 이상이면 점수와 내가 먼저 연결한 이웃 수를 고려해 PRUNE으로 줄인다. 두 경우 모두 목표는 6명이다.
        </p>
        <CalculationWalkthrough
          title="한 번의 정기 점검에서 바뀌는 이웃 수"
          question="이웃이 3명일 때와 14명일 때 각각 몇 명을 더하거나 뺄까?"
          scope="libp2p-gossipsub 0.50.0의 기본 목표 6명과 보충 기준 5명, 축소 기준 12명을 쓴다. 후보가 부족하거나 내가 먼저 연결한 이웃을 남겨야 할 때는 결과가 달라질 수 있다."
          steps={[
            {
              label: "현재 3명이 보충 대상인지 확인한다",
              expression: "3 < low 5",
              result: "부족",
              reason: "하한보다 적을 때만 보충한다.",
            },
            {
              label: "목표에 모자라는 인원을 구한다",
              expression: "target 6 - current 3",
              result: "GRAFT 후보 3명",
              reason: "연결과 주제, 점수, 재시도 대기 조건을 통과한 이웃 중에서 고른다.",
            },
            {
              label: "현재 14명이 축소 대상인지 확인한다",
              expression: "14 ≥ high 12",
              result: "과잉",
              reason: "상한 이상이면 목표 인원까지 줄이려 한다.",
            },
            {
              label: "목표보다 많은 인원을 센다",
              expression: "current 14 - target 6",
              result: "PRUNE 후보 8명",
              reason: "점수가 높은 이웃 일부와 내가 먼저 연결한 이웃의 최소 인원을 남긴다.",
            },
          ]}
          conclusion="이웃이 3명이면 최대 3명을 보충하고 14명이면 최대 8명을 줄여 6명에 맞추려 한다."
          caveats={[
            "조건에 맞는 후보가 부족하면 한 번의 점검으로 목표에 이르지 못한다.",
            "주제별 설정과 이웃 점수에 따라 인원과 선택 대상이 달라진다.",
          ]}
        />
        <p>
          정기 점검에서는 메시 밖의 이웃 중 조건에 맞는 사람에게 IHAVE를 보낸다. 기본으로 6명과 대상의 25% 중 더 큰 수만큼 고른다. 밥이 모르는 ID를 IWANT로 요청하면 앨리스는 캐시에 남은 공지 본문을 보낸다. 요청 뒤 기본 3초 안에 공지가 오지 않으면 약속을 지키지 못한 것으로 보고 밥이 매기는 이웃 점수에서 감점할 수 있다.
        </p>
        <McacheViz />
        <p>
          메시지 캐시는 기본 다섯 번의 점검 구간에 해당하는 공지를 보관하고 최근 세 구간의 ID만 알린다. 중복 확인용 캐시는 기본 60초 동안 ID를 기억한다. 메시지 캐시에서 본문이 사라지면 IHAVE로 알렸던 ID를 기억해도 그 본문을 돌려줄 수 없다.
        </p>
        <div id="paper-rust-gossipsub-behaviour-0571">
          <CitationBlock
            source="rust-libp2p v0.57.1 — GossipSub behaviour.rs · commit 2fed78f"
            citeKey={1}
            type="code"
            href="https://github.com/libp2p/rust-libp2p/blob/2fed78f/protocols/gossipsub/src/behaviour.rs"
          >
            <p><strong>문제</strong> 내 쪽에 보관할 상태에 한도를 두고 발행과 이웃 관리, 빠진 공지 요청을 처리한다.</p>
            <p><strong>기여</strong> 전송 변환과 ID, 중복 및 메시지 캐시, 수신 대상 선택, GRAFT와 PRUNE, IHAVE와 미응답 감점을 구현한다.</p>
            <p><strong>전제</strong> v0.57.1의 Behaviour와 같은 버전의 검증된 설정을 사용한다.</p>
            <p><strong>근거 범위</strong> 한 노드에서 발행과 수신, 정기 점검으로 상태가 바뀌는 과정을 다룬다.</p>
            <p><strong>말하지 않는 것</strong> 모든 구독자의 수신, 지속적인 전달이나 파일을 실제로 받을 수 있는지까지 보장하지 않는다.</p>
          </CitationBlock>
        </div>
        <div id="paper-rust-gossipsub-config-0571">
          <CitationBlock
            source="libp2p-gossipsub 0.50.0 — config.rs · commit 2fed78f"
            citeKey={2}
            type="code"
            href="https://github.com/libp2p/rust-libp2p/blob/2fed78f/protocols/gossipsub/src/config.rs"
          >
            <p><strong>문제</strong> 메시와 정기 점검, 캐시, 대기열, 검증에 쓸 시간과 용량을 정한다.</p>
            <p><strong>기여</strong> 메시 기본 인원 6, 5, 12와 점검 주기 1초, 캐시 보관 기간, IWANT 확인 3초와 RPC 한도 65,536바이트를 정한다.</p>
            <p><strong>전제</strong> 기본값과 주제별로 바꾼 값을 구분해 기록해야 한다.</p>
            <p><strong>근거 범위</strong> 버전별 설정과 빌드할 때 적용되는 제약을 다룬다.</p>
            <p><strong>말하지 않는 것</strong> 네트워크 구조와 위험 요인이 달라지면 같은 기본값이 언제나 안전하거나 최적이라고 할 수 없다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="peer-scoring" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">02 · 이웃별 점수</p>
          <h2 className="mt-2 text-2xl font-bold">
            같은 밥에게도 앨리스와 캐럴이 매기는 점수가 다르다
          </h2>
          <ScoreViz />
        </header>
        <p>
          노드마다 주제별로 메시에 머문 시간과 첫 전달, 전달 부족, 메시 유지 실패와 유효하지 않은 메시지 전달을 기록한다. 주제별 기여를 더해 상한을 적용한 뒤 애플리케이션 점수와 같은 IP 사용, 행동, 느린 처리에 따른 감점을 반영한다. 가중치와 기준점이 다르면 앨리스와 캐럴(Carol)이 같은 밥을 다르게 평가한다.
        </p>
        <ExplainedFormula
          question="여러 관측값을 이웃 한 명의 점수로 어떻게 합칠까?"
          idea={<>주제별 기여를 더해 상한을 적용한 뒤 애플리케이션 점수와 IP, 행동, 처리 지연 항목을 더한다. 발행, 소식 전파, 제한 목록(graylist)의 기준점과 비교해야 어떤 동작을 할지 정할 수 있다.</>}
          formula={String.raw`S=\min(\sum_t w_tP_t,C)+w_aP_a+w_iP_i+w_bP_b+w_sP_s`}
          mobileFormula={String.raw`\begin{aligned}
S&=\min\left(\sum_t w_tP_t,C\right)\\
 &\quad + w_aP_a+w_iP_i\\
 &\quad + w_bP_b+w_sP_s
\end{aligned}`}
          annotatedFormula={String.raw`\begin{gathered}
S=\underbrace{\min(\sum_t w_tP_t,C)}_{\text{topic 합과 cap}}+\underbrace{w_aP_a}_{\text{application}}\\
+\underbrace{w_iP_i+w_bP_b+w_sP_s}_{\text{IP·behavior·slow 감점}}
\end{gathered}`}
          operations={[
            {
              expression: String.raw`\min(12,10)=10`,
              annotation: ["주제별 기여 합계 12에 상한 10을 적용"],
            },
            {
              expression: String.raw`10+2-3-1-1=7`,
              annotation: ["애플리케이션 점수 +2와 세 감점을 합산", "계산 예시로 정한 수치"],
            },
            {
              expression: String.raw`7\ \text{vs configured thresholds}`,
              annotation: ["발행과 전파, 제한 목록에 대해", "각각의 기준점과 비교"],
            },
          ]}
          terms={[
            { symbol: "P_t", name: "topic evidence", description: "P1~P4의 시간과 전달, 실패, 유효하지 않은 전달 기록을 주제별로 합친 값이다." },
            { symbol: "C", name: "topic score cap", description: "주제 기여의 양수 합계가 점수 전체를 좌우하지 못하게 두는 상한이다." },
            { symbol: "P_a", name: "application score", description: "애플리케이션이 자체 정책에 따라 주는 값이다." },
            { symbol: "P_i,P_b,P_s", name: "penalties", description: "같은 IP 사용, 행동과 처리 지연에 따라 각 노드가 정하는 감점 항목이다." },
          ]}
          assumptions={[
            "가중치와 상한, 감쇠 규칙과 기준점은 모두 같은 운영 설정에서 가져온다.",
            "12, 10, +2, −3, −1, −1은 계산용 예시다. 실제 기본값은 아니다.",
            "점수로 신원을 증명하거나 비잔틴 합의를 이루지는 않는다.",
          ]}
          interpretation="예시의 결과는 7점이다. 발행 기준이 0점이면 통과하고 10점이면 통과하지 못한다. 점수와 함께 기준점과 설정 버전도 기록해야 한다."
        />
        <p>
          정기 점검 때는 음수 점수를 받은 이웃을 메시에서 뺀다. 메시가 너무 크면 점수가 높은 이웃 일부와 내가 먼저 연결한 이웃의 최소 수를 남긴다. 통신 지연이나 부적절한 전달 기준 때문에 점수가 낮아질 수도 있다. 낮은 점수만으로 악의가 있다고 단정하지 않고 정상 이웃을 잘못 배제했는지, 연결망이 갈라졌는지도 확인한다.
        </p>
        <div id="paper-rust-gossipsub-score-0571">
          <CitationBlock
            source="libp2p-gossipsub 0.50.0 — peer_score.rs · commit 2fed78f"
            citeKey={3}
            type="code"
            href="https://github.com/libp2p/rust-libp2p/blob/2fed78f/protocols/gossipsub/src/peer_score.rs"
          >
            <p><strong>문제</strong> 원치 않는 공지나 전달 부족, 처리 지연의 영향을 줄이면서 유용한 이웃 관계를 유지한다.</p>
            <p><strong>기여</strong> P1~P7과 애플리케이션, IP, 행동, 처리 지연 항목과 상한, 감쇠 및 기준점 보고를 구현한다.</p>
            <p><strong>전제</strong> 운영자가 네트워크 구조와 위험에 맞춰 매개변수와 기준점을 검증해야 한다.</p>
            <p><strong>근거 범위</strong> 한 노드에서 관찰한 내용으로 점수 보고서를 만드는 과정을 다룬다.</p>
            <p><strong>말하지 않는 것</strong> 어디서나 안전한 가중치를 정하거나 실제 신원과 전체 평판을 알려 주지는 않는다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="release" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">03 · 공지 검증과 전달</p>
          <h2 className="mt-2 text-2xl font-bold">
            형식과 서명이 맞으면 바로 전달해도 될까?
          </h2>
          <ValidationBranchViz />
        </header>
        <p>
          기본 <code>ValidationMode::Strict</code>는 작성자와 일련번호, 서명처럼 GossipSub이 정한 전송 조건을 검사한다. 별도 설정인 <code>validate_messages</code>의 기본값은 <code>false</code>다. 이를 켜지 않으면 프로토콜 검사를 통과한 공지를 내 애플리케이션에 알리고 메시에도 자동으로 전달한다.
        </p>
        <p>
          애플리케이션의 수동 검증을 켜면 공지가 메시지 캐시에서 기다린다. 급여 보고서의 형식과 발행 권한, 시각, 애플리케이션 서명, CID 형식을 확인하고 Accept로 승인하면 전달한다. Reject로 거부하면 캐시에서 지우고 유효하지 않은 전달로 감점한다. Ignore로 무시하면 캐시에서 지우되 그 감점은 적용하지 않는다.
        </p>
        <p>
          검증 결과를 너무 늦게 알려 캐시에 공지가 없으면 함수가 false를 반환하고 전달하지 못한다. 이미 자동으로 전달한 공지를 모든 곳에서 회수할 수도 없다. 따라서 공지를 확인하고 실제 블록을 받아 CID까지 검증한 뒤에 업무 기록을 바꿔야 한다.
        </p>
        <p>
          배포 전에는 ID 중복과 크기 초과, 수신 대상이 없거나 모든 대기열이 찬 경우를 확인한다. 검증 지연과 잘못된 서명, 캐시 이동과 IWANT 미응답, 점수 감쇠와 이웃 교체도 따로 시험한다. 설정 버전과 메시지 ID, CID, 고른 이웃 수와 실제로 대기열에 넣은 수, 검증 결과, 캐시 보관 시간, 점수 보고서와 기준에 따른 조치를 기록한다.
        </p>
        <h3 className="text-xl font-semibold">급여 보고서 공지를 다시 살펴보자</h3>
        <p>
          발행에 성공한 뒤에도 구독자 수신을 확인해야 하는 이유는 무엇일까? 메시지 ID만으로 CID를 검증할 수 있을까? 첫 발행과 정기 점검에서 선택한 이웃은 어떻게 다를까? Strict와 수동 검증은 각각 무엇을 확인할까? 밥의 점수가 7이라는 이유만으로 차단을 결정할 수 있을까?
        </p>
      </section>
    </article>
  );
}
