import { motion } from "framer-motion";
import StepViz from "@/components/ui/step-viz";

const STEPS = [
  {
    label: "앱의 바이트를 STREAM 프레임에 담는다",
    body: "대화 내용을 담은 스트림 0에서 100~199번을 프레임에 넣는다. 스트림 안에서의 위치는 패킷 번호와 별개다.",
  },
  {
    label: "프레임을 패킷 18에 넣고 보호한다",
    body: "패킷 번호 18을 붙이고 제어 프레임을 함께 담는다. TLS에서 얻은 키로 패킷 내용과 헤더 일부를 보호한다.",
  },
  {
    label: "UDP가 데이터그램을 전달한다",
    body: "커널의 UDP는 IP와 포트로 수신 대상을 구분하고 체크섬을 검사한다. ACK와 재조립, 손실 판단은 QUIC이 맡는다.",
  },
  {
    label: "손실된 정보를 새 패킷 25에 싣는다",
    body: "ACK와 타이머로 손실을 판단한 뒤 필요한 바이트를 새 번호로 보낸다. 패킷 18의 암호문과 번호는 다시 쓰지 않는다.",
  },
] as const;

const LAYERS = [
  {
    label: "Application bytes",
    detail: "stream 0 · offset 100–199",
    color: "#7c3aed",
  },
  { label: "QUIC frame", detail: "STREAM + ACK/control", color: "#059669" },
  {
    label: "QUIC packet",
    detail: "PN 18 · protected payload",
    color: "#2563eb",
  },
  {
    label: "UDP datagram",
    detail: "source/destination IP · port",
    color: "#d97706",
  },
] as const;

export default function QUICStackViz() {
  return (
    <StepViz steps={STEPS}>
      {(step) => (
        <svg
          viewBox="0 0 460 194"
          className="w-full max-w-2xl"
          aria-label="한 stream byte가 QUIC packet과 UDP datagram이 되는 과정"
        >
          {LAYERS.map((layer, index) => {
            const y = 16 + index * 40;
            const active = index === Math.min(step, 2);
            return (
              <motion.g
                key={layer.label}
                animate={{ opacity: active || step === 3 ? 1 : 0.3 }}
                transition={{ duration: 0.18 }}
              >
                <rect
                  x={52 + index * 12}
                  y={y}
                  width={356 - index * 24}
                  height="30"
                  rx="7"
                  fill={layer.color + "14"}
                  stroke={layer.color}
                  strokeWidth={active ? 1.7 : 1}
                />
                <text
                  x={72 + index * 12}
                  y={y + 13}
                  fontSize="11"
                  fontWeight="700"
                  fill={layer.color}
                >
                  {layer.label}
                </text>
                <text
                  x={72 + index * 12}
                  y={y + 24}
                  fontSize="10"
                  fill="currentColor"
                >
                  {layer.detail}
                </text>
              </motion.g>
            );
          })}
          <motion.g
            animate={{ opacity: step === 3 ? 1 : 0.2 }}
            transition={{ duration: 0.18 }}
          >
            <rect
              x="124"
              y="168"
              width="212"
              height="22"
              rx="6"
              fill="#dc262614"
              stroke="#dc2626"
            />
            <text
              x="230"
              y="183"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill="#dc2626"
            >
              lost PN 18 → same frame in new PN 25
            </text>
          </motion.g>
        </svg>
      )}
    </StepViz>
  );
}
