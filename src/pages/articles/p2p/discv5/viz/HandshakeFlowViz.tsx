import { motion } from "framer-motion";
import StepViz from "@/components/ui/step-viz";

const C = {
  alice: "#4f46e5",
  bob: "#0f766e",
  challenge: "#b45309",
  session: "#7c3aed",
  line: "#475569",
  muted: "#64748b",
  panel: "#f8fafc",
  border: "#cbd5e1",
  white: "#ffffff",
};

const STEPS = [
  {
    label: "1 · Alice가 첫 질문을 보류한다",
    body: "Alice는 FINDNODE 요청을 보관하고 N₀를 붙인 일반 패킷을 보낸다. 아직 키가 없어 본문은 무작위 값이다. Bob은 Alice의 노드 ID를 읽을 수 있지만 본문을 인증하거나 복호화할 수 없다.",
  },
  {
    label: "2 · Bob이 N₀를 가리키는 WHOAREYOU를 보낸다",
    body: "Bob은 N₀에 16바이트 확인 값 C와 보관 중인 Alice의 ENR 일련번호 7을 붙인다. 이 패킷에는 암호화된 본문이 없다.",
  },
  {
    label: "3 · Alice가 신원을 증명할 정보를 보낸다",
    body: "Alice는 서명한 최신 ENR 8번과 64바이트 ID 서명, 33바이트 임시 공개 키를 핸드셰이크의 인증 데이터에 넣는다. 양방향에 쓸 16바이트 키를 하나씩 얻는다.",
  },
  {
    label: "4 · 처음에 보류한 FINDNODE를 본문에 넣는다",
    body: "Alice는 요청자 키로 FINDNODE를 AES-GCM 방식으로 암호화해 보낸다. Bob은 ENR과 ID 서명을 검증하고 ECDH와 HKDF로 키를 얻어 GCM 태그까지 확인한 뒤 요청을 처리한다.",
  },
  {
    label: "5 · 같은 주소에 저장한 세션 키를 쓴다",
    body: "Bob은 응답자 키로 NODES를 보낸다. 다음 요청은 핸드셰이크 없이 일반 패킷으로 보낼 수 있다. 노드 ID가 같아도 IP나 UDP 포트가 바뀌면 새 세션이 필요하다.",
  },
];

function Arrow({
  from,
  y,
  color,
  label,
  detail,
}: {
  from: "alice" | "bob";
  y: number;
  color: string;
  label: string;
  detail: string;
}) {
  const left = from === "alice";
  const x1 = left ? 116 : 244;
  const x2 = left ? 238 : 122;
  return (
    <motion.g
      initial={{ opacity: 0, x: left ? -8 : 8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.28 }}
    >
      <line
        x1={x1}
        y1={y}
        x2={x2}
        y2={y}
        stroke={color}
        strokeWidth={1.25}
        markerEnd={`url(#arrow-${color.replace("#", "")})`}
      />
      <text
        x={180}
        y={y - 10}
        textAnchor="middle"
        fontSize={10}
        fontWeight={700}
        fill={color}
      >
        {label}
      </text>
      <text
        x={180}
        y={y + 18}
        textAnchor="middle"
        fontSize={8.5}
        fill={C.muted}
      >
        {detail}
      </text>
    </motion.g>
  );
}

function Peer({
  x,
  name,
  subtitle,
  color,
}: {
  x: number;
  name: string;
  subtitle: string;
  color: string;
}) {
  return (
    <g>
      <rect
        x={x}
        y={38}
        width={98}
        height={62}
        rx={14}
        fill={C.white}
        stroke={color}
        strokeWidth={1.25}
      />
      <circle cx={x + 18} cy={58} r={8} fill={color} opacity={0.16} />
      <circle cx={x + 18} cy={58} r={3.5} fill={color} />
      <text x={x + 32} y={61} fontSize={12} fontWeight={800} fill={color}>
        {name}
      </text>
      <text x={x + 49} y={80} textAnchor="middle" fontSize={9} fill={C.muted}>
        {subtitle}
      </text>
    </g>
  );
}

function StateCard({
  y,
  title,
  lines,
  color,
}: {
  y: number;
  title: string;
  lines: string[];
  color: string;
}) {
  return (
    <motion.g
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      <rect
        x={22}
        y={y}
        width={316}
        height={72}
        rx={12}
        fill={C.panel}
        stroke={C.border}
      />
      <rect x={22} y={y} width={5} height={72} rx={2.5} fill={color} />
      <text x={38} y={y + 21} fontSize={10.5} fontWeight={800} fill={color}>
        {title}
      </text>
      {lines.map((line, index) => (
        <text
          key={line}
          x={38}
          y={y + 40 + index * 15}
          fontSize={9.5}
          fill={C.line}
        >
          {line}
        </text>
      ))}
    </motion.g>
  );
}

