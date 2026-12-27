import { motion } from "framer-motion";
import StepViz from "@/components/ui/step-viz";

const STEPS = [
  {
    label: "Initial 단계의 보호에는 공개된 입력을 쓴다",
    body: "버전별 salt와 클라이언트의 목적지 연결 ID는 공개된 값이다. Initial 패킷의 형식을 가릴 수 있지만 서버 인증이나 비밀 통신의 근거로 삼을 수는 없다.",
  },
  {
    label: "Handshake 패킷으로 인증서와 Finished를 받는다",
    body: "TLS 공유 비밀에서 얻은 키를 쓴다. 인증서 이름과 서명, Finished 검증을 마쳐야 상대와 핸드셰이크 기록을 인증할 수 있다.",
  },
  {
    label: "1-RTT 단계에서 응용 프레임을 보호한다",
    body: "내용은 AEAD로 보호하고 패킷 번호와 헤더 일부는 별도 헤더 보호 키로 가린다. 태그 검증에 실패하면 앱에 넘기지 않는다.",
  },
  {
    label: "길이와 전송 시각, IP 경로는 남는다",
    body: "헤더를 보호해도 데이터그램 크기와 전송 시점, 접속 주소 변화까지 숨길 수는 없다.",
  },
] as const;

const ROWS = [
  ["Initial", "public salt + DCID", "#64748b"],
  ["Handshake", "TLS handshake secret", "#d97706"],
  ["1-RTT", "AEAD payload + protected PN", "#059669"],
  ["Still visible", "length · timing · IP path", "#dc2626"],
] as const;

export default function SecurityViz() {
  return (
    <StepViz steps={STEPS}>
      {(step) => (
        <svg
          viewBox="0 0 430 176"
          className="w-full max-w-2xl"
          aria-label="QUIC encryption level과 남는 metadata"
        >
          {ROWS.map(([label, detail, color], index) => {
            const y = 12 + index * 40;
            return (
              <motion.g
                key={label}
                animate={{ opacity: index === step ? 1 : 0.25 }}
                transition={{ duration: 0.18 }}
              >
                <rect
                  x="24"
                  y={y}
                  width="382"
                  height="30"
                  rx="7"
                  fill={color + "14"}
                  stroke={color}
                  strokeWidth={index === step ? 1.7 : 1}
                />
                <text
                  x="42"
                  y={y + 13}
                  fontSize="11"
                  fontWeight="700"
                  fill={color}
                >
                  {label}
                </text>
                <text x="42" y={y + 24} fontSize="9.5" fill="currentColor">
                  {detail}
                </text>
              </motion.g>
            );
          })}
        </svg>
      )}
    </StepViz>
  );
}
