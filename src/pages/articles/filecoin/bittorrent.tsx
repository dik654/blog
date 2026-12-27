import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import {
  BitTorrentPieceLedgerViz,
  BitTorrentTrustFlowViz,
} from "./bittorrent/viz/ModernBitTorrentViz";
import InfoHashHandshakeViz from "./bittorrent/viz/InfoHashHandshakeViz";
import PieceRetryViz from "./bittorrent/viz/PieceRetryViz";

export default function BitTorrentArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">
            BitTorrent v1의 기본 규격인 BEP 3 Final
          </p>
          <h2 className="text-3xl font-bold tracking-tight">
            블록 16개를 다 받으면 첫 조각이 완성될까?
          </h2>
          <BitTorrentTrustFlowViz />
        </header>
        <p className="text-lg leading-8">
          비트토렌트(BitTorrent)에서는 파일을 잘게 나눠 여러 상대에게 동시에 요청할 수 있다. 요청한 블록(block)을 제자리에 모아 조각(piece) 하나를 채우고 나면, 그 조각의 해시를 미리 정해 둔 값과 비교한다. 두 값이 같아야 조각을 다 받았다고 알린다.
        </p>
        <p>
          예를 들어 700 KiB를 받는다고 하자. <code>.torrent</code> 파일에는 256 KiB씩 나눈 조각 세 개의 해시가 들어 있다. 첫 조각은 16 KiB 블록 16개로 나눠 세 피어 A, B, C에게 요청한다. 마지막 블록이 도착하면 각 블록을 정해진 위치에 놓고 256 KiB 전체의 SHA-1 값을 대조한다. 이 검사를 통과한 뒤 저장하고 다른 피어에게도 알린다.
        </p>
        <p>
          그러면 A와 B, C의 주소는 어떻게 알았을까? 트래커와 분산 해시 테이블(DHT)에서 연락할 후보를 얻는다. 연결한 뒤에는 서로 같은 자료를 주고받는 집단(swarm)에 속하는지 핸드셰이크로 확인한다. 실제로 받은 바이트는 그다음에 조각별 해시로 검증한다.
        </p>
        <div id="paper-bep3">
          <CitationBlock
            source="BEP 3 — The BitTorrent Protocol Specification · 0e08ddf"
            citeKey={1}
            href="https://www.bittorrent.org/beps/bep_0003.html"
          >
            <p><strong>문제</strong> 같은 파일 묶음을 내려받는 사람들이 서로에게도 파일을 보내 원본 서버의 부담을 나눈다.</p>
            <p><strong>기여</strong> v1 메타정보와 트래커 등록, 68바이트 핸드셰이크, 조각별 해시와 피어끼리 주고받는 메시지를 정의한다.</p>
            <p><strong>전제</strong> 2017-02-04에 마지막으로 고친 최종 문서(Final)의 v1 형식을 기준으로 한다.</p>
            <p><strong>근거 범위</strong> info_hash와 SHA-1을 이용한 조각 검증, request와 piece 메시지, 전송을 막는 choke 상태의 의미를 다룬다.</p>
            <p><strong>별도 확인</strong> 피어의 실제 신원이나 파일에 악성 코드가 있는지, 클라이언트마다 어떤 일정 관리 성능을 내는지는 따로 확인해야 한다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="peer-discovery" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">01 · 같은 자료를 주고받는 피어 찾기</p>
          <h2 className="mt-2 text-2xl font-bold">
            주소를 찾은 뒤에는 무엇을 대조할까?
          </h2>
          <InfoHashHandshakeViz />
        </header>
        <p>
          v1에서는 메타정보의 <code>info</code> 사전을 원래 bencode 형식으로 기록한 바이트 전체에서 SHA-1 값을 구한다. 이 20바이트 값이 <code>info_hash</code>다. 사전에는 파일 이름과 길이, 조각 길이와 조각별 해시 목록이 들어 있다. 따라서 파일 내용만 해시해서는 이 값을 얻을 수 없다. 마그넷 링크와 트래커, DHT에서는 이 값으로 어떤 자료를 주고받을 집단을 찾는지 표시한다.
        </p>
        <p>
          트래커에 등록(announce)하거나 BEP 5의 <code>get_peers</code>로 피어를 찾으면 IP 주소와 포트 번호를 얻을 수 있다. 후보가 많아도 연결할 수 있는지, 완성본이 있는지, 서로 다른 사람이 운영하는지는 알 수 없다.
        </p>
        <p>
          TCP나 양쪽이 합의한 전송 방식으로 연결한다. 기본 핸드셰이크에서 프로토콜 이름과 예약 비트, 20바이트 info_hash와 20바이트 피어 ID를 읽는다. info_hash가 다르면 이 연결로 블록을 요청하지 않는다. 피어 ID는 프로토콜에서 상대를 구분하는 표식이다. 로그인 계정이나 법적 신원을 증명하지 않는다.
        </p>
        <p>
          DHT 노드는 <code>get_peers</code> 응답에 요청자의 IP 주소에 묶인 토큰을 넣는다. <code>announce_peer</code>를 받으면 같은 IP 주소에 최근 발급한 토큰인지 확인한 뒤 등록을 받아들인다. 이 절차로 다른 주소를 임의로 등록하기 어렵게 만든다. 피어에게서 받은 바이트의 무결성은 조각별 해시로 따로 확인한다.
        </p>
        <div id="paper-bep5">
          <CitationBlock
            source="BEP 5 — DHT Protocol · aa944d9"
            citeKey={2}
            href="https://www.bittorrent.org/beps/bep_0005.html"
          >
            <p><strong>문제</strong> 중앙 트래커 없이 특정 info_hash에 해당하는 피어의 연락처를 찾는다.</p>
            <p><strong>기여</strong> UDP로 주고받는 KRPC의 get_peers와 announce_peer, IP 주소에 묶인 등록용 토큰을 정의한다.</p>
            <p><strong>전제</strong> 2020-01-21에 개정한 승인 문서(Accepted)를 기준으로 한다.</p>
            <p><strong>근거 범위</strong> DHT 노드와 실제 데이터를 보내는 피어의 역할, 접속 주소를 찾는 과정과 토큰으로 확인하는 범위를 다룬다.</p>
            <p><strong>별도 확인</strong> 후보에게 연결할 수 있을지, 어느 조각을 가졌을지, 믿을 수 있을지, 보낸 내용이 온전할지는 알 수 없다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="piece-verify" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">02 · 블록과 조각</p>
          <h2 className="mt-2 text-2xl font-bold">
            700 KiB를 요청하는 횟수와 검증하는 횟수는 왜 다를까?
          </h2>
          <BitTorrentPieceLedgerViz />
        </header>
        <p>
          <strong>조각</strong>에는 메타정보에 기록한 해시가 하나씩 있다. <strong>블록</strong>은 피어에게 <code>request(index, begin, length)</code> 메시지로 요청하는 작은 구간이다. 조각 번호와 시작 위치, 길이를 지정해 여러 피어에게 다음 블록도 미리 요청할 수 있다. v1 메타정보에는 블록마다 해시가 따로 없으므로 조각 전체를 채우고 나서 검증한다.
        </p>
        <p>
          BEP 3에는 여러 클라이언트가 관행상 받아들이는 요청 크기가 16 KiB라고 적혀 있다. 조각의 해시를 계산할 때 쓰는 길이는 메타정보에 따로 정한다. 아래에서는 블록을 한 번에 16 KiB씩 요청하고 마지막에 남은 구간만 더 짧게 요청한다.
        </p>
        <ExplainedFormula
          question="전체 길이로 검증할 조각 수를 어떻게 구할까?"
          idea="P바이트씩 나누고 1바이트라도 남으면 마지막 조각이 하나 더 필요하다. 그래서 나눗셈 결과를 올림한다."
          formula={String.raw`N_{piece}=\left\lceil\frac{L}{P}\right\rceil`}
          mobileFormula={String.raw`N_{piece}=\left\lceil L/P \right\rceil`}
          annotatedFormula={String.raw`\underbrace{N_{piece}}_{\text{검증할 piece 수}}=\underbrace{\left\lceil\frac{\underbrace{L}_{\text{전체 payload byte}}}{\underbrace{P}_{\text{piece당 byte}}}\right\rceil}_{\text{남은 byte도 한 piece로 셈}}`}
          operations={[
            {
              expression: String.raw`\left\lceil L/P\right\rceil`,
              annotation: ["전체 길이를 조각 길이 P로 나눈다.", "나머지가 있으면 마지막 짧은 조각을 하나 더 센다.", "700 ÷ 256 = 2.734375를 올림하면 3개다."],
            },
          ]}
          terms={[
            { symbol: "L", name: "전체 payload 길이", description: "v1에서 여러 파일을 선언한 순서대로 이었을 때의 전체 바이트 수다." },
            { symbol: "P", name: "piece length", description: "마지막을 제외한 각 조각의 바이트 수다." },
            { symbol: "N_{piece}", name: "piece count", description: "메타정보의 해시와 대조할 조각 수다." },
          ]}
          assumptions={[
            "BEP 3 v1에서 정한 일정한 조각 길이를 쓴다.",
            "L과 P를 모두 KiB나 모두 바이트로 나타낸다. P는 0보다 커야 한다.",
            "BEP 52 v2는 파일마다 머클 트리를 두고 조각의 시작 위치를 맞추므로 이 계산을 그대로 적용할 수 없다.",
          ]}
          interpretation="700 KiB를 256 KiB씩 나누면 256 KiB가 두 개, 188 KiB가 한 개로 모두 세 조각이다."
        />
        <CalculationWalkthrough
          title="조각 수와 블록 요청 수 계산"
          question="700 KiB를 몇 조각으로 나누고 블록을 몇 번 요청할까?"
          scope="BEP 3 v1에서 조각은 256 KiB, 요청은 최대 16 KiB씩으로 정한다. 속도와 피어 수, 재요청은 계산에서 뺀다."
          steps={[
            {
              label: "길이가 256 KiB인 조각을 센다",
              expression: "700 ÷ 256 = 2, 나머지 188",
              result: "온전한 길이의 조각 2개",
              reason: "256 KiB를 두 번 쓰면 512 KiB이고 188 KiB가 남는다.",
            },
            {
              label: "남은 바이트를 마지막 한 조각으로 센다",
              expression: "256 + 256 + 188 = 700 KiB",
              result: "총 3조각",
              reason: "188 KiB에도 따로 해시가 하나 있으므로 이 조각만 검증할 수 있다.",
            },
            {
              label: "첫 조각 256 KiB를 받을 때 몇 번 요청할지 센다",
              expression: "256 ÷ 16 = 16",
              result: "16 blocks",
              reason: "시작 위치를 달리해 16 KiB씩 요청한다.",
            },
            {
              label: "마지막 조각 188 KiB를 받을 때 몇 번 요청할지 센다",
              expression: "188 = 11×16 + 12",
              result: "12 blocks",
              reason: "16 KiB씩 11번 요청하면 12 KiB가 남아 한 번 더 요청한다.",
            },
          ]}
          conclusion="세 조각을 모두 받으려면 16 + 16 + 12 = 44번 요청한다. 해시를 대조하는 횟수는 조각당 한 번씩 총 세 번이다."
          caveats={[
            "재전송이나 다운로드 막바지의 중복 요청이 생기면 실제 요청 수와 통신량은 더 늘어난다.",
            "v1에서 여러 파일을 받으면 조각 하나가 파일 경계를 넘을 수 있다. 파일 수와 조각 수는 달라질 수 있다.",
          ]}
        />
      </section>

      <section id="release" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">03 · 조각 검증과 재시도</p>
          <h2 className="mt-2 text-2xl font-bold">
            전송이 늦을 때와 해시가 다를 때는 각각 어디부터 다시 받을까?
          </h2>
          <PieceRetryViz />
        </header>
        <p>
          비트필드(bitfield)와 HAVE 메시지는 상대가 어떤 조각을 가졌다고 알리는 수단이다. 내가 받겠다는 의사를 보이고(interested) 상대가 전송을 허용하면(unchoke) 스케줄러가 아직 빈 구간을 요청한다. 상대가 전송을 멈추거나(choke) 제한 시간 안에 답이 없으면 미완료 요청을 다른 피어에게 맡긴다. 이때는 바이트가 틀렸다고 볼 근거가 없다. 모든 블록을 조립했는데 해시가 다르면 그 조각은 통째로 다시 받아야 한다.
        </p>
        <AlgorithmBlock
          title="첫 조각을 받아 검증하는 순서"
          input={[
            "expected_hash = metainfo.pieces[0]",
            "piece_length = 256 KiB, block_length = 16 KiB",
            "peer bitfields + choke state + request timeout",
          ]}
          steps={[
            {
              code: "choose peer that advertises piece 0 and is unchoked",
              note: "상대가 이 조각을 가졌다고 알려 오면 요청할 후보에 넣는다. 받은 바이트는 나중에 확인한다.",
            },
            {
              code: "request(index=0, begin=next_offset, length≤16 KiB)",
              note: "요청 중인 구간을 적어 두고 서로 겹치거나 범위를 벗어나지 않게 한다.",
            },
            {
              code: "on timeout or disconnect: release offset and retry another peer",
              note: "전송에 실패했을 때와 내용이 달랐을 때를 구분한다.",
            },
            {
              code: "place received block at piece_buffer[begin..begin+length]",
              note: "어느 피어가 어느 구간을 보냈는지 기록하고 모든 바이트가 찰 때까지 기다린다.",
            },
            {
              code: "actual_hash = SHA1(piece_buffer)",
              note: "v1 메타정보에서 해시를 계산할 때 사용한 조각의 시작과 끝을 그대로 맞춘다.",
            },
            {
              code: "if actual_hash != expected_hash: discard piece and reschedule",
              note: "해시 하나로는 어느 블록이 틀렸는지 알 수 없으므로 조각 전체를 다시 구성한다.",
            },
            {
              code: "mark piece 0 complete; persist bytes; announce HAVE",
              note: "이제 검증한 조각을 읽거나 다른 피어에게 보낼 수 있다.",
            },
          ]}
          output="검증한 첫 조각 또는 시간 초과와 전송 오류, 해시 불일치를 구분한 기록"
          repeatUntil="필요한 조각을 모두 검증하거나 재시도 횟수나 자원 한도에 이를 때까지 반복한다."
        />
        <p>
          스케줄러는 드문 조각부터 요청하거나(rarest-first) 응답을 기다리는 동안 다음 요청을 보낼 수 있다. 막바지에 같은 블록을 여러 곳에 요청하는 방식(endgame)과 가끔 새 상대에게도 전송을 허용하는 방식(optimistic unchoke)도 쓴다. 조각이 아무리 드물어도 무결성 판정 기준은 같다.
        </p>
        <p>
          운영할 때는 완료 시간과 함께 시간 초과 횟수, 중복 수신량, 해시 검사에 실패한 데이터양, 동시 요청이 차지한 최대 메모리와 피어별로 받은 구간을 기록한다.
        </p>
        <p>
          여기서 확인한 것은 받은 바이트가 메타정보에 맞는다는 사실이다. 배포자 서명과 악성 코드, 사용 허가 조건은 응용 프로그램에서 따로 검사한다. 받은 자료가 저장소에 계속 남을지도 따로 확인한다.
        </p>
        <p>
          DHT에서 피어 주소를 찾는 과정은 <Link to="/cs/p2p/kademlia">Kademlia</Link>와{" "}
          <Link to="/cs/p2p/kad-lookup">반복 탐색</Link>에서 다룬다. BEP 52 v2는 SHA-256 머클 트리를 쓰고 파일별로 시작 위치를 맞춘다. 여러 파일을 이은 바이트열에서 조각별 SHA-1 목록을 구하는 v1 방식을 그대로 쓸 수 없다.
        </p>
      </section>
    </article>
  );
}
