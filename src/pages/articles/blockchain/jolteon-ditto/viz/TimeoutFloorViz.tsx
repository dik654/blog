import SceneShell from "./SceneShell";

/**
 * 본문 대응: #timeout-path — TC에 담긴 qchigh 중 가장 높은 QC가 다음 제안의 하한이 되고,
 * 그 대가로 장애 뒤 제안은 timeout 2f+1개를 통째로 싣습니다.
 * n=4, f=1이면 timeout 3개. 세 복제본의 qchigh 값(QC18·QC20·QC19)과 round 21은 설명용 가정입니다.
 * 크기: 정상 제안은 QC 1개, 장애 뒤 제안은 timeout 3개 → 4곳에 보내면 4 대 3×4=12.
 */
const ROUNDS: readonly number[] = [17, 18, 19, 20, 21, 22];
const TIMEOUTS = [
  { who: "R0", qc: 18 },
  { who: "R1", qc: 20 },
  { who: "R2", qc: 19 },
] as const;
const FLOOR = Math.max(...TIMEOUTS.map((item) => item.qc));
const CANDIDATES = [
  { label: "B22 · 부모 QC18", qc: 18 },
  { label: "B22 · 부모 QC20", qc: 20 },
] as const;
const N = 4;
const TC_SIZE = TIMEOUTS.length;

const x = (round: number) => 84 + (round - ROUNDS[0]) * 50;
const ROW_Y: readonly number[] = [30, 56, 82];
const CAND_Y: readonly number[] = [120, 146];
const AXIS_Y = 170;

const SCENES = [
  {
    label: "시간 초과 메시지 3개의 qchigh",
    summary: "QC18 · QC20 · QC19 (가정)",
    note: "21라운드의 주 노드가 멈춰 R0·R1·R2가 시간 초과를 알렸다고 하자. 메시지마다 자신이 본 가장 높은 QC인 qchigh를 담으므로 세 값은 서로 다를 수 있다. 같은 라운드에서 보낸 메시지 3개(n=4, f=1일 때 2f+1)를 묶으면 TC가 된다.",
  },
  {
    label: "가장 높은 QC가 하한",
    summary: `max = QC${FLOOR}`,
    note: `세 qchigh 중 가장 높은 QC${FLOOR}에 선을 그었다. 다음 주 노드는 선 왼쪽의 낮은 라운드에 해당하는 QC를 부모의 근거로 쓸 수 없다. TC는 이 선을 정할 뿐 블록을 확정하지 않는다.`,
  },
  {
    label: "낮은 QC를 고르면 거부",
    summary: "QC18 ✗ · QC20 ✓",
    note: "주 노드가 TC에서 더 낮은 QC18을 골라 B22를 내면 복제본은 투표하지 않는다. 주 노드가 임의로 낮은 QC를 택하면 안전 규칙이 깨지기 때문이다. 그림에서는 QC20을 잇는 B22만 투표 조건에 맞는다.",
  },
  {
    label: "장애 뒤 제안의 크기",
    summary: `정상 ${N} · 장애 뒤 ${TC_SIZE}×${N}=${TC_SIZE * N}`,
    note: `정상 라운드에는 QC 하나를 붙인 제안을 4곳에 보내니 사본이 4개다. 장애 뒤에는 시간 초과 메시지 ${TC_SIZE}개를 담은 TC 전체를 4곳에 보내므로 모두 ${TC_SIZE * N}개가 간다. 메시지 수 2f+1도 n과 함께 늘어나 제안 하나의 크기는 O(n), 전부 보낸 양은 O(n²)이 된다.`,
  },
] as const;

function RoundAxis() {
  return (
    <g>
      <line x1={x(ROUNDS[0]) - 14} x2={x(ROUNDS[ROUNDS.length - 1]) + 14} y1={AXIS_Y} y2={AXIS_Y} stroke="#94a3b8" strokeWidth={1} />
      {ROUNDS.map((round) => (
        <g key={round}>
          <line x1={x(round)} x2={x(round)} y1={AXIS_Y - 3} y2={AXIS_Y + 3} stroke="#94a3b8" strokeWidth={1} />
          <text x={x(round)} y={AXIS_Y + 16} textAnchor="middle" fontSize={10} fill="#64748b">{round}</text>
        </g>
      ))}
      <text x={8} y={AXIS_Y + 16} fontSize={10} fill="#64748b">QC round</text>
    </g>
  );
}

