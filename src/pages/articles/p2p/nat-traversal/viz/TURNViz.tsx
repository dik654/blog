import StepViz from "@/components/ui/step-viz";

const STEPS = [
  {
    label: "인증을 마친 Alice가 중계 주소를 빌린다",
    body: "Allocate 성공 응답에는 192.0.2.44:55000 같은 중계 주소와 실제 할당 시간이 담긴다. 기본값은 600초다.",
  },
  {
    label: "Bob의 IP에 허가를 내준다",
    body: "CreatePermission이나 ChannelBind로 198.51.100.10을 허용한다. 허가는 상대 IP별로 관리하고 포트와 무관하게 300초간 유지한다.",
  },
  {
    label: "중계 서버가 패킷을 전달한다",
    body: "Alice의 데이터가 TURN 서버를 거쳐 Bob에게 간다. 경로가 늘어나므로 실제 연결 구조에서 지연 시간과 서버 대역폭을 측정해야 한다.",
  },
  {
    label: "주소 할당과 허가를 따로 갱신한다",
    body: "데이터를 보내도 할당 시간이 자동으로 늘지 않는다. Alice는 Refresh로 할당을 갱신하고 허가도 제때 갱신한다. 필요 없으면 할당 시간을 0으로 지정해 지운다.",
  },
] as const;

const COLORS = {
  alice: "#4f46e5",
  relay: "#0891b2",
  bob: "#059669",
  timer: "#d97706",
  muted: "#64748b",
};

function ArrowDefs() {
  return (
    <defs>
      <marker
        id="turn-arrow"
        viewBox="0 0 8 8"
        markerWidth="8"
        markerHeight="8"
        refX="6"
        refY="4"
        orient="auto"
        markerUnits="userSpaceOnUse"
      >
        <path d="M0 0 L8 4 L0 8 Z" fill="context-stroke" />
      </marker>
    </defs>
  );
}

export default function TURNViz() {
  return (
    <StepViz steps={STEPS}>
      {(step) => (
        <svg
          viewBox="0 0 500 190"
          aria-label="TURN relay allocation과 permission lifecycle"
        >
          <ArrowDefs />

          <rect
            x="12"
            y="69"
            width="104"
            height="44"
            rx="8"
            fill={`${COLORS.alice}10`}
            stroke={COLORS.alice}
          />
          <text
            x="64"
            y="88"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill={COLORS.alice}
          >
            Alice
          </text>
          <text
            x="64"
            y="103"
            textAnchor="middle"
            fontSize="9"
            fill={COLORS.alice}
          >
            TURN client
          </text>

          <rect
            x="190"
            y="42"
            width="120"
            height="98"
            rx="10"
            fill={`${COLORS.relay}0d`}
            stroke={COLORS.relay}
          />
          <text
            x="250"
            y="63"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill={COLORS.relay}
          >
            TURN server
          </text>
          <text
            x="250"
            y="82"
            textAnchor="middle"
            fontSize="9"
            fill={COLORS.relay}
          >
            relay 192.0.2.44:55000
          </text>
          <text
            x="250"
            y="101"
            textAnchor="middle"
            fontSize="9"
            fill={step >= 1 ? COLORS.bob : COLORS.muted}
          >
            permission 198.51.100.10
          </text>
          <text
            x="250"
            y="120"
            textAnchor="middle"
            fontSize="9"
            fill={COLORS.timer}
          >
            allocation timer 600s
          </text>

          <rect
            x="384"
            y="69"
            width="104"
            height="44"
            rx="8"
            fill={`${COLORS.bob}10`}
            stroke={COLORS.bob}
          />
          <text
            x="436"
            y="88"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill={COLORS.bob}
          >
            Bob
          </text>
          <text
            x="436"
            y="103"
            textAnchor="middle"
            fontSize="9"
            fill={COLORS.bob}
          >
            198.51.100.10
          </text>

          {step === 0 && (
            <>
              <line
                x1="116"
                y1="80"
                x2="180"
                y2="70"
                stroke={COLORS.alice}
                strokeWidth="1.2"
                markerEnd="url(#turn-arrow)"
              />
              <text
                x="150"
                y="59"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill={COLORS.alice}
              >
                Allocate
              </text>
              <line
                x1="190"
                y1="112"
                x2="126"
                y2="102"
                stroke={COLORS.relay}
                strokeWidth="1.2"
                markerEnd="url(#turn-arrow)"
              />
              <text
                x="150"
                y="130"
                textAnchor="middle"
                fontSize="9"
                fill={COLORS.relay}
              >
                relayed address
              </text>
            </>
          )}

          {step === 1 && (
            <>
              <line
                x1="116"
                y1="91"
                x2="180"
                y2="91"
                stroke={COLORS.alice}
                strokeWidth="1.2"
                markerEnd="url(#turn-arrow)"
              />
              <text
                x="150"
                y="80"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill={COLORS.alice}
              >
                permission
              </text>
              <rect
                x="178"
                y="151"
                width="144"
                height="27"
                rx="6"
                fill={`${COLORS.bob}0d`}
                stroke={COLORS.bob}
              />
              <text
                x="250"
                y="168"
                textAnchor="middle"
                fontSize="9.5"
                fill={COLORS.bob}
              >
                peer IP 허용 · 300s
              </text>
            </>
          )}

          {step === 2 && (
            <>
              <line
                x1="116"
                y1="91"
                x2="180"
                y2="91"
                stroke={COLORS.alice}
                strokeWidth="1.2"
                markerEnd="url(#turn-arrow)"
              />
              <line
                x1="310"
                y1="91"
                x2="374"
                y2="91"
                stroke={COLORS.relay}
                strokeWidth="1.2"
                markerEnd="url(#turn-arrow)"
              />
              <circle cx="144" cy="91" r="4" fill={COLORS.alice} />
              <circle cx="342" cy="91" r="4" fill={COLORS.relay} />
              <text
                x="250"
                y="163"
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill={COLORS.relay}
              >
                application data: Alice → relay → Bob
              </text>
            </>
          )}

          {step === 3 && (
            <>
              <line
                x1="116"
                y1="91"
                x2="180"
                y2="91"
                stroke={COLORS.timer}
                strokeWidth="1.2"
                markerEnd="url(#turn-arrow)"
              />
              <rect
                x="162"
                y="151"
                width="176"
                height="27"
                rx="6"
                fill={`${COLORS.timer}0d`}
                stroke={COLORS.timer}
              />
              <text
                x="250"
                y="168"
                textAnchor="middle"
                fontSize="9.5"
                fill={COLORS.timer}
              >
                Refresh 전송 · data만으로 갱신 안 됨
              </text>
            </>
          )}
        </svg>
      )}
    </StepViz>
  );
}
