import SceneShell from "./SceneShell";

/**
 * 본문 대응: #nesterov — 진입 상태 param 2.71, buf 1.9, grad −1 (가정).
 * 새 buf = 0.9×1.9 − 1 = 0.71. 일반: 2.71 − 0.1×0.71 = 2.639.
 * Nesterov: 방향 = −1 + 0.9×0.71 = −0.361, 2.71 − 0.1×(−0.361) = 2.7461.
 */
const SCENES = [
  { label: "먼저 buf를 갱신한다", summary: "0.9×1.9 + (−1) = 0.71", note: "이번 한 번만 비교하려고 param=2.71, buf=1.9, grad=−1로 고정했다(가정). 두 분기 모두 361행에서 buf가 0.71로 바뀐다." },
  { label: "일반 분기", summary: "2.71 − 0.1×0.71 = 2.639", note: "nesterov=False이면 새 buf 0.71을 그대로 쓴다. 2.71에서 0.071을 빼니 2.639로 줄어든다." },
  { label: "Nesterov 분기", summary: "2.71 − 0.1×(−0.361) = 2.7461", note: "nesterov=True이면 364행에서 grad −1에 0.9×0.71=0.639를 더한다. 결과는 −0.361이다. 음수를 빼니 2.7461로 늘어난다. 처음부터 Nesterov로 세 번 학습한 결과로 해석하면 안 된다." },
] as const;

const W = 360;
const LINE_L = 30;
const LINE_R = 330;
const tx = (theta: number) => LINE_L + ((theta - 2.6) / 0.2) * (LINE_R - LINE_L);
const PLAIN = "#2563eb";
const NEST = "#7c3aed";

function Box({ x, y, w, title, body, color, on }: { x: number; y: number; w: number; title: string; body: string; color: string; on: boolean }) {
  return (
    <g opacity={on ? 1 : 0.2}>
      <rect x={x} y={y} width={w} height={40} rx={6} fill="none" stroke={color} strokeWidth={1} />
      <text x={x + w / 2} y={y + 16} textAnchor="middle" fontSize={10} fontWeight={700} fill={color}>{title}</text>
      <text x={x + w / 2} y={y + 31} textAnchor="middle" fontSize={10} fill="#475569">{body}</text>
    </g>
  );
}

export default function NesterovBranchViz() {
  return (
    <SceneShell
      eyebrow="세 번째 갱신 직전 상태 (가정)"
      title="버퍼는 똑같이 0.71인데 이동 방향은 왜 다를까?"
      description="위쪽에서 두 분기가 어떤 값을 쓰는지 살펴보자. 아래 수직선에서는 둘 다 2.71에서 출발하지만 다음 param이 놓이는 자리가 다르다."
      ariaLabel="같은 값에서 출발했을 때 일반 모멘텀과 Nesterov의 다음 매개변수 비교"
      scenes={SCENES}
      render={(active) => (
        <svg viewBox={`0 0 ${W} 236`} className="mx-auto h-auto w-full max-w-[480px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
          <Box x={80} y={6} w={200} title="입력 param 2.71 · buf 1.9 · grad −1" body="새 buf = 0.9×1.9 + (−1) = 0.71" color="#475569" on />
          <line x1={180} y1={46} x2={95} y2={68} stroke={PLAIN} strokeWidth={1} opacity={active >= 1 ? 1 : 0.2} />
          <line x1={180} y1={46} x2={265} y2={68} stroke={NEST} strokeWidth={1} opacity={active >= 2 ? 1 : 0.2} />
          <Box x={10} y={68} w={170} title="nesterov=False" body="방향 = buf = 0.71" color={PLAIN} on={active === 1} />
          <Box x={184} y={68} w={170} title="nesterov=True" body="방향 = −1 + 0.9×0.71 = −0.361" color={NEST} on={active === 2} />
          <line x1={LINE_L} x2={LINE_R} y1={170} y2={170} stroke="#94a3b8" strokeWidth={1} />
          {[2.6, 2.7, 2.8].map((t) => (
            <text key={t} x={tx(t)} y={222} textAnchor="middle" fontSize={9} fill="#94a3b8">{t}</text>
          ))}
          <circle cx={tx(2.71)} cy={170} r={4} fill="#475569" />
          <text x={tx(2.71)} y={190} textAnchor="middle" fontSize={10} fontWeight={700} fill="#475569">2.71</text>
          <g opacity={active === 1 ? 1 : active === 2 ? 0.3 : 0}>
            <path d={`M${tx(2.71)} 170Q${(tx(2.71) + tx(2.639)) / 2} 142 ${tx(2.639)} 170`} fill="none" stroke={PLAIN} strokeWidth={1.25} />
            <circle cx={tx(2.639)} cy={170} r={4} fill={PLAIN} />
            <text x={tx(2.639)} y={152} textAnchor="middle" fontSize={10} fontWeight={700} fill={PLAIN}>2.639</text>
            <text x={tx(2.639)} y={190} textAnchor="middle" fontSize={9} fill={PLAIN}>감소</text>
          </g>
          <g opacity={active === 2 ? 1 : 0}>
            <path d={`M${tx(2.71)} 170Q${(tx(2.71) + tx(2.7461)) / 2} 142 ${tx(2.7461)} 170`} fill="none" stroke={NEST} strokeWidth={1.25} />
            <circle cx={tx(2.7461)} cy={170} r={4} fill={NEST} />
            <text x={tx(2.7461)} y={152} textAnchor="middle" fontSize={10} fontWeight={700} fill={NEST}>2.7461</text>
            <text x={tx(2.7461)} y={190} textAnchor="middle" fontSize={9} fill={NEST}>증가</text>
          </g>
          <text x={LINE_L} y={208} fontSize={9} fill="#64748b">← 작은 값</text>
          <text x={LINE_R} y={208} textAnchor="end" fontSize={9} fill="#64748b">큰 값 →</text>
        </svg>
      )}
    />
  );
}
