import ShortExplainer from "@/components/viz/ShortExplainer";
import { V4_PROOF, V4_RECORD } from "./discv4/viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import Discv4LookupViz from "./discv4/Discv4LookupViz";
import PacketLayoutViz from "./discv4/PacketLayoutViz";
import AmplificationGateViz from "./discv4/AmplificationGateViz";
import NeighborsMatcherViz from "./discv4/NeighborsMatcherViz";

export default function Discv4Article() {
  return (
    <>
      <section id="overview" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Bob의 주소 하나로 다음 연락처를 찾는 법
        </h2>
        <div className="not-prose my-8">
          <Discv4LookupViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <strong>
              Alice가 파일 한 조각을 요청하려는데 아는 연락처가 Bob 하나뿐이다. 이더리움의 노드 탐색 규약인 discv4(Node Discovery Protocol v4)를 쓰면 서명한 평문 UDP 패킷으로 상대 주소를 확인하고 목표에 가까운 노드의 연락처를 받을 수 있다.
            </strong>{" "}
            이렇게 얻은 주소는 연결을 시도할 후보다. 실제 RLPx 연결과 같은 체인을 쓰는지 확인하는 일은 그다음 단계에 남는다.
          </p>
          <p>
            Alice는 Bob을 식별하는 공개 키와 UDP 주소 하나만 안다. 주소에는 IP와 포트가 들어 있다. Alice가 먼저 보낸 PING 패킷의 해시를 <code>H_A</code>, Bob이 반대 방향으로 보낸 PING의 해시를 <code>H_B</code>라고 하자. 주소를 확인한 뒤 Alice는 목표로 삼은 64바이트 공개 키 <code>K</code>에 가까운 연락처를 Bob에게 묻는다.
          </p>
          <p>
            Bob의 경로표에는 목표에 가까운 연락처가 16개 있다. Geth v1.17.8은 NEIGHBORS 패킷 하나에 최대 12개를 담는다. 그래서 12개와 4개로 나눠 답한다. 그중 후보 C의 노드 기록(ENR)을 Alice가 일련번호 7까지 갖고 있다고 하자. C가 8을 알리면 Alice는 해시가 <code>H_R</code>인 ENRREQUEST를 보내 8번 기록을 가져온다. 앞의 여섯 장면은 이 예를 따라간다.
          </p>
        </div>


        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            PING과 PONG으로 양쪽 UDP 주소에서 응답을 받을 수 있는지 확인한다. FINDNODE와 NEIGHBORS로 다음 후보를 모은다. ENRREQUEST와 ENRRESPONSE로 서명된 주소 기록을 갱신한다. 여섯 종류 모두 서명을 붙인 평문 패킷이다.
          </p>
          <p>
            discv4에서 얻는 것은 노드를 식별할 정보와 UDP·TCP 접속 주소다. 이후 RLPx/TCP 연결과 암호화 세션 설정, 지원 기능 협상, ETH Status와 체인 호환성 확인은 다른 계층에서 맡는다. 패킷의 서명만으로 상대의 정직함이나 다른 운영자와의 독립성을 확인할 수는 없다.
          </p>
        </div>
      </section>

      <section id="wire" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          패킷 앞의 98바이트에는 무엇이 들어갈까?
        </h2>
        <div className="not-prose my-8">
          <PacketLayoutViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            모든 패킷의 바이트 순서는 <code>hash || signature || packet-type || packet-data</code>다. 해시 32바이트 뒤에 공개 키를 복원할 수 있는 secp256k1 서명 65바이트와 종류 표시 1바이트가 온다. 세 부분을 합치면 종류별 RLP 데이터 앞에 고정된 부분이 98바이트다.
          </p>
        </div>

        <CalculationWalkthrough
          title="discv4 패킷의 크기 계산"
          question="패킷 1280바이트 중 데이터는 최대 몇 바이트일까?"
          scope="discv4 패킷 자체의 상한인 1280바이트에서 내부 항목의 길이만 뺀다. IP·UDP 헤더는 제외한다."
          steps={[
            {
              label: "패킷 해시의 길이부터 센다",
              expression: "hash = 32 B",
              result: "32 B",
              reason: "Keccak-256 결과가 맨 앞에 온다.",
            },
            {
              label: "공개 키를 복원할 수 있는 서명의 길이를 더한다",
              expression: "32 + 65",
              result: "97 B",
              reason: "r·s와 복원 ID를 합쳐 65바이트다.",
            },
            {
              label: "종류 표시 1바이트를 더한다",
              expression: "97 + 1",
              result: "고정 부분 98 B",
              reason: "0x01 PING부터 0x06 ENRRESPONSE까지 종류를 구분한다.",
            },
            {
              label: "전체 상한에서 고정 부분을 뺀다",
              expression: "1280 − 98",
              result: "packet-data 최대 1182 B",
              reason:
                "RLP 목록과 그 뒤에 붙도록 허용한 데이터가 모두 이 범위 안에 들어가야 한다.",
            },
          ]}
          conclusion="앞의 98바이트를 빼면 종류별 데이터에 최대 1182바이트를 쓸 수 있다."
          caveats={[
            "98바이트는 유효한 RLP 데이터가 오기 전까지의 길이다. 유효한 패킷 전체의 최소 길이는 이보다 길다.",
            "1280바이트는 discv4 패킷 상한이다. 이더넷 MTU와 IP·UDP 헤더는 계산에 넣지 않았다.",
          ]}
        />


        <ExplainedFormula
          question="해시와 서명은 각각 무엇을 확인할까?"
          idea="패킷 해시는 서명을 포함한 나머지 바이트와 맞는지 확인한다. 서명에서는 패킷 종류와 데이터에 서명한 발신자의 공개 키를 복원한다."
          formula={
            "h=\\operatorname{keccak256}(\\sigma\\parallel t\\parallel d)"
          }
          mobileFormula={String.raw`\begin{aligned}m&=\sigma\parallel t\parallel d\\h&=\operatorname{keccak256}(m)\end{aligned}`}
          annotatedFormula={
            "\\underbrace{h}_{\\text{앞 32B}}=\\operatorname{keccak256}(\\underbrace{\\sigma}_{\\text{서명 65B}}\\parallel\\underbrace{t}_{\\text{type 1B}}\\parallel\\underbrace{d}_{\\text{RLP data}})"
          }
          operations={[
            {
              expression: "\\sigma\\parallel t\\parallel d",
              annotation: [
                "패킷의 33번째 바이트부터 끝까지 순서대로 이어 붙인다",
                "서명 65바이트와 종류 1바이트, 데이터가 들어간다",
              ],
            },
            {
              expression:
                "\\operatorname{keccak256}(\\sigma\\parallel t\\parallel d)",
              annotation: [
                "수신자가 다시 계산해 맨 앞의 h와 비교한다",
                "규격에서는 이 해시를 패킷 형식을 식별하는 데만 쓴다",
              ],
            },
            {
              expression:
                "\\operatorname{recover}(\\sigma,\\operatorname{keccak256}(t\\parallel d))",
              annotation: [
                "종류와 데이터에 서명한 발신자의 공개 키를 복원한다",
                "해시 일치만으로는 발신자의 신원을 확인할 수 없다",
              ],
            },
          ]}
          terms={[
            {
              symbol: "h",
              name: "Packet hash",
              description:
                "서명부터 데이터 끝까지 Keccak-256을 적용한 결과 32바이트다.",
            },
            {
              symbol: "\\sigma",
              name: "Recoverable signature",
              description:
                "발신자의 공개 키를 복원할 수 있는 65바이트 secp256k1 서명이다.",
            },
            {
              symbol: "t",
              name: "Packet type",
              description:
                "PING, PONG, FINDNODE, NEIGHBORS, ENR 요청과 응답을 구분하는 1바이트다.",
            },
            {
              symbol: "d",
              name: "Packet data",
              description:
                "종류별 RLP 목록과 향후 확장을 위해 허용한 추가 데이터다.",
            },
          ]}
          assumptions={[
            "Keccak-256과 secp256k1 공개 키 복원에는 discv4에서 정한 바이트 경계를 적용한다.",
            "패킷 길이는 1280바이트 이하여야 하며 종류에 맞게 RLP를 해석할 수 있어야 한다.",
            "데이터는 평문이다. 만료 시각은 절대 유닉스 시각으로 표시하므로 시계가 정확해야 한다.",
          ]}
          interpretation="해시와 서명이 모두 맞아도 데이터는 평문이다. 공개 키를 복원한 뒤에도 실제로 UDP 발신 주소에서 답할 수 있는지는 따로 확인해야 한다."
        />

        <AlgorithmBlock
          title="받은 패킷을 종류별 처리 함수에 넘기기 전에 확인할 조건"
          input={[
            "packet bytes, UDP source endpoint",
            "packet_limit=1280, fixed_envelope=98",
          ]}
          steps={[
            {
              code: "if len(packet) > 1280 or len(packet) <= 98: reject_length",
              note: "고정 부분 뒤에 종류별 RLP 데이터가 있어야 한다.",
            },
            {
              code: "received_hash = packet[0:32]; signed_bytes = packet[32:]",
              note: "해시를 비교할 때 서명 65바이트도 포함한다.",
            },
            {
              code: "if keccak256(signed_bytes) != received_hash: reject_hash",
              note: "손상됐거나 discv4 형식에 맞지 않는 패킷을 거른다.",
            },
            {
              code: "sender_key = recover(packet[32:97], keccak256(packet[97:]))",
              note: "종류와 RLP 데이터에 서명한 발신자의 공개 키를 복원한다.",
            },
            {
              code: "message = rlp_decode_by_type(packet[97], packet[98:])",
              note: "알 수 없는 종류와 잘못된 RLP, 만료된 요청은 종류별 정책에 따라 거절한다.",
            },
            {
              code: "dispatch(message, sender_key, udp_source)",
              note: "각 처리 함수에서 응답 토큰과 대기 중인 요청, 주소 확인 여부를 검사한다.",
            },
          ]}
          output="typed packet + recovered sender identity, or typed reject reason"
        />

        <CitationBlock
          source="Ethereum devp2p — Node Discovery Protocol v4 · pinned spec"
          citeKey={1}
          href="https://github.com/ethereum/devp2p/blob/0b3b679be294324eb893340461c7c51fb4c15864/discv4.md"
        >
          <p id="paper-devp2p-v4" className="text-sm leading-6">
            커밋 0b3b679의 프로토콜 버전 4 문서에서 1280바이트 상한과 서명한 평문 형식, 여섯 패킷의 종류, 주소 확인과 재귀 탐색의 의미를 확인한다. 이 규격은 RLPx 연결, 체인 호환성, 시빌 위협이 없는 환경까지 보장하지 않는다.
          </p>
        </CitationBlock>
      </section>

      <section id="handshake" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          두 방향의 UDP 주소를 따로 확인하는 이유
        </h2>
        <ShortExplainer spec={V4_PROOF} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Alice가 Bob에게 보낸 PING의 전체 패킷 해시가 <code>H_A</code>다. Bob의 PONG에 담긴 <code>reply-token</code>이 H_A와 같고 서명과 만료 시각에 문제가 없으면 Alice는 Bob이 이 UDP 발신 주소에서 요청에 응답했음을 확인할 수 있다. PONG의 <code>to</code>에는 Bob이 관측한 Alice의 UDP 주소가 들어 있다. Alice는 이 값으로 주소 변환 장치(NAT) 바깥에 보이는 자기 주소도 알 수 있다.
          </p>
        </div>

        <div className="not-prose my-8">
          <AmplificationGateViz />
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Bob이 Alice에게 큰 NEIGHBORS 응답을 보내려면 반대 방향도 확인해야 한다. Bob이 PING H_B를 보내고 Alice가 H_B를 담은 PONG을 돌려주면 Bob이 이 응답을 기록한다. 규격상 이 기록이 유효한 기간은 최근 12시간이다. 이 gate는 공격자가 피해자 주소를 source로 꾸며
            작은 FINDNODE를 보내고 큰 응답을 피해자에게 몰아주는 amplification을
            줄입니다. 다만 피해자가 최근 Bob과 PONG을 주고받았다면 이 gate는
            막지 못합니다.
          </p>
          <p>
            이 왕복만으로는 TLS에서처럼 공유 비밀을 만들거나 통신을 암호화하지 않는다. 전방향 안전성도 제공하지 않는다. 응답 기한이 지나도 악의가 있다고 단정하지 않는다. UDP 패킷 손실, NAT 주소 대응의 변화, 시계 오차를 구분해 기록한다. 절대 시각으로 만료를 판단하므로 시계가 틀리면 정상 패킷도 만료된 것으로 보일 수 있다.
          </p>
        </div>
      </section>

      <section id="findnode" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          연락처 16개를 왜 12개와 4개로 나눠 받을까?
        </h2>
        <div className="not-prose my-8">
          <NeighborsMatcherViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            FINDNODE의 목표는 <strong>압축하지 않은 64바이트 secp256k1 공개 키</strong>다. ENR에 쓰는 압축된 33바이트 키와 길이가 다르다. Bob은 64바이트 키에 Keccak-256을 적용해 32바이트 목표 ID를 만든 뒤 자기 경로표에서 가까운 연락처를 최대 16개 고른다.
          </p>
        </div>

        <CalculationWalkthrough
          title="NEIGHBORS 패킷 수 계산"
          question="가까운 연락처 16개는 왜 두 묶음이 될까?"
          scope="go-ethereum v1.17.8의 bucketSize=16과 v4wire.MaxNeighbors=12를 적용한다."
          steps={[
            {
              label: "탐색으로 찾을 연락처 수를 확인한다",
              expression: "bucketSize = 16",
              result: "최대 16개",
              reason:
                "Bob이 경로표에서 목표와 가까운 연락처를 최대 16개 고른다.",
            },
            {
              label: "패킷 하나에 담을 수 있는 상한을 확인한다",
              expression: "MaxNeighbors = 12",
              result: "패킷당 최대 12개",
              reason:
                "최대 크기의 노드 항목을 넣어도 패킷이 1280바이트를 넘지 않도록 정한 v1.17.8의 상수다.",
            },
            {
              label: "필요한 패킷 수는 나눗셈 결과를 올려 구한다",
              expression: "ceil(16 ÷ 12)",
              result: "2 packets",
              reason:
                "한 패킷에 16개를 모두 담을 수 없으므로 두 번째 패킷이 필요하다.",
            },
            {
              label: "첫 패킷을 보낸 뒤 남은 수를 구한다",
              expression: "16 − 12",
              result: "12 contacts + 4 contacts",
              reason:
                "이 예에서는 첫 NEIGHBORS에 12개, 두 번째에 나머지 4개가 온다.",
            },
          ]}
          conclusion="FINDNODE 한 번에도 여러 UDP 패킷이 올 수 있다. Geth v1.17.8에서는 예시의 연락처 16개를 12+4로 나눠 NEIGHBORS 패킷 두 개로 받는다."
          caveats={[
            "Bob이 아는 유효한 연락처가 16개보다 적으면 패킷 하나만 오거나 빈 목록이 올 수 있다.",
            "다른 클라이언트나 버전의 상한은 해당 소스 코드에서 따로 확인한다.",
          ]}
        />


        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Alice는 Bob의 신원과 발신 IP가 응답을 기다리는 FINDNODE 요청에 맞는 NEIGHBORS만 받는다. 만료 시각과 각 노드의 IP, UDP·TCP 포트, 공개 키를 검사한다. go-ethereum v1.17.8은 받은 연락처가 모두 16개가 되면 요청을 끝낸다. 검사를 통과하지 못한 연락처도 받은 수에는 포함하지만 결과에서는 뺀다.
          </p>
          <p>
            Bob이 아는 유효한 연락처가 16개보다 적으면 첫 NEIGHBORS 뒤 다음 패킷을 기다리다 응답 기한이 지날 수 있다. 이 버전은 패킷을 하나라도 받았다면 그 시간 초과를 오류로 반환하지 않고 그때까지 모은 유효한 노드를 쓴다. 따라서 응답을 받은 횟수와 16개를 전부 받은 횟수를 따로 센다.
          </p>
          <p>
            다음에 누구에게 물을지는{" "}
            <Link to="/cs/p2p/kad-lookup">Kademlia 반복 탐색</Link>의 seen·asked·in-flight 상태로 정한다. discv4는 질의와 응답의 패킷 형식을 정한다. 공통 탐색 코드는 동시에 진행할 요청 α개와 거리순 후보 목록을 관리한다.
          </p>
        </div>

        <CitationBlock
          source="go-ethereum v1.17.8 — v4_udp.go and v4wire.go"
          citeKey={2}
          type="code"
          href="https://github.com/ethereum/go-ethereum/blob/v1.17.8/p2p/discover/v4_udp.go"
        >
          <p id="paper-geth-v4-wire" className="text-sm leading-6">
            이 버전의 bucketSize=16, MaxNeighbors=12, 여러 패킷을 한 요청에 맞추는 방법, 주소 확인 조건과 일부 응답을 받은 뒤의 시간 초과 처리를 살펴봤다. master 브랜치나 다른 클라이언트에서도 같은 방식으로 동작한다고 가정할 수 없다.
          </p>
        </CitationBlock>
      </section>

      <section id="enr" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          일련번호가 7에서 8로 바뀌면 주소도 바꿀까?
        </h2>
        <ShortExplainer spec={V4_RECORD} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Alice가 가진 후보 C의 ENR 일련번호가 7인데 C의 PING이나 PONG에서 8을 확인했다고 하자. Alice는 C에게 ENRREQUEST를 보내고 그 패킷의 해시 <code>H_R</code>을 보관한다. C가 보낸 ENRRESPONSE의 <code>reply-token</code>이 H_R과 같아야 이 요청의 답으로 받는다.
          </p>
          <p>
            이어서 v4 신원 확인 규칙에 따라 기록 자체를 검증하고 기록에서 얻은 노드 ID가 요청 대상인 C와 같은지 확인한다. 일련번호가 저장된 기록보다 작으면 기존 기록을 유지한다. 새 IP가 주소 전달 규칙에 맞는지도 확인한 뒤에야 저장한 주소를 바꾼다. 일련번호가 아무리 커도 서명이 없으면 갱신할 수 없다.
          </p>
          <p>
            ENR은 <code>[signature, seq, k, v, ...]</code> 형식의 RLP 목록이다. 키는 정렬돼 있고 중복이 없어야 한다. 규격상 인코딩한 크기의 상한은 300바이트다. IP나 포트가 없는 기록도 서명이 맞으면 형식상 유효할 수 있다. 기록이 유효한지와 접속할 주소가 있는지 따로 봐야 한다.
          </p>
          <p>
            같은 탐색 ID 아래에 패킷 종류, 발신자 신원과 UDP 발신 주소, 요청 해시, 만료 시각, 거절 이유를 기록한다. NEIGHBORS에서 받은 수와 검사를 통과한 수, 이전과 새 ENR 일련번호, 최종 연결 시도 결과도 함께 남긴다. 탐색 지연의 p95·p99가 늘면 주소 확인 왕복, 일부 응답 뒤의 시간 초과, ENR 갱신, RLPx 연결 중 어디에서 지체됐는지 나눠 볼 수 있다.
          </p>
        </div>

        <CitationBlock
          source="Ethereum devp2p — Ethereum Node Records · pinned spec"
          citeKey={3}
          href="https://github.com/ethereum/devp2p/blob/e0091d1140bddce2a9805047b94110d3ad439e6e/enr.md"
        >
          <p id="paper-enr" className="text-sm leading-6">
            커밋 e0091d1의 ENR 규격에서 64비트 일련번호, 키가 중복되지 않고 정렬된 키·값 쌍, v4 신원 서명과 인코딩 크기 300바이트 제한을 확인한다. 큰 일련번호만으로는 현재 접속 가능 여부와 상대의 정직함, 네트워크 정보가 최신인지까지 알 수 없다.
          </p>
        </CitationBlock>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h3>배포 전에 같은 예시로 확인할 결과</h3>
          <ul>
            <li>
              Bob에게 최근 12시간 이내에 Alice가 보낸 PONG 기록이 없으면 FINDNODE에 NEIGHBORS로 답하지 않는다.
            </li>
            <li>
              v1.17.8에서 연락처 16개는 패킷 두 개에 12+4로 나뉘어 온다. 하나만 받아도 검증을 통과한 결과는 남는다.
            </li>
            <li>
              ENRRESPONSE의 토큰이 H_R과 다르거나 기록 ID가 C와 다르면 저장한 주소를 바꾸지 않는다.
            </li>
            <li>
              탐색에 성공해도 뒤이은 RLPx/TCP 연결과 체인 확인 과정은 따로 실패할 수 있다.
            </li>
          </ul>
          <p>
            한 출처에 네트워크 정보가 쏠리는 시빌과 이클립스 문제는{" "}
            <Link to="/cs/p2p/dht-security">DHT 보안</Link>에서 다룬다. 여기까지는 패킷 하나가 어떤 검사를 거쳐 연결 후보가 되는지 살펴봤다.
          </p>
        </div>
      </section>
    </>
  );
}
