import StepViz from "@/components/ui/step-viz";

const STEPS = [
  {
    label: "연락처를 거리 구간별로 나눈다",
    body: "S를 기준으로 P2는 LD2, P1은 LD4, P4는 LD7, P3은 LD8이다. ID 사이의 XOR 거리로 나눈 구간이다. 물리적 위치는 알 수 없다.",
  },
  {
    label: "버킷마다 보관할 연락처 수를 제한한다",
    body: "예시의 LD4 버킷은 k=3이다. P1·N188·N189로 세 자리가 다 찼다.",
  },
  {
    label: "N190을 대기 명단에 올린다",
    body: "기존 연락처는 그대로 둔다. IP 제한을 통과한 N190을 대기 명단에 넣는다. 대기 인원에도 상한이 있다.",
  },
  {
    label: "P1을 다시 확인해 실패하면 N190을 올린다",
    body: "재확인에 실패한 P1을 지우고 빈자리에 N190을 넣는다. 대기 후보가 여럿일 때의 선택 규칙은 구현마다 다르다.",
  },
] as const;

const COLORS = {
  live: "#4f46e5",
  replacement: "#d97706",
  success: "#059669",
  failed: "#dc2626",
  quiet: "#94a3b8",
};

function ArrowDefs() {
  return (
    <defs>
      <marker
        id="bucket-arrow"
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

function Pill({
  x,
  y,
  label,
  color,
  opacity = 1,
}: {
  x: number;
  y: number;
  label: string;
  color: string;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width="72"
        height="26"
        rx="5"
        fill={`${color}0d`}
        stroke={color}
      />
      <text
        x={x + 36}
        y={y + 17}
        textAnchor="middle"
        fontSize="9"
        fontWeight="700"
        fill={color}
      >
        {label}
      </text>
    </g>
  );
}

function SmallRow({
  y,
  distance,
  peer,
  dimmed,
}: {
  y: number;
  distance: string;
  peer: string;
  dimmed: boolean;
}) {
  return (
    <g opacity={dimmed ? 0.25 : 1}>
      <text x="24" y={y + 17} fontSize="9.5" fontWeight="700" fill="#0284c7">
        {distance}
      </text>
      <rect
        x="80"
        y={y}
        width="380"
        height="26"
        rx="5"
        fill="#0284c708"
        stroke="#0284c7"
      />
      <text x="100" y={y + 17} fontSize="9" fontWeight="700" fill="#0284c7">
        {peer}
      </text>
    </g>
  );
}

export default function RoutingTableViz() {
  return (
    <StepViz steps={STEPS}>
      {(step) => {
        const focus = step >= 1;
        const failed = step >= 3;
        return (
          <svg
            viewBox="0 0 500 226"
            aria-label="거리 구간별 버킷과 빈자리에 대기 후보를 올리는 과정"
          >
            <ArrowDefs />
            <SmallRow
              y={14}
              distance="LD2"
              peer="P2 · XOR distance 2"
              dimmed={focus}
            />

            <text
              x="24"
              y="85"
              fontSize="9.5"
              fontWeight="700"
              fill={COLORS.live}
            >
              LD4
            </text>
            <rect
              x="80"
              y="54"
              width="280"
              height="50"
              rx="7"
              fill="#4f46e508"
              stroke={COLORS.live}
            />
            <text x="92" y="69" fontSize="8.5" fill={COLORS.live}>
              live entries · toy k=3
            </text>
            <Pill
              x={94}
              y={73}
              label={failed ? "P1 · failed" : "P1 · 185"}
              color={failed ? COLORS.failed : COLORS.live}
            />
            <Pill x={180} y={73} label="N188" color={COLORS.live} />
            <Pill x={266} y={73} label="N189" color={COLORS.live} />
            {failed && (
              <line
                x1="99"
                y1="78"
                x2="161"
                y2="94"
                stroke={COLORS.failed}
                strokeWidth="1.2"
              />
            )}

            <g opacity={step >= 2 ? 1 : 0.22}>
              <text x="374" y="69" fontSize="8.5" fill={COLORS.replacement}>
                replacement
              </text>
              <Pill
                x={380}
                y={73}
                label={failed ? "N190 ↑" : "N190"}
                color={failed ? COLORS.success : COLORS.replacement}
              />
            </g>

            {step === 2 && (
              <line
                x1="374"
                y1="86"
                x2="365"
                y2="86"
                stroke={COLORS.replacement}
                strokeWidth="1.2"
                strokeDasharray="4 3"
                markerEnd="url(#bucket-arrow)"
              />
            )}
            {failed && (
              <path
                d="M380 104 C330 132 174 132 132 108"
                fill="none"
                stroke={COLORS.success}
                strokeWidth="1.2"
                markerEnd="url(#bucket-arrow)"
              />
            )}

            <SmallRow
              y={126}
              distance="LD7"
              peer="P4 · XOR distance 64"
              dimmed={focus}
            />
            <SmallRow
              y={168}
              distance="LD8"
              peer="P3 · XOR distance 128"
              dimmed={focus}
            />

            <text
              x="250"
              y="218"
              textAnchor="middle"
              fontSize="8.5"
              fill="var(--muted-foreground)"
            >
              예시에서는 k=3이고 Geth v1.17.8의 bucketSize는 16이다
            </text>
          </svg>
        );
      }}
    </StepViz>
  );
}
