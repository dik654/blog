import FusionSceneShell from "./FusionSceneShell";

/**
 * 본문 대응: #flash-attention — naive attention은 QKᵀ·softmax·PV 사이의 큰 attention matrix를 HBM에
 * materialize하기도 한다. FlashAttention은 Q·K·V tiles를 on-chip memory에 stage하고 online softmax와 V 곱을
 * tile budget 안에서 연결해 full matrix HBM 왕복을 피한다.
 * 왼쪽 = HBM, 오른쪽 = on-chip(register·shared memory). 격자 = attention score matrix를 tile로 나눈 자리 표시. 실제로 on-chip에 있는 것은 진한 tile 하나뿐이다.
 * 4×4 tile 분할은 그림을 위한 가정.
 */
const N = 4;

const SCENES = [
  {
    label: "점수 행렬을 통째로 HBM에 쓴다",
    summary: "QKᵀ → HBM → softmax → HBM → PV",
    note: "먼저 QKᵀ로 구한 점수 행렬을 HBM에 쓴다. 소프트맥스가 이를 읽고 확률 행렬 P를 다시 쓴다. P와 V를 곱할 때도 P를 HBM에서 읽는다.",
    done: 0,
  },
  {
    label: "Q 타일 하나와 첫 K·V 타일을 칩에 올린다",
    summary: "타일 한 칸 계산 · HBM에 쓰지 않음",
    note: "Q 타일 하나와 첫 K·V 타일로 점수 한 칸을 계산한다. 점수는 칩에 둔 채 소프트맥스를 적용하고 V를 곱한다.",
    done: 1,
  },
  {
    label: "다음 K·V 타일이 오면 지금까지의 합을 고친다",
    summary: "온라인 소프트맥스로 부분 출력 갱신",
    note: "온라인 소프트맥스는 타일마다 지금까지 본 최댓값과 지수의 합을 고친다. 앞서 쌓은 부분 출력도 새 최댓값에 맞추면 행 전체에 소프트맥스를 적용한 값과 수학적으로 같다.",
    done: 2,
  },
  {
    label: "모든 K·V 타일을 거친 뒤 출력만 HBM에 쓴다",
    summary: "출력 O만 저장 · 행렬 전체를 주고받지 않음",
    note: "Q 타일 한 줄을 마치면 출력 O만 HBM에 쓴다. 다른 줄도 같은 순서로 계산한다. 레지스터와 공유 메모리에 들어갈 만큼씩 묶는다.",
    done: N,
  },
] as const;

const W = 340;
const H = 190;
const GRID_X = 196;
const GRID_Y = 52;
const T = 22;

function Box({ x, y, w, label, color, faded = false }: { x: number; y: number; w: number; label: string; color: string; faded?: boolean }) {
  return (
    <g opacity={faded ? 0.35 : 1}>
      <rect x={x} y={y} width={w} height={20} rx={4} fill="#ffffff" stroke={color} strokeWidth={1} />
      <text x={x + w / 2} y={y + 14} textAnchor="middle" fontSize={13} fontWeight={700} fill={color}>{label}</text>
    </g>
  );
}

export default function FlashTileViz() {
  return (
    <FusionSceneShell
      eyebrow="타일 크기와 메모리"
      title="플래시어텐션은 점수를 타일마다 계산해 칩에서 바로 쓴다"
      description="왼쪽은 HBM, 오른쪽은 칩 안의 레지스터와 공유 메모리다. 점수 행렬을 4×4로 나눈 예에서 진한 칸은 지금 칩 안에서 계산하는 타일이다."
      ariaLabel="점수 행렬을 통째로 쓸 때와 플래시어텐션으로 나눠 계산할 때의 HBM 입출력 비교"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const naive = active === 0;
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[480px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            <rect x={4} y={4} width={150} height={182} rx={8} fill="#f8fafc" stroke="#94a3b8" strokeWidth={1} />
            <text x={14} y={22} fontSize={13} fontWeight={700} fill="#334155">HBM</text>
            <Box x={14} y={32} w={38} label="Q" color="#2563eb" />
            <Box x={58} y={32} w={38} label="K" color="#2563eb" />
            <Box x={102} y={32} w={38} label="V" color="#2563eb" />
            {naive ? (
              <>
                <rect x={14} y={62} width={126} height={70} rx={4} fill="#fee2e2" stroke="#dc2626" strokeWidth={1} />
                <text x={77} y={84} textAnchor="middle" fontSize={13} fontWeight={700} fill="#b91c1c">점수 행렬 전체</text>
                <text x={77} y={100} textAnchor="middle" fontSize={13} fill="#b91c1c">QKᵀ → 소프트맥스</text>
                <text x={77} y={115} textAnchor="middle" fontSize={13} fill="#b91c1c">P 저장 → PV 계산</text>
              </>
            ) : (
              <>
                <rect x={14} y={62} width={126} height={70} rx={4} fill="none" stroke="#cbd5e1" strokeWidth={1} strokeDasharray="3 3" />
                <text x={77} y={101} textAnchor="middle" fontSize={13} fill="#94a3b8">점수 행렬 미저장</text>
              </>
            )}
            <Box x={14} y={146} w={126} label={naive ? "O" : active === 3 ? "O 저장" : "O 계산 중"} color={active === 3 || naive ? "#16a34a" : "#94a3b8"} faded={!naive && active < 3} />

            <rect x={166} y={4} width={170} height={182} rx={8} fill="#ffffff" stroke="#475569" strokeWidth={1.25} />
            <text x={176} y={22} fontSize={13} fontWeight={700} fill="#334155">칩 내부</text>
            {naive ? (
              <text x={251} y={100} textAnchor="middle" fontSize={13} fill="#64748b">단계마다 HBM에서 읽음</text>
            ) : (
              <>
                <text x={GRID_X - 6} y={GRID_Y - 8} fontSize={13} fill="#64748b">K·V 타일 →</text>
                {Array.from({ length: N * N }, (_, cell) => {
                  const row = Math.floor(cell / N);
                  const col = cell % N;
                  const current = row === 0 && col === scene.done - 1;
                  const used = row === 0 && col < scene.done - 1;
                  return (
                    <rect
                      key={cell}
                      x={GRID_X + col * (T + 4)}
                      y={GRID_Y + row * (T + 4)}
                      width={T}
                      height={T}
                      rx={3}
                      fill={current ? "#f59e0b" : used ? "#fef3c7" : "none"}
                      stroke={current ? "#b45309" : row === 0 ? "#d97706" : "#cbd5e1"}
                      strokeWidth={1}
                      strokeDasharray={current ? undefined : "3 3"}
                    />
                  );
                })}
                <text x={GRID_X + N * (T + 4) + 2} y={GRID_Y + 16} fontSize={13} fill="#b45309">Q행</text>
                <text x={176} y={164} fontSize={13} fontWeight={700} fill="#b45309">진한 칸이 현재 타일</text>
                <text x={176} y={180} fontSize={13} fill="#334155">
                  {active === 1 ? "한 칸을 출력에 반영" : active === 2 ? "최댓값과 지수 합 갱신" : "한 줄 완료 → O 저장"}
                </text>
              </>
            )}
          </svg>
        );
      }}
    />
  );
}
