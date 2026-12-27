import StepViz from "@/components/ui/step-viz";

const STEPS = [
  {
    label: "Alice는 Bob의 공개 키와 UDP 주소 하나만 안다",
    body: "Bob은 첫 연락처다. 아직 그 주소에서 답할 수 있는지 확인하지 않았고 다른 후보도 RLPx 연결도 없다.",
  },
  {
    label: "Alice가 Bob의 UDP 주소를 확인한다",
    body: "Alice가 보낸 PING의 해시 H_A를 Bob이 PONG의 응답 토큰으로 돌려준다. Alice는 Bob이 해당 주소에서 응답한 것을 확인한다.",
  },
  {
    label: "Bob도 Alice의 UDP 주소를 확인한다",
    body: "Bob이 PING H_B를 보내면 Alice가 H_B를 PONG에 담아 돌려준다. 반대 방향도 확인해야 Bob이 Alice에게 큰 NEIGHBORS 응답을 보낸다.",
  },
  {
    label: "FINDNODE 하나에 NEIGHBORS 두 개가 온다",
    body: "Alice가 64바이트 목표 공개 키 K를 보낸다. Bob은 가까운 16개를 고른다. Geth v1.17.8에서는 12개와 4개로 나눠 답한다.",
  },
  {
    label: "ENR 일련번호가 더 크면 새 기록을 요청한다",
    body: "Alice는 C에게 보낸 ENRREQUEST의 해시 H_R과 토큰이 맞는 ENRRESPONSE를 받는다. 기록의 서명과 노드 ID, 일련번호와 주소 전달 규칙을 확인한다.",
  },
  {
    label: "확인한 주소를 전송 계층에 넘긴다",
    body: "discv4의 결과는 연결을 시도할 후보다. RLPx/TCP 연결과 지원 기능, 체인 확인은 탐색 다음 계층에서 따로 진행한다.",
  },
] as const;

const COLORS = {
  alice: "#4f46e5",
  bob: "#0284c7",
  packet: "#d97706",
  response: "#059669",
  candidate: "#7c3aed",
  transport: "#475569",
  quiet: "#94a3b8",
};

