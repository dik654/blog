import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import FrameSplitViz from "./viz/FrameSplitViz";

export default function FinishVerify() {
  return (
    <section id="finish-verify" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">연결을 넘기기 전 검증과 프레임 길이 제한</h2>
      <FrameSplitViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          구현에서는 Noise가 완료 상태에 도달한 뒤에도 몇 가지를 확인한다. 먼저 상대의 고정 키가 있어야 하고, 받은 데이터를 프로토콜 버퍼(protobuf)로 해석할 수 있어야 한다. 신원 공개 키와 서명도 들어 있어야 한다.
        </p>
        <p>
          그 서명을 확인하고 신원 공개 키에서 상대의 PeerId를 구한 뒤에야 <code>(PeerId, secure I/O)</code>를 돌려준다. 이 값을 받은 상위 계층은 나가는 연결이면 밥의 ID와 대조하고, 들어오는 연결이면 받아들일지 판단한다.
        </p>
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          데이터 전송 단계에서는 암호문 앞에 길이를 2바이트 빅엔디언으로 적어 프레임을 만든다. 메시지의 최대 크기와 AEAD 인증 태그도 검사한다.
        </p>
        <p>
          길이 필드가 잘렸거나 프레임이 너무 크면 연결을 끝낸다. 인증 태그 오류나 카운터 소진, 예상하지 못한 입력 종료(EOF) 때도 데이터를 넘기지 않고 닫는다. Noise는 내용과 무결성을 보호한다. 패킷 전송 시각과 길이, 양 끝점의 IP 주소는 남는다.
        </p>
        <h3>Release gate</h3>
        <ul>
          <li>정상적인 XX 연결에서 양쪽 PeerId와 송수신 키의 방향이 맞는지 확인한다.</li>
          <li>고정 키 한 바이트, 서명 한 바이트, 기대한 PeerId가 각각 다른 시험 입력을 모두 거부해야 한다.</li>
          <li>길이가 0이거나 최댓값을 넘거나 프레임이 잘리거나 태그 검증이 실패하면 평문을 상위에 넘기지 않는지 확인한다.</li>
          <li>핸드셰이크 시간이 초과되거나 작업을 취소했을 때 소켓과 작업, 키 재료가 남는지 살핀다.</li>
        </ul>
      </div>

      <AlgorithmBlock
        title="Noise가 검증한 입출력 통로를 넘기는 순서"
        input={[
          "XX를 마친 HandshakeState",
          "상대의 신원 공개 키와 고정 키에 대한 서명",
          "remote Noise static public key",
        ]}
        steps={[
          {
            code: "convert HandshakeState to TransportState; require remote static key",
            note: "XX 완료 표시가 있더라도 상대의 고정 키가 빠졌으면 거부한다.",
          },
          {
            code: "decode remote identity public key and signature",
            note: "필드가 없거나 protobuf로 내용을 읽을 수 없으면 인증에 실패한다.",
          },
          {
            code: "verify signature(prefix || remote_noise_static)",
            note: "장기 신원 키로 이번 연결의 고정 키에 서명했는지 확인한다.",
          },
          {
            code: "derive observed PeerId from verified identity key",
            note: "Noise는 확인한 PeerId와 방향별 CipherState로 프레임을 주고받는 통로를 돌려준다.",
          },
          {
            code: "upper dial owner compares observed PeerId with target Bob",
            note: "대상이 다르면 인증에 성공했어도 요청한 상대와의 연결로 넘기지 않는다.",
          },
        ]}
        output="확인한 PeerId와 보호된 프레임 입출력 통로 또는 연결을 종료하는 인증·입출력 오류"
      />

      <CalculationWalkthrough
        title="2바이트 길이로 나타낼 수 있는 프레임의 한도"
        question="구현에서 한 번에 받는 평문은 왜 65,535바이트보다 1,024바이트 작을까?"
        scope="rust-libp2p v0.57.1의 MAX_NOISE_MSG_LEN은 65,535바이트다. 암호화 버퍼를 위해 남기는 EXTRA_ENCRYPT_SPACE는 1,024바이트다."
        steps={[
          {
            label: "부호 없는 2바이트 길이의 표현 범위",
            expression: "2^16 - 1",
            result: "65,535 bytes",
            reason: "프레임 앞에 뒤따르는 암호문의 길이를 빅엔디언 방식의 16비트 부호 없는 정수(u16)로 적는다.",
          },
          {
            label: "암호화로 길어질 수 있는 만큼 여유 공간 확보",
            expression: "65,535 - 1,024",
            result: "64,511 bytes",
            reason: "이 구현은 태그나 키 재료 등을 포함한 암호화 결과에 대비해 버퍼 공간을 넉넉히 잡는다.",
          },
          {
            label: "애플리케이션이 프레임 하나에 쓰는 평문 한도",
            expression: "MAX_FRAME_LEN = 64,511",
            result: "남은 바이트는 다음 프레임으로",
            reason: "큰 데이터를 여러 프레임으로 나눠 u16 길이 한도와 할당한 버퍼 크기를 지킨다.",
          },
        ]}
        conclusion="전송할 암호문은 최대 65,535바이트다. 이 구현에서 애플리케이션이 한 프레임에 담을 수 있는 평문은 최대 64,511바이트다."
        caveats={[
          "1,024바이트는 이 버전의 구현이 남겨 둔 여유 공간이다. Noise가 모든 구현에 요구하는 상수는 아니다.",
          "Incomplete frame은 더 읽을 bytes를 기다리지만 별도 handshake·read deadline이 없으면 slowloris 방어가 되지 않습니다.",
          "길이가 맞아도 AEAD 태그를 검증하지 못하면 평문을 돌려주지 않는다.",
        ]}
      />

      <div id="paper-rust-libp2p-noise-0571" className="prose prose-neutral max-w-none scroll-mt-24 border-l border-primary/50 pl-4 dark:prose-invert">
        <p className="text-xs font-bold text-primary">구현 정본 · rust-libp2p v0.57.1 / libp2p-noise 0.47.0</p>
        <CitationBlock source="rust-libp2p v0.57.1 — noise protocol · handshake · framed I/O" citeKey={3} href="https://github.com/libp2p/rust-libp2p/tree/2fed78f/transports/noise/src">
          고정 키 서명과 PeerId 반환, 65,535바이트와 64,511바이트의 차이, 검증 실패 시 연결을 닫는 구현을 살펴본다.
        </CitationBlock>
      </div>
    </section>
  );
}
