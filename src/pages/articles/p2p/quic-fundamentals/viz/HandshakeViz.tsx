import { motion } from "framer-motion";
import StepViz from "@/components/ui/step-viz";

const STEPS = [
  {
    label: "Initial 패킷에 TLS ClientHello를 싣는다",
    body: "CRYPTO 프레임에 ClientHello와 QUIC 전송 설정이 들어간다. Initial 키의 입력은 공개된 salt와 클라이언트가 고른 목적지 연결 ID라서 이 단계에서는 서버를 인증할 수 없다.",
  },
  {
    label: "ServerHello를 받은 뒤 Handshake 단계로 넘어간다",
    body: "ServerHello는 Initial 단계에서 온다. EncryptedExtensions와 Certificate, CertificateVerify, Finished는 Handshake 단계에서 온다.",
  },
  {
    label: "Finished 뒤에는 1-RTT 패킷으로 응용 데이터를 보낸다",
    body: "TLS 통신용 비밀값에서 패킷 키와 IV, 헤더 보호 키를 얻는다. TLS 레코드 계층은 쓰지 않는다.",
  },
  {
    label: "0-RTT에는 별도 패킷을 쓴다",
    body: "재연결할 때 ClientHello는 Initial 패킷에, 미리 보내는 STREAM 프레임은 0-RTT 패킷에 들어간다. 같은 요청을 다시 받을 위험과 저장한 설정의 제약은 남는다.",
  },
] as const;

const C = ["#2563eb", "#d97706", "#059669", "#7c3aed"];
const LINES = [
  [
    "Initial packet · PN space: Initial",
    "  CRYPTO { TLS ClientHello }",
    "  quic_transport_parameters { … }",
    "initial_secret = HKDF(public_salt, client_dcid)",
    "",
    "// 누구나 Initial key를 계산할 수 있음",
  ],
  [
    "Initial: CRYPTO { ServerHello }",
    "Handshake: CRYPTO {",
    "  EncryptedExtensions + transport params",
    "  Certificate + CertificateVerify",
    "  Finished",
    "}",
  ],
  [
    "browser verifies certificate + Finished",
    "browser sends Finished at Handshake level",
    "",
    "TLS secret → QUIC key + iv + hp key",
    "1-RTT packet { STREAM frames }",
    "// TLSCiphertext record는 만들지 않음",
  ],
  [
    "Initial packet { CRYPTO(ClientHello) }",
    "+",
    "0-RTT packet { early STREAM frame }",
    "",
    "// 서로 다른 long-header packet type",
    "// replay-safe application policy 필요",
  ],
] as const;

export default function HandshakeViz() {
  return (
    <StepViz steps={STEPS}>
      {(step) => (
        <svg
          viewBox="0 0 490 164"
          className="w-full max-w-2xl"
          aria-label="TLS 메시지가 QUIC encryption level에 실리는 과정"
        >
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.18 }}
          >
            <text x="20" y="18" fontSize="11.5" fontWeight="700" fill={C[step]}>
              {step + 1}. {STEPS[step].label}
            </text>
            {LINES[step].map((line, index) => (
              <text
                key={`${step}-${index}`}
                x="20"
                y={42 + index * 18}
                fontSize="11.5"
                fontFamily="monospace"
                fill={C[step]}
              >
                {line}
              </text>
            ))}
          </motion.g>
        </svg>
      )}
    </StepViz>
  );
}