function ArrowDefs() {
  return (
    <defs>
      <marker
        id="discv4-arrow"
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

function HorizontalArrow({
  y,
  direction,
  label,
  color,
}: {
  y: number;
  direction: "right" | "left";
  label: string;
  color: string;
}) {
  const right = direction === "right";
  return (
    <g>
      <line
        x1={right ? 84 : 356}
        y1={y}
        x2={right ? 356 : 84}
        y2={y}
        stroke={color}
        strokeWidth="1.2"
        markerEnd="url(#discv4-arrow)"
      />
      <rect
        x="146"
        y={y - 12}
        width="148"
        height="17"
        rx="4"
        fill="var(--background)"
        stroke={color + "55"}
      />
      <text
        x="220"
        y={y}
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="700"
        fill={color}
      >
        {label}
      </text>
    </g>
  );
}

function Endpoint({
  x,
  label,
  color,
  detail,
}: {
  x: number;
  label: string;
  color: string;
  detail: string;
}) {
  return (
    <g>
      <circle cx={x} cy="112" r="24" fill={color + "0d"} stroke={color} />
      <text
        x={x}
        y="109"
        textAnchor="middle"
        fontSize="10"
        fontWeight="800"
        fill={color}
      >
        {label}
      </text>
      <text
        x={x}
        y="123"
        textAnchor="middle"
        fontSize="7.5"
        fill="var(--muted-foreground)"
      >
        {detail}
      </text>
    </g>
  );
}

function Envelope() {
  return (
    <g>
      <text
        x="22"
        y="14"
        fontSize="8"
        fontWeight="800"
        fill="var(--foreground)"
      >
        discv4 패킷의 공통 형식 · 비율은 예시
      </text>
      <rect
        x="22"
        y="22"
        width="92"
        height="28"
        rx="5"
        fill="#4f46e50d"
        stroke={COLORS.alice}
      />
      <rect
        x="114"
        y="22"
        width="150"
        height="28"
        fill="#0284c70d"
        stroke={COLORS.bob}
      />
      <rect
        x="264"
        y="22"
        width="54"
        height="28"
        fill="#d977060d"
        stroke={COLORS.packet}
      />
      <rect
        x="318"
        y="22"
        width="100"
        height="28"
        rx="5"
        fill="#0596690d"
        stroke={COLORS.response}
      />
      <text
        x="68"
        y="40"
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="700"
        fill={COLORS.alice}
      >
        hash · 32B
      </text>
      <text
        x="189"
        y="40"
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="700"
        fill={COLORS.bob}
      >
        signature · 65B
      </text>
      <text
        x="291"
        y="40"
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="700"
        fill={COLORS.packet}
      >
        type · 1B
      </text>
      <text
        x="368"
        y="40"
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="700"
        fill={COLORS.response}
      >
        RLP data
      </text>
    </g>
  );
}

export default function Discv4LookupViz() {
  return (
    <StepViz steps={STEPS}>
      {(step) => (
        <svg
          viewBox="0 0 440 284"
          aria-label="Alice가 Bob의 주소를 확인하고 후보 C의 기록을 받아 전송 계층에 넘기는 과정"
        >
          <ArrowDefs />
          <Envelope />
          <Endpoint
            x={58}
            label="Alice"
            color={COLORS.alice}
            detail="새 노드"
          />
          <Endpoint x={382} label={step === 4 ? "C" : "Bob"} color={COLORS.bob} detail={step === 4 ? "후보" : "bootnode"} />

          {step === 0 && (
            <g>
              <line
                x1="84"
                y1="112"
                x2="356"
                y2="112"
                stroke={COLORS.quiet}
                strokeDasharray="5 4"
              />
              <text
                x="220"
                y="103"
                textAnchor="middle"
                fontSize="8.5"
                fill="var(--muted-foreground)"
              >
                알려진 공개 키와 UDP 주소
              </text>
            </g>
          )}
          {step === 1 && (
            <>
              <HorizontalArrow
                y={92}
                direction="right"
                label="PING · hash H_A"
                color={COLORS.packet}
              />
              <HorizontalArrow
                y={132}
                direction="left"
                label="PONG · reply-token H_A"
                color={COLORS.response}
              />
            </>
          )}
          {step === 2 && (
            <>
              <HorizontalArrow
                y={92}
                direction="left"
                label="PING · hash H_B"
                color={COLORS.packet}
              />
              <HorizontalArrow
                y={132}
                direction="right"
                label="PONG · reply-token H_B"
                color={COLORS.response}
              />
            </>
          )}
          {step === 3 && (
            <>
              <HorizontalArrow
                y={78}
                direction="right"
                label="FINDNODE · target K(64B)"
                color={COLORS.packet}
              />
              <HorizontalArrow
                y={112}
                direction="left"
                label="NEIGHBORS 1/2 · 12 contacts"
                color={COLORS.response}
              />
              <HorizontalArrow
                y={146}
                direction="left"
                label="NEIGHBORS 2/2 · 4 contacts"
                color={COLORS.response}
              />
            </>
          )}
          {step === 4 && (
            <>
              <HorizontalArrow
                y={92}
                direction="right"
                label="ENRREQUEST · hash H_R"
                color={COLORS.packet}
              />
              <HorizontalArrow
                y={132}
                direction="left"
                label="ENRRESPONSE · H_R + ENR"
                color={COLORS.response}
              />
            </>
          )}

          <rect
            x="122"
            y="181"
            width="196"
            height="42"
            rx="7"
            fill="#7c3aed0d"
            stroke={COLORS.candidate}
            opacity={step >= 3 ? 1 : 0.28}
          />
          <text
            x="220"
            y="198"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="800"
            fill={COLORS.candidate}
          >
            검증한 연결 후보
          </text>
          <text
            x="220"
            y="213"
            textAnchor="middle"
            fontSize="7.5"
            fill="var(--muted-foreground)"
          >
            identity · UDP/TCP endpoint · ENR sequence
          </text>

          {step === 3 && (
            <path
              d="M82 142 C92 165 112 178 142 190"
              fill="none"
              stroke={COLORS.candidate}
              strokeWidth="1.2"
              markerEnd="url(#discv4-arrow)"
            />
          )}
          {step === 4 && (
            <path
              d="M86 143 C105 162 130 174 158 184"
              fill="none"
              stroke={COLORS.candidate}
              strokeWidth="1.2"
              markerEnd="url(#discv4-arrow)"
            />
          )}

          <rect
            x="122"
            y="247"
            width="196"
            height="29"
            rx="7"
            fill="#4755690d"
            stroke={COLORS.transport}
            opacity={step === 5 ? 1 : 0.28}
          />
          <text
            x="220"
            y="265"
            textAnchor="middle"
            fontSize="9"
            fontWeight="800"
            fill={COLORS.transport}
          >
            별도 RLPx/TCP 연결 · 지원 기능 확인
          </text>
          {step === 5 && (
            <line
              x1="220"
              y1="227"
              x2="220"
              y2="241"
              stroke={COLORS.transport}
              strokeWidth="1.2"
              markerEnd="url(#discv4-arrow)"
            />
          )}

          <text x="22" y="239" fontSize="7.5" fill="var(--muted-foreground)">
            주소를 찾은 뒤 실제로 연결을 시도한다
          </text>
        </svg>
      )}
    </StepViz>
  );
}
