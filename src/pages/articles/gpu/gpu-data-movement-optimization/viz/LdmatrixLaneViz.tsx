import SceneShell from "./SceneShell";

/**
 * 본문 대응: #shared-to-register — ldmatrix가 값을 lane에 나누는 모양과 명령 수.
 * 8×8 = 64값 ÷ 32 lane = lane당 2값. 64값 × 2 B = 128 B, .x4는 512 B.
 * 4 KiB: ld.shared.b32 4096/(32×4)=32번, ldmatrix.x4 4096/512=8번. Lane당 64 halves, register 32개로 같음.
 */
const SCENES = [
  { label: "행렬 한 장", summary: "64개 ÷ 레인 32개 = 2개씩", note: "레인 32개가 행 주소 8개를 나눠 제공한다. 8 × 8칸의 행렬을 읽으면 레인마다 값 두 개를 받는다. 한 행에 레인 네 개를 배치한 예다." },
  { label: ".x4로 네 장 읽기", summary: "4 × 128 B = 512 B", note: "한 장에 2바이트짜리 값이 64개라 128바이트다. .x4로 네 장을 한 번에 읽는다. 진한 칸을 맡은 레인 0은 행렬마다 두 개씩 모두 여덟 값을 받는다." },
  { label: "4KiB에 필요한 명령", summary: "32번 → 8번", note: "워프의 64 × 32칸은 4KiB다. ld.shared.b32는 레인당 4바이트씩 한 번에 128바이트를 읽어 32번이 든다. ldmatrix.x4는 한 번에 512바이트를 읽어 8번이면 된다. 한 칸이 명령을 내보낼 자리 하나다." },
  { label: "레지스터 수는 같다", summary: "레인당 값 64개 · 레지스터 32개", note: "한 칸은 레인 0의 레지스터 하나다. 색이 같으면 한 명령으로 채운 칸이다. 레지스터마다 16비트 값이 두 개씩 들어간다. 양쪽 모두 값 64개에 레지스터 32개가 들고 명령 수만 줄어든다." },
] as const;

const LANE_FILL = "#2563eb";
const ALT_A = "#2563eb";
const ALT_B = "#d97706";
const MUTED = "#94a3b8";

function FullMatrix() {
  const cellW = 26;
  const cellH = 17;
  const x0 = 62;
  return (
    <g>
      {Array.from({ length: 8 }, (_, row) => (
        <g key={row}>
          <text x={x0 - 8} y={row * cellH + 13} textAnchor="end" fontSize={11} fill="#64748b">{`행 ${row}`}</text>
          {[0, 1, 2, 3].map((pair) => {
            const lane = row * 4 + pair;
            const isFirst = lane === 0;
            return (
              <g key={pair}>
                <rect x={x0 + pair * 2 * cellW + 1} y={row * cellH + 1} width={cellW * 2 - 2} height={cellH - 2} rx={2} fill={isFirst ? LANE_FILL : MUTED} fillOpacity={isFirst ? 1 : 0.2} stroke={isFirst ? LANE_FILL : MUTED} strokeWidth={1} />
                <text x={x0 + pair * 2 * cellW + cellW} y={row * cellH + 13} textAnchor="middle" fontSize={10} fontWeight={isFirst ? 700 : 400} fill={isFirst ? "#ffffff" : "currentColor"}>{`L${lane} · 2값`}</text>
              </g>
            );
          })}
        </g>
      ))}
    </g>
  );
}

function MiniMatrix({ x, index }: { x: number; index: number }) {
  const cell = 9;
  return (
    <g>
      <text x={x + 36} y={12} textAnchor="middle" fontSize={11} fill="currentColor">{`행렬 ${index + 1}`}</text>
      {Array.from({ length: 64 }, (_, i) => {
        const row = Math.floor(i / 8);
        const col = i % 8;
        const mine = i < 2;
        return <rect key={i} x={x + col * cell} y={20 + row * cell} width={cell - 1} height={cell - 1} fill={mine ? LANE_FILL : MUTED} fillOpacity={mine ? 1 : 0.25} />;
      })}
    </g>
  );
}

function Strip({ y, title, count, unit, total, cellsPerGroup }: { y: number; title: string; count: string; unit: number; total: number; cellsPerGroup: number }) {
  return (
    <g>
      <text x={8} y={y} fontSize={11} fontWeight={700} fill="currentColor">{title}</text>
      <text x={332} y={y} textAnchor="end" fontSize={11} fontWeight={700} fill="currentColor">{count}</text>
      {Array.from({ length: total }, (_, i) => (
        <rect key={i} x={8 + i * unit} y={y + 7} width={unit - 1} height={24} rx={1} fill={Math.floor(i / cellsPerGroup) % 2 === 0 ? ALT_A : ALT_B} fillOpacity={0.75} />
      ))}
    </g>
  );
}

export default function LdmatrixLaneViz() {
  return (
    <SceneShell
      eyebrow="ldmatrix"
      title="ldmatrix로 행렬 한 장을 읽으면 레인마다 값 두 개를 받는다"
      description="워프에서 각 스레드가 레인 한 자리를 맡는다. 한 워프에는 레인 32개가 있다. FP16 값은 하나에 2바이트다. 진한 칸이 레인 0의 몫이다."
      ariaLabel="8 × 8 행렬을 레인 32개에 나누고 전체 읽기 명령을 32번에서 8번으로 줄이는 과정"
      scenes={SCENES}
      render={(active) => (
        <svg viewBox="0 0 340 170" className="mx-auto h-auto w-full max-w-[520px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
          {active === 0 && <FullMatrix />}
          {active === 1 && (
            <g>
              {[0, 1, 2, 3].map((index) => <MiniMatrix key={index} x={8 + index * 83} index={index} />)}
              <text x={170} y={120} textAnchor="middle" fontSize={11} fill="currentColor">한 장에 64 × 2 = 128바이트</text>
              <text x={170} y={138} textAnchor="middle" fontSize={11} fontWeight={700} fill="currentColor">한 번에 128 × 4 = 512바이트</text>
              <text x={170} y={156} textAnchor="middle" fontSize={11} fill="#64748b">레인 0에 2 × 4 = 8개</text>
            </g>
          )}
          {active === 2 && (
            <g>
              <Strip y={24} title="ld.shared.b32 · 명령당 128 B" count="32번" unit={10} total={32} cellsPerGroup={1} />
              <Strip y={100} title="ldmatrix.x4 · 명령당 512 B" count="8번" unit={10} total={8} cellsPerGroup={1} />
            </g>
          )}
          {active === 3 && (
            <g>
              <Strip y={24} title="ld.shared.b32 · 한 번에 1칸" count="레지스터 32개" unit={10} total={32} cellsPerGroup={1} />
              <Strip y={100} title="ldmatrix.x4 · 한 번에 4칸" count="레지스터 32개" unit={10} total={32} cellsPerGroup={4} />
            </g>
          )}
        </svg>
      )}
    />
  );
}