export default function HandshakeFlowViz() {
  return (
    <StepViz steps={STEPS}>
      {(step) => (
        <svg
          viewBox="0 0 360 390"
          className="mx-auto h-auto w-full max-w-[720px]"
          role="img"
          aria-label={`Discovery v5 handshake 장면 ${step + 1}`}
        >
          <defs>
            {[C.alice, C.bob, C.challenge, C.session].map((color) => (
              <marker
                key={color}
                id={`arrow-${color.replace("#", "")}`}
                markerWidth="8"
                markerHeight="8"
                refX="6.5"
                refY="3.5"
                orient="auto"
                markerUnits="strokeWidth"
              >
                <path d="M0,0 L0,7 L7,3.5 z" fill={color} />
              </marker>
            ))}
          </defs>
          <text
            x={180}
            y={20}
            textAnchor="middle"
            fontSize={11}
            fontWeight={800}
            fill={C.line}
          >
            Alice와 Bob이 세션을 여는 과정
          </text>
          <Peer x={18} name="Alice" subtitle="현재 ENR seq 8" color={C.alice} />
          <Peer
            x={244}
            name="Bob"
            subtitle="Alice ENR seq 7 보관"
            color={C.bob}
          />
          {step === 0 && (
            <>
              <Arrow
                from="alice"
                y={140}
                color={C.alice}
                label="ordinary · nonce N₀"
                detail="본문은 무작위 값"
              />
              <StateCard
                y={188}
                title="Bob의 판단"
                lines={[
                  "발신 ID는 Alice · 아직 세션 키가 없음",
                  "복호화 실패 → FINDNODE 실행 보류",
                ]}
                color={C.alice}
              />
              <StateCard
                y={275}
                title="Alice가 보관한 상태"
                lines={[
                  "pending[N₀] = FINDNODE(request-id R₁)",
                  "WHOAREYOU가 N₀를 가리켜야만 이어서 처리",
                ]}
                color={C.muted}
              />
            </>
          )}
          {step === 1 && (
            <>
              <Arrow
                from="bob"
                y={140}
                color={C.challenge}
                label="WHOAREYOU"
                detail="N₀ · id-nonce C · seq 7"
              />
              <StateCard
                y={188}
                title="확인 요청의 세 항목"
                lines={[
                  "N₀로 보류 중인 요청 확인",
                  "C(16B)를 서명과 키 유도에 사용",
                ]}
                color={C.challenge}
              />
              <StateCard
                y={275}
                title="ENR sequence 7"
                lines={[
                  "Bob이 가진 Alice 기록의 버전",
                  "Alice는 현재 8번이므로 새 ENR을 넣음",
                ]}
                color={C.challenge}
              />
            </>
          )}
          {step === 2 && (
            <>
              <StateCard
                y={124}
                title="Alice가 만드는 인증 데이터"
                lines={[
                  "ID signature 64B · ephemeral public key 33B",
                  "signed ENR seq 8 · src-id와 길이 필드",
                ]}
                color={C.session}
              />
              <StateCard
                y={211}
                title="두 방향의 키를 따로 만든다"
                lines={[
                  "ECDH shared point 33B + challenge-data",
                  "HKDF 32B → Kₐ→ᵦ 16B + Kᵦ→ₐ 16B",
                ]}
                color={C.session}
              />
              <StateCard
                y={298}
                title="임시 키와 서명을 함께 쓰는 이유"
                lines={[
                  "임시 키로 새 공유 비밀을 얻음",
                  "서명으로 임시 키와 Alice의 신원을 연결",
                ]}
                color={C.session}
              />
            </>
          )}
          {step === 3 && (
            <>
              <Arrow
                from="alice"
                y={140}
                color={C.session}
                label="handshake + FINDNODE R₁"
                detail="AES-GCM with Kₐ→ᵦ"
              />
              <StateCard
                y={188}
                title="Bob의 검증 순서"
                lines={[
                  "ENR seq 8 서명 → ID signature → ECDH·HKDF",
                  "GCM 태그와 요청 본문 확인 후 세션 수락",
                ]}
                color={C.bob}
              />
              <StateCard
                y={275}
                title="여기서 ‘다시 보낸다’의 정확한 뜻"
                lines={[
                  "무응답 패킷의 단순 재시도와 구분",
                  "보류한 R₁을 새 패킷 본문에 암호화",
                ]}
                color={C.session}
              />
            </>
          )}
          {step === 4 && (
            <>
              <Arrow
                from="bob"
                y={140}
                color={C.bob}
                label="NODES · request-id R₁"
                detail="AES-GCM with Kᵦ→ₐ"
              />
              <StateCard
                y={188}
                title="세션을 찾을 때 쓰는 값"
                lines={[
                  "Alice node ID + Alice IP:UDP endpoint",
                  "같은 ID라도 주소가 바뀌면 다시 확인",
                ]}
                color={C.bob}
              />
              <StateCard
                y={275}
                title="이제 빨라지는 부분"
                lines={[
                  "다음 일반 패킷은 WHOAREYOU 없이 처리",
                  "같은 방향의 키에서 일회용 값 중복 금지",
                ]}
                color={C.session}
              />
            </>
          )}
        </svg>
      )}
    </StepViz>
  );
}
