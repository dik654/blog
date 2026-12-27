import StepViz from "@/components/ui/step-viz";

const STEPS = [
  {
    label: "먼저 프레임과 크기, 주제 제한을 확인한다",
    body: "너무 큰 RPC와 모르는 주제, 한도를 넘은 IHAVE를 먼저 거절한다. 서명과 응용 규칙 검사는 그 뒤에 한다.",
  },
  {
    label: "이미 처리한 메시지 ID인지 확인한다",
    body: "m42를 이미 처리했다면 중복으로 판단하고 끝낸다. ID를 기억할 기간은 노드마다 메모리와 중복 처리 비용을 고려해 정한다. 네트워크 전체에 적용하는 유효 기간과는 다르다.",
  },
  {
    label: "서명과 응용 규칙으로 본문을 검사한다",
    body: "m42를 처음 봐도 검증해야 한다. 검증에 실패하면 전파하지 않는다. 거절 이유와 CPU 시간, 대기 시간을 기록한다.",
  },
  {
    label: "관측한 행동을 점수와 조치에 반영한다",
    body: "유효하지 않은 메시지를 보낸 기록 등에 가중치와 시간에 따른 감소율을 적용한다. 연결망에서 제외할 때와 소식 전달을 막을 때, 메시지를 무시할 때의 임계값이 다르다.",
  },
] as const;

const ITEMS = [
  { label: "limits", detail: "frame · size · topic", color: "#0284c7" },
  { label: "dedup", detail: "seen(m42)?", color: "#7c3aed" },
  { label: "validate", detail: "signature · app rule", color: "#059669" },
  { label: "score/action", detail: "component → threshold", color: "#d97706" },
] as const;

const COLORS = {
  rejected: "#dc2626",
  accepted: "#059669",
  muted: "#94a3b8",
};

function ArrowDefs() {
  return (
    <defs>
      <marker
        id="validation-arrow"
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

export default function ReliabilityViz() {
  return (
    <StepViz steps={STEPS}>
      {(step) => (
        <svg
          viewBox="0 0 500 185"
          aria-label="GossipSub 수신 message의 제한 dedup validation score 과정"
        >
          <ArrowDefs />

          <rect
            x="8"
            y="63"
            width="76"
            height="42"
            rx="7"
            fill="#4f46e510"
            stroke="#4f46e5"
          />
          <text
            x="46"
            y="81"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fill="#4f46e5"
          >
            incoming
          </text>
          <text x="46" y="96" textAnchor="middle" fontSize="8.5" fill="#4f46e5">
            message m42
          </text>

          {ITEMS.map((item, index) => {
            const x = 108 + index * 96;
            const active = index === step;
            return (
              <g key={item.label}>
                {index === 0 && (
                  <line
                    x1="84"
                    y1="84"
                    x2="98"
                    y2="84"
                    stroke={item.color}
                    strokeWidth="1.2"
                    markerEnd="url(#validation-arrow)"
                  />
                )}
                {index > 0 && (
                  <line
                    x1={x - 18}
                    y1="84"
                    x2={x - 10}
                    y2="84"
                    stroke={item.color}
                    strokeWidth="1.2"
                    markerEnd="url(#validation-arrow)"
                  />
                )}
                <rect
                  x={x}
                  y="55"
                  width="78"
                  height="58"
                  rx="7"
                  fill={`${item.color}${active ? "18" : "08"}`}
                  stroke={item.color}
                  strokeWidth={active ? "1.2" : "1"}
                />
                <text
                  x={x + 39}
                  y="78"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fill={item.color}
                >
                  {item.label}
                </text>
                <text
                  x={x + 39}
                  y="96"
                  textAnchor="middle"
                  fontSize="7.8"
                  fill={item.color}
                >
                  {item.detail}
                </text>
              </g>
            );
          })}

          <rect
            x="121"
            y="135"
            width="116"
            height="28"
            rx="6"
            fill={`${COLORS.rejected}0d`}
            stroke={COLORS.rejected}
          />
          <text
            x="179"
            y="153"
            textAnchor="middle"
            fontSize="9"
            fontWeight="700"
            fill={COLORS.rejected}
          >
            reject + reason
          </text>

          <rect
            x="263"
            y="135"
            width="116"
            height="28"
            rx="6"
            fill={`${COLORS.accepted}0d`}
            stroke={COLORS.accepted}
          />
          <text
            x="321"
            y="153"
            textAnchor="middle"
            fontSize="9"
            fontWeight="700"
            fill={COLORS.accepted}
          >
            accept + forward
          </text>

          <text
            x="250"
            y="178"
            textAnchor="middle"
            fontSize="8.5"
            fill={COLORS.muted}
          >
            metric: outcome · reason · bytes · validator CPU · queue time
          </text>
        </svg>
      )}
    </StepViz>
  );
}
