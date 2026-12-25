import SceneFigure from "../../shared/SceneFigure";
import { AMBER, BLUE, GREEN, INK, MUTE, RED } from "../../shared/figure-colors";

/**
 * 본문 대응: diversity-gate 계산 장부. 충돌률 0.10(가정)에서 쌍 15·66·4,950개의 95퍼센트 오차 폭 ±0.152·±0.072·±0.008(정규 근사의 하한).
 */
const SCENES = [
  { label: "15쌍", summary: "0.10 ± 0.152", note: "여섯 명의 15쌍(가정)으로 잰 충돌률 0.10은 구간이 −0.05에서 0.25까지 걸쳐 0 아래로도 내려가 판단이 안 됩니다." },
  { label: "66쌍", summary: "0.10 ± 0.072", note: "열두 명의 66쌍은 구간이 0.03에서 0.17입니다. 폭이 절반으로 줄었어도 여전히 넓습니다." },
  { label: "4,950쌍", summary: "0.10 ± 0.008", note: "100명의 4,950쌍에서야 구간이 0.092에서 0.108로 좁아집니다. 쌍이 서로 독립이 아니라 실제 구간은 이보다 넓습니다." },
  { label: "1%p 자", summary: "0.01의 폭", note: "아래 자는 충돌률 1퍼센트포인트입니다. 4,950쌍의 구간은 이 자와 비슷하고 15쌍의 구간은 서른 배쯤 넓어 1%p 차이를 말할 수 없습니다." },
] as const;

const LO = -0.1;
const HI = 0.3;
const X0 = 40;
const W = 290;
const x = (v: number) => X0 + ((v - LO) / (HI - LO)) * W;
const ROWS = [
  { name: "15쌍", y: 50, half: 0.152, color: RED },
  { name: "66쌍", y: 88, half: 0.072, color: AMBER },
  { name: "4,950쌍", y: 126, half: 0.008, color: GREEN },
] as const;

export default function PairCiViz() {
  return (
    <SceneFigure
      eyebrow="쌍 수와 구간"
      title="쌍이 늘어야 같은 충돌률 0.10의 구간이 좁아집니다"
      description="가로는 충돌률입니다. 점은 0.10(가정), 막대는 95퍼센트 오차 구간이고 정규 근사의 하한으로 읽습니다."
      ariaLabel="쌍 15개, 66개, 4950개에서 충돌률 구간의 폭"
      scenes={SCENES}
      render={(a) => (
        <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={SCENES[a].label}>
          <line x1={X0} y1={150} x2={X0 + W} y2={150} stroke={MUTE} strokeWidth={1} />
          <line x1={x(0)} y1={30} x2={x(0)} y2={150} stroke={MUTE} strokeWidth={1} strokeDasharray="3 3" />
          <text x={x(0)} y={168} textAnchor="middle" fontSize={11} fill={INK}>0</text>
          <text x={x(0.1)} y={168} textAnchor="middle" fontSize={11} fill={INK}>0.10</text>
          <text x={x(0.2)} y={168} textAnchor="middle" fontSize={11} fill={INK}>0.20</text>
          {ROWS.map((r, i) => {
            const show = i <= Math.min(a, 2);
            return (
              <g key={r.name} opacity={show ? 1 : 0}>
                <text x={X0} y={r.y - 12} fontSize={12} fill={r.color}>{r.name}</text>
                <line x1={x(0.1 - r.half)} y1={r.y} x2={x(0.1 + r.half)} y2={r.y} stroke={r.color} strokeWidth={1.25} />
                <rect x={x(0.1 - r.half)} y={r.y - 5} width={x(0.1 + r.half) - x(0.1 - r.half)} height={10} fill={r.color} opacity={0.35} />
                <circle cx={x(0.1)} cy={r.y} r={3} fill={r.color} />
              </g>
            );
          })}
          {a === 3 && (
            <>
              <rect x={x(0.1)} y={146} width={x(0.11) - x(0.1)} height={4} fill={BLUE} />
              <text x={x(0.11) + 6} y={142} fontSize={12} fill={BLUE}>1%p</text>
            </>
          )}
        </svg>
      )}
    />
  );
}