function SizeScene() {
  const rows = Array.from({ length: N }, (_, index) => index);
  const cell = 16;
  return (
    <g>
      <text x={90} y={18} textAnchor="middle" fontSize={13} fontWeight={700} fill="#0f172a">정상 라운드 제안</text>
      <text x={272} y={18} textAnchor="middle" fontSize={13} fontWeight={700} fill="#0f172a">장애 뒤 제안</text>
      {rows.map((row) => {
        const y = 30 + row * 28;
        return (
          <g key={row}>
            <text x={20} y={y + 13} fontSize={12} fill="#64748b">R{row}</text>
            <rect x={50} y={y} width={cell * 2} height={cell} rx={2} fill="#ffffff" stroke="#94a3b8" strokeWidth={1} />
            <rect x={88} y={y} width={cell} height={cell} rx={2} fill="#2563eb" />
            <text x={196} y={y + 13} fontSize={12} fill="#64748b">R{row}</text>
            <rect x={224} y={y} width={cell * 2} height={cell} rx={2} fill="#ffffff" stroke="#94a3b8" strokeWidth={1} />
            {Array.from({ length: TC_SIZE }, (_, k) => (
              <rect key={k} x={262 + k * (cell + 4)} y={y} width={cell} height={cell} rx={2} fill="#d97706" />
            ))}
          </g>
        );
      })}
      <line x1={180} x2={180} y1={6} y2={140} stroke="#e2e8f0" strokeWidth={1} />
      <text x={90} y={160} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1d4ed8">QC {N}개</text>
      <text x={272} y={160} textAnchor="middle" fontSize={13} fontWeight={700} fill="#b45309">timeout {TC_SIZE}×{N}={TC_SIZE * N}개</text>
      <rect x={20} y={180} width={cell * 2} height={cell} rx={2} fill="#ffffff" stroke="#94a3b8" strokeWidth={1} />
      <text x={58} y={193} fontSize={12} fill="#334155">블록</text>
      <rect x={100} y={180} width={cell} height={cell} rx={2} fill="#2563eb" />
      <text x={122} y={193} fontSize={12} fill="#334155">QC</text>
      <rect x={160} y={180} width={cell} height={cell} rx={2} fill="#d97706" />
      <text x={182} y={193} fontSize={12} fill="#334155">timeout(qchigh 포함)</text>
    </g>
  );
}

export default function TimeoutFloorViz() {
  return (
    <SceneShell
      eyebrow="TC · n=4, f=1"
      title="TC에 든 가장 높은 QC가 다음 제안의 하한이 된다"
      description="가로축은 QC가 인증한 블록의 라운드다. 점 하나는 한 복제본이 시간 초과 메시지에 담은 qchigh를 나타낸다."
      note="복제본 셋의 qchigh 값과 21·22라는 라운드 번호는 설명을 위해 가정했다."
      ariaLabel="TC에 담긴 qchigh 중 최댓값이 다음 제안의 하한이 되는 과정과 장애 뒤 제안 크기"
      scenes={SCENES}
      render={(active) => {
        if (active === 3) {
          return (
            <svg viewBox="0 0 360 204" className="mx-auto block h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
              <SizeScene />
            </svg>
          );
        }
        const showFloor = active >= 1;
        const showCandidates = active === 2;
        return (
          <svg viewBox="0 0 360 204" className="mx-auto block h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            {showFloor && (
              <>
                <rect x={x(ROUNDS[0]) - 14} y={14} width={x(FLOOR) - x(ROUNDS[0]) + 14} height={AXIS_Y - 14} fill="#f1f5f9" />
                <line x1={x(FLOOR)} x2={x(FLOOR)} y1={10} y2={AXIS_Y} stroke="#dc2626" strokeWidth={1.25} strokeDasharray="4 3" />
                <text x={x(FLOOR) + 6} y={14} fontSize={10} fontWeight={700} fill="#b91c1c">하한 QC{FLOOR}</text>
              </>
            )}
            <RoundAxis />
            {TIMEOUTS.map((item, index) => (
              <g key={item.who}>
                <text x={8} y={ROW_Y[index] + 4} fontSize={10} fill="#334155">{item.who} timeout</text>
                <line x1={x(ROUNDS[0]) - 14} x2={x(item.qc)} y1={ROW_Y[index]} y2={ROW_Y[index]} stroke="#cbd5e1" strokeWidth={1} />
                <circle cx={x(item.qc)} cy={ROW_Y[index]} r={6} fill={showFloor && item.qc === FLOOR ? "#dc2626" : "#2563eb"} />
                <text x={x(item.qc) + 10} y={ROW_Y[index] + 4} fontSize={10} fontWeight={700} fill="#0f172a">QC{item.qc}</text>
              </g>
            ))}
            {showCandidates &&
              CANDIDATES.map((item, index) => {
                const ok = item.qc >= FLOOR;
                return (
                  <g key={item.label}>
                    <rect x={x(item.qc) - 7} y={CAND_Y[index] - 7} width={14} height={14} rx={2} fill={ok ? "#16a34a" : "#ffffff"} stroke={ok ? "#16a34a" : "#dc2626"} strokeWidth={1.25} />
                    <text x={x(item.qc) + 12} y={CAND_Y[index] + 4} fontSize={10} fontWeight={700} fill={ok ? "#15803d" : "#b91c1c"}>
                      {ok ? "✓" : "✗"} {item.label}
                    </text>
                  </g>
                );
              })}
          </svg>
        );
      }}
    />
  );
}
