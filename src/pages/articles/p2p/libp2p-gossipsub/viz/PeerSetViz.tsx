import SceneShell from "./SceneShell";

/**
 * 본문 대응: #publish-heartbeat — 최초 publish 대상과 heartbeat IHAVE 대상이 다른 peer 집합임을 보인다.
 * Alice와 연결·구독·threshold 통과 peer 38명(가정) = mesh 6 + mesh 밖 32.
 * flood_publish=true → 38명, false(구독 중) → mesh 6명.
 * IHAVE 대상 = max(6, 32 × 25% = 8) = 8명. Bob은 그중 한 명(가정), IWANT 뒤 기본 3초 안에 응답.
 */
const MESH = 6;
const OUTER = 32;
const IHAVE_MIN = 6;
const IHAVE_COUNT = Math.max(IHAVE_MIN, (OUTER * 25) / 100);
const CHOSEN: readonly number[] = Array.from({ length: IHAVE_COUNT }, (_, i) => i * (OUTER / IHAVE_COUNT));
const BOB = CHOSEN[0];

const CX = 200;
const CY = 158;
const R_IN = 52;
const R_OUT = 128;

const at = (r: number, i: number, n: number, offset = 0) => {
  const a = -Math.PI / 2 + ((i + offset) / n) * Math.PI * 2;
  return { x: CX + r * Math.cos(a), y: CY + r * Math.sin(a) };
};

const SCENES = [
  { label: "최초 publish · flood 기본", summary: "38명 모두 full message", note: "주제를 구독하고 발행 점수 기준을 통과한 연결 상대가 38명이라고 하자. 기본값인 flood_publish=true에서는 메시 안의 6명을 포함한 38명 모두에게 공지 본문을 보내려 한다." },
  { label: "최초 publish · flood 끔", summary: "mesh 6명", note: "옵션을 끄면 해당 주제를 구독한 앨리스는 메시를 중심으로 대상을 고른다. 이 예시에서는 안쪽 6명이다. 구독하지 않은 발행자는 팬아웃을 쓴다." },
  { label: "heartbeat IHAVE", summary: "max(6, 32 × 25% = 8) = 8명에게 ID만", note: "점검 때 메시 밖 후보 32명 중 25%는 8명이다. 기본 최소 인원 6명보다 많아 8명에게 ID만 알린다. 후보가 12명이면 25%가 3명이므로 6명을 고른다. 그림에서 고른 8명은 예시다." },
  { label: "Bob의 IWANT", summary: "IWANT → full message · 기본 3초", note: "IHAVE를 받은 밥이 처음 보는 ID를 IWANT로 요청하면 앨리스가 캐시의 공지 본문을 보낸다. 기본 3초 안에 도착하지 않으면 밥이 앨리스의 점수를 깎을 수 있다." },
] as const;

const BLUE = "#2563eb";
const AMBER = "#d97706";
const GRAY = "#94a3b8";

export default function PeerSetViz() {
  return (
    <SceneShell
      eyebrow="peer 집합 두 개"
      title="처음엔 공지 본문을 보내고 점검 때는 일부 이웃에게 ID만 알린다"
      description="가운데가 앨리스다. 안쪽 원 6개는 메시 안의 이웃, 바깥 원 32개는 메시 밖의 이웃이라고 가정한다. 파란색은 본문을 받을 대상, 주황 테두리는 IHAVE로 ID만 받을 대상이다."
      ariaLabel="flood publish, mesh publish, heartbeat IHAVE, IWANT 응답의 대상 peer 비교"
      scenes={SCENES}
      render={(active) => {
        const fullAll = active === 0;
        const fullMesh = active <= 1;
        const ihave = active >= 2;
        const bobPos = at(R_OUT, BOB, OUTER);
        return (
          <svg viewBox="0 0 400 316" className="mx-auto block h-auto w-full max-w-[26rem]" role="img" aria-label={SCENES[active].summary}>
            <circle cx={CX} cy={CY} r={R_IN} fill="none" stroke="#cbd5e1" strokeWidth={1} strokeDasharray="3 3" />
            <circle cx={CX} cy={CY} r={R_OUT} fill="none" stroke="#cbd5e1" strokeWidth={1} strokeDasharray="3 3" />
            {Array.from({ length: OUTER }, (_, i) => {
              const p = at(R_OUT, i, OUTER);
              const chosen = ihave && CHOSEN.includes(i);
              const full = fullAll || (active === 3 && i === BOB);
              return (
                <g key={`o${i}`}>
                  {(full || chosen) && <line x1={CX} y1={CY} x2={p.x} y2={p.y} stroke={full ? BLUE : AMBER} strokeWidth={1} strokeOpacity={0.45} strokeDasharray={full ? undefined : "4 3"} />}
                  <circle cx={p.x} cy={p.y} r={7} fill={full ? BLUE : "#ffffff"} stroke={chosen ? AMBER : full ? BLUE : GRAY} strokeWidth={chosen ? 1.25 : 1} />
                </g>
              );
            })}
            {Array.from({ length: MESH }, (_, i) => {
              const p = at(R_IN, i, MESH, 0.5);
              return (
                <g key={`m${i}`}>
                  {fullMesh && <line x1={CX} y1={CY} x2={p.x} y2={p.y} stroke={BLUE} strokeWidth={1} strokeOpacity={0.6} />}
                  <circle cx={p.x} cy={p.y} r={9} fill={fullMesh ? BLUE : "#ffffff"} stroke={fullMesh ? BLUE : "#64748b"} strokeWidth={1} />
                </g>
              );
            })}
            <circle cx={CX} cy={CY} r={18} fill="#ffffff" stroke="#0f172a" strokeWidth={1.25} />
            <text x={CX} y={CY + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="#0f172a">Alice</text>
            {ihave && (
              <text x={bobPos.x + 12} y={bobPos.y + 4} fontSize={12} fontWeight={700} fill={active === 3 ? BLUE : AMBER}>Bob</text>
            )}
            <text x={CX} y={306} textAnchor="middle" fontSize={12} fill="#64748b">
              {active === 3 ? "Bob → IWANT(ID) → Alice → full message (cache에서)" : ihave ? `mesh 밖 ${OUTER}명 중 ID만 받는 peer ${IHAVE_COUNT}명` : `full message 대상 ${fullAll ? MESH + OUTER : MESH}명`}
            </text>
          </svg>
        );
      }}
    />
  );
}
