import SceneFigure from "../../shared/SceneFigure";
import { AMBER, BLUE, INK, MUTE, RED } from "../../shared/figure-colors";

/**
 * 본문 대응: threshold-choice. 남남 쌍 1,000개(가정)에서 α = 1%면 10번째 점수가 임계값, 45쌍(가정)에서는 최고점 한 쌍만으로 1% 초과.
 * 점수 곡선의 모양은 설명용이고 실측이 아니다.
 */
const SCENES = [
  { label: "1,000쌍", summary: "점수 내림차순", note: "서로 다른 사람 쌍 1,000개(가정)의 점수를 높은 쪽부터 세워 놓은 모양이다. 임계값은 이 줄의 맨 왼쪽 끝에서 정해진다." },
  { label: "위쪽 확대", summary: "1,000 × 0.01 = 10번째", note: "상위 50쌍을 확대했다. α = 1%이고 동점이 없다면 위에서 10번째 점수를 임계값으로 삼아 그 점수 이상인 10쌍을 센다." },
  { label: "45쌍", summary: "45 × 0.01 = 0.45개", note: "45쌍(가정)의 1%는 0.45쌍이다. 맨 왼쪽의 한 쌍만 포함해도 약 2.22%이므로 이 표본에서 정확히 1%를 고를 수 없다." },
] as const;

const X0 = 36;
const W = 300;
const Y0 = 24;
const H = 120;
const score = (f: number) => {
  const u = 1 - 2 * f;
  return 0.5 + 0.45 * Math.sign(u) * Math.abs(u) ** 1.7;
};

function Bars({ n, lo, hi, hot, hotColor }: { n: number; lo: number; hi: number; hot: number; hotColor: string }) {
  const step = W / n;
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const v = score((i + 0.5) / (n === 50 ? 1000 : n));
        const h = Math.max(3, ((v - lo) / (hi - lo)) * H);
        return (
          <rect key={i} x={X0 + i * step + step * 0.1} y={Y0 + H - h} width={step * 0.8} height={h} fill={i < hot ? hotColor : BLUE} opacity={i < hot ? 0.9 : 0.45} />
        );
      })}
    </>
  );
}

export default function ThresholdRankViz() {
  return (
    <SceneFigure
      eyebrow="임계값이 정해지는 자리"
      title="남남 쌍 점수를 세우면 임계값은 맨 왼쪽 끝에서 나온다"
      description="가로는 점수 순위이고 세로는 점수다. 곡선 모양과 개수는 모두 설명용 가정이다."
      ariaLabel="서로 다른 사람 쌍의 점수를 높은 순으로 놓고 상위 α의 경계를 찾는다"
      scenes={SCENES}
      render={(a) => {
        const step = W / 50;
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={SCENES[a].label}>
            <line x1={X0} y1={Y0 + H} x2={X0 + W} y2={Y0 + H} stroke={MUTE} strokeWidth={1} />
            <line x1={X0} y1={Y0} x2={X0} y2={Y0 + H} stroke={MUTE} strokeWidth={1} />
            <text x={X0 - 6} y={Y0 + 4} textAnchor="end" fontSize={12} fill={INK}>점수</text>
            {a === 0 && (
              <>
                <polyline fill="none" stroke={BLUE} strokeWidth={1.25} points={Array.from({ length: 81 }, (_, i) => `${X0 + (i / 80) * W},${Y0 + H - score(i / 80) * H}`).join(" ")} />
                <rect x={X0} y={Y0} width={W * 0.01} height={H} fill={AMBER} opacity={0.5} />
                <text x={X0 + 32} y={Y0 - 5} fontSize={12} fill={AMBER}>위 1% = 10쌍</text>
                <text x={X0} y={Y0 + H + 18} fontSize={12} fill={INK}>1위</text>
                <text x={X0 + W} y={Y0 + H + 18} textAnchor="end" fontSize={12} fill={INK}>1,000위</text>
              </>
            )}
            {a === 1 && (
              <>
                <Bars n={50} lo={score(0.05)} hi={score(0)} hot={10} hotColor={AMBER} />
                <line x1={X0} y1={Y0 + H - ((score(0.0095) - score(0.05)) / (score(0) - score(0.05))) * H} x2={X0 + W} y2={Y0 + H - ((score(0.0095) - score(0.05)) / (score(0) - score(0.05))) * H} stroke={RED} strokeWidth={1} strokeDasharray="4 3" />
                <text x={X0 + 10 * step + 6} y={Y0 + 18} fontSize={12} fill={RED}>임계값 = 10번째 점수</text>
                <text x={X0} y={Y0 + H + 18} fontSize={12} fill={INK}>1위</text>
                <text x={X0 + W} y={Y0 + H + 18} textAnchor="end" fontSize={12} fill={INK}>50위</text>
              </>
            )}
            {a === 2 && (
              <>
                <Bars n={45} lo={0} hi={1} hot={1} hotColor={RED} />
                <text x={X0 + 18} y={Y0 + 14} fontSize={12} fill={RED}>한 쌍만으로 1% 초과</text>
                <text x={X0} y={Y0 + H + 18} fontSize={12} fill={INK}>1위</text>
                <text x={X0 + W} y={Y0 + H + 18} textAnchor="end" fontSize={12} fill={INK}>45위</text>
              </>
            )}
          </svg>
        );
      }}
    />
  );
}
