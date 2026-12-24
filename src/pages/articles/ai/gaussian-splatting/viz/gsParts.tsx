import { COLORS, type Piece } from "./gsHelpers";

/** WebGL이 없을 때: 조각을 정면(x-y 평면)에서 본 타원으로 그립니다. 그리는 순서는 배열 순서입니다. */
export function PieceFallback({ pieces, caption }: { pieces: readonly Piece[]; caption: string }) {
  const unit = 110; // 1m ≙ 110px (viewBox 기준)
  return (
    <svg viewBox="0 0 340 200" className="mx-auto h-full w-full max-w-[420px]" role="img" aria-label={caption}>
      {pieces.map((p, i) => (
        <ellipse
          key={i}
          cx={170 + p.at[0] * unit}
          cy={100 - p.at[1] * unit}
          rx={Math.max(p.s[0] * unit, 1.5)}
          ry={Math.max(p.s[1] * unit, 1.5)}
          transform={`rotate(${(-(p.rotZ ?? 0) * 180) / Math.PI} ${170 + p.at[0] * unit} ${100 - p.at[1] * unit})`}
          fill={p.color}
          fillOpacity={p.opacity ?? 0.4}
          stroke={p.color}
          strokeWidth={0.8}
        />
      ))}
      <text x={170} y={192} textAnchor="middle" fontSize={13} fill={COLORS.gray}>
        {caption}
      </text>
    </svg>
  );
}
