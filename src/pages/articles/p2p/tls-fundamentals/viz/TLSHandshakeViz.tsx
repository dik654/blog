import { motion } from "framer-motion";
import StepViz from "@/components/ui/step-viz";

const sp = { type: "spring" as const, bounce: 0.12, duration: 0.5 };
const C = ["#2563eb", "#059669", "#7c3aed", "#d97706"];

const STEPS = [
  {
    label: "브라우저가 연결 조건을 제안한다",
    body: "api.example에 새로 연결한다. 브라우저가 ClientHello에 TLS 1.3, AES-128-GCM/SHA-256, X25519 공개값과 서명 알고리즘을 담아 보낸다.",
  },
  {
    label: "양쪽이 같은 비밀값을 계산한다",
    body: "서버가 ServerHello에 선택한 AES-128-GCM/SHA-256과 X25519 공개값을 담아 보낸다. 양쪽은 공개값만 주고받고 각자의 개인값은 보내지 않는다.",
  },
  {
    label: "서버 이름과 서명을 따로 확인한다",
    body: "브라우저가 URL에서 얻은 api.example을 인증서 subjectAltName에 담긴 DNS-ID와 대조한다. 이어서 인증서 공개 키로 협상 기록의 서명인 CertificateVerify를 검증한다.",
  },
  {
    label: "Finished로 협상 결과를 확인한다",
    body: "브라우저가 서버의 Finished를 검증한 뒤 자신의 Finished를 보낸다. 이렇게 비밀값과 협상 기록이 일치하는지 확인한 뒤 애플리케이션용 비밀값으로 HTTP 레코드를 보호한다.",
  },
] as const;

const LINES = [
  [
    "supported_versions = [TLS 1.3]",
    "cipher_suites = [AES_128_GCM_SHA256, …]",
    "supported_groups = [x25519, …]",
    "key_share = x25519(client_private)",
    "signature_algorithms = […]",
    "// URL의 기대 이름 = api.example",
  ],
  [
    "cipher_suite = AES_128_GCM_SHA256",
    "key_share = x25519(server_private)",
    "shared = x25519(client_private, server_public)",
    "",
    "// 공개값만 전송",
    "// 이후 메시지는 handshake key로 보호",
  ],
  [
    "reference DNS-ID = api.example",
    "presented DNS-ID = api.example",
    "verify certificate chain + validity",
    "verify CertificateVerify signature",
    "",
    "// 이름 검사와 서명 검사는 서로 다름",
  ],
  [
    'finished_key = Expand(s_hs, "finished", "")',
    "server_verify = HMAC(key, transcript_hash)",
    "browser verifies server Finished",
    "browser sends its Finished",
    "",
    "// 그 뒤 application data",
  ],
] as const;

export default function TLSHandshakeViz() {
  return (
    <StepViz steps={STEPS}>
      {(step) => (
        <svg
          viewBox="0 0 490 160"
          className="w-full max-w-2xl"
          aria-label="api.example 인증서 기반 TLS 핸드셰이크 추적"
        >
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={sp}
          >
            <text x={20} y={18} fontSize={11.5} fontWeight={700} fill={C[step]}>
              {step + 1}. {STEPS[step].label}
            </text>
            {LINES[step].map((line, index) => (
              <text
                key={`${step}-${index}`}
                x={20}
                y={42 + index * 17}
                fontSize={11.5}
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
