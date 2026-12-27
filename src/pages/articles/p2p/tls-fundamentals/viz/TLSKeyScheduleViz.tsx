import { motion } from "framer-motion";
import StepViz from "@/components/ui/step-viz";

const sp = { type: "spring" as const, bounce: 0.12, duration: 0.5 };
const C = ["#d97706", "#2563eb", "#059669", "#7c3aed"];

const STEPS = [
  {
    label: "PSK가 없어도 Early Secret을 만든다",
    body: "이 예시는 PSK가 없으므로 해시 길이(Hash.length)만큼 0으로 채운 바이트를 입력한다. Early Secret은 0-RTT를 쓰지 않을 때도 만든다.",
  },
  {
    label: "X25519 결과로 Handshake Secret을 만든다",
    body: "Early Secret에서 얻은 솔트와 X25519 공유 비밀값으로 Extract를 실행한다. 여기서 클라이언트와 서버의 핸드셰이크용 비밀값을 따로 만든다.",
  },
  {
    label: "전송 방향에 따라 비밀값을 나눈다",
    body: "Master Secret에서 처음 만드는 두 비밀값에는 서버 Finished까지 같은 기록을 쓴다. 방향에 따라 c ap traffic과 s ap traffic으로 이름을 구분한다. 각 비밀값에서 다시 AEAD 키와 IV를 따로 만든다.",
  },
  {
    label: "KeyUpdate는 과거 키를 지우지만 현재 노출을 치료하지 못합니다",
    body: "다음 traffic secret은 현재 secret에서 결정적으로 나옵니다. 이전 세대를 지우면 과거 레코드는 보호되지만, 현재 secret을 훔친 공격자는 미래 세대도 계산합니다.",
  },
] as const;

const LINES = [
  [
    "PSK = zeros(Hash.length)",
    "early = HKDF-Extract(zeros, PSK)",
    "",
    "// 이 사례는 PSK가 없는 새 연결",
    "// client early traffic secret을 쓰지 않음",
    "// 따라서 early data도 보내지 않음",
  ],
  [
    "shared = x25519(private, peer_public)",
    'derived = Derive-Secret(early, "derived", "")',
    "handshake = HKDF-Extract(derived, shared)",
    "",
    'c_hs = Derive-Secret(handshake, "c hs traffic", CH…SH)',
    's_hs = Derive-Secret(handshake, "s hs traffic", CH…SH)',
  ],
  [
    'derived = Derive-Secret(handshake, "derived", "")',
    "master = HKDF-Extract(derived, zeros)",
    "",
    'c_app = Derive-Secret(master, "c ap traffic", transcript)',
    's_app = Derive-Secret(master, "s ap traffic", transcript)',
    '// 각 secret → "key"와 "iv" label로 재분리',
  ],
  [
    'next = Expand(current, "traffic upd", "")',
    "send KeyUpdate under old sending key",
    "then switch and delete previous key",
    "",
    "// 과거 세대는 보호 가능",
    "// 현재 노출 복구는 새 handshake 필요",
  ],
] as const;

export default function TLSKeyScheduleViz() {
  return (
    <StepViz steps={STEPS}>
      {(step) => (
        <svg
          viewBox="0 0 490 160"
          className="w-full max-w-2xl"
          aria-label="TLS 1.3 key schedule 단계별 추적"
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
