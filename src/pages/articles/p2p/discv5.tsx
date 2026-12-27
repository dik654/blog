import ShortExplainer from "@/components/viz/ShortExplainer";
import { V5_BEGIN, V5_TALK, V5_MOVE } from "./discv5/viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import HandshakeFlowViz from "./discv5/viz/HandshakeFlowViz";
import SessionKeyViz from "./discv5/viz/SessionKeyViz";
import PacketLayoutViz from "./discv5/viz/PacketLayoutViz";
import DistanceShelfViz from "./discv5/viz/DistanceShelfViz";
import NodesSplitViz from "./discv5/viz/NodesSplitViz";

const WIRE_SPEC =
  "https://github.com/ethereum/devp2p/blob/e0091d1140bddce2a9805047b94110d3ad439e6e/discv5/discv5-wire.md";
const THEORY_SPEC =
  "https://github.com/ethereum/devp2p/blob/b4d1074d85f8229e516b894f39d270d4ce44d982/discv5/discv5-theory.md";
const GETH_CRYPTO =
  "https://github.com/ethereum/go-ethereum/blob/v1.17.8/p2p/discover/v5wire/crypto.go";

export default function Discv5Article() {
  return (
    <>
      <section id="overview" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          처음 만난 Bob에게 어떻게 안전하게 물어볼까?
        </h2>
        <ShortExplainer spec={V5_BEGIN} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <strong>
              파일 한 조각을 요청할 상대를 찾으려는 Alice는 Bob에게 주변 노드를 묻고 싶다. 이더리움의 노드 탐색 규약 discv5(Node Discovery Protocol v5)에서는 먼저 WHOAREYOU라는 확인 요청을 주고받아 상대의 신원과 새 세션 키를 연결한다. 그 키로 질문(FINDNODE)과 답(NODES)을 암호화하고 검증한다.
            </strong>{" "}
            이 단계에서 얻는 것은 다음에 연결을 시도할 주소 후보다. 이더리움 실행 프로토콜로 연결하는 절차는 따로 남아 있다.
          </p>
          <p>
            Alice는 서명된 Bob의 노드 기록(ENR)과 UDP 주소를 안다. Bob이 가진 Alice의 기록은 <code>sequence=7</code>이지만 Alice의 현재 기록은 <code>sequence=8</code>이다. 두 노드 사이에는 아직 세션 키가 없다. Alice가 보내려는 FINDNODE 요청을 <code>R₁</code>, 첫 패킷에 붙이는 일회용 값(nonce)을 <code>N₀</code>, Bob이 새로 만드는 16바이트 확인 값을 <code>C</code>라고 하자.
          </p>
          <p>
            키가 없으면 첫 질문을 어디에 넣을까? Alice는 <code>R₁</code>을 보관하고 본문을 무작위 값으로 채운 일반 패킷부터 보낸다. Bob이 보낸 WHOAREYOU가 <code>N₀</code>를 가리키면 Alice는 그때 신원 증명과 새 키를 만드는 데 필요한 정보, 암호화한 원래 요청 <code>R₁</code>을 한 패킷에 담는다.
          </p>
        </div>


        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            첫 패킷은 일반 패킷(ordinary packet) 형식이다. Bob이 보내는 확인 요청이 WHOAREYOU이고, 신원 증명과 원래 요청을 함께 담은 것이 핸드셰이크 패킷이다. 세션이 생긴 뒤에는 저장한 키로 FINDNODE와 NODES를 일반 메시지 패킷에 담는다.
          </p>
          <p>
            여기서는 기본 Discovery v5.1의 메시지 <code>0x01~0x06</code>과 go-ethereum v1.17.8을 기준으로 한다. 2026년에 같은 규격 문서에 추가된 TopDisc 메시지 <code>0x07~0x0A</code>는 서비스 탐색용 확장이라 제외한다. 같은 문서에 실린 기능을 Geth v1.17.8에서 모두 지원한다고 볼 수는 없다.
          </p>
          <p>
            세션이 보호하는 범위는 탐색용 UDP 패킷까지다. QUIC·TCP·RLPx 연결, 지원 기능 협상과 체인 일치 확인은 별도로 진행한다. ENR을 발견해도 실제로 연결할 수 있을지, 상대가 정직할지는 아직 모른다.
          </p>
        </div>
      </section>

      <section id="wire" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          헤더를 가리는 일과 메시지를 보호하는 일
        </h2>
        <div className="not-prose my-8">
          <PacketLayoutViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            discv5 패킷의 순서는 <code>masking-iv || masked-header || message</code>다. 헤더는 목적지 노드 ID의 앞 16바이트를 키로 쓰는 AES-CTR로 가린다. 이 값은 목적지 노드 ID를 알면 구할 수 있다. 규격에서 말하는 마스킹은 방화벽에 프로토콜 고유의 고정된 형식이 덜 드러나게 하는 처리다. 기밀성이나 발신자 인증을 보장하는 기능으로 볼 수 없다.
          </p>
          <p>
            메시지 본문은 방향별 16바이트 세션 키와 12바이트 일회용 값을 쓰는 AES-128-GCM으로 암호화한다. 마스킹에 쓰는 초기화 벡터(IV)와 가리기 전 헤더는 추가 인증 데이터(AAD)다. <em>그 내용을 바꾸면 인증 태그 검증에 실패한다.</em> WHOAREYOU에는 본문이 없다. 일반 메시지와 핸드셰이크 패킷에는 암호화된 본문이 들어간다. 다만 키가 없을 때 처음 보내는 일반 패킷의 본문 자리는 무작위 값으로 채운다.
          </p>
          <p>
            패킷 전체 길이는 63바이트 이상 1280바이트 이하다. 각 메시지의 첫 RLP 항목인 요청 ID는 최대 8바이트다. 답을 보낼 때 같은 ID를 그대로 돌려줘야 한다. 1280바이트에는 마스킹 IV와 헤더, 인증 데이터, GCM 태그도 포함한다.
          </p>
        </div>

        <CitationBlock
          source="Ethereum devp2p — Discovery v5.1 Wire Protocol · pinned commit"
          citeKey={1}
          href={WIRE_SPEC}
        >
          <p id="paper-devp2p-v5-wire" className="text-sm leading-6">
            커밋 e0091d1의 패킷 규격에서 63~1280바이트 경계, 헤더 마스킹, AES-GCM의 추가 인증 데이터, 최대 8바이트인 요청 ID, WHOAREYOU와 기본 메시지의 의미를 확인한다. 같은 문서의 TopDisc 확장을 Geth v1.17.8이 구현한다고 단정할 수 없다.
          </p>
        </CitationBlock>
      </section>

      <section id="handshake" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          WHOAREYOU가 가리키는 요청과 노드 기록
        </h2>
        <div className="not-prose my-8">
          <HandshakeFlowViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Bob은 첫 패킷에서 발신 노드 ID를 읽지만 본문을 인증하고 복호화할 수 없다. 그래서 받은 <code>N₀</code>를 그대로 쓰고 새로 만든 16바이트 확인 값 <code>id-nonce C</code>와 보관 중인 Alice의 ENR 일련번호 7을 붙여 WHOAREYOU를 보낸다. Alice는 <code>N₀</code>로 보류 중이던 <code>R₁</code>을 찾는다. <code>C</code>는 이번 핸드셰이크의 서명과 키를 다른 핸드셰이크의 것과 구분하는 데 쓴다.
          </p>
          <p>
            Alice의 기록은 8번이어서 Bob이 가진 7번보다 새롭다. 그래서 핸드셰이크 인증 데이터에 서명한 8번 ENR을 넣는다. Bob에게 기록이 없어 <code>enr-seq=0</code>을 보냈다면 반드시 기록을 넣어야 한다. 일련번호가 같다면 생략할 수 있다. 일련번호는 기록을 갱신할지 알려 줄 뿐 Alice의 정직함을 보장하지 않는다.
          </p>
          <p>
            Alice는{" "}
            <code>
              challenge-data = masking-iv || static-header || authdata
            </code>
            를 서명과 HKDF 양쪽에 그대로 쓴다. 고정 문자열과 challenge-data, 33바이트 임시 공개 키, Bob의 노드 ID를 차례로 붙여 SHA-256을 적용한다. 이 값에 Alice의 신원 키로 서명한 결과가 64바이트 ID 서명이다.
          </p>
          <p>
            Bob은 ENR 서명과 이 ID 서명을 모두 확인한다. 그래야 임시 공개 키가 Alice가 이번에 Bob의 확인 요청에 답하려고 만든 키인지 판단할 수 있다.
          </p>
        </div>

        <AlgorithmBlock
          title="첫 패킷에서 검증을 마친 FINDNODE까지"
          input={[
            "Alice current ENR seq=8, Bob cached Alice ENR seq=7",
            "pending request R₁=FINDNODE, first packet nonce N₀",
          ]}
          steps={[
            {
              code: "Alice: pending[N₀] = R₁; send random-body ordinary packet",
              note: "세션 키가 없으므로 R₁을 평문으로 보내지 않는다. 기한이 될 때까지 N₀와 보류 요청의 대응 관계를 저장한다.",
            },
            {
              code: "Bob: decrypt fails → store challenge C; send WHOAREYOU(N₀, C, seq=7)",
              note: "WHOAREYOU에는 암호화된 본문이 없다. N₀가 첫 패킷을 가리킨다.",
            },
            {
              code: "Alice: require pending[N₀] and unexpired challenge",
              note: "보류한 요청과 맞지 않는 WHOAREYOU나 기한이 지난 확인 요청은 무시한다.",
            },
            {
              code: "Alice: derive keys; attach ID signature, eph key, ENR seq 8",
              note: "Alice의 8번 기록이 Bob이 가진 7번보다 새로워서 서명된 ENR을 넣는다.",
            },
            {
              code: "Alice: send handshake(message=AES-GCM(Kₐ→ᵦ, R₁))",
              note: "첫 패킷의 무작위 값은 보내지 않는다. 처음 보내려던 R₁을 새 핸드셰이크 패킷 본문에 담는다.",
            },
            {
              code: "Bob: verify ENR → ID signature → derive keys → verify GCM tag",
              note: "검증을 모두 통과한 뒤에만 세션을 쓰고 FINDNODE R₁을 처리 함수로 넘긴다.",
            },
          ]}
          repeatUntil="Bob이 핸드셰이크를 기다리는 동안 다시 읽을 수 없는 일반 패킷을 받으면 저장해 둔 WHOAREYOU를 그대로 보낸다."
          output="접속 주소에 연결한 방향별 세션 키와 인증한 FINDNODE R₁ 또는 단계별 거절 사유"
        />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h3>언제 다시 보내고 언제 멈출까?</h3>
          <p>
            응답 없이 기한이 지나면 같은 UDP 패킷을 자동으로 다시 보내지 않는 것이 규격의 원칙이다. 반면 WHOAREYOU는 상대가 해당 패킷을 읽을 키가 없다고 명시적으로 보낸 답이다. 이때는 그 패킷에 대응하는 원래 요청을 핸드셰이크 본문에 넣어 보내야 한다.
          </p>
          <p>
            확인이 진행 중인데 일반 패킷이 또 오면 Bob은 새 확인 값을 만들지 않고 앞서 보낸 WHOAREYOU를 다시 쓴다.
          </p>
          <p>
            Alice가 동시에 세 요청을 보냈는데 WHOAREYOU가 PING의 일회용 값만 가리키면 PING을 핸드셰이크에 넣는다. Bob이 다른 패킷도 읽지 못했을 수 있다. 남은 요청은 새 세션을 연 뒤 다시 보낼 수 있다.
          </p>
          <p>
            무응답에 따른 재시도, WHOAREYOU에 답하는 핸드셰이크, 세션을 연 뒤 보류했던 요청을 다시 보내는 일을 구분해야 한다. 한데 묶으면 요청을 중복 실행하거나 시간 초과의 원인을 잘못 해석할 수 있다.
          </p>
        </div>

        <CitationBlock
          source="Ethereum devp2p — Discovery v5.1 Theory · pinned commit"
          citeKey={2}
          href={THEORY_SPEC}
        >
          <p id="paper-devp2p-v5-theory" className="text-sm leading-6">
            커밋 b4d1074의 설계 문서에서 임의의 값으로 채운 첫 패킷과 확인 요청에 대응하는 원래 질의, 동시에 보류한 요청의 처리, 진행 중인 WHOAREYOU의 재사용과 접속 주소별 세션 저장 규칙을 확인한다. 탐색에서 기대할 수 있는 성질이 패킷 전달이나 악의적인 노드가 있는 환경의 성공까지 보장하지는 않는다.
          </p>
        </CitationBlock>
      </section>

      <section id="session" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          같은 세션에서 왜 키를 두 개 쓸까?
        </h2>
        <div className="not-prose my-8">
          <SessionKeyViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Alice는 이번 핸드셰이크에서만 쓰는 임시 개인 키 <code>aₑ</code>와 Bob의 ENR에 담긴 고정 공개 키 <code>Bₛ</code>로 ECDH를 계산한다. Bob은 자기 고정 개인 키와 Alice가 보낸 임시 공개 키로 같은 곡선 위의 점을 얻는다. Geth v1.17.8은 이 점을 33바이트로 압축해 키 유도 함수 HKDF의 비밀 입력으로 쓴다.
          </p>
          <p>
            ECDH 결과에 이번 확인 요청과 두 노드의 역할을 연결해야 한다. 그래서 WHOAREYOU의 challenge-data를 HKDF의 salt로 쓰고 <code>"discovery v5 key agreement" || Alice ID || Bob ID</code>를 info로 넣는다. 노드 ID의 순서가 각자의 역할을 정한다. 결과 32바이트를 16바이트씩 나누면 Alice가 쓸 때의 키가 Bob에게는 읽을 때의 키가 된다.
          </p>
        </div>

        <ExplainedFormula
          question="같은 ECDH 공유점에서 두 방향의 세션 키를 어떻게 구분할까?"
          idea="확인 요청을 salt로, 고정 문자열과 Alice·Bob 순서의 ID를 info로 쓴다. HKDF-SHA256의 출력을 앞뒤 16바이트로 나눈다."
          formula={String.raw`K_{A\to B}\parallel K_{B\to A}=\operatorname{HKDF}_{\mathrm{SHA256}}(\operatorname{ECDH}(a_e,B_s),c,\ell\parallel id_A\parallel id_B,32)`}
          mobileFormula={String.raw`\begin{gathered}P=\operatorname{ECDH}(a_e,B_s)\\i=\ell\parallel id_A\parallel id_B\\K_{A\to B}\parallel K_{B\to A}\\=\operatorname{HKDF}_{\mathrm{SHA256}}(P,c,i,32)\end{gathered}`}
          annotatedFormula={String.raw`\begin{gathered}P=\underbrace{\operatorname{ECDH}(a_e,B_s)}_{\text{33바이트로 압축한 공유 점}}\\[6pt]i=\underbrace{\ell\parallel id_A\parallel id_B}_{\text{레이블과 역할 순서}}\\[6pt]\underbrace{K_{A\to B}}_{\text{앞 16바이트}}\parallel\underbrace{K_{B\to A}}_{\text{뒤 16바이트}}\\[6pt]=\operatorname{HKDF}_{\mathrm{SHA256}}(P,\underbrace{c}_{\text{확인 요청 데이터}},i,\underbrace{32}_{\text{출력 바이트 수}})\end{gathered}`}
          operations={[
            {
              expression: String.raw`\operatorname{ECDH}(a_e,B_s)`,
              annotation: [
                "Alice의 임시 개인 키와 Bob의 ENR에 있는 고정 공개 키를 쓴다",
                "양쪽이 같은 점을 33바이트로 압축한 결과를 얻는다",
              ],
            },
            {
              expression: String.raw`c`,
              annotation: [
                "WHOAREYOU의 IV, 가리기 전 고정 헤더, 인증 데이터를 잇는다",
                "확인 요청마다 키를 구분하도록 salt로 쓴다",
              ],
            },
            {
              expression: String.raw`\ell\parallel id_A\parallel id_B`,
              annotation: [
                "고정 문자열 뒤에 요청자와 응답자 ID를 순서대로 붙인다",
                "두 노드와 전송 방향을 키에 연결한다",
              ],
            },
            {
              expression: String.raw`K_{A\to B}\parallel K_{B\to A}`,
              annotation: [
                "32바이트를 앞뒤 16바이트씩 읽는다",
                "Bob은 같은 두 부분의 읽기와 쓰기 역할을 바꿔 저장한다",
              ],
            },
          ]}
          terms={[
            {
              symbol: "a_e",
              name: "Alice ephemeral private key",
              description:
                "이번 핸드셰이크에 쓰려고 새로 만든 secp256k1 스칼라다.",
            },
            {
              symbol: "B_s",
              name: "Bob static public key",
              description: "Bob의 서명된 ENR로 신원을 확인한 공개 키다.",
            },
            {
              symbol: "c",
              name: "Challenge data",
              description:
                "WHOAREYOU의 마스킹 IV와 고정 헤더, 인증 데이터를 이어 붙인 바이트열이다.",
            },
            {
              symbol: String.raw`\ell`,
              name: "Domain label",
              description: "고정 문자열 discovery v5 key agreement다.",
            },
            {
              symbol: String.raw`K_{A\to B}`,
              name: "Initiator key",
              description:
                "Alice가 암호화하고 Bob이 복호화할 때 쓰는 16바이트 AES 키다.",
            },
            {
              symbol: String.raw`K_{B\to A}`,
              name: "Recipient key",
              description:
                "Bob이 암호화하고 Alice가 복호화할 때 쓰는 16바이트 AES 키다.",
            },
          ]}
          assumptions={[
            "해당 Geth 버전에서 쓰는 v4 신원 확인 방식과 secp256k1 ECDH, HKDF-SHA256을 따른다.",
            "임시 개인 키는 예측할 수 없게 만들고 다른 핸드셰이크에 재사용하지 않는다.",
            "ENR과 ID 서명을 검증해야 ECDH 공개 키가 상대의 것인지 확인할 수 있다.",
          ]}
          interpretation="두 노드가 같은 32바이트를 얻어도 Alice의 인증은 끝나지 않는다. ENR 서명과 ID 서명, AES-GCM 태그를 차례로 검증한 뒤에만 세션과 R₁을 받아들인다."
        />


        <CalculationWalkthrough
          title="세션 키와 일회용 값, GCM 태그의 길이"
          question="한 방향의 키와 일회용 값은 각각 몇 바이트일까? 평문 P바이트를 암호화하면 본문은 얼마나 늘어날까?"
          scope="go-ethereum v1.17.8의 crypto.go에 정해진 길이와 설계 문서에서 권장하는 일회용 값의 구성을 구분한다."
          steps={[
            {
              label: "HKDF 출력을 두 방향으로 나눈다",
              expression: "32 B ÷ 2 directions",
              result: "방향별 AES 키 16 B",
              reason:
                "Geth는 HKDF 출력에서 writeKey 16바이트와 readKey 16바이트를 차례로 읽는다.",
            },
            {
              label: "권장하는 일회용 값의 두 부분을 더한다",
              expression: "outgoing counter 4 B + secure random 8 B",
              result: "GCM nonce 12 B",
              reason:
                "규격이 요구하는 것은 중복 없는 96비트 일회용 값이다. 4+8은 설계 문서가 강하게 권장하는 구성이다.",
            },
            {
              label: "GCM 인증 태그의 길이를 더한다",
              expression: "plaintext P B + tag 16 B",
              result: "ciphertext body P + 16 B",
              reason:
                "Geth의 encryptGCM도 결과가 평문보다 16바이트 길다고 명시한다.",
            },
            {
              label: "예시의 본문에 적용한다",
              expression: "plaintext 80 B + tag 16 B",
              result: "암호화한 본문 96 B",
              reason:
                "일회용 값은 별도의 헤더에 있다. 헤더의 길이는 이 96바이트에 포함하지 않는다.",
            },
          ]}
          conclusion="HKDF 출력 32바이트를 방향별 키 16바이트씩으로 나눈다. 일회용 값은 12바이트다. 평문 80바이트를 AES-GCM으로 암호화하면 태그까지 96바이트가 된다. 패킷 전체 크기에는 IV와 헤더, 인증 데이터도 더해야 한다."
          caveats={[
            "4바이트 카운터와 8바이트 난수를 합치는 방식은 중복을 막기 위한 권장안이다. 패킷 형식이 이 내부 구조를 강제하지는 않는다.",
            "같은 방향의 키 아래 일회용 값을 한 번이라도 다시 쓰면 GCM의 안전성 전제가 깨진다. 12바이트 길이와 중복 여부를 모두 지켜야 한다.",
          ]}
        />

        <CitationBlock
          source="go-ethereum v1.17.8 — discv5 crypto.go"
          citeKey={3}
          href={GETH_CRYPTO}
        >
          <p id="source-geth-v5-crypto" className="text-sm leading-6">
            v1.17.8의 <code>crypto.go</code>에서 AES 키 16바이트, GCM 일회용 값 12바이트, 압축한 ECDH 공유점 33바이트와 GCM 태그 16바이트를 확인한다. HKDF에는 고정 문자열과 순서를 정한 두 노드의 ID를 넣는다. 다른 클라이언트나 향후 신원 확인 방식에도 이 값이 항상 적용된다고 볼 수 없다.
          </p>
        </CitationBlock>
      </section>

      <section id="findnode" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Bob에게 어떤 거리 구간의 연락처를 물을까?
        </h2>
        <div className="not-prose my-8">
          <DistanceShelfViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Alice가 보류해 둔 <code>R₁</code>에는 어떤 값이 들어갈까? Alice는 찾고 싶은 목표 <code>x</code>와 Bob의 노드 ID 사이에서 XOR 로그 거리 <code>d</code>를 구한다. Bob이 받는 FINDNODE에는 <code>x</code>가 직접 들어가지 않는다. Bob을 기준으로 어느 구간의 ENR을 보낼지 알려 주는 <code>[d]</code> 또는 인접한 거리들의 목록이 들어간다. 거리 0은 Bob 자신의 현재 ENR을 요청하는 특수값이다.
          </p>
        </div>

        <NodesSplitViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Bob은 요청한 거리에 맞고 응답 상태에 관한 자체 기준을 통과한 기록을 모아 NODES로 답한다. 권장 상한은 16개다. 각 NODES에는 같은 요청 ID <code>R₁</code>과 전체 응답 패킷 수 <code>total</code>, 해당 패킷의 ENR 목록이 들어간다. UDP 패킷은 차례가 뒤바뀌어 도착할 수 있다. Alice는 <code>R₁</code>로 답을 묶고 <code>total</code>로 몇 개를 기다릴지 정한다.
          </p>
        </div>

        <CalculationWalkthrough
          title="ENR 16개를 여러 NODES 패킷에 나누는 이유"
          question="각 ENR이 300바이트라면 16개를 1280바이트 패킷 하나에 담을 수 있을까?"
          scope="먼저 기록의 크기만 계산해 필요한 패킷 수의 하한을 구한다. 실제로는 헤더와 RLP, 요청 ID, total, GCM 태그가 더 들어간다."
          steps={[
            {
              label: "최대 크기인 기록 16개의 크기를 구한다",
              expression: "16 records × 300 B/record",
              result: "ENR만 4800 B",
              reason:
                "모든 ENR이 규격에서 허용하는 최대 크기라고 가정한 경우다.",
            },
            {
              label: "패킷 상한과 비교한다",
              expression: "4800 B > 1280 B",
              result: "한 패킷에 담을 수 없음",
              reason:
                "아직 헤더와 GCM 태그도 더하지 않았는데 이미 상한의 3.75배다.",
            },
            {
              label: "부가 정보가 없다고 가정하고 나눗셈 결과를 올린다",
              expression: "ceil(4800 ÷ 1280)",
              result: "최소 4개",
              reason:
                "실제로는 부가 정보도 필요하다. 4는 이론적 하한일 뿐 네 패킷이면 충분하다는 뜻은 아니다.",
            },
            {
              label: "구현에서 기록에 배정한 크기를 적용한다",
              expression:
                "record bytes + RLP + request ID + total + header + tag ≤ 1280",
              result: "기록 크기에 따라 4개보다 더 필요할 수 있음",
              reason:
                "Geth v1.17.8은 패킷마다 ENR에 1000바이트를 배정한다. 전부 300바이트라면 패킷마다 3개(900바이트)만 들어간다. 따라서 ceil(16 ÷ 3) = 6개가 필요하다. 수신 쪽에서 기다리는 상한 5개보다 많다.",
            },
          ]}
          conclusion="최대 크기 ENR 16개는 기록만 4800바이트여서 여러 NODES로 나눠 보낸다. total은 이때의 패킷 수다. 수신자는 상대가 알린 수만 믿고 메모리를 무제한으로 확보해서는 안 된다."
          caveats={[
            "실제 ENR 크기는 제각각이라 항상 4개나 6개로 나뉘는 것은 아니다.",
            "Geth의 기록용 1000바이트와 수신 상한 5개는 v1.17.8이 정한 값이다. 이 예에서 응답이 6개로 나뉘어도 수신자는 5개를 받으면 끝낸다. 남은 한 패킷의 기록은 이번 결과에 들어가지 않는다.",
          ]}
        />

        <AlgorithmBlock
          title="순서가 뒤섞인 NODES에서 R₁의 후보를 확인해 합치는 과정"
          input={[
            "pending FINDNODE R₁, requested distances D",
            "unordered NODES datagrams, local total cap and dedup set",
          ]}
          steps={[
            {
              code: "if response.request_id != R₁: reject_unmatched",
              note: "다른 탐색의 패킷이나 뒤늦게 도착한 이전 응답을 제외한다.",
            },
            {
              code: "expected = min(first_response.total, local_total_cap)",
              note: "상대가 알린 total을 그대로 받아들이지 않는다. Geth v1.17.8은 최대 5개까지 기다린다.",
            },
            {
              code: "for ENR in response: verify size, signature, endpoint, requested distance",
              note: "서명이 맞아도 Bob을 기준으로 요청한 거리와 다르면 결과에서 뺀다.",
            },
            {
              code: "if node_id not in seen: append candidate; seen.add(node_id)",
              note: "여러 NODES에 같은 ENR이 나와도 후보 목록에는 한 번만 넣는다.",
            },
            {
              code: "received += 1; finish when received >= expected or timeout",
              note: "패킷 도착 순서는 상관없다. 일부를 받은 뒤 기한이 지나면 부분 응답으로 기록한다.",
            },
            {
              code: "merge validated candidates into XOR-distance shortlist",
              note: "다음 후보를 고르고 끝낼 시점을 정하는 일은 Kademlia 반복 탐색이 맡는다.",
            },
          ]}
          output="validated unique candidates + received/expected count + complete or partial outcome"
        />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            응답이 없다고 같은 FINDNODE 패킷을 자동으로 다시 보내지 않는다. Bob에게 보낸 요청의 시간 초과를 기록하고 아직 묻지 않은 다음 후보로 넘어간다. 후보 목록 갱신과 종료 조건은{" "}
            <Link to="/cs/p2p/kad-lookup">Kademlia 반복 탐색</Link>에서, XOR 거리와 버킷의 의미는{" "}
            <Link to="/cs/p2p/kademlia">Kademlia 거리표</Link>에서 확인할 수 있다.
          </p>
          <p>
            Geth v1.17.8은 FINDNODE 결과를 최대 16개로 제한하고 NODES마다 기록에 1000바이트를 배정한다. 수신할 때는 첫 응답의 <code>RespCount</code>와 자체 상한 5 중 작은 값을 쓴다. 규격은 결과를 16개까지로 권장하며 각 구현에서 total의 상한을 둘 수 있게 정했다.
          </p>
        </div>
      </section>

      <section id="talk" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          연결 전에 TALK로 묻고 답할 수 있는 범위
        </h2>
        <ShortExplainer spec={V5_TALK} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            TALKREQ는 <code>[request-id, protocol, request]</code>를 세션 안에서 보낸다. Bob은 응용 계층의 처리 함수가 만든 바이트열을 같은 요청 ID의 TALKRESP로 돌려줘야 한다. 지원하지 않는 프로토콜이면 응답 데이터가 빈 TALKRESP를 보낸다. 빈 답을 받는 일과 전송 오류는 다르다. 또 답을 받았다고 응용 계층의 요청이 성공했다고 볼 수도 없다.
          </p>
          <p>
            TALK는 다른 응용 프로토콜로 연결하기 전에 필요한 정보를 간단히 주고받을 때 쓴다. 패킷 전체에 1280바이트 상한이 그대로 적용된다. 지속적인 스트림이나 대용량 파일 전송, 무제한 원격 호출에는 맞지 않는다. 암호화한 패킷도 처리할 때 자원을 쓰므로 CPU 시간과 요청 크기, 상대별 요청 빈도, 응답 대기 시간을 제한한다.
          </p>
          <p>
            운영 기록에는 최소한 모르는 프로토콜(<code>unknown_protocol</code>), 처리 기한 초과(<code>handler_timeout</code>), 잘못된 응답(<code>invalid_response</code>), 세션 만료(<code>session_expired</code>)를 구분한다. 큰 데이터를 보내려면 TALK로 연결 정보를 맞춘 뒤 QUIC·TCP·RLPx 같은 별도 전송 방식으로 넘어간다.
          </p>
        </div>
      </section>

      <section id="limits" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          주소를 옮기면 기존 세션을 계속 쓸 수 있을까?
        </h2>
        <ShortExplainer spec={V5_MOVE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            discv4는 서명된 평문을 쓴다. discv5는 상대의 신원을 확인한 임시 세션에서 탐색 메시지의 기밀성과 무결성을 보호한다. 그래도 시빌(Sybil)이나 이클립스(Eclipse) 문제, 응용 데이터의 거짓 정보까지 막을 수는 없다.
          </p>
          <p>
            경로표의 다양성을 유지하고 IP와 대역별 수량을 제한해야 한다. 여러 경로를 통한 탐색과 별도 평판 기준도 필요하다.
          </p>
          <p>
            설계 문서는 세션을 저장할 때 노드 ID와 IP, UDP 포트를 함께 쓰라고 한다. Alice가 다른 네트워크로 옮기면 Bob에게 예전 키가 있어도 새 주소에서 온 패킷을 그 키로 복호화하지 않는다. WHOAREYOU를 다시 보내야 한다. 이 절차로 NAT의 주소 변화를 자동으로 추적할 수는 없다.
          </p>
          <h3>조건이 달라지면 어떤 결과가 나올까?</h3>
          <ul>
            <li>
              Bob이 이미 Alice의 8번 ENR을 가지고 있다면 Alice는 핸드셰이크에서 기록을 생략할 수 있다.
            </li>
            <li>
              WHOAREYOU가 보류 목록에 없는 일회용 값을 가리키면 Alice는 새 세션을 만들지 않고 무시한다.
            </li>
            <li>
              NODES의 total이 200이어도 수신자는 자체 상한까지만 기다린다. 받은 ENR마다 요청한 거리에 맞는지 다시 계산한다.
            </li>
            <li>
              Bob의 접속 주소가 바뀌면 노드 ID가 같고 ENR이 유효해도 새 주소에 기존 세션 키를 그대로 쓰지 않는다.
            </li>
            <li>
              TALKRESP가 정상적으로 도착해도 상위 전송 계층에서 연결에 성공했는지, 응용 계층에서 요청한 결과를 얻었는지 따로 확인한다.
            </li>
          </ul>
          <p>
            구현을 바꿀 때는 ENR과 주소, 패킷 손실과 도착 순서가 뒤바뀌는 조건을 같게 두고 비교한다. 버전마다 핸드셰이크 패킷의 바이트열과 거절 이유, NODES 일부만 받았을 때의 결과와 최종 후보 목록을 확인한다. 규격의 커밋과 클라이언트 버전, 신원 확인 방식을 함께 고정해야 규격 변화와 구현 차이를 구분할 수 있다.
          </p>
        </div>
      </section>
    </>
  );
}
