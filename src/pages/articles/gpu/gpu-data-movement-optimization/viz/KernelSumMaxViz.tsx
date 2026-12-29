import SceneShell from "./SceneShell";

/**
 * 본문 대응: #overlap — 이동 50.1 또는 10.0 µs, 계산 139.0 µs. 두 항만 놓은 상한 비교.
 * 합: 189.1 / 149.0 (149.0 = 10.0 + 139.0). 완전 겹침: max = 139.0.
 */
const COMPUTE = 139.0;
const SCENES = [
  { label: "160MiB · 차례로 실행", summary: "50.1 + 139.0 = 189.1 µs", note: "커널 세 개에서 출력을 옮기는 약 50.1µs와 행렬을 곱하는 약 139.0µs를 이어 놓았다. 합만 보므로 앞뒤 순서에는 의미가 없다. 두 항에 최대 속도를 적용해 계산했다.", move: 50.1, overlap: false },
  { label: "160MiB · 완전히 겹침", summary: "max(50.1, 139.0) = 139.0 µs", note: "두 줄이 동시에 시작하면 짧은 줄이 긴 줄 안에 들어간다. 끝나는 시각은 긴 줄이 정한다.", move: 50.1, overlap: true },
  { label: "32MiB · 차례로 실행", summary: "10.0 + 139.0 = 149.0 µs", note: "커널을 합치면 출력을 옮기는 시간이 약 10.0µs로 준다. 차례로 실행하면 줄인 시간이 합에 그대로 나타난다.", move: 10.0, overlap: false },
  { label: "32MiB · 완전히 겹침", summary: "max(10.0, 139.0) = 139.0 µs", note: "이동 시간을 더 줄여도 끝나는 시각은 같다. 이 경우 계산이 시간을 좌우한다. 시간을 더 아끼려면 긴 쪽인 계산을 줄여야 한다.", move: 10.0, overlap: true },
] as const;

const X0 = 40;
const PX = (336 - X0) / 200;

export default function KernelSumMaxViz() {
  return (
    <SceneShell
      eyebrow="커널 전체의 시간"
      title="이동과 계산이 다 겹치면 더 긴 계산이 시간을 정한다"
      description="행렬 곱셈과 편향, GELU 예에서 윗줄은 HBM 전송, 아랫줄은 행렬 곱셈이다. 세로선이 끝나는 시각이다. GELU 계산과 실행 요청, 캐시와 첫 타일을 채우는 시간은 뺐다."
      ariaLabel="출력 전송과 계산을 차례로 할 때와 완전히 겹칠 때의 커널 실행 시간"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const computeStart = scene.overlap ? 0 : scene.move;
        const end = scene.overlap ? Math.max(scene.move, COMPUTE) : scene.move + COMPUTE;
        return (
          <svg viewBox="0 0 340 118" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            <text x={X0 - 6} y={31} textAnchor="end" fontSize={11} fill="#64748b">이동</text>
            <text x={X0 - 6} y={61} textAnchor="end" fontSize={11} fill="#64748b">계산</text>
            <rect x={X0} y={16} width={scene.move * PX} height={22} rx={2} fill="#d97706" fillOpacity={0.3} stroke="#d97706" strokeWidth={1} strokeDasharray="4 2" />
            <text x={X0 + scene.move * PX + 5} y={31} fontSize={11} fontWeight={700} fill="currentColor">{scene.move.toFixed(1)}</text>
            <rect x={X0 + computeStart * PX} y={46} width={COMPUTE * PX} height={22} rx={2} fill="#2563eb" fillOpacity={0.9} />
            <text x={X0 + (computeStart + COMPUTE / 2) * PX} y={61} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">139.0</text>
            <line x1={X0 + end * PX} x2={X0 + end * PX} y1={8} y2={78} stroke="#dc2626" strokeWidth={1.25} />
            <line x1={X0} x2={X0 + 200 * PX} y1={78} y2={78} stroke="#94a3b8" strokeWidth={1} />
            {[0, 50, 100, 150, 200].map((tick) => (
              <g key={tick}>
                <line x1={X0 + tick * PX} x2={X0 + tick * PX} y1={78} y2={82} stroke="#94a3b8" strokeWidth={1} />
                <text x={X0 + tick * PX} y={95} textAnchor={tick === 200 ? "end" : "middle"} fontSize={11} fill="#64748b">{tick}</text>
              </g>
            ))}
            <text x={X0} y={113} fontSize={11} fill="#64748b">µs</text>
            <text x={336} y={113} textAnchor="end" fontSize={11} fontWeight={700} fill="#dc2626">{`끝 ${end.toFixed(1)} µs`}</text>
          </svg>
        );
      }}
    />
  );
}
