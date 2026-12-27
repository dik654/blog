import { motion } from "framer-motion";
import StepViz from "@/components/ui/step-viz";

const STEPS = [
  {
    label: "와이파이에서 연결을 쓴다",
    body: "발신 주소는 192.0.2.10:51000이다. 상대가 준 CID-A로 서버의 기존 연결 상태를 찾는다.",
  },
  {
    label: "LTE로 바꾸면 발신 IP와 포트가 달라진다",
    body: "발신 주소가 198.51.100.20:62000으로 바뀌어도 CID로 같은 연결을 찾을 수 있다. 새 주소는 따로 확인해야 한다.",
  },
  {
    label: "PATH_CHALLENGE로 새 경로에서 응답을 확인한다",
    body: "예측하기 어려운 8바이트 값을 보내 PATH_RESPONSE에 같은 값이 돌아오는지 확인한다. 이때 확인한 것은 경로의 왕복 가능성이다. 신원은 별도로 확인한다.",
  },
  {
    label: "새 경로를 확인하고 CID를 바꾼다",
    body: "연결과 스트림의 상태는 이어져도 전환에 시간이 들 수 있다. 새 왕복 시간과 혼잡 상태, CID 교체를 함께 관리한다.",
  },
] as const;

const C = {
  client: "#2563eb",
  server: "#059669",
  wifi: "#0ea5e9",
  cell: "#d97706",
  check: "#7c3aed",
};

export default function MigrationViz() {
  return (
    <StepViz steps={STEPS}>
      {(step) => {
        const moved = step >= 1;
        return (
          <svg
            viewBox="0 0 460 166"
            className="w-full max-w-2xl"
            aria-label="Wi-Fi에서 LTE로 이동하는 QUIC path validation"
          >
            <motion.g
              animate={{ y: moved ? 54 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <rect
                x="20"
                y="24"
                width="116"
                height="36"
                rx="7"
                fill={C.client + "14"}
                stroke={C.client}
              />
              <text
                x="78"
                y="39"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill={C.client}
              >
                mobile client
              </text>
              <text
                x="78"
                y="52"
                textAnchor="middle"
                fontSize="9"
                fill={moved ? C.cell : C.wifi}
              >
                {moved ? "198.51.100.20:62000" : "192.0.2.10:51000"}
              </text>
            </motion.g>
            <rect
              x="324"
              y="51"
              width="116"
              height="36"
              rx="7"
              fill={C.server + "14"}
              stroke={C.server}
            />
            <text
              x="382"
              y="66"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill={C.server}
            >
              server state
            </text>
            <text
              x="382"
              y="79"
              textAnchor="middle"
              fontSize="9"
              fill={C.server}
            >
              stream · key · ACK
            </text>
            <line
              x1="136"
              y1={moved ? 96 : 42}
              x2="324"
              y2="69"
              stroke={moved ? C.cell : C.wifi}
              strokeWidth="1.2"
              strokeDasharray={step === 1 ? "5 4" : undefined}
            />
            <rect
              x="190"
              y={moved ? 63 : 25}
              width="80"
              height="22"
              rx="6"
              fill="var(--background)"
              stroke={step === 3 ? C.check : C.wifi}
            />
            <text
              x="230"
              y={moved ? 78 : 40}
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill={step === 3 ? C.check : C.wifi}
            >
              {step === 3 ? "CID-B" : "CID-A"}
            </text>
            <motion.g
              animate={{ opacity: step >= 2 ? 1 : 0.2 }}
              transition={{ duration: 0.18 }}
            >
              <rect
                x="162"
                y="126"
                width="220"
                height="26"
                rx="7"
                fill={C.check + "14"}
                stroke={C.check}
              />
              <text
                x="272"
                y="143"
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill={C.check}
              >
                8B challenge ⇄ same response
              </text>
            </motion.g>
          </svg>
        );
      }}
    </StepViz>
  );
}
