import StepViz from "@/components/ui/step-viz";

const STEPS = [
  {
    label: "Alice가 Bob의 외부 주소로 연결을 확인한다",
    body: "Alice가 STUN 요청을 보내면 NAT A에 Bob 쪽의 주소 대응과 수신 허용 상태가 생긴다. Bob 쪽에 아직 상태가 없으면 첫 패킷은 버려질 수 있다.",
  },
  {
    label: "Bob도 Alice의 외부 주소로 연결을 확인한다",
    body: "Bob이 보낸 요청으로 NAT B에도 상태가 생긴다. 이때 양쪽 NAT가 상대 주소와의 통신을 허용할 조건이 갖춰질 수 있다.",
  },
  {
    label: "양쪽의 응답을 확인한다",
    body: "한쪽 요청의 성공만으로는 부족하다. 일반 검사와 상대의 요청으로 시작한 검사에서 두 방향의 통신이 모두 가능한지 확인한다.",
  },
  {
    label: "성공하면 직접 연결하고 실패하면 중계를 쓴다",
    body: "경로를 고르는 쪽이 성공한 쌍을 지명하면 직접 통신한다. 기한이 지났거나 주소가 낡았거나 수신 제한이 엄격해 실패하면 TURN 중계 경로를 선택한다.",
  },
] as const;

const COLORS = {
  alice: "#4f46e5",
  bob: "#059669",
  nat: "#7c3aed",
  direct: "#0891b2",
  failed: "#dc2626",
  muted: "#64748b",
};

function ArrowDefs() {
  return (
    <defs>
      <marker
        id="punch-arrow"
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

function Node({
  x,
  label,
  detail,
  color,
}: {
  x: number;
  label: string;
  detail: string;
  color: string;
}) {
  return (
    <g>
      <rect
        x={x}
        y="58"
        width="96"
        height="48"
        rx="8"
        fill={`${color}0d`}
        stroke={color}
      />
      <text
        x={x + 48}
        y="78"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="700"
        fill={color}
      >
        {label}
      </text>
      <text x={x + 48} y="94" textAnchor="middle" fontSize="8.5" fill={color}>
        {detail}
      </text>
    </g>
  );
}

export default function HolePunchDetailViz() {
  return (
    <StepViz steps={STEPS}>
      {(step) => (
        <svg
          viewBox="0 0 520 190"
          aria-label="ICE connectivity check가 NAT hole을 여는 과정"
        >
          <ArrowDefs />
          <Node
            x={4}
            label="Alice"
            detail="10.0.0.5:5000"
            color={COLORS.alice}
          />
          <Node x={136} label="NAT A" detail="ext :40000" color={COLORS.nat} />
          <Node x={288} label="NAT B" detail="ext :50000" color={COLORS.nat} />
          <Node
            x={420}
            label="Bob"
            detail="192.168.1.10:6000"
            color={COLORS.bob}
          />

          {step === 0 && (
            <>
              <line
                x1="100"
                y1="74"
                x2="126"
                y2="74"
                stroke={COLORS.alice}
                strokeWidth="1.2"
                markerEnd="url(#punch-arrow)"
              />
              <line
                x1="232"
                y1="74"
                x2="278"
                y2="74"
                stroke={COLORS.alice}
                strokeWidth="1.2"
                markerEnd="url(#punch-arrow)"
              />
              <path
                d="M384 74 H398"
                fill="none"
                stroke={COLORS.failed}
                strokeWidth="1.2"
              />
              <path
                d="M401 68 L411 80 M411 68 L401 80"
                stroke={COLORS.failed}
                strokeWidth="1.2"
              />
              <text
                x="260"
                y="35"
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill={COLORS.alice}
              >
                A → B observed address · first check
              </text>
              <text
                x="184"
                y="129"
                textAnchor="middle"
                fontSize="9"
                fill={COLORS.nat}
              >
                A 쪽 state 생성
              </text>
              <text
                x="336"
                y="129"
                textAnchor="middle"
                fontSize="9"
                fill={COLORS.failed}
              >
                B 쪽은 아직 DROP 가능
              </text>
            </>
          )}

          {step === 1 && (
            <>
              <line
                x1="420"
                y1="92"
                x2="394"
                y2="92"
                stroke={COLORS.bob}
                strokeWidth="1.2"
                markerEnd="url(#punch-arrow)"
              />
              <line
                x1="288"
                y1="92"
                x2="242"
                y2="92"
                stroke={COLORS.bob}
                strokeWidth="1.2"
                markerEnd="url(#punch-arrow)"
              />
              <line
                x1="136"
                y1="92"
                x2="110"
                y2="92"
                stroke={COLORS.bob}
                strokeWidth="1.2"
                markerEnd="url(#punch-arrow)"
              />
              <text
                x="260"
                y="35"
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill={COLORS.bob}
              >
                B → A observed address · triggered/ordinary check
              </text>
              <text
                x="336"
                y="129"
                textAnchor="middle"
                fontSize="9"
                fill={COLORS.nat}
              >
                B 쪽 state 생성
              </text>
              <text
                x="184"
                y="129"
                textAnchor="middle"
                fontSize="9"
                fill={COLORS.direct}
              >
                A 쪽 허용 시 도착
              </text>
            </>
          )}

          {step >= 2 && (
            <>
              <line
                x1="100"
                y1="74"
                x2="126"
                y2="74"
                stroke={COLORS.direct}
                strokeWidth="1.2"
                markerEnd="url(#punch-arrow)"
              />
              <line
                x1="232"
                y1="74"
                x2="278"
                y2="74"
                stroke={COLORS.direct}
                strokeWidth="1.2"
                markerEnd="url(#punch-arrow)"
              />
              <line
                x1="384"
                y1="74"
                x2="410"
                y2="74"
                stroke={COLORS.direct}
                strokeWidth="1.2"
                markerEnd="url(#punch-arrow)"
              />
              <line
                x1="420"
                y1="94"
                x2="394"
                y2="94"
                stroke={COLORS.direct}
                strokeWidth="1.2"
                markerEnd="url(#punch-arrow)"
              />
              <line
                x1="288"
                y1="94"
                x2="242"
                y2="94"
                stroke={COLORS.direct}
                strokeWidth="1.2"
                markerEnd="url(#punch-arrow)"
              />
              <line
                x1="136"
                y1="94"
                x2="110"
                y2="94"
                stroke={COLORS.direct}
                strokeWidth="1.2"
                markerEnd="url(#punch-arrow)"
              />
              <text
                x="260"
                y="35"
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill={COLORS.direct}
              >
                STUN connectivity checks · bidirectional
              </text>
              <rect
                x="190"
                y="132"
                width="140"
                height="30"
                rx="7"
                fill={`${step === 3 ? COLORS.direct : COLORS.muted}0d`}
                stroke={step === 3 ? COLORS.direct : COLORS.muted}
              />
              <text
                x="260"
                y="151"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill={step === 3 ? COLORS.direct : COLORS.muted}
              >
                {step === 3 ? "nominate direct · relay fallback" : "valid pair"}
              </text>
            </>
          )}

          {step === 3 && (
            <text
              x="260"
              y="180"
              textAnchor="middle"
              fontSize="9"
              fill={COLORS.failed}
            >
              timeout이면 direct를 강행하지 않고 relay를 선택
            </text>
          )}
        </svg>
      )}
    </StepViz>
  );
}
