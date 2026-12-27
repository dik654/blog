import StepViz from "@/components/ui/step-viz";

const STEPS = [
  {
    label: "P0의 주제별 연결망",
    body: "P0의 blocks 연결망에 P1·P2·P3이 있다고 하자. D=3은 설명을 위한 값이다. 모든 곳에서 가장 좋은 값은 아니다.",
  },
  {
    label: "연결망에 m42 본문을 보낸다",
    body: "P0가 유효한 m42의 본문을 P1·P2·P3에 보낸다. 각 노드는 메시지 ID로 중복을 거른 뒤 검증하고 전달한다.",
  },
  {
    label: "바깥에는 메시지 ID를 알린다",
    body: "주기적으로 점검할 때 P1이 P4에, P3이 P5에 IHAVE(m42)를 보낸다. 이 알림을 받았다고 해서 상대가 계속 본문을 갖고 있거나 요청에 답한다는 보장은 없다.",
  },
  {
    label: "P4가 빠진 본문을 요청한다",
    body: "P4가 m42를 본 적이 없으면 P1에 IWANT(m42)를 보낸다. P1이 허용된 범위에서 본문을 돌려주면 P4도 m42를 읽을 수 있다.",
  },
] as const;

const PEERS = [
  { id: "P0", x: 198, y: 10, color: "#dc2626", role: "publisher" },
  { id: "P1", x: 48, y: 72, color: "#4f46e5", role: "mesh" },
  { id: "P2", x: 198, y: 72, color: "#4f46e5", role: "mesh" },
  { id: "P3", x: 348, y: 72, color: "#4f46e5", role: "mesh" },
  { id: "P4", x: 88, y: 142, color: "#059669", role: "non-mesh" },
  { id: "P5", x: 308, y: 142, color: "#059669", role: "non-mesh" },
] as const;

const COLORS = {
  full: "#4f46e5",
  gossip: "#059669",
  request: "#d97706",
  muted: "#94a3b8",
};

function ArrowDefs() {
  return (
    <defs>
      <marker
        id="gossipsub-arrow"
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

function center(peer: (typeof PEERS)[number]) {
  return { x: peer.x + 52, y: peer.y + 18 };
}

function Edge({
  from,
  to,
  color,
  dashed,
  label,
  offset = 0,
}: {
  from: number;
  to: number;
  color: string;
  dashed?: boolean;
  label?: string;
  offset?: number;
}) {
  const a = center(PEERS[from]);
  const b = center(PEERS[to]);
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const length = Math.hypot(dx, dy);
  const ux = dx / length;
  const uy = dy / length;
  const px = -uy * offset;
  const py = ux * offset;
  const x1 = a.x + ux * 57 + px;
  const y1 = a.y + uy * 25 + py;
  const x2 = b.x - ux * 63 + px;
  const y2 = b.y - uy * 26 + py;

  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth="1.2"
        strokeDasharray={dashed ? "4 3" : undefined}
        markerEnd="url(#gossipsub-arrow)"
      />
      {label && (
        <text
          x={(x1 + x2) / 2}
          y={(y1 + y2) / 2 - 5}
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="700"
          fill={color}
        >
          {label}
        </text>
      )}
    </g>
  );
}

export default function GossipSubMeshViz() {
  return (
    <StepViz steps={STEPS}>
      {(step) => (
        <svg
          viewBox="0 0 500 200"
          aria-label="GossipSub의 mesh full-message 경로와 IHAVE IWANT 경로"
        >
          <ArrowDefs />

          {[1, 2, 3].map((peerIndex) => (
            <line
              key={peerIndex}
              x1={center(PEERS[0]).x}
              y1={center(PEERS[0]).y + 20}
              x2={center(PEERS[peerIndex]).x}
              y2={center(PEERS[peerIndex]).y - 22}
              stroke={step >= 1 ? COLORS.full : COLORS.muted}
              strokeWidth="1.2"
              strokeOpacity={step >= 1 ? 1 : 0.35}
            />
          ))}

          {step >= 1 && (
            <>
              <Edge from={0} to={1} color={COLORS.full} label="full m42" />
              <Edge from={0} to={2} color={COLORS.full} label="full m42" />
              <Edge from={0} to={3} color={COLORS.full} label="full m42" />
            </>
          )}

          {step >= 2 && (
            <>
              <Edge
                from={1}
                to={4}
                color={COLORS.gossip}
                dashed
                label="IHAVE"
              />
              <Edge
                from={3}
                to={5}
                color={COLORS.gossip}
                dashed
                label="IHAVE"
              />
            </>
          )}

          {step === 3 && (
            <>
              <Edge
                from={4}
                to={1}
                color={COLORS.request}
                dashed
                label="IWANT"
                offset={7}
              />
              <Edge
                from={1}
                to={4}
                color={COLORS.full}
                label="full m42"
                offset={-7}
              />
            </>
          )}

          {PEERS.map((peer) => (
            <g key={peer.id}>
              <rect
                x={peer.x}
                y={peer.y}
                width="104"
                height="36"
                rx="7"
                fill={`${peer.color}0d`}
                stroke={peer.color}
              />
              <text
                x={peer.x + 52}
                y={peer.y + 15}
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill={peer.color}
              >
                {peer.id}
              </text>
              <text
                x={peer.x + 52}
                y={peer.y + 28}
                textAnchor="middle"
                fontSize="8.5"
                fill={peer.color}
              >
                {peer.role}
              </text>
            </g>
          ))}

          <text
            x="250"
            y="195"
            textAnchor="middle"
            fontSize="8.5"
            fill="var(--muted-foreground)"
          >
            topic=blocks · message ID=m42 · mesh degree는 설명용 D=3
          </text>
        </svg>
      )}
    </StepViz>
  );
}
